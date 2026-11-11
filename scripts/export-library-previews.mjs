import {spawn} from 'node:child_process';
import {mkdir, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {libraryArtifacts} from '../assets/js/data/library.js';
import {libraryIcon} from '../assets/js/components/library-icons.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const imageDirectory = './assets/images/library';
await mkdir(path.join(root, imageDirectory), {recursive: true});
const escapeXml = value => String(value).replace(/[&<>"']/g, character =>
    ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;'}[character]));

// Títulos curtos mantêm as ilustrações legíveis mesmo na visualização em lista.
const labels = {
    'video-cuidados': ['Cuidado integral', 'Vídeo de exemplo'],
    'video-va4': ['PICS no território', 'Relato de experiência'],
    'video-territorio-1': ['PICS no território', 'Programa de TV · Bloco 1'],
    'video-territorio-2': ['PICS no território', 'Programa de TV · Bloco 2'],
    'curso-yoga': ['Curso de Yoga', 'AVASUS'],
    'curso-meditacao': ['Curso de Meditação', 'AVASUS'],
    'bvs-yoga': ['Evidências sobre Yoga', 'BVS MTCI'],
    'bvs-meditacao': ['Evidências sobre Meditação', 'BVS MTCI'],
};

function illustration(type, lines, domain = '') {
    const typeLabel = {pdf: 'DOCUMENTO PDF', video: 'VÍDEO', link: 'LINK EXTERNO'}[type];
    const icon = libraryIcon(type).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480">
  <rect width="640" height="480" rx="24" fill="#f6f5ee"/>
  <circle cx="638" cy="4" r="210" fill="#dfe8dc"/>
  <circle cx="-24" cy="480" r="162" fill="#e9edda"/>
  <rect x="140" y="64" width="360" height="208" rx="20" fill="#fff" stroke="#d8dfcf" stroke-width="2"/>
  <path d="M140 99h360" stroke="#d8dfcf" stroke-width="2"/>
  <g fill="#bf8b28"><circle cx="162" cy="82" r="4"/><circle cx="178" cy="82" r="4"/><circle cx="194" cy="82" r="4"/></g>
  <g transform="translate(262 113) scale(4.833333)" fill="none" stroke="#526741" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">${icon}</g>
  <g font-family="Arial, sans-serif" text-anchor="middle">
    <text x="320" y="312" font-size="16" font-weight="700" letter-spacing="2" fill="#526741">${typeLabel}</text>
    <text x="320" y="354" font-size="29" font-weight="700" fill="#283425">${escapeXml(lines[0])}</text>
    <text x="320" y="388" font-size="23" fill="#526741">${escapeXml(lines[1] || '')}</text>
    <text x="320" y="438" font-size="18" fill="#65705e">${escapeXml(domain)}</text>
  </g>
</svg>
`;
}

const previews = {};
const jobs = [];
for (const type of ['pdf', 'video', 'link']) {
    const lines = {pdf: ['Documento em PDF', 'Material de leitura'],
        video: ['Conteúdo em vídeo', 'Material audiovisual'], link: ['Recurso na web', 'Leitura e aprofundamento']}[type];
    jobs.push({id: `tipo-${type}`, svg: illustration(type, lines), longEdge: 640,
        destination: path.join(root, imageDirectory, `tipo-${type}.webp`)});
}

for (const artifact of libraryArtifacts) {
    const basename = artifact.id.toLowerCase().replace(/[^a-z0-9-]/g, '-');
    if (artifact.type === 'pdf') {
        if (!artifact.url.startsWith('./assets/')) {
            console.warn(`${artifact.id}: PDF sem arquivo local; será usada a ilustração do tipo PDF.`);
            continue;
        }
        const source = fileURLToPath(new URL(artifact.url, new URL('../', import.meta.url)));
        const relative = path.relative(root, source);
        if (relative.startsWith('..') || path.isAbsolute(relative)) throw new Error('PDF fora do projeto');
        const image = `${imageDirectory}/${basename}.webp`;
        previews[artifact.id] = {source: artifact.url, image};
        jobs.push({id: artifact.id, source, destination: path.join(root, image)});
    } else {
        const image = `${imageDirectory}/${basename}.webp`;
        const domain = artifact.url ? new URL(artifact.url).hostname.replace(/^www\./, '') : '';
        jobs.push({id: artifact.id, svg: illustration(artifact.type, labels[artifact.id] || [artifact.typeLabel], domain),
            longEdge: 640, destination: path.join(root, image)});
        previews[artifact.id] = {image, width: 640, height: 480};
    }
}

if (jobs.length) {
    const python = process.env.PYTHON_BIN || (process.platform === 'win32' ? 'python' : 'python3');
    const output = await new Promise((resolve, reject) => {
        const child = spawn(python, [fileURLToPath(new URL('./render-library-pdfs.py', import.meta.url))],
            {cwd: root, windowsHide: true, env: {...process.env, PYTHONUTF8: '1'}, stdio: ['pipe', 'pipe', 'pipe']});
        let stdout = '';
        let stderr = '';
        child.stdout.setEncoding('utf8').on('data', data => { stdout += data; });
        child.stderr.setEncoding('utf8').on('data', data => { stderr += data; });
        child.on('error', reject);
        child.on('close', code => code === 0 ? resolve(stdout) : reject(new Error(
            `Falha ao renderizar as imagens. Instale scripts/requirements-previews.txt e confira PYTHON_BIN.\n${stderr}`)));
        child.stdin.on('error', () => {}); // O erro do processo já informa a falha de renderização.
        child.stdin.end(JSON.stringify(jobs));
    });
    for (const {id, ...rendered} of JSON.parse(output)) {
        if (previews[id]) Object.assign(previews[id], rendered);
    }
}

await writeFile(path.join(root, 'assets/js/data/library-previews.js'),
    '// Gerado por npm run export:library. Não editar manualmente.\n' +
    '// source e sha256 identificam o PDF cuja primeira página foi renderizada.\n' +
    `export const libraryPreviews = Object.freeze(${JSON.stringify(previews, null, 4)});\n`);
const pdfCount = jobs.filter(job => job.source).length;
console.log(`${pdfCount} primeiras páginas de PDFs e ${Object.keys(previews).length - pdfCount} ilustrações de materiais geradas em WebP.`);
