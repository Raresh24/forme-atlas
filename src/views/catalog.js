import { $, $$, esc, t, lang, L, store, toast, goto, STYLES, BY_ID, styleName, imgs, pic, isFav, toggleFav, cmp, toggleCmp, debounce } from '../core.js';
import { query, FILTER_DEFS, SORTS, highlight, suggest, HUES } from '../lib/search.js';
const lastView = () => { const l = store.get('last'); return l && BY_ID[l.id] ? l : null; };
export default async function (host) {
  const st = { q: '', f: {}, sort: 'rec', ...store.get('cat', {}) }; st.f = st.f || {};
  const last = lastView(); const total = STYLES.length;
  host.innerHTML = `<div class="wrap"><section class="hero"><div><p class="eyebrow">${t('Web Design Atlas · RO / EN', 'Atlas de web design · RO / EN')}</p><h1>${lang === 'ro' ? 'Găsește <em>forma</em> potrivită pentru site-ul tău.' : 'Find the right <em>form</em> for your website.'}</h1></div>
   <div><p>${t('Discover → explore → compare → use the prompt. Forty styles, each with a live playground, a design DNA sheet and three ready-to-paste prompts for Codex, Claude Code and similar tools.', 'Descoperă → explorează → compară → folosește promptul. Patruzeci de stiluri, fiecare cu un playground viu, o fișă Design DNA și trei prompturi gata de lipit în Codex, Claude Code și alte unelte.')}</p>
   <div class="stat"><div><b>${total}</b><span>${t('styles', 'stiluri')}</span></div><div><b>${total * 6}</b><span>${t('prompts', 'prompturi')}</span></div><div><b>${total}</b><span>${t('live demos', 'demo-uri vii')}</span></div></div></div></section>
   ${last ? `<div class="resume"><span class="eyebrow">${t('Continue where you left off', 'Continuă de unde ai rămas')}</span>${imgs(last.id)?.cover ? `<img src="${imgs(last.id).cover.sm}" alt="" width="64" height="44">` : ''}<a class="btn sm" href="#/${last.path || 's/' + last.id}"><b>${esc(styleName(BY_ID[last.id]))}</b> · ${esc(L(last.label) || '')}</a></div>` : ''}
   <div class="searchbar" role="search"><div class="row"><label class="sbox"><span class="sr">${t('Search styles', 'Caută stiluri')}</span><span class="ico" aria-hidden="true">⌕</span><input id="q" type="search" autocomplete="off" spellcheck="false" placeholder="${t('Search: neon, minimal, glass, joc, întunecat…', 'Caută: neon, minimal, sticlă, game, dark…')}" value="${esc(st.q)}" aria-controls="grid"><button class="clr" aria-label="${t('Clear search', 'Șterge căutarea')}" ${st.q ? '' : 'hidden'}>×</button></label>
   <label class="f" style="flex-direction:row;align-items:center;gap:8px"><span class="sr">${t('Sort', 'Sortare')}</span><select id="sort" class="inp" style="width:auto">${SORTS.map(([v, ro, en]) => `<option value="${v}" ${st.sort === v ? 'selected' : ''}>${lang === 'ro' ? ro : en}</option>`).join('')}</select></label>
   <button class="btn" id="surp">✦ ${t('Surprise me', 'Surprinde-mă')}</button></div><div class="filters" id="filters"></div></div>
   <div class="rescount" id="count" role="status" aria-live="polite"></div><div class="masonry" id="grid"></div></div>`;
  const grid = $('#grid'), q = $('#q');
  const save = () => store.set('cat', st);
  function filters() {
    $('#filters').innerHTML = FILTER_DEFS.map(d => { const sel = st.f[d.k] || []; return `<details class="fd ${sel.length ? 'has' : ''}" data-k="${d.k}"><summary>${esc(d.label[lang === 'ro' ? 0 : 1])} ${sel.length ? `<b>${sel.length}</b>` : '▾'}</summary><div class="pop">${d.opts().map(([v, l]) => `<button class="chip" data-k="${d.k}" data-v="${v}" aria-pressed="${sel.includes(v)}">${esc(L(l))}</button>`).join('')}</div></details>`; }).join('') + (Object.values(st.f).some(a => a?.length) ? `<button class="btn sm" id="clrf">${t('Clear filters', 'Șterge filtrele')}</button>` : '');
  }
  function card(s, i) {
    const m = imgs(s.id), alt = m?.gallery?.find(g => g.key === 'active') || m?.gallery?.[0], on = isFav(s.id), c = cmp().includes(s.id);
    return `<article class="card" data-id="${s.id}" style="--ar:${s.cov || '4/3'}"><div class="ph">${pic(m?.cover, { alt: `${styleName(s)} — ${t('cover', 'copertă')}`, eager: i < 6 })}${alt ? pic(alt, { cls: 'alt', alt: '' }) : ''}</div>
    <div class="acts"><button data-fav aria-pressed="${on}" aria-label="${on ? t('Remove from favourites', 'Scoate din favorite') : t('Add to favourites', 'Adaugă la favorite')}: ${esc(styleName(s))}">${on ? '♥' : '♡'}</button><button data-cmp aria-pressed="${c}" aria-label="${t('Compare', 'Compară')}: ${esc(styleName(s))}">⇄</button></div>
    ${alt ? `<button class="swp" data-swap aria-label="${t('Show alternate image', 'Arată imaginea alternativă')}: ${esc(styleName(s))}">${t('alt view', 'altă vedere')}</button>` : ''}
    <div class="sw" aria-hidden="true">${s.pal.slice(0, 5).map(h => `<i style="background:${h}"></i>`).join('')}</div>
    <div class="meta"><span class="num">${String(s.n).padStart(2, '0')}</span><h3>${highlight(styleName(s), st.q)}</h3><p>${highlight(s.desc[lang], st.q)}</p><div class="tags">${s.tags[lang].slice(0, 3).map(x => `<span class="tag">${highlight(x, st.q)}</span>`).join('')}</div></div>
    <a class="link" href="#/s/${s.id}" aria-label="${esc(styleName(s))}"></a></article>`;
  }
  let lastList = [];
  function place(r) {
    lastList = r; const w = grid.clientWidth || innerWidth; const n = Math.max(1, Math.min(6, Math.floor((w + 18) / (270 + 18)))); const cw = (w - 18 * (n - 1)) / n;
    const cols = Array.from({ length: n }, () => ({ h: 0, html: '' }));
    r.forEach((s, i) => { const [a, b] = String(s.cov || '4/3').split('/').map(Number); const c = cols.reduce((m, x) => (x.h < m.h ? x : m), cols[0]); c.html += card(s, i); c.h += cw * (b / a) + 175 + 18; });
    grid.innerHTML = cols.map(c => `<div class="mc">${c.html}</div>`).join('');
  }
  function list() {
    const r = query(st, lang); $('#count').innerHTML = `<b>${r.length}</b> / ${total} ${t('styles', 'stiluri')}${st.q ? ` · “${esc(st.q)}”` : ''}`;
    $('#q + .clr, .clr').hidden = !st.q;
    if (!r.length) { const sg = suggest(st.q); grid.innerHTML = `<div class="empty"><h3>${t('No style matches', 'Niciun stil nu se potrivește')}</h3><p class="muted">${t('Try fewer filters or another word.', 'Încearcă mai puține filtre sau alt cuvânt.')}</p>${sg.words.length ? `<p>${t('Did you mean', 'Voiai să scrii')}: ${sg.words.map(w => `<button class="chip" data-sug="${esc(w)}">${esc(w)}</button>`).join(' ')}</p>` : ''}<p>${t('Popular searches', 'Căutări populare')}: ${sg.popular.map(w => `<button class="chip" data-sug="${esc(w)}">${esc(w)}</button>`).join(' ')}</p>${Object.values(st.f).some(a => a?.length) ? `<button class="btn" id="clrf2">${t('Clear filters', 'Șterge filtrele')}</button>` : ''}</div>`; return; }
    place(r);
  }
  const refresh = () => { save(); filters(); list(); };
  q.addEventListener('input', debounce(() => { st.q = q.value; save(); list(); }, 40));
  q.addEventListener('keydown', e => { if (e.key === 'Escape') { q.value = st.q = ''; list(); save(); } });
  host.firstElementChild.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('clr')) { q.value = st.q = ''; q.focus(); list(); save(); }
    else if (b.dataset.k) { const a = (st.f[b.dataset.k] ||= []); const i = a.indexOf(b.dataset.v); i >= 0 ? a.splice(i, 1) : a.push(b.dataset.v); const open = $$('details.fd[open]').map(d => d.dataset.k); refresh(); open.forEach(k => $(`details.fd[data-k=${k}]`).open = true); }
    else if (b.id === 'clrf' || b.id === 'clrf2') { st.f = {}; refresh(); }
    else if (b.dataset.sug) { q.value = st.q = b.dataset.sug; list(); save(); }
    else if (b.id === 'surp') { const l = store.get('last')?.id; const pool = STYLES.filter(s => s.id !== l); goto('s/' + pool[Math.floor(Math.random() * pool.length)].id); }
    else if (b.hasAttribute('data-fav')) { const id = b.closest('.card').dataset.id; toggleFav(id); const on = $('[data-fav]', b.closest('.card')); on.setAttribute('aria-pressed', isFav(id)); on.textContent = isFav(id) ? '♥' : '♡'; }
    else if (b.hasAttribute('data-cmp')) { toggleCmp(b.closest('.card').dataset.id); b.setAttribute('aria-pressed', cmp().includes(b.closest('.card').dataset.id)); }
    else if (b.hasAttribute('data-swap')) { b.closest('.card').classList.toggle('alt'); }
  });
  $('#sort').onchange = e => { st.sort = e.target.value; save(); list(); };
  const outside = e => { if (!e.target.closest('details.fd')) $$('details.fd[open]').forEach(d => d.open = false); }; document.addEventListener('click', outside);
  const key = e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !document.querySelector('dialog[open]')) { e.preventDefault(); q.focus(); } }; document.addEventListener('keydown', key);
  let lastN = 0; const ro = new ResizeObserver(() => { const n = Math.floor((grid.clientWidth + 18) / 288); if (n !== lastN && lastList.length) { lastN = n; place(lastList); } }); ro.observe(grid);
  refresh();
  return () => { ro.disconnect(); document.removeEventListener('click', outside); document.removeEventListener('keydown', key); };
}
