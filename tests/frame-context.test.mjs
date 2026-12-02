import test from 'node:test';
import assert from 'node:assert/strict';
import {isEmbedded, initializeFrameContext} from '../assets/js/core/frame-context.js';

test('detecta o iframe sem ler o documento do pai e preserva a execução independente', () => {
    const parent = {get document() { throw new Error('Origem distinta'); }};
    const child = {};
    const standalone = {};
    standalone.self = standalone;
    standalone.top = standalone;
    assert.equal(isEmbedded(standalone), false);
    assert.equal(isEmbedded({self: child, top: parent}), true);
    assert.equal(isEmbedded(undefined), false);
    const classes = new Set();
    const root = {documentElement: {classList: {
        add: name => classes.add(name), remove: name => classes.delete(name),
    }}};
    assert.equal(initializeFrameContext(root, {self: child, top: parent}), true);
    assert.ok(classes.has('is-embedded'));
    assert.equal(initializeFrameContext(root, standalone), false);
    assert.ok(!classes.has('is-embedded'));
});
