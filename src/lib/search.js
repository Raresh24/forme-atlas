// Instant bilingual search: diacritic-insensitive, synonyms, fuzzy, highlight, zero-result suggestions + combinable filters + sorting.
import { STYLES } from '../../data/registry.js';
import { SYNONYMS, CATS, MOODS, PROJECTS } from '../../data/taxonomy.js';
import { hsl, hex2rgb } from '../../data/color.js';
const norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ß/g, 'ss');
export const tokenize = q => norm(q).split(/[^a-z0-9+#]+/).filter(Boolean);
export function lev(a, b, max = 2) { if (Math.abs(a.length - b.length) > max) return max + 1; let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const c = [i]; let best = i; for (let j = 1; j <= b.length; j++) { c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); best = Math.min(best, c[j]); } if (best > max) return max + 1; p = c; } return p[b.length]; }
export function hueFamily(s) { const [h, sa, l] = hsl(s.pal[3]); if (sa < 0.12) return 'neutral'; return h < 15 || h >= 345 ? 'red' : h < 45 ? 'orange' : h < 70 ? 'yellow' : h < 165 ? 'green' : h < 200 ? 'teal' : h < 255 ? 'blue' : h < 300 ? 'purple' : 'pink'; }
export const HUES = { red: ['Roșu', 'Red'], orange: ['Portocaliu', 'Orange'], yellow: ['Galben', 'Yellow'], green: ['Verde', 'Green'], teal: ['Turcoaz', 'Teal'], blue: ['Albastru', 'Blue'], purple: ['Violet', 'Purple'], pink: ['Roz', 'Pink'], neutral: ['Neutru', 'Neutral'] };
// index
const IDX = STYLES.map(s => {
  const f = { name: [s.name.ro, s.name.en, s.id.replace(/-/g, ' ')], alias: s.aliases, tag: [...s.tags.ro, ...s.tags.en], cat: s.cats.flatMap(c => [CATS[c]?.ro, CATS[c]?.en]), mood: [MOODS[s.mood]?.ro, MOODS[s.mood]?.en], proj: s.projects.flatMap(p => [PROJECTS[p]?.ro, PROJECTS[p]?.en]), desc: [s.desc.ro, s.desc.en] };
  const W = { name: 10, alias: 7, tag: 5, cat: 4, mood: 3, proj: 2, desc: 1 }; const words = new Map(); const full = {};
  for (const k in f) { full[k] = norm(f[k].filter(Boolean).join(' | ')); for (const w of new Set(tokenize(full[k]))) words.set(w, Math.max(words.get(w) || 0, W[k])); }
  return { s, full, words, W, hue: hueFamily(s) };
});
const vocab = [...new Set(IDX.flatMap(i => [...i.words.keys()]))].filter(w => w.length > 2);
function expand(tok) { const out = [[tok, 1]]; (SYNONYMS[tok] || []).forEach(x => out.push([norm(x), .6])); return out; }
function tokScore(ix, tok) {
  let best = 0;
  for (const [t, wt] of expand(tok)) {
    for (const [w, fw] of ix.words) {
      let sc = 0; if (w === t) sc = fw * 3; else if (t.length >= 2 && w.startsWith(t)) sc = fw * 2; else if (t.length >= 3 && w.includes(t)) sc = fw * 1;
      else if (t.length >= 4) { const d = lev(w, t, t.length >= 7 ? 2 : 1); if (d <= (t.length >= 7 ? 2 : 1)) sc = fw * (1.2 - d * .3); }
      best = Math.max(best, sc * wt);
    }
  }
  return best;
}
export function search(q) { const toks = tokenize(q); if (!toks.length) return null; const res = []; for (const ix of IDX) { let tot = 0, ok = true; for (const t of toks) { const sc = tokScore(ix, t); if (!sc) { ok = false; break; } tot += sc; } if (ok) res.push({ id: ix.s.id, score: tot }); } return res.sort((a, b) => b.score - a.score); }
export function suggest(q) {
  const toks = tokenize(q); const out = new Set();
  for (const t of toks) { if (t.length < 3) continue; const c = vocab.map(w => [w, lev(w, t, 3)]).filter(x => x[1] <= 3).sort((a, b) => a[1] - b[1]).slice(0, 2); c.forEach(x => out.add(x[0])); }
  const partial = toks.length > 1 ? toks.filter(t => IDX.some(i => tokScore(i, t))) : [];
  return { words: [...out].slice(0, 4), partial, popular: ['neon', 'minimal', 'retro', 'dark', '3d', 'game', 'editorial', 'glass'] };
}
// highlight (diacritic-insensitive): returns safe HTML
export function highlight(text, q) {
  const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const toks = tokenize(q).filter(t => t.length > 1); if (!toks.length) return esc(text);
  let nt = '', map = []; for (let i = 0; i < text.length; i++) { const n = norm(text[i]); for (let k = 0; k < n.length; k++) { nt += n[k]; map.push(i); } }
  const mark = new Array(text.length).fill(false);
  for (const t of toks) for (const [x] of expand(t).slice(0, 1)) { let p = 0; while ((p = nt.indexOf(x, p)) >= 0) { for (let k = p; k < p + x.length; k++) mark[map[k]] = true; p += x.length; } }
  let o = '', on = false; for (let i = 0; i < text.length; i++) { if (mark[i] !== on) { o += on ? '</mark>' : '<mark>'; on = mark[i]; } o += esc(text[i]); } return o + (on ? '</mark>' : '');
}
// filters
export const FILTER_DEFS = [
  { k: 'cat', label: ['Categorie', 'Category'], opts: () => Object.entries(CATS).map(([v, l]) => [v, l]), test: (s, v) => s.cats.includes(v) },
  { k: 'theme', label: ['Temă', 'Theme'], opts: () => [['light', { ro: 'Deschisă', en: 'Light' }], ['dark', { ro: 'Întunecată', en: 'Dark' }]], test: (s, v) => s.themes.includes(v) },
  { k: 'mo', label: ['Mișcare', 'Motion'], opts: () => [['low', { ro: 'Redusă (0–2)', en: 'Low (0–2)' }], ['mid', { ro: 'Medie (3)', en: 'Medium (3)' }], ['high', { ro: 'Intensă (4–5)', en: 'High (4–5)' }]], test: (s, v) => v === 'low' ? s.mo <= 2 : v === 'mid' ? s.mo === 3 : s.mo >= 4 },
  { k: 'ix', label: ['Interactivitate', 'Interactivity'], opts: () => [['low', { ro: 'Redusă (0–2)', en: 'Low (0–2)' }], ['mid', { ro: 'Medie (3)', en: 'Medium (3)' }], ['high', { ro: 'Bogată (4–5)', en: 'Rich (4–5)' }]], test: (s, v) => v === 'low' ? s.ix <= 2 : v === 'mid' ? s.ix === 3 : s.ix >= 4 },
  { k: 'cx', label: ['Complexitate', 'Complexity'], opts: () => [['1', { ro: 'Foarte simplu', en: 'Very simple' }], ['2', { ro: 'Simplu', en: 'Simple' }], ['3', { ro: 'Mediu', en: 'Medium' }], ['4', { ro: 'Avansat', en: 'Advanced' }], ['5', { ro: 'Expert', en: 'Expert' }]], test: (s, v) => s.cx === +v },
  { k: 'proj', label: ['Tip proiect', 'Project type'], opts: () => Object.entries(PROJECTS).filter(([k]) => k !== 'custom').map(([v, l]) => [v, l]), test: (s, v) => s.projects.includes(v) },
  { k: 'mood', label: ['Atmosferă', 'Atmosphere'], opts: () => Object.entries(MOODS).map(([v, l]) => [v, l]), test: (s, v) => s.mood === v },
  { k: 'hue', label: ['Paletă (accent)', 'Palette (accent)'], opts: () => Object.entries(HUES).map(([v, l]) => [v, { ro: l[0], en: l[1] }]), test: (s, v) => hueFamily(s) === v },
];
export const SORTS = [['rec', 'Recomandat', 'Recommended'], ['az', 'A–Z', 'A–Z'], ['cx-', 'Complexitate ↑', 'Complexity ↑'], ['cx+', 'Complexitate ↓', 'Complexity ↓'], ['mo+', 'Mișcare ↓', 'Motion ↓'], ['ix+', 'Interactivitate ↓', 'Interactivity ↓'], ['orig', 'Originalitate ↓', 'Originality ↓'], ['new', 'Ordine inversă', 'Reverse order']];
export function query(state, lang) {
  const { q = '', f = {}, sort = 'rec' } = state; let list = STYLES.slice(); let scores = null;
  if (q.trim()) { const r = search(q); scores = new Map(r.map(x => [x.id, x.score])); list = list.filter(s => scores.has(s.id)); }
  for (const d of FILTER_DEFS) { const sel = f[d.k]; if (sel?.length) list = list.filter(s => sel.some(v => d.test(s, v))); }
  const by = { rec: (a, b) => a.n - b.n, az: (a, b) => a.name[lang].localeCompare(b.name[lang], lang), 'cx-': (a, b) => a.cx - b.cx || a.n - b.n, 'cx+': (a, b) => b.cx - a.cx || a.n - b.n, 'mo+': (a, b) => b.mo - a.mo || a.n - b.n, 'ix+': (a, b) => b.ix - a.ix || a.n - b.n, orig: (a, b) => b.orig - a.orig || a.n - b.n, new: (a, b) => b.n - a.n };
  list.sort(scores && sort === 'rec' ? (a, b) => scores.get(b.id) - scores.get(a.id) || a.n - b.n : by[sort] || by.rec);
  return list;
}
