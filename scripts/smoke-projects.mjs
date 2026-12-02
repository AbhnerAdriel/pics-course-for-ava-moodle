// Node >= 22 + Chrome/Edge. Runs against each isolated package and the source
// preview, with native CDP and no npm/browser-testing dependencies.
import {spawn} from 'node:child_process';
import {createServer} from 'node:http';
import {access, mkdtemp, mkdir, readFile, rm, stat, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {setTimeout as delay} from 'node:timers/promises';
import {projectIds, packageName} from './build-projects.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const qa = path.join(root, 'dist/qa');
const sourceOnly = process.argv.includes('--source');
const selected = process.argv.includes('--project') ? process.argv[process.argv.indexOf('--project') + 1] : null;
if (process.argv.includes('--project') && !projectIds.includes(selected)) throw new Error('Use --project com um identificador de projeto válido.');
const candidates = [process.env.BROWSER_BIN,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/usr/bin/chromium', '/usr/bin/google-chrome',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean);
let executable;
for (const candidate of candidates) {
    try { await access(candidate); executable = candidate; break; } catch { /* Next candidate. */ }
}
if (!executable) throw new Error('Chrome/Edge não encontrado. Defina BROWSER_BIN.');
const profile = await mkdtemp(path.join(tmpdir(), 'pics-project-smoke-'));
const browser = spawn(executable, ['--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage', '--no-first-run',
    '--no-default-browser-check', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'],
{windowsHide: true, stdio: 'ignore'});
const pending = new Map();
const listeners = new Map();
let sequence = 0;
let socket;
function send(method, params = {}, sessionId) {
    const id = ++sequence;
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => { pending.delete(id); reject(new Error(`Tempo esgotado: ${method}`)); }, 20000);
        pending.set(id, {resolve, reject, timer});
        socket.send(JSON.stringify({id, method, params, ...(sessionId ? {sessionId} : {})}));
    });
}
const types = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.pdf': 'application/pdf'};

async function startServer(directory) {
    const servedRoot = path.resolve(directory);
    const server = createServer(async (request, response) => {
        try {
            const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
            if (pathname === '/favicon.ico') { response.writeHead(204); response.end(); return; }
            const file = path.resolve(servedRoot, `.${pathname === '/' ? '/index.html' : pathname}`);
            const relative = path.relative(servedRoot, file);
            if (relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) throw new Error('Caminho inválido');
            const info = await stat(file);
            if (!info.isFile()) throw new Error('Arquivo ausente');
            response.writeHead(200, {'content-type': types[path.extname(file)] || 'application/octet-stream',
                'content-length': info.size, 'cache-control': 'no-store'});
            response.end(request.method === 'HEAD' ? undefined : await readFile(file));
        } catch { response.writeHead(404); response.end(); }
    });
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    return {origin: `http://127.0.0.1:${server.address().port}`,
        close: async () => { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); }};
}

function ensure(condition, message) { if (!condition) throw new Error(message); }

