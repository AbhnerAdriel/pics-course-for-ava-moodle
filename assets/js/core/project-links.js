import {connections, projectIds} from '../../../course-connections.js';
import {toHash, unitPath} from './router.js';
import {isEmbedded} from './frame-context.js';

export {projectIds};

const escapeAttribute = value => String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[character]));

export function safeConnectionUrl(value) {
    if (typeof value !== 'string') return '';
    const url = value.trim();
    if (!url || url === '#' || /[\u0000-\u001f\u007f]/.test(url)) return '';
    try {
        const parsed = new URL(url, 'https://moodle.invalid/');
        return ['https:', 'http:'].includes(parsed.protocol) ? url : '';
    } catch { return ''; }
}

/** A base HTML aponta para os assets comuns; fragmentos devem manter o documento. */
export function localHash(path, location = globalThis.window?.location) {
    const hash = path.startsWith('#') ? path : toHash(path);
    return location ? `${location.pathname}${location.search}${hash}` : hash;
}

export function projectUrl(id, {
    page = 1,
    currentProject = globalThis.document?.documentElement?.dataset?.project || 'home',
    standalone = globalThis.document?.documentElement?.dataset?.standalone === 'true',
    config = connections,
    location = globalThis.window?.location,
} = {}) {
    if (!projectIds.includes(id)) return '';
    const isUnit = !['home', 'biblioteca'].includes(id);
    const hash = isUnit ? toHash(unitPath(id, page)) : '';
    if (id === currentProject) return localHash(hash || '#/', location);
    const configured = safeConnectionUrl(config[id]);
    if (configured) return `${configured.replace(/#.*$/, '')}${hash}`;
    if (standalone) return '';
    return `./projects/${id}/index.html${hash}`;
}

export function projectLinkAttributes(id, options = {}) {
    const url = projectUrl(id, options);
    return `data-project-link="${escapeAttribute(id)}" data-project-page="${Math.max(1, Number.parseInt(options.page, 10) || 1)}" ${url
        ? `href="${escapeAttribute(url)}"`
        : 'aria-disabled="true" tabindex="-1" title="Link ainda não configurado."'}`;
}

/** Reaplica conexões ao conteúdo e corrige âncoras quando existe um <base>. */
export function bindProjectLinks(root = document, options = {}) {
    const handlers = [];
    const currentProject = options.currentProject || root.documentElement?.dataset?.project
        || root.ownerDocument?.documentElement?.dataset?.project
        || globalThis.document?.documentElement?.dataset?.project || 'home';
    const embedded = options.embedded ?? isEmbedded();
    for (const link of root.querySelectorAll('[data-project-link]')) {
        const url = projectUrl(link.dataset.projectLink, {...options, page: link.dataset.projectPage});
        link.closest?.('.unidade-card')?.classList.toggle('is-connection-disabled', !url);
        if (url) {
            link.setAttribute('href', url);
            if (embedded && currentProject === 'home' && link.dataset.projectLink !== currentProject && !link.getAttribute('target')) {
                link.setAttribute('target', '_blank');
                link.setAttribute('rel', 'noopener noreferrer');
            }
            link.removeAttribute('aria-disabled');
            link.removeAttribute('tabindex');
            if (link.title === 'Link ainda não configurado.') link.removeAttribute('title');
        } else {
            link.removeAttribute('href');
            link.setAttribute('aria-disabled', 'true');
            link.setAttribute('tabindex', '-1');
            link.title = 'Link ainda não configurado.';
            const prevent = event => event.preventDefault();
            link.addEventListener('click', prevent);
            handlers.push(() => link.removeEventListener('click', prevent));
        }
    }
    for (const link of root.querySelectorAll('a[href^="#"]')) {
        const hash = link.getAttribute('href');
        if (!hash || hash === '#') continue;
        link.setAttribute('href', localHash(hash, options.location));
        if (hash.startsWith('#/')) continue;
        const onAnchor = event => {
            if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            let id;
            try { id = decodeURIComponent(hash.slice(1)); } catch { return; }
            const target = root.getElementById?.(id) || root.ownerDocument?.getElementById(id);
            if (!target) return;
            event.preventDefault();
            if (target.tabIndex < 0) target.tabIndex = -1;
            target.focus({preventScroll: true});
            target.scrollIntoView({
                block: 'start',
                behavior: globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ? 'auto' : 'smooth',
            });
        };
        link.addEventListener('click', onAnchor);
        handlers.push(() => link.removeEventListener('click', onAnchor));
    }
    return () => handlers.forEach(cleanup => cleanup());
}
