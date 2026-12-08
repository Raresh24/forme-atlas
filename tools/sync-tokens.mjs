// Writes each style's palette/fonts from data/styles into demos/<id>.html between /*TOKENS*/ markers (single source of truth).
import fs from 'node:fs'; import path from 'node:path';
import { STYLES } from '../data/registry.js';
const root = path.resolve(import.meta.dirname, '..'); let n = 0;
for (const s of STYLES) {
  const f = path.join(root, 'demos', s.id + '.html'); if (!fs.existsSync(f)) continue;
  const v = (p, d) => `--bg:${p[0]};--surface:${p[1]};--text:${p[2]};--accent:${p[3]};--accent-2:${p[4]};--muted:${p[5]};` + (d ? '' : `--font-display:${s.font.dStack};--font-body:${s.font.bStack};--fw-d:${s.font.dw};--fw-b:${s.font.bw};` + s.extra.map((x, i) => `--x${i + 1}:${x};`).join('') + `--dur:${s.dna.dur};--ease:${s.dna.ease};--radius:${s.dna.r};`);
  const css = `/*TOKENS*/:root{${v(s.pal)}}` + (s.palDark ? `html[data-theme=dark]{${v(s.palDark, true)}}` : '') + `/*/TOKENS*/`;
  let h = fs.readFileSync(f, 'utf8'); const a = h.indexOf('/*TOKENS*/'), b = h.indexOf('/*/TOKENS*/'); if (a < 0 || b < 0) { console.log('no marker', s.id); continue; }
  h = h.slice(0, a) + css + h.slice(b + 11); fs.writeFileSync(f, h); n++;
}
console.log('synced', n, 'demos');
