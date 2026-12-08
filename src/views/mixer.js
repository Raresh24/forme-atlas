import { $, $$, esc, t, lang, L, store, toast, STYLES, BY_ID, styleName, addToCollection, imgs, pic } from '../core.js';
import { mergeStyles, MIX_PROPS, tokens } from '../../data/compose.js';
import { renderPanel } from '../lib/promptpanel.js';
import { readableOn } from '../../data/color.js';
export const mixName = it => `${BY_ID[it.a].name[lang]} × ${BY_ID[it.b].name[lang]}`;
const PL = { typography: ['Tipografie', 'Typography'], layout: ['Layout', 'Layout'], palette: ['Paletă', 'Palette'], interactions: ['Interacțiuni', 'Interactions'], graphics: ['Grafică / formă', 'Graphics / shape'] };
export default async function (host, { q }) {
  const prev = store.get('mix', {}); const pick = (k, d) => BY_ID[q.get(k)] ? q.get(k) : BY_ID[prev[k]] ? prev[k] : d;
  const st = { a: pick('a', 'swiss-grid'), b: pick('b', 'neon-maximalism'), dominant: q.get('d') === 'b' ? 'b' : (q.get('d') === 'a' ? 'a' : prev.dominant || 'a'), weight: +(q.get('w') || prev.weight || 65), props: prev.props || {} };
  if (st.a === st.b) st.b = STYLES.find(s => s.id !== st.a).id;
  host.innerHTML = `<div class="wrap pg"><header><div><h1>Style Mixer</h1><p>${t('Combine two styles with a dominant one and choose which properties come from which. The hybrid prompt states the rules so the result stays coherent.', 'Combină două stiluri cu unul dominant și alege ce proprietăți vin de la fiecare. Promptul hibrid scrie regulile, ca rezultatul să rămână coerent.')}</p></div><button class="btn primary" id="save">▣ ${t('Save to collection', 'Salvează în colecție')}</button></header>
  <div class="split" style="grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr)"><div class="stackv" style="gap:14px"><div class="panel stackv"><div class="grid2"><label class="f">${t('Style A', 'Stil A')}<select class="inp" id="a">${STYLES.map(s => `<option value="${s.id}">${esc(styleName(s))}</option>`).join('')}</select></label><label class="f">${t('Style B', 'Stil B')}<select class="inp" id="b">${STYLES.map(s => `<option value="${s.id}">${esc(styleName(s))}</option>`).join('')}</select></label></div>
  <div class="f"><span class="muted" style="font-size:13px">${t('Dominant style', 'Stil dominant')}</span><div class="opt" role="radiogroup" id="dom"><button role="radio" data-d="a">A</button><button role="radio" data-d="b">B</button></div></div>
  <label class="f"><span><b id="wl"></b></span><input type="range" min="50" max="90" step="5" id="w" aria-label="${t('Dominant weight', 'Pondere dominant')}"></label></div>
  <div class="panel"><h3>${t('Properties to take from…', 'Proprietăți luate de la…')}</h3><p class="muted" style="margin:0 0 10px;font-size:13px">${t('“Dominant” follows the dominant style.', '„Dominant” urmează stilul dominant.')}</p><div id="props" class="stackv"></div></div>
  <div class="panel"><h3>${t('Approximate preview', 'Previzualizare aproximativă')}</h3><div id="pv"></div><p class="muted" style="font-size:12px;margin:8px 0 0">${t('Built from the merged tokens (colours, fonts, shape). It is a sketch of the direction, not a finished design.', 'Construită din tokenii combinați (culori, fonturi, formă). Este o schiță a direcției, nu un design finit.')}</p></div></div>
  <div><div id="info" class="panel" style="margin-bottom:12px"></div><div id="pp"></div></div></div></div>`;
  $('#a').value = st.a; $('#b').value = st.b;
  const merged = () => mergeStyles(BY_ID[st.a], BY_ID[st.b], { dominant: st.dominant, weight: st.weight, props: st.props });
  function draw() {
    store.set('mix', st); const m = merged(); const A = BY_ID[st.a], B = BY_ID[st.b];
    $$('#dom button').forEach(b => { b.setAttribute('aria-checked', b.dataset.d === st.dominant); b.textContent = (b.dataset.d.toUpperCase()) + ' · ' + styleName(b.dataset.d === 'a' ? A : B); });
    $('#wl').textContent = `${styleName(st.dominant === 'a' ? A : B)} ${st.weight}% + ${styleName(st.dominant === 'a' ? B : A)} ${100 - st.weight}%`; $('#w').value = st.weight;
    $('#props').innerHTML = MIX_PROPS.map(k => `<div class="row" style="justify-content:space-between"><span>${PL[k][lang === 'ro' ? 0 : 1]}</span><div class="opt" role="radiogroup" aria-label="${PL[k][lang === 'ro' ? 0 : 1]}">${[['', t('Dominant', 'Dominant')], ['a', 'A'], ['b', 'B']].map(([v, l]) => `<button role="radio" aria-checked="${(st.props[k] || '') === v}" data-pk="${k}" data-pv="${v}">${l}</button>`).join('')}</div></div>`).join('');
    const tk = tokens(m); const [bg, surf, tx, ac, ac2] = m.pal; $('#pv').innerHTML = `<div style="background:${bg};color:${tx};padding:20px;border-radius:12px;border:1px solid var(--line);font-family:${m.font.bStack}"><div style="font:${m.font.dw} 30px/1.05 ${m.font.dStack};margin-bottom:8px">${esc(styleName(A))} × ${esc(styleName(B))}</div><p style="margin:0 0 12px;font-size:14px">${esc(m.desc[lang])}</p><div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><span style="background:${ac};color:${readableOn(ac)};padding:9px 16px;border-radius:${m.dna.r};border:${m.dna.bd};box-shadow:${m.dna.sh};font-weight:600">${t('Primary action', 'Acțiune principală')}</span><span style="background:${surf};padding:9px 16px;border-radius:${m.dna.r};border:${m.dna.bd};color:${tx}">${t('Surface', 'Suprafață')}</span><span style="color:${ac2};font-weight:700">● ${t('Accent 2', 'Accent 2')}</span></div></div>`;
    $('#info').innerHTML = `<h3 style="margin-bottom:8px">${esc(m.name[lang])}</h3><p class="muted" style="margin:0;font-size:13.5px">${esc(m.hybrid[lang])}</p>${A.themes.join() !== B.themes.join() ? `<p class="conf" style="margin:10px 0 0">${t('The two styles have different default themes; the hybrid follows the palette source.', 'Cele două stiluri au teme implicite diferite; hibridul urmează sursa paletei.')}</p>` : ''}`;
    renderPanel($('#pp'), { style: m, title: 'Hybrid prompt' });
  }
  const root = host.firstElementChild;
  root.addEventListener('change', e => { if (e.target.id === 'a' || e.target.id === 'b') { st[e.target.id] = e.target.value; if (st.a === st.b) { const o = e.target.id === 'a' ? 'b' : 'a'; st[o] = STYLES.find(s => s.id !== st[e.target.id]).id; $('#' + o).value = st[o]; toast(t('Pick two different styles', 'Alege două stiluri diferite')); } draw(); } });
  root.addEventListener('input', e => { if (e.target.id === 'w') { st.weight = +e.target.value; draw(); } });
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.d) { st.dominant = b.dataset.d; draw(); } else if (b.dataset.pk) { if (b.dataset.pv) st.props[b.dataset.pk] = b.dataset.pv; else delete st.props[b.dataset.pk]; draw(); } else if (b.id === 'save') addToCollection({ type: 'mix', a: st.a, b: st.b, dominant: st.dominant, weight: st.weight, props: { ...st.props } }); });
  draw();
}
