import { $, $$, esc, t, lang, L, store, toast, copy, download, uid, confirmDlg, inputDlg, dialog, STYLES, BY_ID, styleName, imgs, pic, isFav, toggleFav, cmp, toggleCmp, addToCollection, goto } from '../core.js';
import { findImage, itemValid, normItem, exportJSON, importJSON } from '../lib/colstore.js';
import { mixName } from './mixer.js';
const cols = () => store.get('cols', []);
function info(it) {
  if (it.type === 'style') { const s = BY_ID[it.sid]; return s && { title: styleName(s), sub: t('Style', 'Stil'), img: imgs(s.id)?.cover, href: '#/s/' + s.id, md: `[${styleName(s)}](#/s/${s.id})` }; }
  if (it.type === 'mix') { const a = BY_ID[it.a], b = BY_ID[it.b]; return a && b && { title: mixName(it), sub: t('Hybrid', 'Hibrid') + ` ${it.weight}/${100 - it.weight}`, img: imgs(it.dominant === 'b' ? b.id : a.id)?.cover, href: `#/mixer?a=${it.a}&b=${it.b}&d=${it.dominant}&w=${it.weight}`, md: mixName(it) }; }
  if (it.type === 'image') { const e = findImage(it.imgId); return e && { title: L(e.alt), sub: t('Image', 'Imagine'), img: e, href: '#/s/' + it.imgId.split(':')[0], md: L(e.alt) }; }
  return null;
}
export default async function (host, r) {
  const root = document.createElement('div'); root.className = 'wrap pg'; host.append(root);
  if (r.view === 'favorites') return favorites(root);
  const cid = r.parts[0]; if (cid && cols().find(c => c.id === cid)) return detail(root, cid);
  return list(root);
}
function favorites(root) {
  const draw = () => { const f = store.get('favs', []).filter(id => BY_ID[id]); root.innerHTML = `<header><div><h1>${t('Favourites', 'Favorite')}</h1><p>${t('Styles you starred. Saved only in this browser.', 'Stilurile marcate cu stea. Se salvează doar în acest browser.')}</p></div>${f.length > 1 ? `<a class="btn" href="#/compare?ids=${f.slice(0, 4).join(',')}">⇄ ${t('Compare first 4', 'Compară primele 4')}</a>` : ''}</header>
   ${f.length ? `<div class="items">${f.map(id => { const s = BY_ID[id]; return `<li data-id="${id}"><a class="ph" href="#/s/${id}">${pic(imgs(id)?.cover, { alt: styleName(s) })}</a><div class="b"><b>${esc(styleName(s))}</b></div><div class="ops"><button class="btn sm" data-col>▣</button><button class="btn sm" data-cmp aria-pressed="${cmp().includes(id)}">⇄</button><button class="btn sm danger" data-unfav aria-label="${t('Remove', 'Scoate')} ${esc(styleName(s))}">♥ ✕</button></div></li>`; }).join('')}</div>` : `<div class="empty"><h3>${t('No favourites yet', 'Niciun favorit încă')}</h3><p class="muted">${t('Tap ♡ on any card in the catalog.', 'Atinge ♡ pe orice card din catalog.')}</p><a class="btn primary" href="#/">${t('Browse the catalog', 'Răsfoiește catalogul')}</a></div>`}`; };
  root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const id = b.closest('li')?.dataset.id; if (b.hasAttribute('data-unfav')) { toggleFav(id); draw(); } else if (b.hasAttribute('data-cmp')) { toggleCmp(id); draw(); } else if (b.hasAttribute('data-col')) addToCollection({ type: 'style', id }); });
  draw();
}
function list(root) {
  const draw = () => { const cs = cols(); root.innerHTML = `<header><div><h1>${t('Collections', 'Colecții')}</h1><p>${t('Group styles, hybrids and images into moodboards. Collections store IDs, not copies.', 'Grupează stiluri, hibrizi și imagini în moodboard-uri. Colecțiile rețin ID-uri, nu copii.')}</p></div><div class="row"><button class="btn primary" data-new>+ ${t('New collection', 'Colecție nouă')}</button><label class="btn">${t('Import JSON', 'Importă JSON')}<input type="file" accept="application/json,.json" hidden id="imp"></label>${cs.length ? `<button class="btn" data-expall>${t('Export all', 'Exportă tot')}</button>` : ''}</div></header>
   ${cs.length ? `<div class="cols">${cs.map(c => { const its = c.items.map(info).filter(Boolean).slice(0, 4); const cv = (c.cover && findImage(c.cover)) || its[0]?.img; return `<a class="colcard" href="#/collections/${c.id}" style="text-decoration:none;display:block"><div class="mos" style="grid-template-columns:${cv ? '2fr 1fr' : '1fr'};grid-auto-rows:${cv ? '84px' : '84px'}">${cv ? `<div style="grid-row:span 2">${pic(cv, { alt: '' })}</div>` : `<div></div>`}${its.slice(1, 3).map(x => `<div>${pic(x.img, { alt: '' })}</div>`).join('')}</div><div class="b"><h3 style="font-size:22px">${esc(c.name)}</h3><p class="muted" style="margin:4px 0 0;font-size:13px">${c.items.length} ${t('items', 'elemente')}</p></div></a>`; }).join('')}</div>` : `<div class="empty"><h3>${t('No collections yet', 'Nicio colecție încă')}</h3><p class="muted">${t('Create one, or save a style from its page.', 'Creează una sau salvează un stil din pagina lui.')}</p></div>`}`; };
  root.addEventListener('click', async e => { const b = e.target.closest('button'); if (!b) return; if (b.hasAttribute('data-new')) { const n = await inputDlg(t('Collection name', 'Numele colecției'), t('My collection', 'Colecția mea')); if (!n) return; const id = uid(); store.update('cols', c => { c.push({ id, name: n, notes: '', cover: null, items: [], created: Date.now(), updated: Date.now() }); return c; }, []); goto('collections/' + id); } else if (b.hasAttribute('data-expall')) download('forme-collections.json', exportJSON(cols()), 'application/json'); });
  root.addEventListener('change', async e => { if (e.target.id !== 'imp') return; const f = e.target.files[0]; if (!f) return; const rep = importJSON(await f.text()); e.target.value = ''; dialog({ title: t('Import result', 'Rezultat import'), body: rep.errors.length ? `<p style="color:var(--acc)">${esc(rep.errors.join(' '))}</p>` : `<p>${t(`Imported ${rep.added} collection(s) with ${rep.items} valid item(s).`, `Au fost importate ${rep.added} colecții cu ${rep.items} elemente valide.`)}</p>${rep.dropped || rep.skipped ? `<p class="muted">${t(`Skipped ${rep.dropped} invalid item(s) and ${rep.skipped} invalid collection(s).`, `Au fost omise ${rep.dropped} elemente invalide și ${rep.skipped} colecții invalide.`)}</p>` : ''}`, actions: [{ label: 'OK', cls: 'primary' }] }); draw(); });
  draw();
}
function detail(root, cid) {
  let moodboard = false;
  const cur = () => cols().find(c => c.id === cid);
  const mut = fn => { store.update('cols', cs => { const c = cs.find(x => x.id === cid); fn(c); c.updated = Date.now(); return cs; }, []); };
  const md = c => `# ${c.name}\n\n${c.notes ? c.notes + '\n\n' : ''}${c.items.map(info).filter(Boolean).map((x, i) => `${i + 1}. **${x.title}** — ${x.sub}`).join('\n')}\n`;
  const draw = (focusId) => {
    const c = cur(); const its = c.items.filter(itemValid); const gone = c.items.length - its.length;
    root.innerHTML = `<header><div><p class="eyebrow"><a href="#/collections">← ${t('Collections', 'Colecții')}</a></p><h1>${esc(c.name)}</h1></div><div class="row"><button class="btn" data-ren>${t('Rename', 'Redenumește')}</button><button class="btn" data-mood aria-pressed="${moodboard}">${moodboard ? t('List view', 'Vedere listă') : t('Moodboard', 'Moodboard')}</button><button class="btn" data-json>JSON</button><button class="btn" data-md>Markdown</button><button class="btn danger" data-del>${t('Delete', 'Șterge')}</button></div></header>
    ${gone ? `<div class="conf" style="margin:0 0 14px">${t(`${gone} item(s) refer to styles that no longer exist and are hidden.`, `${gone} elemente se referă la stiluri care nu mai există și sunt ascunse.`)}</div>` : ''}
    <label class="f" style="margin-bottom:16px">${t('Notes', 'Note')}<textarea class="inp" id="notes" maxlength="2000">${esc(c.notes)}</textarea></label>
    ${!its.length ? `<div class="empty"><h3>${t('Empty collection', 'Colecție goală')}</h3><p class="muted">${t('Open a style and choose “Collection”.', 'Deschide un stil și alege „Colecție”.')}</p><a class="btn" href="#/">${t('Browse', 'Răsfoiește')}</a></div>` : moodboard ? `<div class="mood">${its.map(it => { const x = info(it); return x.img ? `<a href="${x.href}">${pic(x.img, { alt: x.title })}</a>` : `<div style="height:90px;background:var(--bg2)"></div>`; }).join('')}</div>` :
    `<p class="muted" style="font-size:13px">${t('Drag to reorder, or focus an item and press Alt+↑/↓ (or use the arrow buttons).', 'Trage pentru a reordona sau focalizează un element și apasă Alt+↑/↓ (sau butoanele cu săgeți).')}</p><ul class="items" id="its" aria-label="${t('Collection items', 'Elementele colecției')}">${its.map((it, k) => { const x = info(it); return `<li draggable="true" tabindex="0" data-id="${it.id}" aria-label="${esc(x.title)}, ${k + 1} ${t('of', 'din')} ${its.length}"><a class="ph" href="${x.href}" draggable="false">${pic(x.img, { alt: '' })}</a><div class="b"><b>${esc(x.title)}</b><br><span class="muted">${esc(x.sub)}</span></div><div class="ops"><button class="btn sm" data-up aria-label="${t('Move earlier', 'Mută mai devreme')}" ${k ? '' : 'disabled'}>↑</button><button class="btn sm" data-dn aria-label="${t('Move later', 'Mută mai târziu')}" ${k < its.length - 1 ? '' : 'disabled'}>↓</button>${x.img ? `<button class="btn sm" data-cover aria-pressed="${c.cover === x.img.id}" title="${t('Use as cover', 'Folosește ca copertă')}">★</button>` : ''}<button class="btn sm danger" data-rm aria-label="${t('Remove', 'Scoate')}">✕</button></div></li>`; }).join('')}</ul>`}`;
    if (focusId) { const el = $(`[data-id="${focusId}"]`, root); el?.focus(); }
  };
  const move = (id, d) => { mut(c => { const i = c.items.findIndex(x => x.id === id), j = i + d; if (i < 0 || j < 0 || j >= c.items.length) return; [c.items[i], c.items[j]] = [c.items[j], c.items[i]]; }); draw(id); };
  root.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return; const li = b.closest('li'); const id = li?.dataset.id;
    if (b.hasAttribute('data-up')) move(id, -1); else if (b.hasAttribute('data-dn')) move(id, 1);
    else if (b.hasAttribute('data-rm')) { mut(c => { c.items = c.items.filter(x => x.id !== id); }); draw(); toast(t('Removed', 'Scos')); }
    else if (b.hasAttribute('data-cover')) { const it = cur().items.find(x => x.id === id); const im = info(it).img; mut(c => { c.cover = c.cover === im.id ? null : im.id; }); draw(id); }
    else if (b.hasAttribute('data-mood')) { moodboard = !moodboard; draw(); }
    else if (b.hasAttribute('data-ren')) { const n = await inputDlg(t('Collection name', 'Numele colecției'), cur().name); if (n) { mut(c => { c.name = n.slice(0, 80); }); draw(); } }
    else if (b.hasAttribute('data-json')) download(`forme-${cur().name.replace(/\W+/g, '-').toLowerCase()}.json`, exportJSON([cur()]), 'application/json');
    else if (b.hasAttribute('data-md')) { const m = md(cur()); dialog({ title: 'Markdown', body: `<pre class="code" style="white-space:pre-wrap">${esc(m)}</pre>`, actions: [{ label: t('Close', 'Închide') }, { label: t('Download .md', 'Descarcă .md'), onClick: () => { download('collection.md', m); return false; } }, { label: t('Copy', 'Copiază'), cls: 'primary', onClick: () => { copy(m); return false; } }] }); }
    else if (b.hasAttribute('data-del')) { if (await confirmDlg(t('Delete this collection? Styles themselves are not affected.', 'Ștergi această colecție? Stilurile în sine nu sunt afectate.'))) { store.update('cols', cs => cs.filter(x => x.id !== cid), []); goto('collections'); } }
  });
  root.addEventListener('input', e => { if (e.target.id === 'notes') mut(c => { c.notes = e.target.value; }); });
  root.addEventListener('keydown', e => { const li = e.target.closest?.('li[data-id]'); if (li && e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowLeft')) { e.preventDefault(); move(li.dataset.id, -1); } else if (li && e.altKey && (e.key === 'ArrowDown' || e.key === 'ArrowRight')) { e.preventDefault(); move(li.dataset.id, 1); } });
  let dragId = null;
  root.addEventListener('dragstart', e => { const li = e.target.closest?.('li[data-id]'); if (!li) return; dragId = li.dataset.id; li.classList.add('drag'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', dragId); });
  root.addEventListener('dragover', e => { const li = e.target.closest?.('li[data-id]'); if (li && dragId) { e.preventDefault(); $$('li.over', root).forEach(x => x.classList.remove('over')); li.classList.add('over'); } });
  root.addEventListener('dragend', () => { dragId = null; $$('li.drag,li.over', root).forEach(x => x.classList.remove('drag', 'over')); });
  root.addEventListener('drop', e => { const li = e.target.closest?.('li[data-id]'); if (!li || !dragId || li.dataset.id === dragId) return; e.preventDefault(); const to = li.dataset.id; mut(c => { const i = c.items.findIndex(x => x.id === dragId), j = c.items.findIndex(x => x.id === to); const [m] = c.items.splice(i, 1); c.items.splice(j, 0, m); }); const m = dragId; dragId = null; draw(m); });
  // touch reorder: long-press is not reliable cross-browser; the arrow buttons provide the touch equivalent.
  draw();
}
