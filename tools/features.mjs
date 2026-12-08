// Computes image features for every style cover (real screenshots) at build time → data/features.json
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const root = path.resolve(import.meta.dirname, '..'); const req = createRequire(import.meta.url);
let sharp; try { sharp = req('/opt/npm-tools/node_modules/sharp'); } catch { sharp = req('sharp'); }
const { extract } = await import('../src/lib/features.js'); const IMG = JSON.parse(fs.readFileSync(path.join(root, 'data/images.json'), 'utf8')); const out = {};
for (const [id, m] of Object.entries(IMG)) { const f = path.join(root, m.cover.src); const { data, info } = await sharp(f).resize({ width: 128, height: 128, fit: 'inside' }).removeAlpha().raw().toBuffer({ resolveWithObject: true }); const x = extract(data, info.width, info.height, 3); const r = v => Math.round(v * 1000) / 1000; out[id] = { L: r(x.L), Lsd: r(x.Lsd), S: r(x.S), warm: r(x.warm), edge: r(x.edge), color: r(x.color), palette: x.palette.map(p => ({ rgb: p.rgb, w: r(p.w) })) }; }
fs.writeFileSync(path.join(root, 'data/features.json'), JSON.stringify(out)); console.log('features for', Object.keys(out).length, 'covers');
