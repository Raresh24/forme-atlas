// Core helpers: DOM, i18n, persistent store (schema-versioned), toast, dialogs, clipboard.
import { BY_ID, STYLES } from '../data/registry.js';
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ß/g, 'ss');
export const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
export const pad = n => String(n).padStart(2, '0');
// ---------- store ----------
const KEY = 'forme.v1', SCHEMA = 1; let mem = {}, persistent = true, corrupted = false; const subs = new Set();
function load() { let raw = null; try { raw = localStorage.getItem(KEY); if (!raw) return {}; const o = JSON.parse(raw); if (!o || typeof o !== 'object' || Array.isArray(o)) throw new Error('bad'); return o.v == null ? o : (o.d && typeof o.d === 'object' ? o.d : {}); } catch { if (raw) { corrupted = true; try { localStorage.setItem(KEY + '.corrupt', raw); } catch {} } try { localStorage.getItem('x'); } catch { persistent = false; } return {}; } }
mem = load();
export const store = {
  get persistent() { return persistent; }, get corrupted() { return corrupted; },
  get(k, d) { return mem[k] === undefined ? d : mem[k]; },
  set(k, v) { mem[k] = v; save(); subs.forEach(f => f(k)); }, update(k, fn, d) { store.set(k, fn(structuredClone(store.get(k, d)))); },
  all() { return structuredClone(mem); }, replaceAll(o) { mem = o; save(); subs.forEach(f => f('*')); }, on(f) { subs.add(f); return () => subs.delete(f); },
};
function save() { try { localStorage.setItem(KEY, JSON.stringify({ v: SCHEMA, d: mem })); persistent = true; } catch { persistent = false; } }
// ---------- i18n ----------
export let lang = store.get('lang', (navigator.language || 'ro').toLowerCase().startsWith('en') ? 'en' : 'ro');
export const t = (en, ro) => (lang === 'ro' ? ro : en);
export const L = o => o?.[lang] ?? o?.en ?? '';
export function setLang(l) { lang = l === 'en' ? 'en' : 'ro'; store.set('lang', lang); document.documentElement.lang = lang; }
// ---------- toast ----------
let tt; export function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 2200); }
export async function copy(text, label) {
  try { await navigator.clipboard.writeText(text); } catch { const a = document.createElement('textarea'); a.value = text; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch {} a.remove(); }
  toast(label || t('Copied to clipboard', 'Copiat în clipboard')); return true;
}
export const framed = (() => { try { return window.self !== window.top; } catch { return true; } })();
// In a hosted/embedded frame (e.g. the online version) browsers block downloads, so offer the text to copy instead.
export function download(name, text, type = 'text/plain') {
  if (framed || flags.noDownload) {
    const ta = document.createElement('textarea'); ta.className = 'inp mono'; ta.readOnly = true; ta.rows = 14; ta.style.cssText = 'width:100%;font-size:12.5px'; ta.value = text;
    const wrap = document.createElement('div'); wrap.innerHTML = `<p class="muted" style="margin:0 0 10px">${t(`Downloads are blocked in the online version. Copy the content and save it as <b>${esc(name)}</b>.`, `În versiunea online descărcările sunt blocate. Copiază conținutul și salvează-l ca <b>${esc(name)}</b>.`)}</p>`; wrap.append(ta);
    dialog({ title: name, body: wrap, wide: true, actions: [{ label: t('Copy', 'Copiază'), cls: 'primary', onClick: () => { copy(text, t('Copied — paste it into a file', 'Copiat — lipește-l într-un fișier')); } }, { label: t('Close', 'Închide') }] }); return;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type + ';charset=utf-8' })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
