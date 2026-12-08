// Prompt panel: goal selector, prompt language, section toggles, copy confirmation, conflicts, user override, original zone.
import { store, esc, t, lang, copy, download, toast, L } from '../core.js';
import { composePrompt, joinSections } from '../../data/compose.js';
import { SECTIONS, SECTION_TITLE, GOALS, GOAL_HINT } from '../../data/taxonomy.js';
export const GL = { create: ['Creează site', 'Create Website'], redesign: ['Redesign complet', 'Complete Redesign'], refine: ['Rafinare design', 'Design Refinement'] };
export const goalLabel = g => GL[g][lang === 'ro' ? 0 : 1];
export let ORIG = {};
export async function initOriginals() { try { const r = await fetch(new URL('../../data/originals.json', import.meta.url)); if (r.ok) ORIG = await r.json(); } catch {} }
export const promptKey = (id, goal, pl) => `${id}.${goal}.${pl}`;
export const getGoal = () => (GOALS.includes(store.get('goal')) ? store.get('goal') : 'create');
export const getPLang = () => store.get('plang', null) || lang;
export function renderPanel(host, cfg) {
  const { style, getOpts = () => ({}), title, hideGoals = false, builder = false } = cfg; let goal = getGoal(), pl = getPLang(), include = Object.fromEntries(SECTIONS.map(k => [k, true])), mine = false, open = false, cur = null;
  const draw = () => {
    const o = getOpts(); cur = composePrompt(style, goal, pl, o); const ws = store.get('ws', {})[promptKey(style.id, goal, pl)]; const hasMine = !!ws?.text && !builder; if (!hasMine) mine = false;
    const orig = ORIG[style.id]?.[goal]?.[pl];
    const text = mine ? ws.text : joinSections(cur.sections, pl, include); cfg.onText?.(text, cur);
    host.innerHTML = `<div class="pp"><div class="pp-h"><div class="pp-goals" role="radiogroup" aria-label="${t('Prompt goal', 'Scopul promptului')}" ${hideGoals ? 'hidden' : ''}>${GOALS.map(g => `<button role="radio" aria-checked="${g === goal}" tabindex="${g === goal ? 0 : -1}" data-g="${g}">${esc(goalLabel(g))}</button>`).join('')}</div>
      <div class="row"><span class="seg" role="group" aria-label="${t('Prompt language', 'Limba promptului')}">${['ro', 'en'].map(l => `<button aria-pressed="${l === pl}" data-pl="${l}" lang="${l}">${l.toUpperCase()}</button>`).join('')}</span>${hasMine ? `<span class="seg" role="group">${[[false, t('Canonical', 'Canonic')], [true, t('Mine', 'Versiunea mea')]].map(([v, l]) => `<button aria-pressed="${mine === v}" data-mine="${v}">${l}</button>`).join('')}</span>` : ''}</div></div>
      <p class="pp-hint">${esc(L(GOAL_HINT[goal]))}${pl !== lang ? ` · <span class="muted">${t('Prompt language differs from the interface', 'Limba promptului diferă de cea a interfeței')}</span>` : ''}</p>
      ${!mine ? `<div class="sec-toggles" role="group" aria-label="${t('Sections to include', 'Secțiuni incluse')}">${SECTIONS.map(k => `<label title="${esc(SECTION_TITLE[pl][k])}"><input type="checkbox" data-s="${k}" ${include[k] ? 'checked' : ''}>${k}</label>`).join('')}</div>` : `<p class="conf" style="border-color:var(--ink);color:var(--ink)">${t('Showing your edited version from Prompt Workshop.', 'Se afișează versiunea ta editată din Prompt Workshop.')}</p>`}
      ${cur.meta.conflicts.length && !mine ? `<div class="conf" role="note"><b>${t('Conflict rules applied', 'Reguli de contradicție aplicate')}:</b><ul style="margin:6px 0 0;padding-left:18px">${cur.meta.conflicts.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>` : ''}
      <pre class="${open ? 'long' : ''}" tabindex="0" lang="${pl}" aria-label="${esc(title || t('Prompt', 'Prompt'))}">${esc(text)}</pre>
      <div class="pp-f"><span class="muted mono" style="font-size:12px">${text.length.toLocaleString(lang)} ${t('characters', 'caractere')} · ${text.split(/\s+/).length.toLocaleString(lang)} ${t('words', 'cuvinte')}</span><div class="row"><button class="btn sm" data-open>${open ? t('Collapse', 'Restrânge') : t('Expand', 'Extinde')}</button><button class="btn sm" data-dl>.md</button><button class="btn sm primary" data-copy>${t('Copy prompt', 'Copiază promptul')}</button></div></div>
      ${orig ? `<details class="pp-orig" style="border-top:1px solid var(--line);padding:10px 14px"><summary><b>${t('Original prompt', 'Prompt original')}</b> <span class="badge ok">${t('verbatim', 'neschimbat')}</span></summary><pre>${esc(orig)}</pre><button class="btn sm" data-copyo>${t('Copy original', 'Copiază originalul')}</button></details>` : ''}</div>`;
    host.querySelector('[aria-checked=true]')?.setAttribute('tabindex', 0);
  };
  host.onclick = async e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.g) { goal = b.dataset.g; store.set('goal', goal); draw(); host.querySelector('[aria-checked=true]').focus(); }
    else if (b.dataset.pl) { pl = b.dataset.pl; store.set('plang', pl); draw(); }
    else if (b.dataset.mine) { mine = b.dataset.mine === 'true'; draw(); }
    else if (b.hasAttribute('data-open')) { open = !open; draw(); }
    else if (b.hasAttribute('data-copy')) { const txt = mine ? store.get('ws', {})[promptKey(style.id, goal, pl)].text : joinSections(cur.sections, pl, include); await copy(txt, t(`Prompt copied (${goalLabel(goal)}, ${pl.toUpperCase()})`, `Prompt copiat (${goalLabel(goal)}, ${pl.toUpperCase()})`)); b.textContent = t('Copied ✓', 'Copiat ✓'); setTimeout(() => { if (b.isConnected) b.textContent = t('Copy prompt', 'Copiază promptul'); }, 1800); }
    else if (b.hasAttribute('data-copyo')) copy(ORIG[style.id][goal][pl], t('Original copied', 'Original copiat'));
    else if (b.hasAttribute('data-dl')) download(`${style.id}.${goal}.${pl}.md`, (mine ? store.get('ws', {})[promptKey(style.id, goal, pl)].text : joinSections(cur.sections, pl, include)) + '\n');
  };
  host.onchange = e => { if (e.target.dataset.s) { include[e.target.dataset.s] = e.target.checked; if (!Object.values(include).some(Boolean)) { include[e.target.dataset.s] = true; toast(t('Keep at least one section', 'Păstrează cel puțin o secțiune')); } draw(); host.querySelector(`[data-s="${e.target.dataset.s}"]`)?.focus(); } };
  host.onkeydown = e => { const r = e.target.closest?.('[role=radio]'); if (!r || !['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return; e.preventDefault(); const i = GOALS.indexOf(goal), n = (i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : GOALS.length - 1)) % GOALS.length; goal = GOALS[n]; store.set('goal', goal); draw(); host.querySelector('[aria-checked=true]').focus(); };
  draw(); return { refresh: draw, get text() { return cur?.text; } };
}
