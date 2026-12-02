import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {projectIds, collectProjectFiles} from './build-projects.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const required = [
    'course-connections.js', 'assets/js/data/catalog.js', 'assets/js/core/project-links.js',
    'assets/css/practice-content.css',
    ...projectIds.flatMap(id => [`projects/${id}/index.html`, `projects/${id}/project.js`]),
    'index.html', 'assets/js/app.js', 'assets/css/app.css', 'assets/css/content-typography.css',
    'assets/css/unit-content.css', 'assets/js/components/unit-content.js',
    'assets/css/biblioteca.css', 'assets/js/data/library.js', 'assets/js/views/library-view.js',
    'assets/js/components/library-icons.js',
    'projects/introducao/content.js', 'projects/boas-vindas/content.js', 'projects/unidade-1/content.js',
    'projects/conclusao/content.js',
    'projects/unidade-2/content.js', 'projects/unidade-2/styles.css', 'projects/unidade-2/tools.js',
    'projects/unidade-3/content.js', 'projects/unidade-3/source-content.js',
    'projects/unidade-3/interactions.js', 'projects/unidade-3/styles.css', 'projects/unidade-3/tools.js',
    'projects/unidade-4/content.js', 'projects/unidade-4/source-content.js',
    'projects/unidade-4/interactions.js', 'projects/unidade-4/styles.css', 'projects/unidade-4/tools.js',
    'assets/images/pnpic-main-logo.webp', 'assets/images/instituicoes-rodape.webp',
    'assets/images/unidades/unidade-01/figura-01-unidade-01.webp',
    'assets/images/unidades/unidade-01/figura-02-unidade-01.webp',
    'assets/images/unidades/unidade-01/figura-03-unidade-01.webp',
    'assets/images/unidades/unidade-01/historico-pics-sus.jpg',
    'assets/images/icones-de-conteudo/avaliacao-icon-maior.png',
    'assets/images/icones-de-conteudo/avaliacao-icon.png',
    'assets/images/icones-de-conteudo/baixar-recurso-icon.png',
    'assets/images/icones-de-conteudo/dialogando-com-pratica-icon-maior.png',
    'assets/images/icones-de-conteudo/dialogando-com-pratica-icon.png',
    'assets/images/icones-de-conteudo/glossario-icon-verde.png',
    'assets/images/icones-de-conteudo/lupa-mais-verde.png',
    'assets/images/icones-de-conteudo/material-complementar-icon-maior.png',
    'assets/images/icones-de-conteudo/saiba-mais-icon-maior.png',
    'assets/images/icones-de-conteudo/saiba-mais-icon.png',
    'assets/images/icones-de-conteudo/video-icon.png',
    'assets/images/slides-background/arquivos_enxoval_pnpic.jpg',
    'assets/images/slides-background/BG colorido.jpg',
    'assets/images/slides-background/BG.png',
    'assets/images/slides-background/caixa-de-dialogo.png',
    'assets/images/slides-background/elementos-visuais-bg-slide.png',
    'assets/flipbook/css/flipbook.css',
    'assets/flipbook/js/flipbook.js',
    'assets/flipbook/pdf/HQ_page-0001.pdf',
    'assets/flipbook/pdf/HQ_page-0001.flipbook/manifest.json',
    'assets/video/css/video-component.css',
    'assets/video/js/video-component.js',
    'assets/horizontal-timeline/css/horizontal-timeline.css',
    'assets/horizontal-timeline/js/horizontal-timeline.js',
    'assets/pillar-stack/css/pillar-stack.css',
    'assets/pillar-stack/js/pillar-stack.js',
];
const missing = required.filter((relative) => !fs.existsSync(path.join(root, relative)));
if (missing.length) {
    console.error('Arquivos obrigatórios ausentes:', missing.join(', '));
    process.exit(1);
}