async function tabFor(origin) {
    const {targetId} = await send('Target.createTarget', {url: 'about:blank'});
    const {sessionId} = await send('Target.attachToTarget', {targetId, flatten: true});
    const cdp = (method, params) => send(method, params, sessionId);
    const errors = [];
    const requests = new Map();
    listeners.set(sessionId, message => {
        const params = message.params;
        if (message.method === 'Network.requestWillBeSent') requests.set(params.requestId, params.request.url);
        if (message.method === 'Network.responseReceived' && params.response.url.startsWith(origin) && params.response.status >= 400) {
            errors.push(`HTTP ${params.response.status}: ${params.response.url}`);
        }
        if (message.method === 'Network.loadingFailed' && !params.canceled && requests.get(params.requestId)?.startsWith(origin)) {
            errors.push(`Falha de rede: ${requests.get(params.requestId)} (${params.errorText})`);
        }
        if (message.method === 'Runtime.exceptionThrown') {
            const detail = params.exceptionDetails;
            const urls = [detail.url, ...(detail.stackTrace?.callFrames || []).map(frame => frame.url)].filter(Boolean);
            if (!urls.length || urls.some(url => url.startsWith(origin))) errors.push(detail.exception?.description || detail.text);
        }
        if (message.method === 'Fetch.requestPaused') {
            const url = params.request.url;
            // Video players and external sites do not need network availability
            // to verify that a local course package can render independently.
            const method = url.startsWith(origin) || /^(?:data:|blob:|about:)/.test(url)
                ? 'Fetch.continueRequest' : 'Fetch.failRequest';
            cdp(method, {requestId: params.requestId, ...(method === 'Fetch.failRequest' ? {errorReason: 'Aborted'} : {})}).catch(() => {});
        }
    });
    await cdp('Runtime.enable');
    await cdp('Network.enable');
    await cdp('Fetch.enable', {patterns: [{urlPattern: '*', requestStage: 'Request'}]});
    await cdp('Emulation.setEmulatedMedia', {media: 'screen', features: [{name: 'prefers-reduced-motion', value: 'reduce'}]});
    const evaluate = async expression => {
        const result = await cdp('Runtime.evaluate', {expression, awaitPromise: true, returnByValue: true})
            .catch(error => { throw new Error(`${error.message}; avaliação: ${expression.slice(0,150)}`); });
        if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
        return result.result.value;
    };
    const waitFor = async (expression, description) => {
        for (let attempt = 0; attempt < 150; attempt++) {
            if (await evaluate(expression)) return;
            await delay(60);
        }
        throw new Error(`Não carregou: ${description}; ${JSON.stringify(await evaluate('({url:location.href,view:document.querySelector("[data-view]")?.dataset,busy:document.querySelector("#app")?.getAttribute("aria-busy"),text:document.body.innerText.slice(0,150)})'))}`);
    };
    const viewport = async mobile => cdp('Emulation.setDeviceMetricsOverride',
        {width: mobile ? 390 : 1440, height: mobile ? 844 : 1000, deviceScaleFactor: 1, mobile});
    const loaded = async (view, unit, page) => waitFor(`Boolean(document.querySelector('#app')?.getAttribute('aria-busy') === 'false' &&
        document.querySelector('[data-view="${view}"]')${unit ? `?.dataset.unit === ${JSON.stringify(unit)} && document.querySelector('[data-view]')?.dataset.page === ${JSON.stringify(String(page))}` : ''})`, `${view} ${unit || ''} ${page || ''}`);
    const imagesReady = async () => {
        const result = await evaluate(`(async () => {
            await document.fonts.ready;
            const flipbooks = [...document.querySelectorAll('pics-flipbook')];
            const images = [...document.images];
            for (const image of images) image.loading = 'eager';
            await Promise.race([Promise.all(images.map(image => image.decode().catch(() => {}))),
                new Promise(resolve => setTimeout(resolve,6000))]);
            return {broken:images.filter(image => !image.complete || !image.naturalWidth).map(image => image.currentSrc || image.src),
                overflow:document.documentElement.scrollWidth > innerWidth + 2, flipbooks:flipbooks.length};
        })()`);
        ensure(!result.broken.length, `Imagens ausentes: ${result.broken.join(', ')}`);
        if (result.flipbooks) {
            await waitFor(`Array.from(document.querySelectorAll('pics-flipbook')).every(book => book.pages?.length === 7 && book.querySelector('img'))`, 'manifesto e sete páginas do flipbook');
            const broken = await evaluate(`(async () => {
                const images = [...document.querySelectorAll('pics-flipbook img')];
                for (const image of images) image.loading = 'eager';
                await Promise.race([Promise.all(images.map(image => image.decode().catch(() => {}))),
                    new Promise(resolve => setTimeout(resolve,6000))]);
                return images.filter(image => !image.complete || !image.naturalWidth).map(image => image.src);
            })()`);
            ensure(!broken.length, `Imagens do flipbook ausentes: ${broken.join(', ')}`);
        }
        ensure(!errors.length, errors.join('\n'));
        return result;
    };
    const click = async selector => {
        await waitFor(`!document.documentElement.classList.contains('is-route-scroll-reset')`, 'reposicionamento da leitura');
        const point = await evaluate(`(async () => {
            const element = document.querySelector(${JSON.stringify(selector)});
            if (!element) throw new Error('Elemento ausente: ' + ${JSON.stringify(selector)});
            element.scrollIntoView({block:'center',behavior:'instant'});
            await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
            const bounds = element.getBoundingClientRect();
            const x = bounds.left+bounds.width/2;
            const y = bounds.top+bounds.height/2;
            const hit = document.elementFromPoint(x,y);
            if (!element.contains(hit)) throw new Error('Clique interceptado por ' + hit?.outerHTML.slice(0,180) + ' em ' + x + ',' + y);
            return {x,y};
        })()`);
        await cdp('Input.dispatchMouseEvent', {type: 'mouseMoved', ...point});
        await cdp('Input.dispatchMouseEvent', {type: 'mousePressed', button: 'left', clickCount: 1, ...point});
        await cdp('Input.dispatchMouseEvent', {type: 'mouseReleased', button: 'left', clickCount: 1, ...point});
    };
    return {cdp, evaluate, waitFor, loaded, viewport, imagesReady, click, errors,
        close: async () => { listeners.delete(sessionId); await send('Target.closeTarget', {targetId}); }};
}

