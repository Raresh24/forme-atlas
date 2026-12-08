import { $, $$, esc, t, lang, L, store, toast, copy, download, uid, confirmDlg, inputDlg, STYLES, BY_ID, styleName } from '../core.js';
import { PROJECTS, PRESET_PALETTES, PALETTE_ROLES } from '../../data/taxonomy.js';
import { isHex, normHex, contrast } from '../../data/color.js';
import { sanitizePalette, joinSections } from '../../data/compose.js';
import { renderPanel, goalLabel, getGoal, getPLang } from '../lib/promptpanel.js';
const MOTION = [['minimal', 'Minimă', 'Minimal'], ['balanced', 'Echilibrată', 'Balanced'], ['immersive', 'Imersivă', 'Immersive']];
const IX = [['low', 'Redusă', 'Low'], ['medium', 'Medie', 'Medium'], ['high', 'Bogată', 'Rich']];
const TECH = [['auto', 'Auto', 'Auto'], ['React', 'React', 'React'], ['Next.js', 'Next.js', 'Next.js'], ['Vue', 'Vue', 'Vue'], ['HTML/CSS/JS', 'HTML/CSS/JS', 'HTML/CSS/JS']];
const blank = id => ({ styleId: id, project: '', palette: 'style', custom: null, motion: 'balanced', interactivity: 'medium', tech: 'auto', desc: '', extra: '' });
export default async function (host, { parts }) {
  let st = { ...blank(BY_ID[parts[0]] ? parts[0] : store.get('last')?.id || STYLES[0].id), ...(parts[0] && BY_ID[parts[0]] ? {} : store.get('draft', {})) }; if (parts[0] && BY_ID[parts[0]]) st = { ...blank(parts[0]), ...(store.get('draft', {}).styleId === parts[0] ? store.get('draft') : {}) };
  if (!BY_ID[st.styleId]) st = blank(STYLES[0].id);
  const style = () => BY_ID[st.styleId];
  const palette = () => { if (st.palette === 'style') return null; if (st.palette === 'custom') return st.custom && st.custom.every(isHex) ? st.custom : null; return PRESET_PALETTES.find(p => p.id === st.palette)?.c || null; };
  const opts = () => ({ motion: st.motion, interactivity: st.interactivity, tech: st.tech, project: st.project, desc: st.desc, extra: st.extra, palette: palette() });
  const opt = (k, arr) => `<div class="opt" role="radiogroup" aria-label="${k}">${arr.map(([v, ro, en]) => `<button role="radio" aria-checked="${st[k] === v}" data-k="${k}" data-v="${v}">${lang === 'ro' ? ro : en}</button>`).join('')}</div>`;
  host.innerHTML = `<div class="wrap pg"><header><div><h1>Prompt Builder</h1><p>${t('Tune the prompt to your project. Contradictions are resolved by explicit rules you can read.', 'Ajustează promptul la proiectul tău. Contradicțiile sunt rezolvate prin reguli explicite, pe care le poți citi.')}</p></div><div class="row"><button class="btn" id="save">${t('Save configuration', 'Salvează configurația')}</button><button class="btn" id="exp">${t('Export .txt', 'Exportă .txt')}</button><button class="btn" id="reset">${t('Reset', 'Resetează')}</button></div></header>
   <div class="split" style="grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr)"><div class="stackv" style="gap:14px"><div class="panel stackv">
   <label class="f">${t('Style', 'Stil')}<select class="inp" id="sty">${STYLES.map(s => `<option value="${s.id}" ${s.id === st.styleId ? 'selected' : ''}>${String(s.n).padStart(2, '0')} · ${esc(styleName(s))}</option>`).join('')}</select></label>
   <label class="f">${t('Project type', 'Tip de proiect')}<select class="inp" id="proj"><option value="">${t('— not specified —', '— nespecificat —')}</option>${Object.entries(PROJECTS).map(([k, v]) => `<option value="${k}" ${st.project === k ? 'selected' : ''}>${esc(L(v))}</option>`).join('')}</select></label>
   <div class="f"><span class="muted" style="font-size:13px">${t('Motion', 'Mișcare')}</span>${opt('motion', MOTION)}</div><div class="f"><span class="muted" style="font-size:13px">${t('Interactivity', 'Interactivitate')}</span>${opt('interactivity', IX)}</div><div class="f"><span class="muted" style="font-size:13px">${t('Technology', 'Tehnologie')}</span>${opt('tech', TECH)}</div></div>
   <div class="panel"><h3>${t('Palette', 'Paletă')}</h3><div class="pals" role="radiogroup" aria-label="${t('Palette', 'Paletă')}" id="pals"></div><div id="pe" style="margin-top:12px"></div></div>
   <div class="panel stackv"><label class="f">${t('Project description', 'Descrierea proiectului')}<textarea class="inp" id="desc" maxlength="800" placeholder="${t('e.g. A booking site for a small climbing gym…', 'ex. Un site de rezervări pentru o sală de escaladă…')}">${esc(st.desc)}</textarea></label><label class="f">${t('Extra requirements', 'Cerințe suplimentare')}<textarea class="inp" id="extra" maxlength="800" placeholder="${t('e.g. Must work offline; no cookies', 'ex. Trebuie să meargă offline; fără cookie-uri')}">${esc(st.extra)}</textarea></label></div>
   <div class="panel"><h3>${t('Saved configurations', 'Configurații salvate')}</h3><div id="cfgs"></div></div></div>
   <div style="position:sticky;top:72px"><div id="warn" class="stackv" style="margin-bottom:10px"></div><div id="pp"></div></div></div></div>`;
  const pp = renderPanel($('#pp'), { style: style(), getOpts: opts, builder: true, title: 'Builder prompt' });
  const root = host.firstElementChild; let text = '';
  const draftSave = () => store.set('draft', st);
  function palettes() {
    const all = [['style', { ro: 'Stilul', en: 'Style default' }, style().pal], ...PRESET_PALETTES.map(p => [p.id, p.name, p.c]), ['custom', { ro: 'Personalizată', en: 'Custom' }, st.custom || style().pal]];
    $('#pals').innerHTML = all.map(([id, n, c]) => `<button role="radio" aria-checked="${st.palette === id}" data-p="${id}"><i>${c.map(h => `<b style="background:${h}"></b>`).join('')}</i><span>${esc(L(n))}</span></button>`).join('');
    const pe = $('#pe'); if (st.palette !== 'custom') { pe.innerHTML = ''; return; }
    const cur = st.custom || [...style().pal]; pe.innerHTML = `<div class="pe">${cur.map((h, i) => `<label>${PALETTE_ROLES[lang][i]}<input type="color" value="${isHex(h) ? normHex(h) : '#000000'}" data-i="${i}" aria-label="${PALETTE_ROLES[lang][i]}"><input type="text" value="${esc(h)}" data-ti="${i}" maxlength="7" aria-label="HEX ${PALETTE_ROLES[lang][i]}"></label>`).join('')}</div><p id="pnote" class="muted" style="font-size:12.5px;margin:8px 0 0"></p>`; note();
  }
  function note() { const el = $('#pnote'); if (!el) return; const c = st.custom; if (!c || !c.every(isHex)) { el.textContent = t('Enter valid HEX values (#RRGGBB).', 'Introdu valori HEX valide (#RRGGBB).'); el.style.color = 'var(--acc)'; return; } const r = contrast(c[2], c[0]); el.style.color = ''; el.textContent = `${t('Text/background contrast', 'Contrast text/fundal')}: ${r.toFixed(1)}:1${r < 4.5 ? ' — ' + t('below 4.5:1; the prompt will use a readable text colour instead.', 'sub 4.5:1; promptul va folosi automat o culoare de text lizibilă.') : ' ✓'}`; }
  function warns() { const r = pp; const c = []; const s = style(); const ctx = []; if (st.palette === 'custom' && !(st.custom && st.custom.every(isHex))) ctx.push(t('Custom palette invalid: the style palette is used until all six values are valid HEX.', 'Paletă personalizată invalidă: se folosește paleta stilului până când toate cele șase valori sunt HEX valide.')); $('#warn').innerHTML = ctx.map(x => `<div class="conf">${esc(x)}</div>`).join(''); }
  function upd() { draftSave(); warns(); pp.refresh(); }
  root.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k) { st[b.dataset.k] = b.dataset.v; $$(`[data-k=${b.dataset.k}]`, root).forEach(x => x.setAttribute('aria-checked', x === b)); upd(); }
    else if (b.dataset.p) { st.palette = b.dataset.p; if (st.palette === 'custom' && !st.custom) st.custom = [...style().pal]; palettes(); upd(); }
    else if (b.id === 'reset') { st = blank(st.styleId); draftSave(); location.reload(); }
    else if (b.id === 'save') { const n = await inputDlg(t('Configuration name', 'Numele configurației'), `${styleName(style())} · ${goalLabel(getGoal())}`); if (!n) return; store.update('cfgs', c => { c.unshift({ id: uid(), name: n, cfg: { ...st }, goal: getGoal(), plang: getPLang(), ts: Date.now() }); return c.slice(0, 50); }, []); cfgs(); toast(t('Configuration saved', 'Configurație salvată')); }
    else if (b.id === 'exp') { const el = $('#pp pre'); download(`forme-${st.styleId}-${getGoal()}-${getPLang()}.txt`, el.textContent + '\n'); }
    else if (b.dataset.load) { const c = store.get('cfgs', []).find(x => x.id === b.dataset.load); if (!c || !BY_ID[c.cfg.styleId]) return toast(t('Configuration refers to a missing style', 'Configurația se referă la un stil inexistent')); store.set('draft', c.cfg); store.set('goal', c.goal); store.set('plang', c.plang); location.hash = '#/builder/' + c.cfg.styleId; location.reload(); }
    else if (b.dataset.del) { if (await confirmDlg(t('Delete this configuration?', 'Ștergi această configurație?'))) { store.update('cfgs', c => c.filter(x => x.id !== b.dataset.del), []); cfgs(); } }
  });
  root.addEventListener('input', e => {
    const el = e.target; if (el.id === 'desc') { st.desc = el.value; upd(); } else if (el.id === 'extra') { st.extra = el.value; upd(); }
    else if (el.dataset.i != null) { st.custom ||= [...style().pal]; st.custom[+el.dataset.i] = el.value.toUpperCase(); const ti = $(`[data-ti="${el.dataset.i}"]`); ti.value = el.value.toUpperCase(); note(); upd(); }
    else if (el.dataset.ti != null) { st.custom ||= [...style().pal]; let v = el.value.trim(); if (v && v[0] !== '#') v = '#' + v; st.custom[+el.dataset.ti] = v; if (isHex(v)) $(`[data-i="${el.dataset.ti}"]`).value = normHex(v); note(); upd(); }
  });
  root.addEventListener('change', e => { if (e.target.id === 'sty') { st.styleId = e.target.value; draftSave(); location.hash = '#/builder/' + st.styleId; } else if (e.target.id === 'proj') { st.project = e.target.value; upd(); } });
  function cfgs() { const c = store.get('cfgs', []); $('#cfgs').innerHTML = c.length ? c.map(x => `<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--line);padding:6px 0"><span>${esc(x.name)} <span class="muted mono" style="font-size:11px">${BY_ID[x.cfg.styleId] ? '' : '⚠ '}${new Date(x.ts).toLocaleDateString(lang)}</span></span><span class="row"><button class="btn sm" data-load="${x.id}">${t('Load', 'Încarcă')}</button><button class="btn sm danger" data-del="${x.id}" aria-label="${t('Delete', 'Șterge')} ${esc(x.name)}">✕</button></span></div>`).join('') : `<p class="muted" style="margin:0">${t('Nothing saved yet.', 'Nimic salvat încă.')}</p>`; }
  palettes(); cfgs(); warns();
}
