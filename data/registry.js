// Style registry. Add a style: create data/styles/<id>.js and append the id to ORDER. Nothing else changes.
import { isHex } from './color.js';
export const ORDER = ['neo-brutalism','swiss-grid','kinetic-typography','liquid-glass','aurora-gradient','dark-futuristic','spatial-ui','immersive-3d','pixel-art','accessible-calm',
 'bento-grid','editorial-magazine','y2k-chrome','memphis-pop','synthwave-grid','claymorphism','soft-neumorphism','organic-fluid','paper-collage','terminal-tui',
 'blueprint-technical','art-deco-luxe','wabi-sabi-minimal','scrollytelling','conversational-ui','data-dense-dashboard','command-palette-saas','retro-desktop','comic-halftone','risograph-duotone',
 'grainy-gradient','noir-cinematic','botanical-earth','isometric-world','skeuo-hardware','neon-maximalism','dopamine-playful','spotlight-cursor','rpg-quest-ui','anti-design-chaos'];
const P = p => ({ ro: p[0], en: p[1] });
const L = (p, sep = ';') => ({ ro: p[0].split(sep).map(s => s.trim()).filter(Boolean), en: p[1].split(sep).map(s => s.trim()).filter(Boolean) });
const csv = s => s.split(',').map(x => x.trim()).filter(Boolean);
export const FALLBACK = { sans: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif', serif: 'Georgia, "Times New Roman", serif', mono: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace', display: 'Impact, "Arial Black", system-ui, sans-serif' };
export function normalize(r, i) {
  const bp = {}; for (const lang of ['ro', 'en']) { bp[lang] = {}; for (const k of Object.keys(r.bp)) bp[lang][k] = r.bp[k][lang === 'ro' ? 0 : 1]; }
  return {
    id: r.id, n: i + 1, name: P(r.name), aliases: csv(r.al), desc: P(r.desc), cats: csv(r.cats), tags: L(r.tags, ','),
    cx: r.cx, mo: r.mo, ix: r.ix, themes: r.th === 'both' ? ['light', 'dark'] : [r.th], mood: r.mood, projects: csv(r.proj),
    pros: L(r.pros), cons: L(r.cons), pal: r.pal, palDark: r.palDark || null, extra: r.x || [],
    font: { ...r.font, dStack: `'${r.font.d}', ${FALLBACK[r.font.df]}`, bStack: `'${r.font.b}', ${FALLBACK[r.font.bf]}` },
    dna: { ...r.dna, tex: P(r.dna.tex), grid: P(r.dna.grid), st: P(r.dna.st), comps: csv(r.dna.comps) },
    lay: r.lay, shape: r.shape, dens: r.dens, expr: r.expr, orig: r.orig, similar: csv(r.sim), cov: r.cov, bp, resp: P(r.resp),
  };
}
export async function loadStyles() {
  const mods = await Promise.all(ORDER.map(id => import(new URL(`./styles/${id}.js`, import.meta.url).href)));
  return mods.map((m, i) => normalize(m.default, i));
}
export const STYLES = await loadStyles();
export const BY_ID = Object.fromEntries(STYLES.map(s => [s.id, s]));
export let IMAGES = {};
export async function initImages() { try { IMAGES = await (await fetch(new URL('./images.json', import.meta.url))).json(); } catch { IMAGES = {}; } return IMAGES; }
export const setImages = o => { IMAGES = o; };
export const isValidPal = p => Array.isArray(p) && p.length === 6 && p.every(isHex);