async function checkUnavailableLinks(tab) {
    const failures = await tab.evaluate(`(async () => {
        const {connections} = await import(new URL('./course-connections.js',document.baseURI));
        const current = document.documentElement.dataset.project;
        return [...document.querySelectorAll('[data-project-link]')].filter(link =>
            link.dataset.projectLink !== current && !connections[link.dataset.projectLink] &&
            (link.hasAttribute('href') || link.getAttribute('aria-disabled') !== 'true'))
            .map(link => link.outerHTML.slice(0,200));
    })()`);
    ensure(!failures.length, `Conexões ausentes continuam ativas: ${failures.join('\n')}`);
}

async function screenshots(tab, id) {
    for (const mobile of [false, true]) {
        await tab.viewport(mobile);
        await tab.imagesReady();
        await tab.evaluate(`window.scrollTo({top:0,left:0,behavior:'instant'})`);
        await delay(80);
        const screenshot = await tab.cdp('Page.captureScreenshot', {format: 'png', captureBeyondViewport: false});
        await writeFile(path.join(qa, `${id}-${mobile ? 'mobile' : 'desktop'}.png`), Buffer.from(screenshot.data, 'base64'));
        if (id !== 'home') {
            await tab.evaluate(`document.querySelector('.progresso-paginas-faixa').scrollIntoView({block:'start',behavior:'instant'})`);
            await delay(80);
            const content = await tab.cdp('Page.captureScreenshot', {format: 'png', captureBeyondViewport: false});
            await writeFile(path.join(qa, `${id}-conteudo-${mobile ? 'mobile' : 'desktop'}.png`), Buffer.from(content.data, 'base64'));
        }
    }
    await tab.viewport(false);
}

