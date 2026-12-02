// Exporta o DOM real dos slides com as fontes e os estilos locais, sem dependências npm.
// Node >= 22 e Chrome/Edge; BROWSER_BIN pode indicar outro executável Chromium.
import {spawn} from 'node:child_process';
import {createServer} from 'node:http';
import {mkdtemp, readFile, writeFile, mkdir, access, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {setTimeout as delay} from 'node:timers/promises';
import {slideDecks, slidePdfUrl} from '../assets/js/data/slide-decks.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const coverStyles = await readFile(new URL('./slide-pdf.css', import.meta.url), 'utf8');
const candidates = [process.env.BROWSER_BIN,
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/usr/bin/chromium', '/usr/bin/google-chrome',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean);
let executable;
for (const candidate of candidates) {
    try { await access(candidate); executable = candidate; break; } catch { /* Próximo candidato. */ }
}
if (!executable) throw new Error('Chrome/Edge não encontrado. Defina BROWSER_BIN.');

const types = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png',
    '.webp': 'image/webp', '.jpg': 'image/jpeg', '.pdf': 'application/pdf'};
const server = createServer(async (request, response) => {
    try {
        const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
        const file = path.resolve(root, `.${pathname === '/' ? '/index.html' : pathname}`);
        const relative = path.relative(root, file);
        if (relative.startsWith('..') || path.isAbsolute(relative)) throw new Error('Caminho inválido');
        const data = await readFile(file);
        response.writeHead(200, {'content-type': types[path.extname(file)] || 'application/octet-stream'});
        response.end(data);
    } catch { response.writeHead(404); response.end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
const profile = await mkdtemp(path.join(tmpdir(), 'pics-slide-export-'));
const browser = spawn(executable, ['--headless=new', '--disable-gpu', '--no-first-run',
    '--no-default-browser-check', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'],
{windowsHide: true, stdio: 'ignore'});
let socket;
const pending = new Map();
let sequence = 0;
function send(method, params = {}, sessionId) {
    const id = ++sequence;
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => { pending.delete(id); reject(new Error(`Tempo esgotado: ${method}`)); }, 30000);
        pending.set(id, {resolve, reject, timer});
        socket.send(JSON.stringify({id, method, params, ...(sessionId ? {sessionId} : {})}));
    });
}

try {
    let endpoint;
    for (let attempt = 0; attempt < 100; attempt++) {
        try {
            const [port, pathname] = (await readFile(path.join(profile, 'DevToolsActivePort'), 'utf8')).trim().split('\n');
            endpoint = `ws://127.0.0.1:${port}${pathname.trim()}`;
            break;
        } catch { await delay(100); }
    }
    if (!endpoint) throw new Error('Não foi possível iniciar o navegador de exportação.');
    socket = new WebSocket(endpoint);
    socket.addEventListener('message', event => {
        const message = JSON.parse(event.data);
        const request = pending.get(message.id);
        if (!request) return;
        clearTimeout(request.timer);
        pending.delete(message.id);
        if (message.error) request.reject(new Error(message.error.message));
        else request.resolve(message.result);
    });
    await new Promise((resolve, reject) => {
        socket.addEventListener('open', resolve, {once: true});
        socket.addEventListener('error', reject, {once: true});
    });

    for (const deck of Object.values(slideDecks)) {
        const {targetId} = await send('Target.createTarget', {url: 'about:blank'});
        const {sessionId} = await send('Target.attachToTarget', {targetId, flatten: true});
        const cdp = (method, params) => send(method, params, sessionId);
        const evaluate = async expression => {
            const result = await cdp('Runtime.evaluate', {expression, awaitPromise: true, returnByValue: true});
            if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
            return result.result.value;
        };
        // A navegação e a avaliação não dependem da assinatura dos eventos de Page.
        await cdp('Emulation.setDeviceMetricsOverride', {width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false});
        await cdp('Emulation.setEmulatedMedia', {media: 'screen'});
        await cdp('Page.navigate', {url: `${origin}/projects/${deck.unit}/index.html#/unidade/${deck.unit}/pagina/${deck.page}`});
        let ready = false;
        for (let attempt = 0; attempt < 100; attempt++) {
            ready = await evaluate(`Boolean(document.querySelector(${JSON.stringify(deck.selector)})?.dataset.enhanced === 'true' && document.querySelector('#pagina-conteudo')?.dataset.contentEnhanced === 'true' && document.querySelector('#route-stylesheet')?.sheet)`);
            if (ready) break;
            await delay(100);
        }
        if (!ready) throw new Error(`Apresentação não carregou: ${deck.title}`);
        const layout = await evaluate(`(async () => {
            const slider = document.querySelector(${JSON.stringify(deck.selector)});
            const article = slider.closest('#pagina-conteudo');
            const route = article.closest('[data-unit]');
            const slides = [...slider.querySelectorAll('[data-content-slide]')];
            if (slides.length !== ${deck.pages}) throw new Error('Quantidade de slides divergente');
            await document.fonts.ready;
            // Fixar valores computados preserva a tipografia em vw e as dimensões da tela no PDF.
            const copyAppearance = (source, target) => {
                const computed = getComputedStyle(source);
                for (const property of computed) target.style.setProperty(property, computed.getPropertyValue(property));
                [...source.children].forEach((child, index) => copyAppearance(child, target.children[index]));
            };
            const pages = [];
            const sizes = [];
            const viewport = slider.querySelector('.pics-policy-slider__viewport');
            const firstBounds = viewport.getBoundingClientRect();
            const coverSize = {width: Math.ceil(firstBounds.width),
                height: Math.max(Math.ceil(firstBounds.height), Math.ceil(firstBounds.width * 9 / 16))};
            const cover = document.createElement('section');
            cover.className = 'pdf-page pdf-cover';
            cover.style.cssText = 'width:' + coverSize.width + 'px!important;height:' + coverSize.height + 'px!important;margin:0!important;page:slide0';
            const background = getComputedStyle(viewport).backgroundImage !== 'none' ? viewport : slides[0];
            const appearance = getComputedStyle(background);
            for (const property of ['background-image', 'background-size', 'background-position', 'background-repeat']) {
                cover.style.setProperty(property, appearance.getPropertyValue(property));
            }
            const unit = document.createElement('header');
            unit.className = 'pdf-cover__unit';
            unit.textContent = document.querySelector('#banner-conteudo-titulo-unidade').textContent.trim();
            const body = document.createElement('div');
            body.className = 'pdf-cover__body';
            const title = document.createElement('h1');
            title.className = 'pdf-cover__title';
            title.textContent = ${JSON.stringify(deck.title)};
            body.append(title);
            const footer = document.createElement('footer');
            footer.className = 'pdf-cover__footer';
            footer.textContent = 'Práticas Integrativas e Complementares em Saúde · PICS';
            cover.append(unit, body, footer);
            pages.push(cover);
            sizes.push(coverSize);
            for (let index = 0; index < slides.length; index++) {
                slider.querySelector('[data-slide-to="' + index + '"]').click();
                const slide = slides[index];
                await Promise.all([...slide.querySelectorAll('img')].map(async img => {
                    img.loading = 'eager';
                    await img.decode();
                }));
                const clone = viewport.cloneNode(true);
                copyAppearance(viewport, clone);
                [...clone.querySelectorAll('[data-content-slide]')].forEach((item, position) => {
                    if (position !== index) item.remove();
                });
                const bounds = viewport.getBoundingClientRect();
                const width = Math.ceil(bounds.width);
                const height = Math.ceil(bounds.height);
                const page = slider.cloneNode(false);
                page.classList.add('pdf-page');
                page.style.cssText = 'width:' + width + 'px!important;height:' + height + 'px!important;margin:0!important;padding:0!important;border:0!important;page:slide' + (index + 1);
                page.append(clone);
                pages.push(page);
                sizes.push({width, height});
            }
            const exportedArticle = article.cloneNode(false);
            exportedArticle.append(...pages);
            const exportedRoute = route.cloneNode(false);
            exportedRoute.append(exportedArticle);
            document.body.replaceChildren(exportedRoute);
            document.title = ${JSON.stringify(deck.title)};
            const style = document.createElement('style');
            style.textContent = 'html,body{margin:0!important;padding:0!important;min-width:0!important;min-height:0!important;background:#fff!important}' +
                '.route-view{margin:0!important;padding:0!important;animation:none!important;transform:none!important;opacity:1!important}' +
                '[data-unit] #pagina-conteudo{width:' + sizes[0].width + 'px!important;max-width:none!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;overflow:visible!important}' +
                '#pagina-conteudo::before,#pagina-conteudo::after{display:none!important}' +
                '.pdf-page{break-inside:avoid;break-after:page;overflow:hidden;print-color-adjust:exact;-webkit-print-color-adjust:exact}' +
                '.pdf-page:last-child{break-after:auto}' +
                sizes.map((size,index) => '@page slide' + index + '{size:' + size.width + 'px ' + size.height + 'px;margin:0}').join('') +
                ${JSON.stringify(coverStyles)};
            document.head.append(style);
            window.scrollTo({top:0,left:0,behavior:'instant'});
            await document.fonts.ready;
            const coverBounds = cover.getBoundingClientRect();
            for (const element of [unit, body, title, footer]) {
                const bounds = element.getBoundingClientRect();
                if (bounds.left < coverBounds.left || bounds.right > coverBounds.right ||
                    bounds.top < coverBounds.top || bounds.bottom > coverBounds.bottom) {
                    throw new Error('Conteúdo da capa ultrapassa a página');
                }
            }
            return sizes;
        })()`);
        const {data} = await cdp('Page.printToPDF', {printBackground: true, displayHeaderFooter: false,
            preferCSSPageSize: true, marginTop: 0, marginRight: 0, marginBottom: 0, marginLeft: 0,
            generateTaggedPDF: true});
        const pdf = Buffer.from(data, 'base64');
        if (process.env.SLIDE_PREVIEW_DIR) {
            const previewDirectory = path.resolve(process.env.SLIDE_PREVIEW_DIR);
            await mkdir(previewDirectory, {recursive: true});
            await writeFile(path.join(previewDirectory, deck.file), pdf);
            const bounds = await evaluate(`({height:document.body.scrollHeight})`);
            const screenshot = await cdp('Page.captureScreenshot', {format: 'png', captureBeyondViewport: true,
                clip: {x: 0, y: 0, width: layout[0].width, height: bounds.height, scale: 1}});
            await writeFile(path.join(previewDirectory, deck.file.replace('.pdf', '.png')), Buffer.from(screenshot.data, 'base64'));
            const coverScreenshot = await cdp('Page.captureScreenshot', {format: 'png', captureBeyondViewport: true,
                clip: {x: 0, y: 0, width: layout[0].width, height: layout[0].height, scale: 1}});
            await writeFile(path.join(previewDirectory, deck.file.replace('.pdf', '-cover.png')), Buffer.from(coverScreenshot.data, 'base64'));
            const pageRegions = await evaluate(`Array.from(document.querySelectorAll('.pdf-page')).slice(1).map(page => {
                const bounds = page.getBoundingClientRect();
                return {x: bounds.x + scrollX, y: bounds.y + scrollY, width: bounds.width, height: bounds.height, scale: 1};
            })`);
            for (const [index, clip] of pageRegions.entries()) {
                const screenshot = await cdp('Page.captureScreenshot', {format: 'png', captureBeyondViewport: true, clip});
                await writeFile(path.join(previewDirectory, deck.file.replace('.pdf', `-slide-${index + 1}.png`)), Buffer.from(screenshot.data, 'base64'));
            }
        }
        const actualPages = [...pdf.toString('latin1').matchAll(/\/Type\s*\/Page\b/g)].length;
        if (actualPages !== deck.pages + 1) throw new Error(`${deck.file}: ${actualPages} páginas; esperado: ${deck.pages + 1} (capa e slides)`);
        const destination = path.join(root, slidePdfUrl(deck));
        await mkdir(path.dirname(destination), {recursive: true});
        await writeFile(destination, pdf);
        console.log(`${deck.file}: ${actualPages} páginas (${layout.map(size => `${size.width}×${size.height}`).join(', ')}), ${Math.round(pdf.length / 1024)} KB`);
        if (process.env.SLIDE_PREVIEW_DIR) {
            // Conferência opcional do botão e do download nativo em desktop e celular.
            const downloadDirectory = path.join(profile, 'downloads');
            await mkdir(downloadDirectory, {recursive: true});
            await send('Browser.setDownloadBehavior', {behavior: 'allow', downloadPath: downloadDirectory});
            await cdp('Page.reload', {ignoreCache: true});
            for (const width of [1440, 390]) {
                await cdp('Emulation.setDeviceMetricsOverride', {width, height: 900, deviceScaleFactor: 1, mobile: false});
                let loaded = false;
                for (let attempt = 0; attempt < 100; attempt++) {
                    loaded = await evaluate(`Boolean(document.querySelector(${JSON.stringify(deck.selector)})?.querySelector('.pics-slide-download__button'))`);
                    if (loaded) break;
                    await delay(100);
                }
                if (!loaded) throw new Error('Botão de download não encontrado');
                await delay(250);
                const region = await evaluate(`(async () => {
                    await document.fonts.ready;
                    const slider = document.querySelector(${JSON.stringify(deck.selector)});
                    const link = slider.querySelector('.pics-slide-download__button');
                    const controls = slider.querySelector('.pics-policy-slider__controls');
                    link.focus({preventScroll:true});
                    const bounds = link.getBoundingClientRect();
                    if (bounds.left < 0 || bounds.right > innerWidth || bounds.top < controls.getBoundingClientRect().bottom) throw new Error('Botão fora do layout');
                    if (link.download !== ${JSON.stringify(deck.file)}) throw new Error('Arquivo incorreto no botão');
                    const box = slider.getBoundingClientRect();
                    return {x:box.x+scrollX,y:box.y+scrollY,width:box.width,height:box.height,scale:1};
                })()`);
                const screenshot = await cdp('Page.captureScreenshot', {format:'png', captureBeyondViewport:true, clip:region});
                await writeFile(path.resolve(process.env.SLIDE_PREVIEW_DIR, deck.file.replace('.pdf', `-button-${width}.png`)), Buffer.from(screenshot.data, 'base64'));
            }
            await evaluate(`document.querySelector(${JSON.stringify(deck.selector)}).querySelector('.pics-slide-download__button').click()`);
            let downloaded;
            for (let attempt = 0; attempt < 100; attempt++) {
                try { downloaded = await readFile(path.join(downloadDirectory, deck.file)); break; }
                catch { await delay(100); }
            }
            if (!downloaded?.equals(pdf)) throw new Error('Download não corresponde ao PDF publicado');
            console.log(`${deck.file}: botão responsivo e download conferidos`);
        }
        await send('Target.closeTarget', {targetId});
    }
} finally {
    if (socket?.readyState === WebSocket.OPEN) {
        await send('Browser.close').catch(() => {});
        socket.close();
    }
    for (const {reject, timer} of pending.values()) { clearTimeout(timer); reject(new Error('Navegador encerrado')); }
    if (browser.exitCode === null) browser.kill();
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
    // Apenas o perfil temporário criado nesta execução é removido.
    if (path.dirname(profile) === tmpdir() && path.basename(profile).startsWith('pics-slide-export-')) {
        await rm(profile, {recursive: true, force: true, maxRetries: 5, retryDelay: 200}).catch(() => {});
    }
}
