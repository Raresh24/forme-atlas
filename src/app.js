import { $, $$, esc, t, lang, setLang, store, toast, flags, cmp, favs, imgs, pic, STYLES, BY_ID, styleName, L } from './core.js';
import { initImages } from '../data/registry.js';
import { initOriginals } from './lib/promptpanel.js';
const NAV = [['', 'Catalog', 'Catalog'], ['compare', 'Compare', 'Compară', () => cmp().length], ['builder', 'Builder', 'Builder'], ['play', 'Playground', 'Playground'], ['mixer', 'Mixer', 'Mixer'], ['finder', 'Finder', 'Finder'], ['workshop', 'Workshop', 'Workshop'], ['image', 'By image', 'După imagine'], ['collections', 'Collections', 'Colecții', () => store.get('cols', []).length], ['favorites', 'Favorites', 'Favorite', () => favs().length], ['audit', 'Audit', 'Audit']];
const VIEWS = { '': () => import('./views/catalog.js'), s: () => import('./views/detail.js'), compare: () => import('./views/compare.js'), builder: () => import('./views/builder.js'), dna: () => import('./views/dna.js'), play: () => import('./views/playground.js'), mixer: () => import('./views/mixer.js'), finder: () => import('./views/finder.js'), workshop: () => import('./views/workshop.js'), image: () => import('./views/imgsearch.js'), collections: () => import('./views/collections.js'), favorites: () => import('./views/collections.js'), audit: () => import('./views/audit.js'), about: () => import('./views/about.js') };
const host = $('#main'); let cleanup = null, curKey = null, token = 0; const SK = 'forme.scroll';
const scrolls = () => { try { return JSON.parse(sessionStorage.getItem(SK) || '{}'); } catch { return {}; } };
function saveScroll() { if (curKey == null) return; const m = scrolls(); m[curKey] = scrollY; try { sessionStorage.setItem(SK, JSON.stringify(m)); } catch {} }
export const parse = () => { const h = location.hash.replace(/^#\/?/, ''); const parts = h.split('?')[0].split('/').filter(Boolean).map(decodeURIComponent); return { key: h, view: parts[0] || '', parts: parts.slice(1), q: new URLSearchParams(h.split('?')[1] || '') }; };
function applyTheme() { const m = store.get('theme', 'auto'); const dark = m === 'dark' || (m === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches); document.documentElement.dataset.theme = dark ? 'dark' : 'light'; }
function header(view) {
  $('#top').innerHTML = `<div class="top-in"><a class="logo" href="#/" aria-label="Forme — ${t('home', 'acasă')}">Forme<i>.</i><small>Atlas</small></a>
  <nav class="nav" aria-label="${t('Main', 'Principal')}">${NAV.map(([h, en, ro, c]) => { const n = c?.(); return `<a href="#/${h}" ${view === h ? 'aria-current="page"' : ''}>${lang === 'ro' ? ro : en}${n ? `<sup>${n}</sup>` : ''}</a>`; }).join('')}</nav>
  <div class="tools"><span class="seg" role="group" aria-label="${t('Interface language', 'Limba interfeței')}">${['ro', 'en'].map(l => `<button data-lang="${l}" aria-pressed="${l === lang}" lang="${l}">${l.toUpperCase()}</button>`).join('')}</span><button class="ib" data-theme aria-label="${t('Toggle theme', 'Schimbă tema')}" title="${t('Theme', 'Temă')}">◐</button></div></div>`;
}
function footer() { $('#foot').innerHTML = `<span><b style="font-family:var(--serif);font-size:18px">Forme.</b> ${t('A bilingual web-design atlas — 40 styles, 240 prompts.', 'Un atlas bilingv de web design — 40 de stiluri, 240 de prompturi.')}</span><span><a href="#/about">${t('About, sources & limits', 'Despre, surse și limite')}</a> · ${store.persistent ? t('Data saved locally in this browser', 'Datele se salvează local în acest browser') : `<b>${t('Storage unavailable: nothing will be saved', 'Stocare indisponibilă: nu se salvează nimic')}</b>`}</span>`; }
function tray(view) {
  const c = cmp(), el = $('#tray'); if (!c.length || view === 'compare') { el.classList.remove('on'); el.innerHTML = ''; return; }
  el.classList.add('on'); el.innerHTML = `<div class="th">${c.map(id => `<i style="background-image:url(${imgs(id)?.cover?.sm || ''});background-color:${BY_ID[id].pal[3]}" title="${esc(styleName(BY_ID[id]))}"></i>`).join('')}</div><span>${t(`${c.length} selected`, `${c.length} selectate`)}</span><a class="btn sm primary" href="#/compare" ${c.length < 2 ? 'aria-disabled="true"' : ''}>${t('Compare', 'Compară')}</a><button class="btn sm" data-clr aria-label="${t('Clear selection', 'Golește selecția')}">✕</button>`;
}
export function chrome() { header(parse().view); footer(); tray(parse().view); }
async function route() {
  const my = ++token; saveScroll(); const r = parse(); const wasFresh = flags.fresh; flags.fresh = false; cleanup?.(); cleanup = null; curKey = null;
  chrome(); host.innerHTML = `<div class="wrap pg"><p class="muted mono">${t('Loading…', 'Se încarcă…')}</p></div>`;
  const load = VIEWS[r.view] || VIEWS[''];
  try { const mod = await load(); if (my !== token) return; host.innerHTML = ''; cleanup = (await mod.default(host, r)) || null; }
  catch (e) { console.error(e); host.innerHTML = `<div class="wrap pg"><div class="empty"><h3>${t('Something went wrong', 'Ceva nu a mers')}</h3><p class="muted">${esc(e.message)}</p><a class="btn" href="#/">${t('Back to catalog', 'Înapoi la catalog')}</a></div></div>`; }
  curKey = r.key; document.title = `${host.querySelector('h1')?.textContent?.trim() || 'Forme'} — Forme Atlas`;
  const sv = scrolls()[r.key]; if (!wasFresh && sv != null) requestAnimationFrame(() => scrollTo(0, sv)); else scrollTo(0, 0);
  tray(r.view);
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#/"]'); if (a) flags.fresh = true;
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.lang) { setLang(b.dataset.lang); route(); }
  else if (b.hasAttribute('data-theme')) { const m = store.get('theme', 'auto'); store.set('theme', m === 'dark' ? 'light' : 'dark'); applyTheme(); }
  else if (b.hasAttribute('data-clr')) { store.set('cmp', []); }
});
store.on(k => { if (['cmp', 'favs', 'cols'].includes(k)) { header(parse().view); tray(parse().view); } });
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);
window.addEventListener('hashchange', route); window.addEventListener('beforeunload', saveScroll);
document.documentElement.lang = lang; applyTheme();
if (store.corrupted) setTimeout(() => toast(t('Saved data was unreadable and was set aside; starting fresh.', 'Datele salvate erau ilizibile și au fost puse deoparte; pornim de la zero.')), 600);
await Promise.all([initImages(), initOriginals()]);
route();

// Installable web app: register the service worker on real https hosting (not inside an embedding frame, not in local dev unless ?sw).
if ('serviceWorker' in navigator) { let framed = true; try { framed = window.self !== window.top; } catch {}
  const ok = !framed && (location.protocol === 'https:' || new URLSearchParams(location.search).has('sw'));
  if (ok) { const reg = () => navigator.serviceWorker.register('sw.js').catch(() => {}); document.readyState === 'complete' ? reg() : addEventListener('load', reg); } }
