import test from 'node:test';
import assert from 'node:assert/strict';
import {connections, activities, settings} from '../course-connections.js';
import {appConfig} from '../assets/js/config.js';
import {projectIds, projectUrl, projectLinkAttributes, localHash, bindProjectLinks, safeConnectionUrl} from '../assets/js/core/project-links.js';
import {course} from '../assets/js/data/catalog.js';
import {renderHome} from '../assets/js/views/home-view.js';

test('um arquivo central reúne os nove projetos, atividades e persistência', () => {
    assert.deepEqual(Object.keys(connections), projectIds);
    for (const [key, value] of Object.entries({...activities, ...settings})) assert.equal(appConfig[key], value);
    assert.equal(course.units.length, 7);
});

test('a navegação local conecta HTMLs distintos e conserva a página da unidade', () => {
    assert.equal(projectUrl('introducao', {currentProject: 'home', page: 2}), './projects/introducao/index.html#/unidade/introducao/pagina/2');
    assert.equal(projectUrl('home', {currentProject: 'unidade-1'}), './projects/home/index.html');
    assert.equal(projectUrl('biblioteca', {currentProject: 'home'}), './projects/biblioteca/index.html');
    assert.equal(projectUrl('unidade-1', {currentProject: 'unidade-1', page: 2, standalone: true}), '#/unidade/unidade-1/pagina/2');
    assert.equal(projectUrl('inexistente'), '');
});

test('URLs Moodle mantêm a consulta e links de origem recebem a página solicitada', () => {
    const config = {
        'unidade-2': 'https://moodle.example/mod/resource/view.php?id=42&redirect=1#antigo',
        home: '/mod/resource/view.php?id=9',
    };
    assert.equal(projectUrl('unidade-2', {currentProject: 'biblioteca', standalone: true, page: 4, config}), 'https://moodle.example/mod/resource/view.php?id=42&redirect=1#/unidade/unidade-2/pagina/4');
    assert.equal(projectUrl('home', {currentProject: 'unidade-2', standalone: true, config}), '/mod/resource/view.php?id=9');
    assert.match(projectLinkAttributes('unidade-2', {currentProject: 'home', config}), /id=42&amp;redirect=1/);
});

test('um pacote funciona sozinho sem produzir links externos fictícios', () => {
    assert.equal(projectUrl('home', {currentProject: 'unidade-1', standalone: true, config: {}}), '');
    assert.match(projectLinkAttributes('biblioteca', {currentProject: 'unidade-1', standalone: true, config: {}}), /aria-disabled="true"/);
    assert.doesNotMatch(projectLinkAttributes('home', {currentProject: 'unidade-1', standalone: true, config: {}}), /href=/);
});

test('conexões rejeitam protocolos executáveis e escapam atributos HTML', () => {
    for (const value of ['javascript:alert(1)', 'data:text/html,example', 'java\nscript:alert(1)', 'file:///private/file', '#']) {
        assert.equal(safeConnectionUrl(value), '');
        assert.equal(projectUrl('home', {currentProject: 'unidade-1', standalone: true, config: {home: value}}), '');
    }
    assert.match(projectLinkAttributes('home', {currentProject: 'unidade-1', config: {home: 'https://example.org/?label="texto"'}}), /&quot;texto&quot;/);
});

test('fragmentos de paginação e âncoras mantêm pathname e query apesar do base HTML', () => {
    const location = {pathname: '/pluginfile.php/7/mod_resource/content/1/index.html', search: '?forcedownload=0'};
    assert.equal(localHash('/unidade/unidade-1/pagina/3', location), `${location.pathname}${location.search}#/unidade/unidade-1/pagina/3`);
    assert.equal(localHash('#referencias', location), `${location.pathname}${location.search}#referencias`);
    assert.equal(projectUrl('unidade-1', {currentProject: 'unidade-1', page: 3, location}), `${location.pathname}${location.search}#/unidade/unidade-1/pagina/3`);
});

test('o binding atualiza conexões, desativa ausentes e corrige âncoras do conteúdo', () => {
    function anchor(dataset = {}, href) {
        const attrs = new Map(href ? [['href', href]] : []);
        const listeners = new Set();
        return {
            dataset, listeners, title: '',
            getAttribute: key => attrs.get(key),
            setAttribute: (key, value) => attrs.set(key, value),
            removeAttribute: key => attrs.delete(key),
            addEventListener: (event, handler) => listeners.add(handler),
            removeEventListener: (event, handler) => listeners.delete(handler),
        };
    }
    const configured = anchor({projectLink: 'home'});
    const unavailable = anchor({projectLink: 'biblioteca'});
    const reading = anchor({}, '#referencias');
    const placeholder = anchor({}, '#');
    const root = {querySelectorAll: selector => selector === '[data-project-link]' ? [configured, unavailable] : [reading, placeholder]};
    const location = {pathname: '/index.html', search: '?x=1'};
    const cleanup = bindProjectLinks(root, {currentProject: 'unidade-1', standalone: true, config: {home: 'https://moodle.example/mod/resource/view.php?id=7'}, location});
    assert.equal(configured.getAttribute('href'), 'https://moodle.example/mod/resource/view.php?id=7');
    assert.equal(unavailable.getAttribute('href'), undefined);
    assert.equal(unavailable.getAttribute('aria-disabled'), 'true');
    assert.equal(unavailable.listeners.size, 1);
    assert.equal(reading.getAttribute('href'), '/index.html?x=1#referencias');
    assert.equal(placeholder.getAttribute('href'), '#');
    cleanup();
    assert.equal(unavailable.listeners.size, 0);
});

