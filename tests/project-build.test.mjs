import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {inflateRawSync} from 'node:zlib';
import {buildProject, collectProjectFiles, moduleReferences, packageName, projectIds} from '../scripts/build-projects.mjs';

async function fixture(t, overrides = {}) {
    const temporary = await fs.mkdtemp(path.join(os.tmpdir(), 'pics-project-build-'));
    t.after(() => fs.rm(temporary, {recursive: true, force: true}));
    const sourceRoot = path.join(temporary, 'source');
    const outputRoot = path.join(temporary, 'output');
    const files = {
        'package.json': '{"type":"module"}',
        'projects/unidade-1/index.html': '<!doctype html><html lang="pt-BR" data-project="unidade-1"><head><base href="../../"><link rel="stylesheet" href="./assets/css/common.css"><script type="module" src="./projects/unidade-1/project.js"></script></head><body></body></html>',
        'projects/unidade-1/project.js': "import {unitOne} from './content.js'; import {start} from '../../assets/js/start.js'; start(unitOne);",
        'projects/unidade-1/content.js': 'export const unitOne = {slug:"unidade-1", pages:[{html:\'<img src="./assets/images/capa.webp"><pics-flipbook src="./assets/flipbook/pdf/livro.pdf"></pics-flipbook><a href="./assets/documents/unidade-1/Texto%20com%20acentua%C3%A7%C3%A3o.pdf">Ler</a>\'}]};',
        'projects/unidade-2/content.js': 'export const unitTwo = {slug:"unidade-2", pages:[]};',
        'assets/js/start.js': "import {connections} from '../../course-connections.js'; export function start(unit) { return [connections, unit]; }",
        'course-connections.js': "export const connections = {otherPdf:'./assets/documents/unidade-2/outro.pdf'};",
        'assets/css/common.css': '@import "./tokens.css"; .cover {background:url("../images/fundo com espaco.webp")}',
        'assets/css/tokens.css': ':root {color:green}',
        'assets/images/capa.webp': 'cover',
        'assets/images/fundo com espaco.webp': 'background',
        'assets/documents/unidade-1/Texto com acentuação.pdf': '%PDF-text',
        'assets/documents/unidade-2/outro.pdf': '%PDF-other',
        'assets/flipbook/pdf/livro.pdf': '%PDF-flipbook',
        'assets/flipbook/pdf/livro.flipbook/manifest.json': JSON.stringify({sourcePdf: '../livro.pdf', pages: [{src: 'pages/1.webp', thumb: 'thumbs/1.webp'}]}),
        'assets/flipbook/pdf/livro.flipbook/pages/1.webp': 'page',
        'assets/flipbook/pdf/livro.flipbook/thumbs/1.webp': 'thumb',
        ...overrides,
    };
    for (const [relative, text] of Object.entries(files)) {
        const file = path.join(sourceRoot, relative);
        await fs.mkdir(path.dirname(file), {recursive: true});
        await fs.writeFile(file, text, 'utf8');
    }
    return {sourceRoot, outputRoot};
}

function zipEntries(buffer) {
    const entries = new Map();
    let offset = 0;
    while (buffer.readUInt32LE(offset) === 0x04034b50) {
        assert.equal(buffer.readUInt16LE(offset + 6) & 0x0800, 0x0800, 'nomes devem usar UTF-8');
        assert.equal(buffer.readUInt16LE(offset + 8), 8);
        const size = buffer.readUInt32LE(offset + 18);
        const originalSize = buffer.readUInt32LE(offset + 22);
        const nameLength = buffer.readUInt16LE(offset + 26);
        const extraLength = buffer.readUInt16LE(offset + 28);
        const name = buffer.subarray(offset + 30, offset + 30 + nameLength).toString('utf8');
        const start = offset + 30 + nameLength + extraLength;
        const content = inflateRawSync(buffer.subarray(start, start + size));
        assert.equal(content.length, originalSize);
        entries.set(name, content);
        offset = start + size;
    }
    assert.equal(buffer.readUInt32LE(offset), 0x02014b50, 'ZIP deve conter o diretório central');
    assert.equal(buffer.readUInt32LE(buffer.length - 22), 0x06054b50);
    assert.equal(buffer.readUInt16LE(buffer.length - 12), entries.size);
    return entries;
}