async function isolatedProject(id) {
    const server = await startServer(path.join(root, 'dist', packageName(id)));
    const tab = await tabFor(server.origin);
    try {
        await tab.viewport(false);
        await tab.cdp('Page.navigate', {url: `${server.origin}/index.html`});
        const unit = !['home', 'biblioteca'].includes(id);
        await tab.loaded(unit ? 'unit' : id === 'biblioteca' ? 'library' : 'home', unit ? id : null, 1);
        if (process.env.SMOKE_DEBUG) console.log(`${id}: página 1 carregada`);
        await tab.imagesReady();
        await checkUnavailableLinks(tab);
        if (id === 'home') await screenshots(tab, id);
        let pages = 1;
        if (unit) {
            pages = await tab.evaluate(`document.querySelectorAll('.paginacao-numero').length`);
            for (let page = 2; page <= pages; page++) {
                // Actual pointer interaction verifies href resolution with no
                // History API or source workspace available to this server.
                await tab.click(`.paginacao-numero:nth-child(${page})`);
                await tab.loaded('unit', id, page);
                if (process.env.SMOKE_DEBUG) console.log(`${id}: página ${page} carregada`);
                await tab.imagesReady();
                ensure(await tab.evaluate(`location.pathname === '/index.html'`), `${id}: paginação saiu do HTML principal`);
            }
            if (['unidade-1', 'unidade-3'].includes(id)) {
                await tab.click('.paginacao-numero:nth-child(1)');
                await tab.loaded('unit', id, 1);
                await tab.imagesReady();
                await screenshots(tab, id);
            }
        }
        if (id === 'biblioteca') {
            const libraryPages = await tab.evaluate(`document.querySelectorAll('.biblioteca-paginacao__numeros button').length || 1`);
            for (let page = 1; page <= libraryPages; page++) {
                if (page > 1) await tab.evaluate(`document.querySelector('.biblioteca-paginacao__numeros [data-library-page="${page}"]').click()`);
                await tab.imagesReady();
                await checkUnavailableLinks(tab);
                const downloads = await tab.evaluate(`(async () => {
                    const links = [...document.querySelectorAll('#biblioteca-resultados a[download]')];
                    return Promise.all(links.map(async link => ({url:link.href,status:(await fetch(link.href,{method:'HEAD'})).status})));
                })()`);
                ensure(downloads.every(item => item.status === 200), `Download ausente: ${JSON.stringify(downloads)}`);
            }
            await tab.evaluate(`(() => {
                const form = document.querySelector('.biblioteca-filtros');
                form.elements.unit.value = 'unidade-3';
                form.elements.type.value = 'pdf';
                form.dispatchEvent(new Event('change',{bubbles:true}));
            })()`);
            await tab.imagesReady();
            await checkUnavailableLinks(tab);
            ensure(await tab.evaluate(`document.querySelectorAll('#biblioteca-resultados .biblioteca-card').length > 0 &&
                [...document.querySelectorAll('#biblioteca-resultados .biblioteca-card__unidade')].every(label => label.textContent === 'Unidade 3') &&
                document.querySelectorAll('#biblioteca-resultados a[download]').length > 0`), 'Filtros da biblioteca não atualizaram os documentos');
        }
        ensure(!tab.errors.length, tab.errors.join('\n'));
        return {project: id, isolated: true, pages, status: 'passed'};
    } finally { await tab.close(); await server.close(); }
}

async function sourcePreview() {
    const server = await startServer(root);
    const tab = await tabFor(server.origin);
    try {
        await tab.viewport(false);
        await tab.cdp('Page.navigate', {url: `${server.origin}/projects/home/index.html?smoke=source`});
        await tab.loaded('home');
        await tab.imagesReady();
        const links = await tab.evaluate(`(async () => {
            const links = [...document.querySelectorAll('.unidade-card-link,.biblioteca-convite a[data-project-link]')];
            return Promise.all(links.map(async link => {
                const response = await fetch(link.href);
                const html = await response.text();
                return {id:link.dataset.projectLink,pathname:new URL(link.href).pathname,status:response.status,matching:html.includes('data-project="'+link.dataset.projectLink+'"')};
            }));
        })()`);
        ensure(links.length === 8 && links.every(link => link.status === 200 && link.matching && link.pathname.startsWith('/projects/')), `Home não conecta os oito HTMLs: ${JSON.stringify(links)}`);
        await tab.evaluate(`document.querySelector('.unidade-card-link[data-project-link="unidade-1"]').target = '_self'`);
        await tab.click('.unidade-card-link[data-project-link="unidade-1"]');
        await tab.loaded('unit', 'unidade-1', 1);
        ensure(await tab.evaluate(`location.pathname === '/projects/unidade-1/index.html'`), 'Card da Home não abriu o projeto independente');
        await tab.cdp('Page.navigate', {url: `${server.origin}/projects/unidade-1/index.html?smoke=source`});
        await tab.waitFor(`location.pathname === '/projects/unidade-1/index.html' && location.search === '?smoke=source'`, 'URL do projeto com query');
        await tab.loaded('unit', 'unidade-1', 1);
        await tab.click('.paginacao-numero:nth-child(2)');
        await tab.loaded('unit', 'unidade-1', 2);
        await tab.imagesReady();
        ensure(await tab.evaluate(`location.pathname === '/projects/unidade-1/index.html' && location.search === '?smoke=source'`), 'Base HTML perdeu pathname/query na paginação');
        for (const legacy of [{hash:'',view:'home',id:'home'}, {hash:'#/biblioteca',view:'library',id:'biblioteca'},
            {hash:'#/unidade/unidade-3/pagina/2',view:'unit',id:'unidade-3',page:2}]) {
            await tab.cdp('Page.navigate', {url: `${server.origin}/index.html?smoke=legacy${legacy.hash}`});
            await tab.loaded(legacy.view, legacy.page ? legacy.id : null, legacy.page);
            await tab.imagesReady();
            ensure(await tab.evaluate(`location.pathname === '/projects/${legacy.id}/index.html' && location.search === '?smoke=legacy'`), `Redirect legado incorreto: ${legacy.id}`);
        }
        ensure(!tab.errors.length, tab.errors.join('\n'));
        return {project:'source-preview',status:'passed',homeLinks:links.length,legacyRedirects:3};
    } finally { await tab.close(); await server.close(); }
}

