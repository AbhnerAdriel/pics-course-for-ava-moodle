import test from 'node:test';
import assert from 'node:assert/strict';
import {course, unitsBySlug} from '../assets/js/data/course.js';
import {appConfig} from '../assets/js/config.js';
import {renderUnit} from '../assets/js/views/unit-view.js';

test('publica a Conclusão com uma única página e duas seções no sistema editorial', () => {
    const unit = unitsBySlug.get('conclusao');
    assert.ok(course.units.find(item => item.slug === 'conclusao').available);
    assert.equal(unit.pages.length, 1);
    const html = renderUnit({course, unit, page: 1});
    assert.match(html, /data-unit="conclusao" data-page="1"/);
    assert.match(html, /class="pagina-conteudo pagina-conclusao" data-content-design="editorial"/);
    assert.match(html, /Página 1 de 1/);
    assert.equal((unit.pages[0].html.match(/<section\b/g) || []).length, 2);
    assert.match(html, /id="autoavaliacao-titulo"[^>]*>Autoavaliação<\/h2>/);
    assert.match(html, /id="avaliacao-modulo-titulo"[^>]*>Avaliação do módulo<\/h2>/);
});

test('cada avaliação abre o destino solicitado em nova aba e identifica o aviso de navegação', () => {
    const html = unitsBySlug.get('conclusao').pages[0].html;
    const buttons = [...html.matchAll(/<a class="module-assessment__button"[\s\S]*?<\/a>/g)].map(([tag]) => tag);
    assert.equal(buttons.length, 2);
    for (const [index, key] of ['selfAssessmentUrl', 'moduleAssessmentUrl'].entries()) {
        const expected = `https://docenciaimpar.com.br/mod/quiz/view.php?id=${12 + index}`;
        assert.equal(appConfig[key], expected);
        assert.ok(buttons[index].includes(`href="${expected}"`));
        assert.ok(buttons[index].includes(`data-config-link="${key}"`));
        assert.match(buttons[index], /target="_blank" rel="noopener noreferrer"/);
        const noteId = buttons[index].match(/aria-describedby="([^"]+)"/)[1];
        assert.ok(html.includes(`id="${noteId}">Abre em uma nova aba.</span>`));
    }
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id);
    assert.equal(new Set(ids).size, ids.length);
});
