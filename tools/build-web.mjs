// Builds dist/: only the files the web app needs, ready to drag onto a static host (Netlify Drop, Cloudflare Pages, GitHub Pages…).
// Usage: node tools/build-web.mjs   → dist/ (+ a fresh service-worker version)
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const root = path.resolve(import.meta.dirname, '..'), out = path.join(root, 'dist');
const KEEP = ['index.html', 'manifest.webmanifest', 'sw.js', 'src', 'data', 'demos', 'assets'];
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
const h = crypto.createHash('sha256'); let n = 0, bytes = 0;
const copy = (rel) => { const s = path.join(root, rel), d = path.join(out, rel), st = fs.statSync(s);
  if (st.isDirectory()) { fs.mkdirSync(d, { recursive: true }); for (const f of fs.readdirSync(s).sort()) if (!f.startsWith('.')) copy(path.join(rel, f)); return; }
  const buf = fs.readFileSync(s); fs.writeFileSync(d, buf); h.update(rel).update(buf); n++; bytes += buf.length; };
for (const k of KEEP) copy(k);
const version = h.digest('hex').slice(0, 10);
const sw = path.join(out, 'sw.js'); fs.writeFileSync(sw, fs.readFileSync(sw, 'utf8').replace("const VERSION = 'dev';", `const VERSION = '${version}';`));
fs.writeFileSync(path.join(out, '404.html'), fs.readFileSync(path.join(out, 'index.html')));
console.log(`dist/ ready: ${n + 1} files, ${(bytes / 1048576).toFixed(1)} MB, version ${version}`);
