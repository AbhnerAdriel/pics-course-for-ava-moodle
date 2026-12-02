import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {deflateRawSync} from 'node:zlib';
import {projectIds} from '../course-connections.js';

export {projectIds};
/** Nomes de entrega; os IDs e as rotas internas existentes permanecem estáveis. */
export function packageName(id) {
    if (!projectIds.includes(id)) throw new Error(`Projeto desconhecido: ${id}`);
    return id.replace(/^unidade-(\d+)$/, (_, number) => `unidade-${number.padStart(2, '0')}`);
}
const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const textExtensions = new Set(['.html', '.js', '.mjs', '.css', '.json', '.svg']);
const portable = value => value.split(path.sep).join('/');

function inside(root, candidate) {
    const relative = path.relative(root, candidate);
    return relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
}

function decodeReference(value) {
    try { return decodeURIComponent(value.replaceAll('&amp;', '&')); }
    catch { throw new Error(`Referência com codificação inválida: ${value}`); }
}

function localFile(root, relative, from = '') {
    const clean = decodeReference(relative.split(/[?#]/, 1)[0]);
    const resolved = path.resolve(root, from, clean);
    if (!inside(root, resolved)) throw new Error(`Dependência fora do projeto: ${relative}`);
    return portable(path.relative(root, resolved));
}

export function moduleReferences(source) {
    const values = [];
    const expression = /\b(?:import|export)\s+(?:[^;'"`]*?\s+from\s*)?['"]([^'"]+)['"]|\bimport\s*\(\s*['"]([^'"]+)['"]\s*\)/g;
    for (const match of source.matchAll(expression)) {
        const value = match[1] || match[2];
        if (value.startsWith('.')) values.push(value);
        else throw new Error(`Dependência JavaScript não local: ${value}`);
    }
    return values;
}

function rootAssetReferences(source) {
    // Also works on escaped HTML strings in the content modules. Runtime values
    // are inspected separately for paths assembled with template expressions.
    return [...source.matchAll(/(?:\.\.\/|\.\/)+assets\/[^'"`<>\r\n\\]+/gu)]
        .map(match => match[0].trim())
        .filter(value => !value.includes('${') && /\.[a-z\d]{2,6}(?:[?#].*)?$/i.test(value));
}

function htmlReferences(source) {
    return [...source.matchAll(/\b(?:src|href|poster)\s*=\s*['"]([^'"]+)['"]/gi)]
        .map(match => match[1])
        .filter(value => value && !value.startsWith('#') && !/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(value));
}

function cssReferences(source) {
    return [...source.matchAll(/url\(\s*(?:['"]([^'"]+)['"]|([^)'"\s]+))\s*\)|@import\s+['"]([^'"]+)['"]/gi)]
        .map(match => match[1] || match[2] || match[3])
        .filter(value => value && !value.startsWith('#') && !/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(value));
}

async function exists(file) {
    try { await fs.access(file); return true; }
    catch (error) { if (error.code === 'ENOENT') return false; throw error; }
}

function stringsIn(value, seen = new Set()) {
    if (typeof value === 'string') return [value];
    if (!value || typeof value !== 'object' || seen.has(value)) return [];
    seen.add(value);
    return Object.values(value).flatMap(item => stringsIn(item, seen));
}

/** Collect the files that a project needs, without importing its browser entry. */
export async function collectProjectFiles(id, {sourceRoot = repositoryRoot} = {}) {
    if (!projectIds.includes(id)) throw new Error(`Projeto desconhecido: ${id}`);
    const root = path.resolve(sourceRoot);
    const entry = `projects/${id}/index.html`;
    let html = await fs.readFile(path.join(root, entry), 'utf8');
    // The published index always lives at the package root. A source preview may
    // use a base URL to share assets while editing the repository.
    html = html.replace(/<base\b[^>]*>/gi, '')
        .replace(/(?:\.\.\/){2}assets\//g, './assets/')
        .replace(/(['"])\.\/project\.js\1/g, `$1./projects/${id}/project.js$1`)
        .replace(/<html\b([^>]*)>/i, (_, attributes) => `<html${attributes.replace(/\s+data-standalone=(['"]).*?\1/gi, '')} data-standalone="true">`);
    const files = new Set();
    const queue = htmlReferences(html).map(value => localFile(root, value));
    const enqueue = value => { if (!files.has(value)) queue.push(value); };
    const enqueueStrings = value => {
        for (const text of stringsIn(value)) {
            for (const reference of rootAssetReferences(text)) enqueue(localFile(root, reference));
        }
    };

    // Dynamic file names in these content objects (e.g. document registries and
    // slide downloads) are resolved by the same modules used in the browser.
    const content = path.join(root, `projects/${id}/content.js`);
    if (await exists(content)) {
        const exported = await import(pathToFileURL(content).href);
        for (const value of Object.values(exported)) {
            if (value?.slug === id && Array.isArray(value.pages)) {
                enqueueStrings(value);
            }
        }
    }
    const decksPath = path.join(root, 'assets/js/data/slide-decks.js');
    if (await exists(decksPath)) {
        const {slideDecks, slidePdfUrl} = await import(pathToFileURL(decksPath).href);
        for (const deck of Object.values(slideDecks)) {
            if (deck.unit === id) enqueueStrings(slidePdfUrl(deck));
        }
    }
    const configPath = path.join(root, 'assets/js/config.js');
    if (await exists(configPath)) {
        const {appConfig} = await import(pathToFileURL(configPath).href);
        if (id === 'unidade-3') enqueueStrings([appConfig.unitThreeDocuments, appConfig.unitThreeMeditationAudioUrl]);
        if (id === 'unidade-4') enqueueStrings(appConfig.unitFourVideoUrl);
    }
    if (id === 'biblioteca') {
        const libraryPath = path.join(root, 'assets/js/data/library.js');
        if (await exists(libraryPath)) {
            const {libraryArtifacts} = await import(pathToFileURL(libraryPath).href);
            enqueueStrings(libraryArtifacts);
        }
    }

    while (queue.length) {
        const relative = queue.shift();
        if (files.has(relative)) continue;
        const absolute = path.resolve(root, relative);
        if (!inside(root, absolute)) throw new Error(`Dependência fora do projeto: ${relative}`);
        const stat = await fs.stat(absolute).catch(error => {
            if (error.code === 'ENOENT') throw new Error(`Arquivo necessário a ${id} não encontrado: ${relative}`);
            throw error;
        });
        if (!stat.isFile()) throw new Error(`Era esperado um arquivo: ${relative}`);
        files.add(relative);
        const extension = path.extname(relative).toLowerCase();
        if (textExtensions.has(extension)) {
            const source = await fs.readFile(absolute, 'utf8');
            const directory = path.dirname(relative);
            if (extension === '.js' || extension === '.mjs') {
                for (const reference of moduleReferences(source)) enqueue(localFile(root, reference, directory));
            }
            if (extension === '.css') {
                for (const reference of cssReferences(source)) enqueue(localFile(root, reference, directory));
            }
            // Configuration may contain destinations used by other projects.
            // Those are connections, not physical dependencies of this package.
            if (!['course-connections.js', 'assets/js/config.js'].includes(relative)) {
                for (const reference of rootAssetReferences(source)) {
                    enqueue(localFile(root, reference.replace(/^(?:\.\.\/)+assets\//, './assets/')));
                }
            }
            if (extension === '.json' && relative.endsWith('/manifest.json')) {
                const manifest = JSON.parse(source);
                for (const reference of [manifest.sourcePdf, ...(manifest.pages || []).flatMap(page => [page.src, page.thumb])]) {
                    if (reference) enqueue(localFile(root, reference, directory));
                }
            }
        }
        // The flipbook derives its manifest URL from the PDF URL at runtime.
        if (/^assets\/flipbook\/pdf\/[^/]+\.pdf$/i.test(relative)) {
            const manifest = relative.replace(/\.pdf$/i, '.flipbook/manifest.json');
            if (await exists(path.join(root, manifest))) enqueue(manifest);
        }
    }

    const foreignContent = [...files].filter(file => /^projects\/[^/]+\//.test(file) && !file.startsWith(`projects/${id}/`));
    if (foreignContent.length) throw new Error(`O projeto ${id} depende de outro projeto: ${foreignContent.join(', ')}`);
    return {id, html, files: [...files].sort()};
}

const crcTable = Array.from({length: 256}, (_, n) => {
    let value = n;
    for (let bit = 0; bit < 8; bit++) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
    return value >>> 0;
});
function crc32(buffer) {
    let crc = 0xffffffff;
    for (const byte of buffer) crc = crcTable[(crc ^ byte) & 255] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
}

/** ZIP with UTF-8 file names, CRC validation and deflate; no external tools. */
export async function zipDirectory(directory, zipFile, relativeFiles) {
    const localParts = [];
    const centralParts = [];
    let offset = 0;
    for (const relative of relativeFiles) {
        const name = Buffer.from(portable(relative), 'utf8');
        const data = await fs.readFile(path.join(directory, relative));
        const compressed = deflateRawSync(data);
        const crc = crc32(data);
        const local = Buffer.alloc(30);
        local.writeUInt32LE(0x04034b50);
        local.writeUInt16LE(20, 4);
        local.writeUInt16LE(0x0800, 6);
        local.writeUInt16LE(8, 8);
        local.writeUInt16LE(0x0021, 12); // 1980-01-01, for reproducible archives.
        local.writeUInt32LE(crc, 14);
        local.writeUInt32LE(compressed.length, 18);
        local.writeUInt32LE(data.length, 22);
        local.writeUInt16LE(name.length, 26);
        localParts.push(local, name, compressed);
        const central = Buffer.alloc(46);
        central.writeUInt32LE(0x02014b50);
        central.writeUInt16LE(20, 4);
        central.writeUInt16LE(20, 6);
        central.writeUInt16LE(0x0800, 8);
        central.writeUInt16LE(8, 10);
        central.writeUInt16LE(0x0021, 14);
        central.writeUInt32LE(crc, 16);
        central.writeUInt32LE(compressed.length, 20);
        central.writeUInt32LE(data.length, 24);
        central.writeUInt16LE(name.length, 28);
        central.writeUInt32LE(offset, 42);
        centralParts.push(central, name);
        offset += local.length + name.length + compressed.length;
    }
    const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
    const end = Buffer.alloc(22);
    end.writeUInt32LE(0x06054b50);
    end.writeUInt16LE(relativeFiles.length, 8);
    end.writeUInt16LE(relativeFiles.length, 10);
    end.writeUInt32LE(centralSize, 12);
    end.writeUInt32LE(offset, 16);
    await fs.mkdir(path.dirname(zipFile), {recursive: true});
    await fs.writeFile(zipFile, Buffer.concat([...localParts, ...centralParts, end]));
}

export async function buildProject(id, {sourceRoot = repositoryRoot, outputRoot = path.join(sourceRoot, 'dist'), zip = true} = {}) {
    const root = path.resolve(sourceRoot);
    const dist = path.resolve(outputRoot);
    const name = packageName(id);
    const target = path.resolve(dist, name);
    // A recursive cleanup is permitted only inside the explicitly selected
    // output directory, never over the source tree or one of its parents.
    if (dist === root || inside(dist, root) || !inside(dist, target) || target === dist) {
        throw new Error(`Diretório de saída inseguro: ${target}`);
    }
    const collected = await collectProjectFiles(id, {sourceRoot: root});
    await fs.rm(target, {recursive: true, force: true});
    await fs.mkdir(target, {recursive: true});
    for (const relative of collected.files) {
        const destination = path.join(target, relative);
        await fs.mkdir(path.dirname(destination), {recursive: true});
        await fs.copyFile(path.join(root, relative), destination);
    }
    await fs.writeFile(path.join(target, 'index.html'), collected.html, 'utf8');
    const manifest = {project: id, packageName: name, entry: 'index.html', standalone: true, files: ['index.html', ...collected.files]};
    await fs.writeFile(path.join(target, 'package-manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
    const zipFile = zip ? path.join(dist, 'packages', `${name}.zip`) : null;
    if (zipFile) await zipDirectory(target, zipFile, [...manifest.files, 'package-manifest.json'].sort());
    // Remove apenas as quatro saídas antigas após a nova saída ficar pronta.
    // Nunca aplique a migração à fonte ou a caminhos calculados fora de dist.
    if (name !== id && /^unidade-[1-4]$/.test(id)) {
        const legacyDirectory = path.resolve(dist, id);
        const legacyZip = path.resolve(dist, 'packages', `${id}.zip`);
        if (!inside(dist, legacyDirectory) || !inside(dist, legacyZip) || legacyDirectory === dist) {
            throw new Error(`Diretório de migração inseguro: ${legacyDirectory}`);
        }
        await fs.rm(legacyDirectory, {recursive: true, force: true});
        if (zipFile) await fs.rm(legacyZip, {force: true});
    }
    return {...manifest, directory: target, zipFile};
}

export async function buildAll(options = {}) {
    const results = [];
    for (const id of projectIds) results.push(await buildProject(id, options));
    return results;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    try {
        const args = process.argv.slice(2);
        const selected = args.includes('--project') ? args[args.indexOf('--project') + 1] : null;
        const zip = !args.includes('--no-zip');
        if (args.some(arg => arg.startsWith('--') && !['--project', '--no-zip'].includes(arg))) throw new Error('Opção desconhecida. Use --project <id> ou --no-zip.');
        if (args.includes('--project') && !projectIds.includes(selected)) throw new Error(`Informe um projeto válido: ${projectIds.join(', ')}`);
        const results = selected ? [await buildProject(selected, {zip})] : await buildAll({zip});
        for (const result of results) console.log(`${result.project}: ${result.files.length} arquivos → ${portable(path.relative(repositoryRoot, result.zipFile || result.directory))}`);
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}