// ---------- dialog with focus management ----------
export function dialog({ title, body, actions = [], onClose, wide, cls = '' }) {
  const opener = document.activeElement; const d = document.createElement('dialog'); d.className = 'dlg ' + cls + (wide ? ' wide' : '');
  d.innerHTML = `<form method="dialog" class="dlg-in"><header><h2>${esc(title || '')}</h2><button value="x" class="x" aria-label="${t('Close', 'Închide')}">×</button></header><div class="dlg-body"></div><footer></footer></form>`;
  const b = $('.dlg-body', d); typeof body === 'string' ? (b.innerHTML = body) : b.append(body);
  const f = $('footer', d); actions.forEach(a => { const bt = document.createElement('button'); bt.type = 'button'; bt.className = 'btn ' + (a.cls || ''); bt.textContent = a.label; bt.onclick = () => { const r = a.onClick ? a.onClick(d) : undefined; if (r !== false) d.close(); }; f.append(bt); });
  d.addEventListener('close', () => { d.remove(); opener?.focus?.(); onClose?.(); }); d.addEventListener('click', e => { if (e.target === d) d.close(); });
  document.body.append(d); d.showModal(); (d.querySelector('[autofocus]') || $('footer .btn', d) || $('.x', d)).focus(); return d;
}
export const confirmDlg = (msg, ok = t('Delete', 'Șterge')) => new Promise(res => { let done = false; dialog({ title: t('Please confirm', 'Confirmă te rog'), body: `<p>${esc(msg)}</p>`, actions: [{ label: t('Cancel', 'Anulează') }, { label: ok, cls: 'danger', onClick: () => { done = true; } }], onClose: () => res(done) }); });
export const inputDlg = (title, value = '') => new Promise(res => { let v = null; const d = dialog({ title, body: `<input class="inp" autofocus value="${esc(value)}" maxlength="80">`, actions: [{ label: t('Cancel', 'Anulează') }, { label: 'OK', cls: 'primary', onClick: d => { v = $('input', d).value.trim(); } }], onClose: () => res(v) }); $('input', d).addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); v = e.target.value.trim(); d.close(); } }); });
// ---------- images ----------
import * as REG from '../data/registry.js';
export const imgs = id => REG.IMAGES[id] || null;
export const allImgs = id => { const m = imgs(id); return m ? [m.cover, ...m.gallery].filter(Boolean) : []; };
export function pic(entry, { alt, cls = '', sizes = '(max-width:700px) 100vw, 480px', eager = false } = {}) {
  if (!entry) return `<div class="pic missing ${cls}" role="img" aria-label="${t('Image unavailable', 'Imagine indisponibilă')}"><span>${t('Image unavailable', 'Imagine indisponibilă')}</span></div>`;
  return `<img class="pic ${cls}" src="${entry.sm || entry.src}" srcset="${entry.sm ? `${entry.sm} 480w, ${entry.src} ${entry.w}w` : ''}" sizes="${sizes}" width="${entry.w}" height="${entry.h}" alt="${esc(alt ?? L(entry.alt))}" ${eager ? '' : 'loading="lazy"'} decoding="async" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'pic missing',role:'img',ariaLabel:this.alt,innerHTML:'<span>'+this.alt+'</span>'}))">`;
}
export const styleName = s => s.name[lang];
export const flags = { fresh: false };
export const goto = h => { flags.fresh = true; location.hash = h; };
export const isStyle = id => !!BY_ID[id];
export const favs = () => store.get('favs', []).filter(isStyle);
export const isFav = id => favs().includes(id);
export function toggleFav(id) { const f = favs(); const i = f.indexOf(id); i >= 0 ? f.splice(i, 1) : f.push(id); store.set('favs', f); toast(i >= 0 ? t('Removed from favourites', 'Scos din favorite') : t('Added to favourites', 'Adăugat la favorite')); }
export const cmp = () => store.get('cmp', []).filter(isStyle).slice(0, 4);
export function toggleCmp(id) { const c = cmp(); const i = c.indexOf(id); if (i >= 0) c.splice(i, 1); else if (c.length >= 4) { toast(t('You can compare up to 4 styles', 'Poți compara maximum 4 stiluri')); return; } else c.push(id); store.set('cmp', c); }
export const debounce = (f, ms = 120) => { let x; return (...a) => { clearTimeout(x); x = setTimeout(() => f(...a), ms); }; };
export function sheet(rows) { return rows; }
// add-to-collection popover (works for style / image / mix items)
export function addToCollection(item) {
  const cols = store.get('cols', []); const body = document.createElement('div');
  body.innerHTML = `<p class="muted">${t('Choose a collection or create a new one.', 'Alege o colecție sau creează una nouă.')}</p><div class="stackv">${cols.map(c => `<button class="btn wide" data-c="${c.id}">${esc(c.name)} <span class="muted">· ${c.items.length}</span></button>`).join('')}<button class="btn primary wide" data-new>+ ${t('New collection', 'Colecție nouă')}</button></div>`;
  const d = dialog({ title: t('Save to collection', 'Salvează în colecție'), body, actions: [{ label: t('Close', 'Închide') }] });
  const put = (cid) => { const it = item.type === 'style' && item.id ? { type: 'style', sid: item.id } : item; store.update('cols', cs => { const c = cs.find(x => x.id === cid); const k = o => JSON.stringify({ ...o, id: undefined }); if (!c.items.some(i => k(i) === k(it))) { c.items.push({ id: uid(), ...it }); c.updated = Date.now(); } return cs; }, []); toast(t('Saved to collection', 'Salvat în colecție')); d.close(); };
  body.onclick = async e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.c) put(b.dataset.c); if (b.hasAttribute('data-new')) { d.close(); const name = await inputDlg(t('Collection name', 'Numele colecției'), t('My collection', 'Colecția mea')); if (!name) return; const id = uid(); store.update('cols', cs => { cs.push({ id, name, notes: '', cover: null, items: [], created: Date.now(), updated: Date.now() }); return cs; }, []); put(id); } };
}
export { STYLES, BY_ID };
