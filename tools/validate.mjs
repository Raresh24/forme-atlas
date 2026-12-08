// Validates the whole inventory: styles, DNA, blueprints, demos, images, 240 prompt texts. `--export` also writes prompts/ files.
import fs from 'node:fs'; import path from 'node:path';
import { STYLES, BY_ID, ORDER } from '../data/registry.js';
import { CATS, MOODS, PROJECTS, GOALS, SECTIONS, SECTION_TITLE, LAYOUTS, SHAPES } from '../data/taxonomy.js';
import { composePrompt, canonicalAll, mergeStyles, joinSections } from '../data/compose.js';
import { contrast, isHex } from '../data/color.js';
const root = path.resolve(import.meta.dirname, '..'); const exportMode = process.argv.includes('--export');
const errs = [], warns = []; const E = m => errs.push(m), W = m => warns.push(m);
const imgFile = path.join(root, 'data/images.json'); const IMG = fs.existsSync(imgFile) ? JSON.parse(fs.readFileSync(imgFile, 'utf8')) : null;
if (STYLES.length !== 40) E(`expected 40 styles, got ${STYLES.length}`);
if (new Set(ORDER).size !== ORDER.length) E('duplicate ids in ORDER');
let blueprints = 0, dna = 0, demos = 0;
for (const s of STYLES) {
  const t = `[${s.id}]`;
  for (const k of ['name', 'desc', 'resp']) for (const l of ['ro', 'en']) if (!s[k][l] || s[k][l].length < 3) E(`${t} ${k}.${l} missing`);
  if (!s.cats.length || s.cats.some(c => !CATS[c])) E(`${t} bad categories ${s.cats}`);
  if (!MOODS[s.mood]) E(`${t} bad mood`); if (s.projects.some(p => !PROJECTS[p])) E(`${t} bad project type`);
  if (!LAYOUTS[s.lay]) E(`${t} bad layout`); if (!SHAPES[s.shape]) E(`${t} bad shape`);
  if (s.pal.length !== 6 || !s.pal.every(isHex)) E(`${t} palette invalid`);
  if (s.palDark && (s.palDark.length !== 6 || !s.palDark.every(isHex))) E(`${t} palDark invalid`);
  if (s.themes.length === 2 && !s.palDark) E(`${t} supports both themes but has no palDark`);
  for (const [label, p] of [['light', s.pal], ['dark', s.palDark]]) if (p) { const cb = contrast(p[2], p[0]), cs = contrast(p[2], p[1]); if (cb < 4.5) E(`${t} ${label} text/bg contrast ${cb.toFixed(2)} < 4.5`); if (cs < 4.5) E(`${t} ${label} text/surface contrast ${cs.toFixed(2)} < 4.5`); if (contrast(p[5], p[0]) < 3) W(`${t} ${label} muted/bg ${contrast(p[5], p[0]).toFixed(2)} < 3`); }
  if (s.similar.some(x => !BY_ID[x])) E(`${t} unknown similar id ${s.similar.filter(x => !BY_ID[x])}`);
  if (s.similar.length < 2) W(`${t} fewer than 2 similar`);
  const bpKeys = ['comp', 'type', 'color', 'img', 'nav', 'mot', 'ix', 'avoid']; let ok = true;
  for (const l of ['ro', 'en']) for (const k of bpKeys) if (!s.bp[l][k] || s.bp[l][k].length < 20) { E(`${t} blueprint ${l}.${k} missing/short`); ok = false; }
  if (ok) blueprints++;
  if (s.dna.comps.length >= 4 && s.dna.tex.ro && s.dna.st.en && s.font.d && s.font.b && s.dna.sc) dna++; else E(`${t} DNA incomplete`);
  for (const k of ['pros', 'cons', 'tags']) for (const l of ['ro', 'en']) if (!s[k][l].length) E(`${t} ${k}.${l} empty`); else if (s[k].ro.length !== s[k].en.length) W(`${t} ${k} RO/EN length differ`);
  if (fs.existsSync(path.join(root, 'demos', s.id + '.html'))) { demos++; const h = fs.readFileSync(path.join(root, 'demos', s.id + '.html'), 'utf8'); if (!h.includes('/*TOKENS*/')) E(`${t} demo lacks /*TOKENS*/ marker`); if (!h.includes('id="intro"') || !h.includes('id="components"') || !h.includes('id="exercise"')) W(`${t} demo lacks intro/components/exercise zones`); if (!h.includes('data-ix=')) E(`${t} demo has no data-ix interactions`); } else if (process.argv.includes('--demos')) E(`${t} demo missing`);
  if (IMG) { const im = IMG[s.id]; if (!im) E(`${t} no images in manifest`); else { const all = [im.cover, ...im.gallery]; if (im.gallery.length < 4 || im.gallery.length > 6) E(`${t} gallery has ${im.gallery.length} images (need 4–6)`); for (const x of all) { if (!fs.existsSync(path.join(root, x.src))) E(`${t} missing file ${x.src}`); if (!x.alt?.ro || !x.alt?.en) E(`${t} image ${x.id} missing alt`); if (!x.w || !x.h) E(`${t} image ${x.id} no size`); } } }
}
// duplicate images (hash)
if (IMG) { const seen = new Map(); for (const [id, im] of Object.entries(IMG)) for (const x of [im.cover, ...im.gallery]) { if (!x.hash) continue; if (seen.has(x.hash)) E(`duplicate image ${x.id} == ${seen.get(x.hash)}`); else seen.set(x.hash, x.id); } }
// prompts
const all = canonicalAll(STYLES); const shingle = t => { const w = t.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, ' ').split(/\s+/).filter(Boolean); const s = new Set(); for (let i = 0; i < w.length - 3; i++) s.add(w.slice(i, i + 4).join(' ')); return s; };
const jac = (a, b) => { let i = 0; for (const x of a) if (b.has(x)) i++; return i / (a.size + b.size - i); };
const sh = all.map(p => shingle(p.text)); let minLen = 1e9, maxLen = 0; const len = [];
all.forEach((p, i) => { const L = p.text.split(/\s+/).length; len.push(L); minLen = Math.min(minLen, L); maxLen = Math.max(maxLen, L);
  for (const k of SECTIONS) { if (!p.sections[k] || p.sections[k].length < 60) E(`prompt ${p.styleId}/${p.goal}/${p.lang} section ${k} missing or short`); }
  if (/\{\w+\}/.test(p.text)) E(`prompt ${p.styleId}/${p.goal}/${p.lang} has unfilled placeholder: ${p.text.match(/\{\w+\}/)[0]}`);
  if (/undefined|NaN|\[object/.test(p.text)) E(`prompt ${p.styleId}/${p.goal}/${p.lang} contains undefined/NaN`);
  if (!/[.!?)”"]$/.test(p.text.trim())) W(`prompt ${p.styleId}/${p.goal}/${p.lang} may be truncated (ends: ${p.text.slice(-20)})`); });
if (all.length !== 240) E(`expected 240 prompt versions, got ${all.length}`);
// equivalence RO/EN: same section structure, comparable length ratio
let eqBad = 0; for (let i = 0; i < all.length; i += 2) { const ro = all[i], en = all[i + 1]; const a = ro.text.split(/\s+/).length, b = en.text.split(/\s+/).length; const ratio = a / b; if (ratio < .75 || ratio > 1.4) { W(`RO/EN length ratio ${ratio.toFixed(2)} for ${ro.styleId}/${ro.goal}`); eqBad++; }
  for (const k of SECTIONS) if (!!ro.sections[k] !== !!en.sections[k]) E(`RO/EN section mismatch ${ro.styleId}/${ro.goal}/${k}`);
  const hexes = t => (t.match(/#[0-9A-Fa-f]{6}\b/g) || []).map(x => x.toUpperCase()).sort().join(','); if (hexes(ro.text) !== hexes(en.text)) E(`RO/EN HEX sets differ ${ro.styleId}/${ro.goal}`); }
// similarity: same language, same style, different goals; and same goal, different styles
let maxSameStyle = 0, maxCross = 0, crossPair = '';
const idx = (si, g, l) => si * 6 + g * 2 + (l === 'ro' ? 0 : 1);
for (let si = 0; si < STYLES.length; si++) for (const l of ['ro', 'en']) for (let g1 = 0; g1 < 3; g1++) for (let g2 = g1 + 1; g2 < 3; g2++) maxSameStyle = Math.max(maxSameStyle, jac(sh[idx(si, g1, l)], sh[idx(si, g2, l)]));
for (let g = 0; g < 3; g++) for (let a = 0; a < STYLES.length; a++) for (let b = a + 1; b < STYLES.length; b++) { const j = jac(sh[idx(a, g, 'en')], sh[idx(b, g, 'en')]); if (j > maxCross) { maxCross = j; crossPair = `${STYLES[a].id}/${STYLES[b].id}/${GOALS[g]}`; } }
if (maxSameStyle > .65) W(`high similarity between goals of one style: ${maxSameStyle.toFixed(2)}`);
if (maxCross > .6) W(`high similarity between styles: ${maxCross.toFixed(2)} ${crossPair}`);
// style distinctness: compare style-specific (B,D,E,G) content between styles
// builder + mixer smoke tests
for (const opt of [{ motion: 'minimal', interactivity: 'low', tech: 'React', project: 'saas', palette: ['#FFFFFF', '#F5F5F5', '#BBBBBB', '#FF0000', '#00FF00', '#CCCCCC'] }, { motion: 'immersive', interactivity: 'high', tech: 'Vue', project: 'dashboard' }]) for (const g of GOALS) for (const l of ['ro', 'en']) { const r = composePrompt(BY_ID['kinetic-typography'], g, l, opt); if (/\{\w+\}/.test(r.text)) E('builder placeholder leak'); }
const hy = mergeStyles(BY_ID['liquid-glass'], BY_ID['neo-brutalism'], { dominant: 'a', weight: 70, props: { typography: 'b' } }); for (const g of GOALS) for (const l of ['ro', 'en']) { const r = composePrompt(hy, g, l); if (/\{\w+\}|undefined|NaN/.test(r.text)) E('hybrid leak'); }
console.log(`styles ${STYLES.length} | blueprints ${blueprints} | dna ${dna} | demos ${demos} | prompt versions ${all.length} (${all.length / 2} distinct x2 langs) | words min/max ${minLen}/${maxLen} | maxSim sameStyle ${maxSameStyle.toFixed(2)} cross ${maxCross.toFixed(2)} (${crossPair}) | RO/EN ratio flags ${eqBad}`);
if (exportMode) { const out = path.join(root, 'prompts'); fs.rmSync(out, { recursive: true, force: true }); for (const p of all) { const d = path.join(out, p.lang); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, `${String(BY_ID[p.styleId].n).padStart(2, '0')}-${p.styleId}.${p.goal}.${p.lang}.md`), `# ${BY_ID[p.styleId].name[p.lang]} — ${p.goal}\n\n${p.text}\n`); } fs.writeFileSync(path.join(out, 'inventory.json'), JSON.stringify({ styles: STYLES.length, prompts: all.length, files: all.map(p => `${p.lang}/${p.styleId}.${p.goal}`) }, null, 1)); console.log('exported', all.length, 'files to prompts/'); }
console.log(`warnings: ${warns.length}`); warns.slice(0, 25).forEach(w => console.log('  warn:', w));
if (errs.length) { console.log(`ERRORS: ${errs.length}`); errs.slice(0, 40).forEach(e => console.log('  ERR:', e)); process.exit(1); } else console.log('OK — no errors');
