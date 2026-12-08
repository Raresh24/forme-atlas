// Collections data model + validation. Stores IDs only (styles, mixes, images), never copies of content.
import { store, t, uid } from '../core.js';
import { BY_ID, IMAGES } from '../../data/registry.js';
import { MIX_PROPS } from '../../data/compose.js';
export const findImage = id => { const [sid] = String(id).split(':'); const m = IMAGES[sid]; return m ? [m.cover, ...m.gallery].find(e => e?.id === id) : null; };
export function itemOk(i) {
  if (!i || typeof i !== 'object') return false;
  if (i.type === 'style') return !!BY_ID[i.id];
  if (i.type === 'mix') return !!BY_ID[i.a] && !!BY_ID[i.b] && i.a !== i.b;
  if (i.type === 'image') return typeof i.imgId === 'string' && !!BY_ID[i.imgId.split(':')[0]];
  return false;
}
export function normItem(i) { // canonical shape: {id(uid), type, ...payload}
  const o = { id: typeof i.id === 'string' && i.id.length < 24 ? i.id : uid(), type: i.type };
  if (i.type === 'style') o.sid = i.sid || (BY_ID[i.id] ? i.id : i.styleId);
  if (i.type === 'mix') { o.a = i.a; o.b = i.b; o.dominant = i.dominant === 'b' ? 'b' : 'a'; o.weight = Math.max(50, Math.min(90, +i.weight || 65)); o.props = Object.fromEntries(Object.entries(i.props || {}).filter(([k, v]) => MIX_PROPS.includes(k) && ['a', 'b'].includes(v))); }
  if (i.type === 'image') o.imgId = i.imgId;
  return o;
}
export const itemValid = i => i.type === 'style' ? !!BY_ID[i.sid] : itemOk(i);
export function exportJSON(cols) { return JSON.stringify({ app: 'forme', kind: 'collections', v: 1, exported: new Date().toISOString(), collections: cols.map(c => ({ name: c.name, notes: c.notes, cover: c.cover, items: c.items.filter(itemValid).map(({ id, ...r }) => r) })) }, null, 2); }
export function importJSON(text) {
  const rep = { added: 0, skipped: 0, items: 0, dropped: 0, errors: [] };
  if (text.length > 2_000_000) { rep.errors.push(t('File too large (max 2 MB).', 'Fișier prea mare (max 2 MB).')); return rep; }
  let o; try { o = JSON.parse(text); } catch { rep.errors.push(t('Not valid JSON.', 'Nu este JSON valid.')); return rep; }
  if (!o || o.app !== 'forme' || o.kind !== 'collections' || !Array.isArray(o.collections)) { rep.errors.push(t('This is not a Forme collections export.', 'Acesta nu este un export de colecții Forme.')); return rep; }
  if (o.v !== 1) { rep.errors.push(t(`Unsupported version: ${o.v}`, `Versiune nesuportată: ${o.v}`)); return rep; }
  const add = [];
  for (const c of o.collections.slice(0, 100)) {
    if (!c || typeof c.name !== 'string') { rep.skipped++; continue; }
    const items = []; for (const raw of Array.isArray(c.items) ? c.items.slice(0, 500) : []) { const it = raw && typeof raw === 'object' ? normItem(raw) : null; if (it && itemValid(it)) items.push(it); else rep.dropped++; }
    add.push({ id: uid(), name: c.name.slice(0, 80), notes: typeof c.notes === 'string' ? c.notes.slice(0, 2000) : '', cover: typeof c.cover === 'string' && findImage(c.cover) ? c.cover : null, items, created: Date.now(), updated: Date.now() }); rep.items += items.length;
  }
  store.update('cols', cs => cs.concat(add), []); rep.added = add.length; return rep;
}
