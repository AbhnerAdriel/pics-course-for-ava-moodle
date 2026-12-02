import {parseRoute} from './core/router.js';
import {projectIds} from './core/project-links.js';

// Compatibilidade dos favoritos antigos durante o desenvolvimento/publicação.
const route = parseRoute(window.location.hash);
const id = route.name === 'library' ? 'biblioteca'
    : route.name === 'unit' && projectIds.includes(route.slug) ? route.slug : 'home';
const hash = route.name === 'unit' && id === route.slug ? window.location.hash : '';
window.location.replace(new URL(`./projects/${id}/index.html${window.location.search}${hash}`, document.baseURI));
