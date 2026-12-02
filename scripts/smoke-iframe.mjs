// Tests the user's external Moodle iframe snippet; never shipped in a course ZIP.
import {spawn} from 'node:child_process';
import {createServer} from 'node:http';
import {access, mkdtemp, mkdir, readFile, rm, stat, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {setTimeout as delay} from 'node:timers/promises';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const packageRoot = path.join(root, 'dist/home');
const qa = path.join(root, 'dist/qa/iframe');
const baseline = process.argv.includes('--baseline');
const candidates = [process.env.BROWSER_BIN,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/usr/bin/chromium', '/usr/bin/google-chrome',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean);
let executable;
for (const candidate of candidates) {
    try { await access(candidate); executable = candidate; break; } catch { /* Next browser. */ }
}
if (!executable) throw new Error('Chrome/Edge não encontrado. Defina BROWSER_BIN.');
await access(path.join(packageRoot, 'index.html'));
await mkdir(qa, {recursive: true});

const prefix = '/pluginfile.php/100/mod_resource/content/1/';
const ids = ['home', 'introducao', 'boas-vindas', 'unidade-1', 'unidade-2', 'unidade-3', 'unidade-4', 'conclusao', 'biblioteca'];
const types = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
    '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf',
    '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml'};
let origin;
const server = createServer(async (request, response) => {
    try {
        const url = new URL(request.url, 'http://localhost');
        if (url.pathname === '/favicon.ico') { response.writeHead(204); response.end(); return; }
        if (url.pathname === '/course/view.php') {
            // This is a test fixture containing the supplied snippet, not a new
            // embedding mechanism added to the Home or to the deployable ZIP.
            response.writeHead(200, {'content-type': types['.html']});
            response.end(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Curso Moodle simulado</title><style>body{margin:0;font-family:Arial}header{height:80px;background:#eef1eb;padding:16px;box-sizing:border-box}main{max-width:1440px;margin:auto;padding:0 12px}footer{height:70px;background:#eef1eb}</style></head><body><header>Seção Geral — teste local</header><main>
<p><iframe id="Frame" style="display: block; margin: 0 auto;" src="${origin}/mod/resource/view.php?id=101" width="100%" height="0" frameborder="0" scrolling="no"></iframe></p>
<p><script type="text/javascript">
// <![CDATA[
var iframe = document.getElementById('Frame');
setInterval(function() {
    iframe.style.height = iframe.contentDocument.body.scrollHeight + 'px';
}, 500);
// ]]>
</script></p></main><footer>Fim da seção</footer></body></html>`);
            return;
        }
        if (url.pathname === '/mod/resource/view.php') {
            const index = Number(url.searchParams.get('id')) - 101;
            if (index === 0) {
                response.writeHead(302, {location: `${prefix}index.html`}); response.end(); return;
            }
            if (index > 0 && index < ids.length) {
                response.writeHead(200, {'content-type': types['.html']});
                response.end(`<!doctype html><html><body><main data-mock-resource="${ids[index]}">Recurso independente ${ids[index]}</main></body></html>`);
                return;
            }
        }
        if (!url.pathname.startsWith(prefix)) throw new Error('Caminho fora do recurso Home');
        const relative = decodeURIComponent(url.pathname.slice(prefix.length));
        const file = path.resolve(packageRoot, relative);
        const check = path.relative(packageRoot, file);
        if (check === '..' || check.startsWith(`..${path.sep}`) || path.isAbsolute(check)) throw new Error('Caminho inválido');
        const info = await stat(file);
        if (!info.isFile()) throw new Error('Arquivo ausente');
        let data = await readFile(file);
        if (relative === 'course-connections.js') {
            const connections = Object.fromEntries(ids.map((id, index) => [id, `${origin}/mod/resource/view.php?id=${101 + index}`]));
            data = Buffer.from(data.toString('utf8').replace(/export const connections = Object\.freeze\(\{[\s\S]*?\}\);/, `export const connections = Object.freeze(${JSON.stringify(connections)});`));
        }
        response.writeHead(200, {'content-type': types[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store'});
        response.end(data);
    } catch { response.writeHead(404); response.end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
origin = `http://127.0.0.1:${server.address().port}`;

const profile = await mkdtemp(path.join(tmpdir(), 'pics-iframe-smoke-'));
const browser = spawn(executable, ['--headless=new', '--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu',
    '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'],
{windowsHide: true, stdio: 'ignore'});
let socket;
let nextId = 0;
const pending = new Map();
const errors = [];
const reports = [];
const knownRequests = new Map();
let sessionId;
function send(method, params = {}, scoped = true) {
    const id = ++nextId;
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => { pending.delete(id); reject(new Error(`Tempo esgotado: ${method}`)); }, 20000);
        pending.set(id, {resolve, reject, timer});
        socket.send(JSON.stringify({id, method, params, ...(scoped && sessionId ? {sessionId} : {})}));
    });
}
async function evaluate(expression, userGesture = false) {
    const result = await send('Runtime.evaluate', {expression, returnByValue: true, awaitPromise: true, userGesture});
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result.value;
}
async function waitFor(expression, label) {
    for (let attempt = 0; attempt < 100; attempt++) {
        if (await evaluate(expression)) return;
        await delay(100);
    }
    throw new Error(`Não carregou: ${label}`);
}
async function metrics() {
    return evaluate(`(() => {
        const frame=document.getElementById('Frame'), doc=frame.contentDocument;
        const route=doc.querySelector('[data-view="home"]');
        return {width:innerWidth,frameHeight:frame.clientHeight,bodyHeight:doc.body.scrollHeight,
            htmlHeight:doc.documentElement.scrollHeight,naturalHeight:Math.ceil(route.getBoundingClientRect().bottom+doc.defaultView.scrollY),
            childScrollY:doc.defaultView.scrollY,parentScrollY:scrollY,
            horizontalOverflow:doc.documentElement.scrollWidth>frame.clientWidth+2,
            footerBottom:Math.ceil(doc.querySelector('#rodape-modulo').getBoundingClientRect().bottom+doc.defaultView.scrollY),
            frameUrl:doc.location.href,documentUrl:location.href};
    })()`);
}
async function settle() {
    let previous;
    let stable = 0;
    for (let attempt = 0; attempt < 25; attempt++) {
        const current = await metrics();
        if (previous && current.frameHeight === previous.frameHeight && current.naturalHeight === previous.naturalHeight) stable++;
        else stable = 0;
        if (stable >= 3 && current.frameHeight > 0) return current;
        previous = current;
        await delay(550);
    }
    throw new Error('A altura do iframe não estabilizou com o intervalo de 500 ms.');
}
function record(name, condition, details) {
    reports.push({name, passed: Boolean(condition), ...details});
    console.log(`${name}: ${condition ? 'OK' : 'FALHOU'} ${JSON.stringify(details)}`);
}
async function viewport(width, height) {
    await send('Emulation.setDeviceMetricsOverride', {width, height, deviceScaleFactor: 1, mobile: width < 600});
}
async function shot(name) {
    const result = await send('Page.captureScreenshot', {format: 'png', captureBeyondViewport: false});
    await writeFile(path.join(qa, `${name}.png`), Buffer.from(result.data, 'base64'));
}

try {
    let endpoint;
    for (let attempt = 0; attempt < 100; attempt++) {
        try {
            const [port, pathname] = (await readFile(path.join(profile, 'DevToolsActivePort'), 'utf8')).trim().split('\n');
            endpoint = `ws://127.0.0.1:${port}${pathname.trim()}`; break;
        } catch { await delay(100); }
    }
    if (!endpoint) throw new Error('Não foi possível iniciar o navegador.');
    socket = new WebSocket(endpoint);
    socket.addEventListener('message', event => {
        const message = JSON.parse(event.data);
        const request = pending.get(message.id);
        if (request) {
            clearTimeout(request.timer); pending.delete(message.id);
            if (message.error) request.reject(new Error(message.error.message)); else request.resolve(message.result);
            return;
        }
        if (message.sessionId !== sessionId) return;
        const params = message.params;
        if (message.method === 'Runtime.exceptionThrown') errors.push(params.exceptionDetails.exception?.description || params.exceptionDetails.text);
        if (message.method === 'Network.requestWillBeSent') knownRequests.set(params.requestId, params.request.url);
        if (message.method === 'Network.responseReceived' && params.response.url.startsWith(origin) && params.response.status >= 400) errors.push(`HTTP ${params.response.status}: ${params.response.url}`);
        if (message.method === 'Network.loadingFailed' && !params.canceled && knownRequests.get(params.requestId)?.startsWith(origin)) errors.push(`Falha de rede: ${knownRequests.get(params.requestId)}`);
    });
    await new Promise((resolve, reject) => { socket.addEventListener('open', resolve, {once: true}); socket.addEventListener('error', reject, {once: true}); });
    const {targetId} = await send('Target.createTarget', {url: 'about:blank'}, false);
    ({sessionId} = await send('Target.attachToTarget', {targetId, flatten: true}, false));
    await send('Runtime.enable'); await send('Network.enable');
    await send('Emulation.setEmulatedMedia', {media: 'screen', features: [{name: 'prefers-reduced-motion', value: 'reduce'}]});
    await viewport(1440, 1000);
    await send('Page.navigate', {url: `${origin}/course/view.php?id=1`});
    await waitFor(`document.getElementById('Frame')?.contentDocument?.querySelector('[data-view="home"]') && document.getElementById('Frame').contentDocument.querySelector('#app')?.getAttribute('aria-busy')==='false'`, 'Home no recurso incorporado');
    await evaluate(`(async () => {const doc=document.getElementById('Frame').contentDocument;await doc.fonts.ready;for(const image of doc.images)image.loading='eager';await Promise.all([...doc.images].map(image=>image.decode().catch(()=>{})));})()`);
    const desktop = await settle();
    record('desktop-inicial-altura-zero', desktop.frameHeight >= desktop.footerBottom - 2 && desktop.frameHeight - desktop.naturalHeight <= 4 && !desktop.horizontalOverflow, desktop);
    await shot('home-iframe-desktop');
    await viewport(390, 844);
    const mobile = await settle();
    record('mobile-apos-redimensionar', mobile.frameHeight >= mobile.footerBottom - 2 && mobile.frameHeight - mobile.naturalHeight <= 4 && !mobile.horizontalOverflow, mobile);
    await shot('home-iframe-mobile');
    await viewport(1440, 1000);
    const resized = await settle();
    record('desktop-encolhe-apos-mobile', Math.abs(resized.frameHeight - desktop.frameHeight) <= 8 && resized.frameHeight - resized.naturalHeight <= 4, resized);

    const cardLinks = await evaluate(`[...document.getElementById('Frame').contentDocument.querySelectorAll('.unidade-card-link,.biblioteca-convite a[data-project-link]')].map(link=>({id:link.dataset.projectLink,target:link.target,href:link.href}))`);
    record('home-conecta-oito-recursos', cardLinks.length === 8 && cardLinks.every(link => link.target === '_blank' && link.href.startsWith(origin+'/mod/resource/view.php?id=')), {links: cardLinks});
    await evaluate(`(() => {const button=document.getElementById('Frame').contentDocument.querySelector('#abrir-menu-navegacao');button.focus({preventScroll:true});button.click();})()`, true);
    await delay(100);
    const menu = await evaluate(`(() => {const doc=document.getElementById('Frame').contentDocument;return {open:doc.querySelector('#abrir-menu-navegacao').getAttribute('aria-expanded'),focus:doc.activeElement.id,links:[...doc.querySelectorAll('#menu-navegacao-lateral a[data-project-link]')].map(link=>({id:link.dataset.projectLink,target:link.target}))}})()`);
    record('menu-incorporado-acessivel', menu.open === 'true' && menu.focus === 'fechar-menu-navegacao', menu);
    record('menu-nao-substitui-home-no-frame', menu.links.length === 8 && menu.links.every(link => ['_blank','_top','_parent'].includes(link.target)), {links: menu.links});
    await evaluate(`document.getElementById('Frame').contentDocument.querySelector('#fechar-menu-navegacao').click()`, true);
    const closed = await settle();
    record('menu-fechado-nao-altera-altura', Math.abs(closed.frameHeight - resized.frameHeight) <= 4, closed);
    await viewport(390, 844);
    await send('Page.navigate', {url: `${origin}/course/view.php?id=1&mobile-initial=1`});
    await waitFor(`document.getElementById('Frame')?.contentDocument?.querySelector('[data-view="home"]') && document.getElementById('Frame').contentDocument.querySelector('#app')?.getAttribute('aria-busy')==='false'`, 'Home mobile iniciada com altura zero');
    await evaluate(`(async () => {const doc=document.getElementById('Frame').contentDocument;await doc.fonts.ready;for(const image of doc.images)image.loading='eager';await Promise.all([...doc.images].map(image=>image.decode().catch(()=>{})));})()`);
    const mobileInitial = await settle();
    record('mobile-inicial-altura-zero', mobileInitial.frameHeight >= mobileInitial.footerBottom - 2 && mobileInitial.frameHeight - mobileInitial.naturalHeight <= 4 && !mobileInitial.horizontalOverflow, mobileInitial);
    const initialTargets = new Set((await send('Target.getTargets', {}, false)).targetInfos.map(target => target.targetId));
    await evaluate(`(() => {const doc=document.getElementById('Frame').contentDocument;doc.querySelector('#abrir-menu-navegacao').click();doc.querySelector('#menu-navegacao-lateral a[data-project-link="introducao"]').click();})()`, true);
    await delay(600);
    const afterTargets = (await send('Target.getTargets', {}, false)).targetInfos;
    const popup = afterTargets.find(target => !initialTargets.has(target.targetId) && target.url.startsWith(origin+'/mod/resource/view.php?id=102'));
    const topUrl = await evaluate('location.href');
    const homePreserved = topUrl.startsWith(origin+'/course/') && await evaluate(`Boolean(document.getElementById('Frame')?.contentDocument?.querySelector('[data-view="home"]'))`);
    record('clique-menu-abre-recurso-fora-do-frame', Boolean(popup) && homePreserved || topUrl.startsWith(origin+'/mod/resource/view.php?id=102'), {popup: popup?.url || null, topUrl, homePreserved});
    if (popup) await send('Target.closeTarget', {targetId: popup.targetId}, false);
    record('execucao-sem-erros-locais', errors.length === 0, {errors});
    await writeFile(path.join(qa, 'iframe-report.json'), JSON.stringify({fixture: 'Snippet externo do PDF, mesma origem, redirecionamento Abrir, prefixo pluginfile.php', baseline, tests: reports}, null, 2)+'\n');
    if (reports.some(report => !report.passed) && !baseline) process.exitCode = 1;
} finally {
    if (socket?.readyState === WebSocket.OPEN) { await send('Browser.close', {}, false).catch(() => {}); socket.close(); }
    for (const {reject,timer} of pending.values()) {clearTimeout(timer);reject(new Error('Navegador encerrado'));}
    if (browser.exitCode === null) browser.kill();
    server.closeAllConnections(); await new Promise(resolve=>server.close(resolve));
    if (path.dirname(path.resolve(profile)) === path.resolve(tmpdir()) && path.basename(profile).startsWith('pics-iframe-smoke-')) await rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200}).catch(()=>{});
}
