// Pure prompt composer (runs in browser and Node). 40 styles x 3 goals x 2 languages = 240 canonical texts.
import { G, COMMON } from './goals.js';
import { SECTION_TITLE, SECTIONS, PROJECTS, PALETTE_ROLES, LEVELS, LAYOUTS, SHAPES, MOODS } from './taxonomy.js';
import { contrast, isHex, normHex, readableOn } from './color.js';
import { FALLBACK } from './registry.js';
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => (o[k] ?? m));
const T = (pair, lang) => pair[lang === 'ro' ? 0 : 1];
const r1 = n => Math.round(n * 10) / 10;
export function typeScale([b, r]) { const f = n => r1(b * r ** n); return { small: r1(b / r), body: b, h4: f(1), h3: f(2), h2: f(3), h1: f(4) }; }
export function tokens(style, o = {}) {
  const pal = o.palette || style.pal; const [bg, surface, text, accent, accent2, muted] = pal; const f = style.font;
  return { '--bg': bg, '--surface': surface, '--text': text, '--accent': accent, '--accent-2': accent2, '--muted': muted, '--font-display': f.dStack, '--font-body': f.bStack,
    '--radius': style.dna.r, '--border': style.dna.bd, '--shadow': style.dna.sh, '--space': style.dna.sp + 'px', '--dur': o.dur || style.dna.dur, '--ease': style.dna.ease };
}
export const tokensCss = (style, o) => ':root{\n' + Object.entries(tokens(style, o)).map(([k, v]) => `  ${k}: ${v};`).join('\n') + '\n}';
export function sanitizePalette(p) {
  const out = p.map(normHex); const notes = [];
  if (contrast(out[2], out[0]) < 4.5) { out[2] = readableOn(out[0]); notes.push('text'); }
  if (contrast(out[5], out[0]) < 3) { out[5] = readableOn(out[0]); notes.push('muted'); }
  return { pal: out, notes };
}
export function composePrompt(style, goal, lang, o = {}) {
  const ro = lang === 'ro'; const bp = style.bp[lang]; const g = G[goal]; const name = style.name[lang];
  const opts = { motion: 'balanced', interactivity: 'medium', tech: 'auto', project: '', desc: '', extra: '', palette: null, ...o };
  const conflicts = [];
  let pal = style.pal, customPal = false;
  if (opts.palette && opts.palette.length === 6 && opts.palette.every(isHex)) { const s = sanitizePalette(opts.palette); pal = s.pal; customPal = true; }
  const [bg, surface, text, accent, accent2, muted] = pal;
  const proj = opts.project && PROJECTS[opts.project];
  const projList = style.projects.map(p => PROJECTS[p][lang]).join(', ');
  const context = proj ? (ro ? `tip de proiect: ${proj.ro}` : `project type: ${proj.en}`) : (ro ? `tip de proiect neprecizat (se declară ca presupunere); contexte potrivite stilului: ${projList}` : `project type unspecified (state it as an assumption); contexts suited to the style: ${projList}`);
  const pages = proj ? proj.pages[lang] : PROJECTS.custom.pages[lang];
  const stringsAccept = (ro ? `${bp.ix} Verifică efectiv că funcționează cu mouse, atingere și tastatură și că are un echivalent pentru mișcare redusă.` : `${bp.ix} Verify that it really works with mouse, touch and keyboard and that it has a reduced-motion equivalent.`);
  const I = ro ? 0 : 1; const pick = p => p[I];
  // ---- conflicts
  if (opts.motion === 'minimal' && style.mo >= 4) conflicts.push(ro ? `Mișcare minimă + stil cu mișcare intensă: identitatea „${name}” se păstrează prin compoziție și ierarhie tipografică, iar mișcarea se reduce la feedback scurt de maximum 150ms.` : `Minimal motion + a motion-heavy style: the “${name}” identity is kept through composition and typographic hierarchy, while motion is reduced to short feedback of 150ms at most.`);
  if (opts.motion === 'immersive' && style.mo <= 2) conflicts.push(ro ? `Mișcare imersivă + stil liniștit: imersiunea vine din spațiu, ritm și tranziții lente (cel puțin 400ms), nu din efecte spectaculoase.` : `Immersive motion + a quiet style: immersion comes from space, rhythm and slow transitions (400ms or more), not from spectacular effects.`);
  if (customPal) conflicts.push(ro ? `Paletă personalizată: înlocuiește instrucțiunile cromatice ale stilului; efectele care depind de culorile originale (glow, tramă, duotone) se recalculează cu noile culori, iar textul trebuie să atingă 4.5:1.` : `Custom palette: it replaces the style's colour instructions; effects that depend on the original colours (glow, halftone, duotone) are recalculated with the new colours, and text must reach 4.5:1.`);
  if (opts.interactivity === 'low' && style.ix >= 4) conflicts.push(ro ? `Interactivitate redusă + stil interactiv: păstrează o singură interacțiune caracteristică, într-o zonă clară; restul compoziției rămâne statică.` : `Low interactivity + an interactive style: keep a single signature interaction in one clear zone; the rest of the composition stays static.`);
  if (opts.interactivity === 'high' && style.ix <= 2) conflicts.push(ro ? `Interactivitate ridicată + stil sobru: adaugă interacțiuni utile (filtre, previzualizări, salvare locală), nu ornamentale.` : `High interactivity + a restrained style: add useful interactions (filters, previews, local saving), not ornamental ones.`);
  if (opts.project === 'dashboard' && style.dens <= 2) conflicts.push(ro ? `Dashboard + stil aerisit: crește densitatea doar în zonele de date, păstrând respirația stilului în antet și navigare.` : `Dashboard + an airy style: raise density only in data zones, keeping the style's breathing room in header and navigation.`);
  if ((opts.project === 'shop' || opts.project === 'saas') && style.expr >= 9) conflicts.push(ro ? `Proiect cu conversie + stil foarte expresiv: reduce ornamentele pe paginile de preț, autentificare și checkout; expresivitatea rămâne pe paginile de prezentare.` : `Conversion project + a very expressive style: reduce ornament on pricing, sign-in and checkout; expressiveness stays on presentation pages.`);
  if ((opts.project === 'blog' || opts.project === 'education') && style.mo >= 4) conflicts.push(ro ? `Conținut lung + stil animat: dezactivează efectele continue pe paginile cu text lung.` : `Long-form content + an animated style: disable continuous effects on long-text pages.`);
  if (opts.tech !== 'auto' && goal !== 'create') conflicts.push(ro ? `Preferința de tehnologie nu impune migrarea frameworkului în ${goal === 'redesign' ? 'redesign' : 'rafinare'}.` : `The technology preference does not force a framework migration during ${goal === 'redesign' ? 'a redesign' : 'refinement'}.`);
  // ---- A
  let A = fill(pick(g.A), { name, context });
  if (opts.desc.trim()) A += `\n${ro ? 'Descrierea proiectului' : 'Project description'}: ${opts.desc.trim()}`;
  if (opts.extra.trim()) A += `\n${ro ? 'Cerințe suplimentare' : 'Additional requirements'}: ${opts.extra.trim()}`;
  // ---- B
  const B = [style.hybrid ? style.hybrid[lang] : '', style.desc[lang], `${ro ? 'Trăsături definitorii' : 'Defining traits'}: ${style.tags[lang].join(', ')}.`,
    `${ro ? 'Atmosferă cromatică' : 'Colour atmosphere'}: ${MOODS[style.mood][lang]}. ${ro ? 'Formă' : 'Shape language'}: ${SHAPES[style.shape][lang]}. ${ro ? 'Temă' : 'Theme'}: ${style.themes.map(t => (ro ? { light: 'luminoasă', dark: 'întunecată' }[t] : t)).join(' / ')}.`,
    `${ro ? 'Direcția imaginilor' : 'Imagery direction'}: ${bp.img}`, pick(g.B), ...(conflicts.length ? [`${ro ? 'Reguli pentru contradicții' : 'Conflict rules'}:`, ...conflicts.map(c => '- ' + c)] : [])].filter(Boolean).join('\n');
  // ---- C
  const sc = typeScale(style.dna.sc); const f = style.font;
  const roles = PALETTE_ROLES[lang]; const palLine = pal.map((h, i) => `${roles[i]} ${h}`).join(' · ');
  const cT = r1(contrast(text, bg)), cS = r1(contrast(text, surface)), cA = r1(contrast(accent, bg));
  const dm = style.palDark && !customPal ? `\n${ro ? 'Mod întunecat' : 'Dark mode'}: ${style.palDark.map((h, i) => `${roles[i]} ${h}`).join(' · ')}.` : '';
  const dens = LEVELS.dens[style.dens][I];
  const C = [`${ro ? 'Tipografie' : 'Typography'}: ${ro ? 'titluri' : 'headings'} — ${f.d} (${f.dw}), fallback ${FALLBACK[f.df]}; ${ro ? 'text' : 'body'} — ${f.b} (${f.bw}), fallback ${FALLBACK[f.bf]}.`,
    `${ro ? 'Scară' : 'Scale'}: ${ro ? 'bază' : 'base'} ${sc.body}px, ${ro ? 'raport' : 'ratio'} ${style.dna.sc[1]} → h1 ${sc.h1}px (${ro ? 'fluid, cu clamp()' : 'fluid, using clamp()'}), h2 ${sc.h2}px, h3 ${sc.h3}px, h4 ${sc.h4}px, ${ro ? 'text' : 'body'} ${sc.body}px, small ${sc.small}px. ${bp.type}`,
    `${ro ? 'Paletă (HEX)' : 'Palette (HEX)'}: ${palLine}.${dm}`,
    `${ro ? 'Contrast' : 'Contrast'}: ${ro ? 'text pe fundal' : 'text on background'} ${cT}:1; ${ro ? 'text pe suprafață' : 'text on surface'} ${cS}:1; ${ro ? 'accent pe fundal' : 'accent on background'} ${cA}:1${cA < 4.5 ? (ro ? ' (folosește accentul doar pentru elemente mari sau de interfață, cu minimum 3:1, nu pentru text mic)' : ' (use the accent only for large or UI elements at 3:1 minimum, not for small text)') : ''}.`,
    customPal ? (ro ? 'Paleta este personalizată și înlocuiește instrucțiunile cromatice ale stilului.' : 'The palette is custom and replaces the style\'s colour instructions.') : bp.color,
    `${ro ? 'Spațiere' : 'Spacing'}: ${ro ? 'unitate' : 'unit'} ${style.dna.sp}px (${ro ? 'multipli' : 'multiples'}); ${ro ? 'densitate' : 'density'}: ${dens.toLowerCase()}.`,
    `${ro ? 'Forme și borduri' : 'Shapes and borders'}: ${ro ? 'rază' : 'radius'} ${style.dna.r}; ${ro ? 'bordură' : 'border'} ${style.dna.bd}; ${ro ? 'umbră' : 'shadow'} ${style.dna.sh}.`,
    `${ro ? 'Textură' : 'Texture'}: ${style.dna.tex[lang]}.`, `${ro ? 'Componente de bază' : 'Core components'}: ${style.dna.comps.join(', ')}.`,
    `${ro ? 'Tokeni CSS' : 'CSS tokens'}: ${Object.entries(tokens(style, { palette: pal })).slice(0, 6).map(([k, v]) => `${k}: ${v}`).join('; ')}.`, pick(g.C)].join('\n');
  // ---- D
  const D = [`${ro ? 'Compoziție' : 'Composition'}: ${bp.comp}`, `${ro ? 'Navigare' : 'Navigation'}: ${bp.nav}`, `${ro ? 'Grilă' : 'Grid'}: ${style.dna.grid[lang]}.`,
    `${ro ? 'Aranjare' : 'Arrangement'}: ${LAYOUTS[style.lay][lang]}.`, fill(pick(g.D), { pages }),
    ro ? 'Ordinea de lectură și ordinea din DOM rămân logice, indiferent de poziționarea vizuală.' : 'Reading order and DOM order stay logical regardless of visual placement.'].join('\n');
  // ---- E
  const motionTxt = pick(opts.motion === 'minimal' ? COMMON.motionMin : opts.motion === 'immersive' ? COMMON.motionImm : COMMON.motionBal);
  const ixTxt = pick(opts.interactivity === 'low' ? COMMON.ixLow : opts.interactivity === 'high' ? COMMON.ixHigh : COMMON.ixMed);
  let dur = style.dna.dur; if (opts.motion === 'minimal') { const n = parseInt(dur); if (n > 150) dur = '150ms'; }
  const E = [motionTxt, ixTxt, `${ro ? 'Limbaj de mișcare' : 'Motion language'}: ${bp.mot}`, `${ro ? 'Interacțiuni caracteristice' : 'Signature interactions'}: ${bp.ix}`,
    `${ro ? 'Tokeni de mișcare' : 'Motion tokens'}: ${ro ? 'durată implicită' : 'default duration'} ${dur}, easing ${style.dna.ease}.`, `${ro ? 'Stări' : 'States'}: ${style.dna.st[lang]}`,
    ro ? 'Pentru fiecare interacțiune descrie elementul, declanșatorul (hover, focus, click, drag, scroll), rezultatul, durata și easing-ul acolo unde sunt relevante.' : 'For each interaction describe the element, trigger (hover, focus, click, drag, scroll), outcome, duration and easing where relevant.',
    pick(COMMON.reduced), pick(g.E)].join('\n');
  // ---- F
  const Fgoal = { create: ro ? 'Construiește de la telefon spre desktop (mobile-first) și verifică fiecare punct de rupere.' : 'Build from phone up to desktop (mobile-first) and verify each breakpoint.', redesign: ro ? 'Verifică regresiile responsive: fiecare pagină existentă trebuie să rămână utilizabilă pe toate lățimile.' : 'Check responsive regressions: every existing page must stay usable at every width.', refine: ro ? 'Corectează punctele de rupere problematice fără a schimba structura generală.' : 'Fix problematic breakpoints without changing the overall structure.' }[goal];
  const F = [`${ro ? 'Comportament pe dispozitive' : 'Device behaviour'}: ${style.resp[lang]}`, pick(COMMON.bps), Fgoal].join('\n');
  // ---- G
  const Gx = { create: '', redesign: ro ? 'Nu păstra elemente vechi care contrazic noul stil și nu muta logica de business în componentele vizuale.' : 'Do not keep old elements that contradict the new style and do not move business logic into visual components.', refine: ro ? 'Nu schimba identitatea vizuală, rutele sau structura de date.' : 'Do not change the visual identity, routes or data structure.' }[goal];
  const Gs = [`${ro ? 'Specific stilului' : 'Style-specific'}: ${bp.avoid}`, pick(COMMON.gNeg), Gx].filter(Boolean).join('\n');
  // ---- H
  const techTxt = opts.tech === 'auto' ? pick(COMMON.techAuto) : fill(pick(goal === 'create' ? COMMON.techNew : COMMON.techKeep), { tech: opts.tech });
  const H = [fill(pick(g.H), {}), techTxt, fill(pick(g.Hx), { accept: stringsAccept })].join('\n');
  const sections = { A, B, C, D, E, F, G: Gs, H };
  return { sections, text: joinSections(sections, lang), meta: { conflicts, palette: pal, goal, lang, styleId: style.id } };
}
export function joinSections(sections, lang, include) {
  return SECTIONS.filter(k => (!include || include[k] !== false) && sections[k] != null).map(k => `## ${k}. ${SECTION_TITLE[lang][k]}\n${sections[k]}`).join('\n\n');
}
// ---------- hybrid (Style Mixer) ----------
const PROPS = { typography: ['font', 'sc', 'bp.type'], layout: ['bp.comp', 'bp.nav', 'grid', 'resp', 'lay', 'dens'], palette: ['pal', 'palDark', 'bp.color', 'extra'], interactions: ['bp.mot', 'bp.ix', 'motion', 'mo', 'ix'], graphics: ['desc', 'bp.img', 'shape', 'surface', 'comps', 'tags'] };
export const MIX_PROPS = Object.keys(PROPS);
export function mergeStyles(a, b, { dominant = 'a', weight = 65, props = {} } = {}) {
  const dom = dominant === 'a' ? a : b, sec = dominant === 'a' ? b : a; const src = k => (props[k] === 'a' ? a : props[k] === 'b' ? b : dom);
  const T_ = src('typography'), L_ = src('layout'), P_ = src('palette'), I_ = src('interactions'), G_ = src('graphics');
  const bp = {}; for (const lang of ['ro', 'en']) bp[lang] = { comp: L_.bp[lang].comp, nav: L_.bp[lang].nav, type: T_.bp[lang].type, color: P_.bp[lang].color, img: G_.bp[lang].img, mot: I_.bp[lang].mot, ix: I_.bp[lang].ix,
    avoid: [...new Set([...dom.bp[lang].avoid.split('. '), ...sec.bp[lang].avoid.split('. ')])].join('. ').replace(/\.\.$/, '.') };
  const nm = lang => `${a.name[lang]} × ${b.name[lang]}`; const w = weight;
  const rule = lang => lang === 'ro'
    ? `Stil hibrid: ${dom.name.ro} ${w}% (dominant) + ${sec.name.ro} ${100 - w}%. Stilul dominant decide densitatea, geometria generală și ordinea secțiunilor; celălalt aduce accente (maximum ${100 - w}% din suprafața vizuală). Surse pe proprietăți — tipografie: ${T_.name.ro}; layout: ${L_.name.ro}; paletă: ${P_.name.ro}; interacțiuni: ${I_.name.ro}; elemente grafice: ${G_.name.ro}. Rezolvarea conflictelor: densitate → cea a dominantului; geometrie → raza și bordurile din ${G_.name.ro}, iar formele celuilalt stil apar doar pe elemente de până la 48px; contrast → se aplică 4.5:1 chiar dacă un stil sursă are valori mai mici; mișcare → la conflict câștigă intensitatea mai mică, iar efectele continue ale celor două stiluri nu rulează simultan.`
    : `Hybrid style: ${dom.name.en} ${w}% (dominant) + ${sec.name.en} ${100 - w}%. The dominant style decides density, overall geometry and section order; the other contributes accents (at most ${100 - w}% of the visual surface). Sources per property — typography: ${T_.name.en}; layout: ${L_.name.en}; palette: ${P_.name.en}; interactions: ${I_.name.en}; graphic elements: ${G_.name.en}. Conflict resolution: density → the dominant's; geometry → radius and borders from ${G_.name.en}, while the other style's shapes appear only on elements up to 48px; contrast → 4.5:1 applies even if a source style has lower values; motion → the lower intensity wins on conflict, and the two styles' continuous effects never run at the same time.`;
  const dna = { ...dom.dna, sc: T_.dna.sc, grid: L_.dna.grid, dur: I_.dna.dur, ease: I_.dna.ease, st: I_.dna.st, r: G_.dna.r, bd: G_.dna.bd, sh: G_.dna.sh, tex: G_.dna.tex, comps: [...new Set([...G_.dna.comps.slice(0, 3), ...sec.dna.comps.slice(0, 2)])], sp: dom.dna.sp };
  return { ...dom, id: `${a.id}+${b.id}`, name: { ro: nm('ro'), en: nm('en') }, aliases: [], desc: { ro: `${G_.desc.ro}`, en: `${G_.desc.en}` }, tags: { ro: [...new Set([...G_.tags.ro.slice(0, 3), ...sec.tags.ro.slice(0, 3)])], en: [...new Set([...G_.tags.en.slice(0, 3), ...sec.tags.en.slice(0, 3)])] },
    font: T_.font, pal: P_.pal, palDark: P_.palDark, dna, bp, resp: L_.resp, lay: L_.lay, dens: L_.dens, shape: G_.shape, mo: Math.min(I_.mo, I_ === dom ? sec.mo : dom.mo), ix: I_.ix,
    mood: P_.mood, themes: [...new Set([...P_.themes])], projects: [...new Set([...a.projects, ...b.projects])], hybrid: { ro: rule('ro'), en: rule('en') }, similar: [] };
}
export function canonicalAll(styles, goals = ['create', 'redesign', 'refine']) {
  const out = []; for (const s of styles) for (const goal of goals) for (const lang of ['ro', 'en']) out.push({ styleId: s.id, goal, lang, ...composePrompt(s, goal, lang) }); return out;
}