const flipbookRoot = path.join(root, 'assets/flipbook');
const flipbookManifestPath = path.join(flipbookRoot, 'pdf/HQ_page-0001.flipbook/manifest.json');
const flipbookManifest = JSON.parse(fs.readFileSync(flipbookManifestPath, 'utf8'));
const flipbookPages = Array.isArray(flipbookManifest.pages) ? flipbookManifest.pages : [];

if (flipbookManifest.version !== 1 || flipbookManifest.pageCount !== 7 || flipbookPages.length !== 7) {
    console.error('Manifesto do flipbook inválido: eram esperadas 7 páginas.');
    process.exit(1);
}

if (flipbookPages.some((page, index) => Number(page.number) !== index + 1)) {
    console.error('Manifesto do flipbook inválido: numeração de páginas inconsistente.');
    process.exit(1);
}

if (flipbookPages[0]?.type !== 'hard' || flipbookPages.at(-1)?.type !== 'hard') {
    console.error('Manifesto do flipbook inválido: as capas inicial e final devem ser rígidas.');
    process.exit(1);
}

const flipbookManifestDirectory = path.dirname(flipbookManifestPath);
const flipbookReferences = [
    {label: 'PDF de origem', value: flipbookManifest.sourcePdf},
    ...flipbookPages.flatMap((page) => [
        {label: `imagem da página ${page.number}`, value: page.src},
        {label: `miniatura da página ${page.number}`, value: page.thumb},
    ]),
];
const invalidFlipbookReferences = [];
const missingFlipbookReferences = [];

for (const reference of flipbookReferences) {
    if (typeof reference.value !== 'string' || !reference.value.trim() || /^[a-z][a-z\d+.-]*:/i.test(reference.value) || reference.value.startsWith('//')) {
        invalidFlipbookReferences.push(reference.label);
        continue;
    }

    const target = path.resolve(flipbookManifestDirectory, reference.value);
    const relativeToFlipbook = path.relative(flipbookRoot, target);
    if (relativeToFlipbook.startsWith('..') || path.isAbsolute(relativeToFlipbook)) {
        invalidFlipbookReferences.push(reference.label);
    } else if (!fs.existsSync(target)) {
        missingFlipbookReferences.push(reference.label);
    }
}

if (invalidFlipbookReferences.length || missingFlipbookReferences.length) {
    if (invalidFlipbookReferences.length) console.error('Referências inválidas no flipbook:', invalidFlipbookReferences.join(', '));
    if (missingFlipbookReferences.length) console.error('Arquivos referenciados pelo flipbook ausentes:', missingFlipbookReferences.join(', '));
    process.exit(1);
}

const flipbookPdfPath = path.resolve(flipbookManifestDirectory, flipbookManifest.sourcePdf);
const flipbookPdfSignature = fs.readFileSync(flipbookPdfPath).subarray(0, 5).toString('ascii');
if (flipbookPdfSignature !== '%PDF-') {
    console.error('PDF do flipbook inválido: assinatura PDF não encontrada.');
    process.exit(1);
}

const files = [];
function walk(dir) {
    for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
        const full = path.join(dir, entry.name);
        if (['.git', 'dist', 'node_modules'].includes(entry.name)) continue;
        if (entry.isDirectory()) walk(full); else files.push(full);
    }
}
walk(root);
const forbidden = files.filter((file) => /#U00|[À-ž]/.test(path.basename(file)));
if (forbidden.length) {
    console.error('Nomes de arquivo não portáveis:', forbidden.map((f) => path.relative(root, f)).join(', '));
    process.exit(1);
}
for (const id of projectIds) {
    const html = fs.readFileSync(path.join(root, `projects/${id}/index.html`), 'utf8');
    if (!html.includes(`data-project="${id}"`) || !html.includes('<base href="../../">')) {
        throw new Error(`Entrada do projeto inválida: ${id}`);
    }
    const assets = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(match => match[1]);
    if (new Set(assets).size !== assets.length) throw new Error(`Dependência duplicada em ${id}.`);
    await collectProjectFiles(id);
}
console.log(`Validação concluída: ${files.length} arquivos e ${projectIds.length} projetos independentes verificados.`);
