import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {slideDecks, slidePdfUrl} from '../assets/js/data/slide-decks.js';
import {unitsBySlug} from '../assets/js/data/course.js';

for (const deck of Object.values(slideDecks)) {
    test(`PDF com capa, slides completos e fontes incorporadas: ${deck.title}`, () => {
        const html = unitsBySlug.get(deck.unit).pages[deck.page - 1].html;
        const url = slidePdfUrl(deck);
        assert.ok(html.includes(`href="${url}" download="${deck.file}"`));
        const pdf = readFileSync(new URL(`../${url}`, import.meta.url)).toString('latin1');
        assert.ok(pdf.startsWith('%PDF-'));
        assert.equal([...pdf.matchAll(/\/Type\s*\/Page\b/g)].length, deck.pages + 1);
        assert.equal([...pdf.matchAll(/\/Contents\s+\d+\s+0\s+R/g)].length, deck.pages + 1);
        assert.match(pdf, /\/FontFile2\b/, 'As fontes precisam acompanhar o PDF para leitura offline');
        assert.match(pdf, /\/Subtype\s*\/Image\b/, 'O fundo visual dos slides precisa acompanhar o PDF');
    });
}
