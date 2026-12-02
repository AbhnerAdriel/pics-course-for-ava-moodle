import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const workspace = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const directoryArg = process.argv.indexOf('--dir');
const root = directoryArg < 0 ? workspace : path.resolve(workspace, process.argv[directoryArg + 1] || '.');
if (path.relative(workspace, root).startsWith('..')) throw new Error('A pasta deve pertencer ao projeto.');
const port = Number(process.env.PORT || 8080);
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.pdf':'application/pdf','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'};

http.createServer((req, res) => {
    let pathname;
    try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
    catch { res.writeHead(400); res.end('Caminho inválido'); return; }
    const relative = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    let file = path.resolve(root, relative);
    const resolved = path.relative(root, file);
    if (resolved.startsWith('..') || path.isAbsolute(resolved)) {
        res.writeHead(403); res.end('Acesso negado'); return;
    }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
        res.writeHead(404, {'content-type':'text/plain; charset=utf-8'}); res.end('Não encontrado'); return;
    }
    res.writeHead(200, {'content-type': types[path.extname(file)] || 'application/octet-stream', 'cache-control':'no-cache'});
    fs.createReadStream(file).pipe(res);
}).listen(port, '127.0.0.1', () => console.log(`Curso disponível em http://localhost:${port}`));
