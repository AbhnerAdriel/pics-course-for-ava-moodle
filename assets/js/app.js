import {course} from './data/catalog.js';
import {HashRouter, unitPath, resolveProjectRoute} from './core/router.js';
import {ProgressStore} from './core/store.js';
import {RouteStyleManager} from './core/style-manager.js';
import {MoodleBridge} from './services/moodle-bridge.js';
import {bindConfiguredLinks, bindBackToTop} from './views/unit-view.js';
import {bindNavigationDrawer} from './components/navigation-drawer.js';
import {bindPageInteractions} from './components/interactions.js';
import {enhanceUnitContent} from './components/unit-content.js';
import {bindProjectLinks, projectLinkAttributes} from './core/project-links.js';
import {initializeFrameContext} from './core/frame-context.js';

/** Cada entrada fornece apenas sua própria tela, conteúdo e interações. */
export function startProject({id, unit = null, renderView, bindView = () => () => {},
    bindTools = () => () => {}, takeDestination = () => null}) {
    initializeFrameContext(document);
    const app = document.querySelector('#app');
    const liveRegion = document.querySelector('#app-live-region');
    const styleManager = new RouteStyleManager(document.querySelector('#route-stylesheet'));
    const progressStore = new ProgressStore();
    const moodleBridge = new MoodleBridge();
    let cleanupView = [];
    let renderSequence = 0;
    let routeScrollFrame = 0;
    let routeScrollCleanupFrame = 0;

    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const skipButton = document.querySelector('#skip-to-content');
    const skip = () => {
        const target = document.querySelector('#conteudo-principal');
        if (target) { target.focus({preventScroll: true}); target.scrollIntoView({block: 'start'}); }
    };
    skipButton?.addEventListener('click', skip);

    function cancelRouteScroll() {
        cancelAnimationFrame(routeScrollFrame);
        cancelAnimationFrame(routeScrollCleanupFrame);
        routeScrollFrame = routeScrollCleanupFrame = 0;
        document.documentElement.classList.remove('is-route-scroll-reset');
    }

    function cleanup() {
        cancelRouteScroll();
        cleanupView.forEach(fn => {
            try { fn(); } catch (error) { console.warn(error); }
        });
        cleanupView = [];
    }

    function scheduleRouteScroll(target, sequence) {
        cancelRouteScroll();
        const applyScroll = () => {
            if (sequence !== renderSequence || (target && !target.isConnected)) return false;
            document.documentElement.classList.add('is-route-scroll-reset');
            let top = 0;
            for (let element = target; element; element = element.offsetParent) top += element.offsetTop;
            window.scrollTo({top: Math.max(0, top), left: 0, behavior: 'auto'});
            return true;
        };
        applyScroll();
        routeScrollFrame = requestAnimationFrame(() => {
            routeScrollFrame = requestAnimationFrame(() => {
                routeScrollFrame = 0;
                if (!applyScroll()) return;
                routeScrollCleanupFrame = requestAnimationFrame(() => {
                    document.documentElement.classList.remove('is-route-scroll-reset');
                    routeScrollCleanupFrame = 0;
                });
            });
        });
    }

    function announce(message) {
        liveRegion.textContent = '';
        requestAnimationFrame(() => { liveRegion.textContent = message; });
    }

    function bindCommon() {
        enhanceUnitContent(document);
        cleanupView.push(bindProjectLinks(document));
        cleanupView.push(bindNavigationDrawer(document));
        cleanupView.push(bindPageInteractions(document));
        cleanupView.push(bindConfiguredLinks(document));
        cleanupView.push(bindBackToTop(document));
        cleanupView.push(bindTools(document));
        const cleanupVideo = window.PICSVideo?.init?.(document);
        if (typeof cleanupVideo === 'function') cleanupView.push(cleanupVideo);
    }

    async function render(incomingRoute) {
        const route = resolveProjectRoute(incomingRoute, {id, unit});
        const sequence = ++renderSequence;
        cleanup();
        app.setAttribute('aria-busy', 'true');
        try {
            if (route.name === 'not-found') {
                await styleManager.use(unit ? 'unit' : 'home');
                if (sequence !== renderSequence) return;
                app.innerHTML = `<main class="app-status"><section class="app-status-card"><h1>Página não encontrada</h1>
                    <p>Este endereço não corresponde a uma página deste recurso.</p>
                    <a ${projectLinkAttributes(id)}>Voltar ao início deste recurso</a></section></main>`;
                app.setAttribute('aria-busy', 'false');
                cleanupView.push(bindProjectLinks(document));
                document.title = `Página não encontrada | ${course.shortTitle}`;
                announce('Página não encontrada.');
                return;
            }

            if (unit) {
                const page = Math.min(route.page, unit.pages.length);
                if (page !== route.page) {
                    router.navigate(unitPath(unit.slug, page), {replace: true});
                    return;
                }
                await styleManager.use('unit');
                if (sequence !== renderSequence) return;
                const pageData = unit.pages[page - 1];
                document.title = `${pageData.title} | ${unit.title} | ${course.shortTitle}`;
                app.innerHTML = renderView({course, unit, page});
                app.setAttribute('aria-busy', 'false');
                const unitProgress = progressStore.visit(unit.slug, page, unit.pages.length);
                moodleBridge.progressChanged({courseId: course.id, projectId: id, unitSlug: unit.slug,
                    page, totalPages: unit.pages.length, ...unitProgress});
                bindCommon();
                const destination = takeDestination(document);
                const isFirstPage = page === 1;
                const target = isFirstPage ? null : destination || document.querySelector('.progresso-paginas-faixa');
                const heading = isFirstPage ? document.querySelector('#banner-conteudo-titulo')
                    : destination || document.querySelector('#pagina-conteudo h1, #pagina-conteudo h2, #pagina-conteudo h3');
                if (heading) { heading.tabIndex = -1; heading.focus({preventScroll: true}); }
                scheduleRouteScroll(target, sequence);
                announce(`${pageData.title}. Página ${page} de ${unit.pages.length}.`);
                return;
            }

            await styleManager.use('home');
            if (sequence !== renderSequence) return;
            document.title = id === 'biblioteca' ? `Biblioteca Digital do Módulo | ${course.shortTitle}` : course.shortTitle;
            app.innerHTML = renderView({course});
            app.setAttribute('aria-busy', 'false');
            bindCommon();
            cleanupView.push(bindView(document));
            document.querySelector('#conteudo-principal')?.focus({preventScroll: true});
            scheduleRouteScroll(null, sequence);
            announce(id === 'biblioteca' ? 'Biblioteca Digital do Módulo carregada.' : 'Página principal do módulo carregada.');
        } catch (error) {
            console.error(error);
            app.setAttribute('aria-busy', 'false');
            app.innerHTML = `<main class="app-status"><section class="app-status-card"><h1>Não foi possível carregar o conteúdo</h1>
                <p>Atualize a página. Caso o problema continue, comunique a equipe responsável pelo curso.</p></section></main>`;
            announce('Ocorreu um erro ao carregar o conteúdo.');
        }
    }

    const router = new HashRouter(render);
    router.start();
    return () => {
        ++renderSequence;
        router.stop();
        cleanup();
        skipButton?.removeEventListener('click', skip);
    };
}
