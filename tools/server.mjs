import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const root = path.resolve(import.meta.dirname, '..');
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.md': 'text/markdown; charset=utf-8', '.txt': 'text/plain; charset=utf-8' };
import { status, handleSuggest } from '../api/_ai.js'; // optional AI suggestions; see api/_ai.js
export function start(port = 5173, quiet = false) {
  const srv = http.createServer((req, res) => {
    if (req.url === '/api/ai-status') { res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify(status())); return; }
    if (req.url === '/api/suggest' && req.method === 'POST') { let b = ''; req.on('data', c => { b += c; if (b.length > 100000) req.destroy(); }); req.on('end', async () => { const [code, out] = await handleSuggest({ body: b, code: req.headers['x-forme-code'], ip: req.socket.remoteAddress }); res.writeHead(code, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify(out)); }); return; }
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(root, p);
    if (!f.startsWith(root) || /\/\.(?!well)/.test(f.slice(root.length))) { res.writeHead(403).end('forbidden'); return; }
    fs.readFile(f, (e, d) => { if (e) { res.writeHead(404, { 'content-type': 'text/plain' }).end('not found'); return; } res.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream', 'access-control-allow-origin': '*', 'cache-control': 'no-cache' }).end(d); });
  });
  return new Promise(r => srv.listen(port, () => { if (!quiet) console.log(`Forme running at http://localhost:${srv.address().port}`); r(srv); }));
}