const results = [];
try {
    let endpoint;
    for (let attempt = 0; attempt < 100; attempt++) {
        try {
            const [port, pathname] = (await readFile(path.join(profile, 'DevToolsActivePort'), 'utf8')).trim().split('\n');
            endpoint = `ws://127.0.0.1:${port}${pathname.trim()}`;
            break;
        } catch { await delay(100); }
    }
    if (!endpoint) throw new Error('Não foi possível iniciar o navegador headless.');
    socket = new WebSocket(endpoint);
    socket.addEventListener('message', event => {
        const message = JSON.parse(event.data);
        const request = pending.get(message.id);
        if (!request) { listeners.get(message.sessionId)?.(message); return; }
        clearTimeout(request.timer);
        pending.delete(message.id);
        if (message.error) request.reject(new Error(message.error.message));
        else request.resolve(message.result);
    });
    await new Promise((resolve, reject) => {
        socket.addEventListener('open', resolve, {once: true});
        socket.addEventListener('error', reject, {once: true});
    });
    await mkdir(qa, {recursive: true});
    const jobs = [...(sourceOnly ? [] : (selected ? [selected] : projectIds).map(id => [id, () => isolatedProject(id)])),
        ...(!selected || sourceOnly ? [['source-preview', sourcePreview]] : [])];
    for (const [id, run] of jobs) {
        try { const result = await run(); results.push(result); console.log(`${id}: OK${result.pages ? ` (${result.pages} páginas)` : ''}`); }
        catch (error) { results.push({project:id,status:'failed',error:error.message}); console.error(`${id}: ${error.message}`); }
    }
    await writeFile(path.join(qa, 'smoke-report.json'), `${JSON.stringify(results, null, 2)}\n`);
    if (results.some(result => result.status === 'failed')) process.exitCode = 1;
    else console.log(`Smoke concluído: ${results.length} cenários; imagens em dist/qa.`);
} finally {
    if (socket?.readyState === WebSocket.OPEN) { await send('Browser.close').catch(() => {}); socket.close(); }
    for (const {reject, timer} of pending.values()) { clearTimeout(timer); reject(new Error('Navegador encerrado')); }
    if (browser.exitCode === null) browser.kill();
    const temporaryRoot = path.resolve(tmpdir());
    if (path.dirname(path.resolve(profile)) === temporaryRoot && path.basename(profile).startsWith('pics-project-smoke-')) {
        await rm(profile, {recursive:true,force:true,maxRetries:5,retryDelay:200}).catch(() => {});
    }
}