test('pacote reúne dependências locais, PDFs codificados e páginas derivadas do flipbook, sem conteúdos de outras unidades', async t => {
    const options = await fixture(t);
    const built = await buildProject('unidade-1', options);
    assert.equal(built.project, 'unidade-1');
    assert.equal(built.packageName, 'unidade-01');
    assert.equal(path.basename(built.directory), 'unidade-01');
    assert.equal(path.basename(built.zipFile), 'unidade-01.zip');
    assert.equal(built.entry, 'index.html');
    assert.equal(built.standalone, true);
    assert.ok(built.files.includes('assets/documents/unidade-1/Texto com acentuação.pdf'));
    assert.ok(built.files.includes('assets/css/tokens.css'));
    assert.ok(built.files.includes('assets/images/fundo com espaco.webp'));
    assert.ok(built.files.includes('assets/flipbook/pdf/livro.flipbook/pages/1.webp'));
    assert.ok(built.files.includes('assets/flipbook/pdf/livro.flipbook/thumbs/1.webp'));
    assert.ok(!built.files.some(file => file.includes('unidade-2')));
    const index = await fs.readFile(path.join(built.directory, 'index.html'), 'utf8');
    assert.ok(index.includes('data-standalone="true"'));
    assert.ok(!index.includes('<base'));
    assert.ok(index.includes('src="./projects/unidade-1/project.js"'));
    for (const relative of built.files.filter(file => file.endsWith('.js'))) {
        const source = await fs.readFile(path.join(built.directory, relative), 'utf8');
        for (const dependency of moduleReferences(source)) {
            await fs.access(path.resolve(built.directory, path.dirname(relative), dependency));
        }
    }
    const entries = zipEntries(await fs.readFile(built.zipFile));
    assert.deepEqual([...entries.keys()].sort(), [...built.files, 'package-manifest.json'].sort());
    assert.equal(entries.get('assets/documents/unidade-1/Texto com acentuação.pdf').toString(), '%PDF-text');
    assert.equal(entries.get('index.html').toString(), index);
});

test('build detecta dependência de outra unidade e arquivo ausente antes de substituir um pacote existente', async t => {
    const options = await fixture(t);
    const target = path.join(options.outputRoot, 'unidade-01');
    await fs.mkdir(target, {recursive: true});
    await fs.writeFile(path.join(target, 'preservar.txt'), 'publicação anterior');
    await fs.appendFile(path.join(options.sourceRoot, 'projects/unidade-1/project.js'), "\nimport '../unidade-2/content.js';");
    await assert.rejects(buildProject('unidade-1', options), /depende de outro projeto/);
    assert.equal(await fs.readFile(path.join(target, 'preservar.txt'), 'utf8'), 'publicação anterior');
    await fs.writeFile(path.join(options.sourceRoot, 'projects/unidade-1/project.js'), "import '../../assets/js/ausente.js';");
    await assert.rejects(buildProject('unidade-1', options), /não encontrado: assets\/js\/ausente.js/);
    await fs.access(path.join(target, 'preservar.txt'));
});

test('build impede caminhos que escapem da origem e destinos de limpeza sobre a origem', async t => {
    const options = await fixture(t, {'projects/unidade-1/project.js': "import '../../../fora.js';"});
    await assert.rejects(collectProjectFiles('unidade-1', options), /fora do projeto/);
    await assert.rejects(buildProject('unidade-1', {...options, outputRoot: options.sourceRoot}), /saída inseguro/);
    await assert.rejects(buildProject('../source', options), /Projeto desconhecido/);
    await assert.rejects(collectProjectFiles('desconhecido', options), /Projeto desconhecido/);
});

test('os nove nomes de entrega correspondem aos ZIPs exigidos e mantêm os IDs internos', () => {
    assert.deepEqual(projectIds.map(packageName), [
        'home', 'introducao', 'boas-vindas', 'unidade-01', 'unidade-02',
        'unidade-03', 'unidade-04', 'conclusao', 'biblioteca',
    ]);
    assert.throws(() => packageName('../fora'), /Projeto desconhecido/);
});

test('migra as saídas legadas somente depois de concluir o novo pacote', async t => {
    const options = await fixture(t);
    const legacy = path.join(options.outputRoot, 'unidade-1');
    const legacyZip = path.join(options.outputRoot, 'packages', 'unidade-1.zip');
    await fs.mkdir(legacy, {recursive: true});
    await fs.mkdir(path.dirname(legacyZip), {recursive: true});
    await fs.writeFile(path.join(legacy, 'anterior.txt'), 'pacote anterior');
    await fs.writeFile(legacyZip, 'ZIP anterior');
    await fs.appendFile(path.join(options.sourceRoot, 'projects/unidade-1/project.js'), "\nimport '../../assets/js/ausente.js';");
    await assert.rejects(buildProject('unidade-1', options), /não encontrado/);
    assert.equal(await fs.readFile(path.join(legacy, 'anterior.txt'), 'utf8'), 'pacote anterior');
    assert.equal(await fs.readFile(legacyZip, 'utf8'), 'ZIP anterior');
    await fs.writeFile(path.join(options.sourceRoot, 'projects/unidade-1/project.js'), "import {unitOne} from './content.js'; import {start} from '../../assets/js/start.js'; start(unitOne);");
    const built = await buildProject('unidade-1', options);
    await fs.access(path.join(built.directory, 'index.html'));
    await fs.access(built.zipFile);
    await assert.rejects(fs.access(legacy), {code: 'ENOENT'});
    await assert.rejects(fs.access(legacyZip), {code: 'ENOENT'});
});
