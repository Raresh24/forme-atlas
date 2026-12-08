// Differentiation audit: perceptual similarity between the 40 demos, computed from real screenshots.
// Usage: node tools/audit.mjs --iter first|final [--threshold 0.80] [--json out.json]
// Similarity = mean over views (cover, components, exercise) of src/lib/features.js similarity (palette, lightness, contrast, saturation, warmth, edge density).
// This measures LOOK (colour/tone/busyness) only — not layout, type or interaction; those are checked by eye in the audit gallery.
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const root = path.resolve(import.meta.dirname, '..'); const req = createRequire(import.meta.url);
let sharp; try { sharp = req('/opt/npm-tools/node_modules/sharp'); } catch { sharp = req('sharp'); }
const { extract, similarity } = await import('../src/lib/features.js'); const { STYLES } = await import('../data/registry.js');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const iter = arg('iter', 'first'), TH = +arg('threshold', 0.8), VIEWS = ['cover', 'components', 'exercise'];
const dir = iter === 'final' ? id => path.join(root, 'assets/img', id) : id => path.join(root, 'audit', iter, id);
const F = {};
for (const s of STYLES) { F[s.id] = {}; for (const v of VIEWS) { const f = path.join(dir(s.id), v + '.webp'); if (!fs.existsSync(f)) continue; const { data, info } = await sharp(f).resize({ width: 128, height: 128, fit: 'inside' }).removeAlpha().raw().toBuffer({ resolveWithObject: true }); F[s.id][v] = extract(data, info.width, info.height, 3); } }
const sim = (a, b) => { const r = VIEWS.filter(v => F[a][v] && F[b][v]).map(v => similarity(F[a][v], F[b][v]).score); return r.reduce((x, y) => x + y, 0) / (r.length || 1); };
// Ground colour = heaviest palette cluster of the cover; ΔE76 in CIE Lab. The overall similarity is dominated by lightness/contrast/edges, so a ground-colour distance is reported next to it.
const lab = ([r, g, b]) => { const f = v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; const R = f(r), G = f(g), B = f(b); const X = (.4124 * R + .3576 * G + .1805 * B) / .95047, Y = .2126 * R + .7152 * G + .0722 * B, Z = (.0193 * R + .1192 * G + .9505 * B) / 1.08883; const t = v => v > .008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116; return [116 * t(Y) - 16, 500 * (t(X) - t(Y)), 200 * (t(Y) - t(Z))]; };
const dE = (a, b) => Math.hypot(...lab(a).map((v, i) => v - lab(b)[i]));
const ground = {}; for (const s of STYLES) { const p = F[s.id].cover.palette.slice().sort((a, b) => b.w - a.w)[0]; ground[s.id] = p.rgb.map(Math.round); }
const hex = c => '#' + c.map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
const pairs = []; for (let i = 0; i < STYLES.length; i++) for (let j = i + 1; j < STYLES.length; j++) pairs.push({ a: STYLES[i].id, b: STYLES[j].id, s: Math.round(sim(STYLES[i].id, STYLES[j].id) * 1000) / 1000, de: Math.round(dE(ground[STYLES[i].id], ground[STYLES[j].id]) * 10) / 10 });
pairs.sort((x, y) => y.s - x.s);
// union-find groups above threshold
const par = {}; const find = x => par[x] === x ? x : (par[x] = find(par[x])); STYLES.forEach(s => par[s.id] = s.id); pairs.filter(p => p.s >= TH).forEach(p => { par[find(p.a)] = find(p.b); });
const groups = {}; STYLES.forEach(s => (groups[find(s.id)] ||= []).push(s.id)); const grp = Object.values(groups).filter(g => g.length > 1);
const vals = pairs.map(p => p.s); const mean = vals.reduce((a, b) => a + b, 0) / vals.length; const DE = +arg('de', 12); const conf = pairs.filter(p => p.s >= TH && p.de < DE); const out = { ground: Object.fromEntries(Object.entries(ground).map(([k, v]) => [k, hex(v)])), deThreshold: DE, confusable: conf, confusableCount: conf.length, sameGround: pairs.filter(p => p.de < DE).length, iter, threshold: TH, views: VIEWS, count: STYLES.length, pairs: pairs.length, mean: Math.round(mean * 1000) / 1000, max: pairs[0], top: pairs.slice(0, 25), groups: grp, above: pairs.filter(p => p.s >= TH).length };
const o = arg('json', ''); if (o) fs.writeFileSync(path.resolve(root, o), JSON.stringify(out, null, 1));
console.log(`confusable (sim>=${TH} and ground ΔE<${DE}): ${conf.length}; pairs with ΔE<${DE}: ${out.sameGround}`); conf.slice(0, 12).forEach(p => console.log('   !', p.s.toFixed(3), 'ΔE', p.de, p.a, '~', p.b));
console.log(`iter=${iter} pairs=${out.pairs} mean=${out.mean} max=${pairs[0].a}/${pairs[0].b}=${pairs[0].s} above ${TH}: ${out.above} groups: ${grp.length}`); pairs.slice(0, 15).forEach(p => console.log('  ', p.s.toFixed(3), p.a, '~', p.b)); grp.forEach(g => console.log('  group:', g.join(', ')));
