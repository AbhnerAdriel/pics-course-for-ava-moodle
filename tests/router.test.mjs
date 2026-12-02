import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeHash, parseRoute, unitPath, toHash, resolveProjectRoute} from '../assets/js/core/router.js';

test('normaliza a rota inicial', () => {
    assert.equal(normalizeHash(''), '/');
    assert.equal(normalizeHash('#/'), '/');
});

test('interpreta uma rota de unidade', () => {
    assert.deepEqual(parseRoute('#/unidade/boas-vindas/pagina/3'), {
        name: 'unit', path: '/unidade/boas-vindas/pagina/3', slug: 'boas-vindas', page: 3,
    });
});

test('limita número de página inválido ao mínimo', () => {
    assert.equal(parseRoute('#/unidade/introducao/pagina/0').page, 1);
});

test('gera hash estável', () => {
    assert.equal(unitPath('introducao', 2), '/unidade/introducao/pagina/2');
    assert.equal(toHash('/unidade/introducao/pagina/2'), '#/unidade/introducao/pagina/2');
});

test('cada unidade abre sua própria primeira página sem depender da Home', () => {
    for (const slug of ['introducao', 'boas-vindas', 'unidade-1', 'unidade-2', 'unidade-3', 'unidade-4', 'conclusao']) {
        const context = {id: slug, unit: {slug}};
        assert.deepEqual(resolveProjectRoute(parseRoute(''), context), {
            name: 'unit', slug, page: 1, path: unitPath(slug),
        });
        assert.equal(resolveProjectRoute(parseRoute(toHash(unitPath(slug, 3))), context).page, 3);
        assert.equal(resolveProjectRoute(parseRoute('#/unidade/outro/pagina/1'), context).name, 'not-found');
        assert.equal(resolveProjectRoute(parseRoute('#/biblioteca'), context).name, 'not-found');
    }
});

test('Home e Biblioteca exibem somente a tela pertencente ao próprio projeto', () => {
    assert.equal(resolveProjectRoute(parseRoute(''), {id: 'home'}).name, 'home');
    assert.equal(resolveProjectRoute(parseRoute(''), {id: 'biblioteca'}).name, 'library');
    assert.equal(resolveProjectRoute(parseRoute('#/biblioteca'), {id: 'home'}).name, 'not-found');
    assert.equal(resolveProjectRoute(parseRoute('#/unidade/unidade-1/pagina/1'), {id: 'biblioteca'}).name, 'not-found');
});