test('a Home consulta somente metadados e cria links para os sete projetos publicados', () => {
    const html = renderHome({course});
    for (const unit of course.units) assert.ok(html.includes(`href="./projects/${unit.slug}/index.html#/unidade/${unit.slug}/pagina/1"`));
});

test('links do menu preservam a Home incorporada e mantêm alvos explícitos', () => {
    for (const scenario of [
        {embedded: true, currentProject: 'home', expected: '_blank'},
        {embedded: false, currentProject: 'home', expected: undefined},
        {embedded: true, currentProject: 'unidade-1', expected: undefined},
        {embedded: true, currentProject: 'home', target: '_top', expected: '_top'},
        {embedded: true, currentProject: 'home', target: '_blank', expected: '_blank'},
    ]) {
        const attrs = new Map(scenario.target ? [['target', scenario.target]] : []);
        const link = {
            dataset: {projectLink: 'biblioteca'},
            getAttribute: key => attrs.get(key),
            setAttribute: (key, value) => attrs.set(key, value),
            removeAttribute: key => attrs.delete(key),
        };
        const root = {querySelectorAll: selector => selector === '[data-project-link]' ? [link] : []};
        bindProjectLinks(root, {...scenario, standalone: true, config: {biblioteca: 'https://moodle.example/mod/resource/view.php?id=9'}})();
        assert.equal(attrs.get('target'), scenario.expected);
        if (!scenario.target && scenario.expected === '_blank') assert.equal(attrs.get('rel'), 'noopener noreferrer');
    }
});

test('âncoras editoriais focam o destino sem substituir a rota e respeitam cliques modificados', t => {
    const previousMatchMedia = globalThis.matchMedia;
    t.after(() => {
        if (previousMatchMedia === undefined) delete globalThis.matchMedia;
        else globalThis.matchMedia = previousMatchMedia;
    });
    for (const reduced of [false, true]) {
        globalThis.matchMedia = () => ({matches: reduced});
        const listeners = new Set();
        const attrs = new Map([['href', '#refer%C3%AAncias']]);
        const link = {
            getAttribute: key => attrs.get(key),
            setAttribute: (key, value) => attrs.set(key, value),
            addEventListener: (event, handler) => listeners.add(handler),
            removeEventListener: (event, handler) => listeners.delete(handler),
        };
        const calls = [];
        const target = {
            tabIndex: -1,
            focus: options => calls.push({action: 'focus', ...options}),
            scrollIntoView: options => calls.push({action: 'scroll', ...options}),
        };
        const location = {pathname: '/projects/unidade-1/index.html', search: '?x=1', hash: '#/unidade/unidade-1/pagina/4'};
        const root = {
            querySelectorAll: selector => selector === '[data-project-link]' ? [] : [link],
            getElementById: id => id === 'referências' ? target : null,
        };
        const cleanup = bindProjectLinks(root, {location});
        const onClick = [...listeners][0];
        for (const modified of [{ctrlKey: true}, {metaKey: true}, {shiftKey: true}, {altKey: true}, {button: 1}]) {
            let prevented = false;
            onClick({button: 0, ...modified, preventDefault: () => { prevented = true; }});
            assert.equal(prevented, false);
        }
        assert.deepEqual(calls, []);
        let prevented = false;
        onClick({button: 0, preventDefault: () => { prevented = true; }});
        assert.equal(prevented, true);
        assert.equal(location.hash, '#/unidade/unidade-1/pagina/4');
        assert.deepEqual(calls, [
            {action: 'focus', preventScroll: true},
            {action: 'scroll', block: 'start', behavior: reduced ? 'auto' : 'smooth'},
        ]);
        cleanup();
        assert.equal(listeners.size, 0);
    }
});

test('âncoras ausentes ou malformadas conservam a navegação nativa', () => {
    for (const hash of ['#ausente', '#%invalido']) {
        let handler;
        const link = {
            getAttribute: () => hash,
            setAttribute() {},
            addEventListener: (event, listener) => { handler = listener; },
            removeEventListener() {},
        };
        const root = {querySelectorAll: selector => selector === '[data-project-link]' ? [] : [link], getElementById: () => null};
        const cleanup = bindProjectLinks(root);
        let prevented = false;
        handler({button: 0, preventDefault: () => { prevented = true; }});
        assert.equal(prevented, false);
        cleanup();
    }
});

test('o card da Home acompanha visualmente a disponibilidade de sua conexão', () => {
    const classes = new Set();
    const card = {classList: {toggle: (name, enabled) => enabled ? classes.add(name) : classes.delete(name)}};
    const attrs = new Map();
    const listeners = new Set();
    const link = {
        dataset: {projectLink: 'introducao'},
        closest: selector => selector === '.unidade-card' ? card : null,
        setAttribute: (key, value) => attrs.set(key, value),
        removeAttribute: key => attrs.delete(key),
        addEventListener: (event, listener) => listeners.add(listener),
        removeEventListener: (event, listener) => listeners.delete(listener),
    };
    const root = {querySelectorAll: selector => selector === '[data-project-link]' ? [link] : []};
    const options = {currentProject: 'home', standalone: true};
    const cleanup = bindProjectLinks(root, {...options, config: {}});
    assert.equal(classes.has('is-connection-disabled'), true);
    assert.equal(attrs.get('aria-disabled'), 'true');
    cleanup();
    assert.equal(listeners.size, 0);
    bindProjectLinks(root, {...options, config: {introducao: 'https://moodle.example/introducao/index.html'}})();
    assert.equal(classes.has('is-connection-disabled'), false);
    assert.equal(attrs.get('aria-disabled'), undefined);
    assert.ok(attrs.get('href').startsWith('https://moodle.example/introducao/index.html'));
});
