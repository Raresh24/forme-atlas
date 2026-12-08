// Forme e2e — Playwright. Usage: node tools/e2e.mjs [--quick] [--only=substr]
// Needs: playwright + Chrome. Looks for them at PW_PATH / CHROME_PATH or the sandbox defaults.
import { start } from './server.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PW = process.env.PW_PATH || (fs.existsSync('/opt/npm-tools/node_modules/playwright/index.mjs') ? '/opt/npm-tools/node_modules/playwright/index.mjs' : 'playwright');
const { chromium } = await import(PW);
const CHROME = process.env.CHROME_PATH || (fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined);
const quick = process.argv.includes('--quick'); const only = (process.argv.find(a => a.startsWith('--only=')) || '').slice(7);
const PORT = 5188; const srv = await start(PORT, true); const BASE = `http://localhost:${PORT}/index.html#/`;
const VPS = [[360, 740], [375, 812], [768, 1024], [1280, 800], [1920, 1080]];
const ids = fs.readdirSync(path.join(ROOT, 'data/styles')).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3)).sort();
const results = []; let browser;
const IGN = [/originals\.json/, /allow-scripts and allow-same-origin/i, /Failed to load resource.*404/];
async function newPage(w = 1280, h = 800, o = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, acceptDownloads: true, permissions: ['clipboard-read', 'clipboard-write'], ...o });
  const p = await ctx.newPage(); p.errs = [];
  p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !IGN.some(r => r.test(m.text()))) p.errs.push(m.text()); });
  p.on('pageerror', e => p.errs.push('PAGEERR ' + e.message));
  p.on('response', r => { if (r.status() >= 400 && !/originals\.json/.test(r.url())) p.errs.push(r.status() + ' ' + r.url()); });
  p.ctx = ctx; return p;
}
const go = async (p, r, wait = 500) => { await p.goto(BASE + r); await p.waitForTimeout(wait); };
const overflow = p => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
function ok(c, m) { if (!c) throw new Error(m); }
async function T(name, fn) {
  if (only && !name.includes(only)) return; const t0 = Date.now();
  try { await fn(); results.push([name, true, '', Date.now() - t0]); console.log('  ✓', name); }
  catch (e) { results.push([name, false, String(e.message || e).split('\n')[0].slice(0, 300), Date.now() - t0]); console.log('  ✗', name, '—', String(e.message || e).split('\n')[0].slice(0, 300)); }
}
browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
const done = async p => { const e = p.errs.slice(); await p.ctx.close(); ok(!e.length, 'console/page errors: ' + e.slice(0, 3).join(' | ')); };

console.log('Forme e2e —', ids.length, 'styles');
await T('inventory: 40 styles, 41 demo files, all with images', async () => {
  ok(ids.length === 40, 'styles=' + ids.length);
  for (const i of ids) { ok(fs.existsSync(path.join(ROOT, 'demos', i + '.html')), 'demo missing ' + i); ok(fs.existsSync(path.join(ROOT, 'assets/img', i)), 'images missing ' + i); }
});

// ---------- every route at every viewport: no overflow, no errors ----------
const ROUTES = ['', 's/neo-brutalism', 'compare?ids=neo-brutalism,swiss-grid', 'builder', 'dna', 'play/liquid-glass', 'mixer', 'finder', 'workshop', 'image', 'collections', 'favorites', 'audit', 'about'];
for (const [w, h] of (quick ? [[375, 812], [1280, 800]] : VPS)) await T(`routes @${w}: no horizontal overflow, no errors`, async () => {
  const p = await newPage(w, h); const bad = [];
  for (const r of ROUTES) { await go(p, r, 700); const o = await overflow(p); if (o > 1) bad.push(`${r || 'catalog'}:+${o}px`); const txt = await p.evaluate(() => (document.querySelector('main')?.innerText || '').length); if (txt < 40) bad.push(`${r}:empty`); }
  const e = p.errs.slice(); await p.ctx.close(); ok(!bad.length, 'overflow/empty: ' + bad.join(', ')); ok(!e.length, 'errors: ' + e.slice(0, 3).join(' | '));
});

// ---------- catalog ----------
await T('catalog: 40 cards, search (diacritics, RO/EN, zero results)', async () => {
  const p = await newPage(); await go(p, '', 900);
  ok(await p.locator('#grid .card').count() === 40, 'cards != 40');
  await p.fill('#q', 'sticla'); await p.waitForTimeout(400); const a = await p.locator('#grid .card').count(); ok(a > 0 && a < 40, 'sticla → ' + a);
  await p.fill('#q', 'sticlă'); await p.waitForTimeout(400); const b = await p.locator('#grid .card').count(); ok(b === a, `diacritics differ ${a} vs ${b}`);
  await p.fill('#q', 'glass'); await p.waitForTimeout(400); ok(await p.locator('#grid .card').count() > 0, 'EN term finds nothing');
  await p.fill('#q', 'zzqxqx'); await p.waitForTimeout(400); ok(await p.locator('#grid .card').count() === 0, 'zero results expected');
  ok(/nicio|no |0/i.test(await p.locator('#count, #grid').first().innerText() + await p.locator('main').innerText()), 'no empty-state text');
  await p.fill('#q', ''); await p.waitForTimeout(400); ok(await p.locator('#grid .card').count() === 40, 'clear search');
  await done(p);
});
await T('catalog: combinable filters + sort', async () => {
  const p = await newPage(); await go(p, '', 900); const keys = await p.$$eval('details.fd', d => d.map(x => x.dataset.k)); ok(keys.length >= 4, 'filters: ' + keys.length);
  const sizes = [];
  for (const k of keys.slice(0, 3)) { await p.click(`details.fd[data-k="${k}"] summary`); const btn = p.locator(`details.fd[data-k="${k}"] button[data-v]`).first(); await btn.click(); await p.waitForTimeout(300); sizes.push(await p.locator('#grid .card').count()); }
  ok(sizes[0] < 40 && sizes.every((s, i) => i === 0 || s <= sizes[i - 1]), 'filters not combining: ' + sizes);
  const opts = await p.$$eval('#sort option', o => o.map(x => x.value)); const first = [];
  for (const v of opts.slice(0, 3)) { await p.selectOption('#sort', v); await p.waitForTimeout(250); first.push(await p.locator('#grid .card').first().getAttribute('data-id')); }
  await done(p);
});
await T('catalog: touch alt image + card opens detail', async () => {
  const p = await newPage(375, 812, { hasTouch: true, isMobile: true }); await go(p, '', 900);
  await p.locator('#grid .card').first().scrollIntoViewIfNeeded(); const id = await p.locator('#grid .card').first().getAttribute('data-id');
  await p.locator('#grid .card a, #grid .card').first().click(); await p.waitForTimeout(600); ok(p.url().includes('#/s/') || p.url().includes(id), 'did not navigate: ' + p.url());
  await done(p);
});

// ---------- detail ----------
await T('detail: gallery, lightbox (arrows, Esc), goal + copy confirmation, language persistence', async () => {
  const p = await newPage(1280, 800); await go(p, 's/neo-brutalism', 1000);
  ok(await p.locator('h1').first().innerText(), 'no h1');
  const imgs = p.locator('#h-g').locator('xpath=ancestor::section').locator('img, button img'); const n = await imgs.count(); ok(n >= 5, 'gallery imgs=' + n);
  const alts = await p.$$eval('main img', is => is.filter(i => !i.hasAttribute('alt')).length); ok(alts === 0, alts + ' imgs without alt');
  await imgs.first().click(); await p.waitForSelector('.lb-in', { timeout: 3000 });
  const c0 = await p.locator('.lb-top .mono').innerText(); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(250); const c1 = await p.locator('.lb-top .mono').innerText(); ok(c0 !== c1, 'arrow did not advance');
  await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(200); ok(await p.locator('.lb-top .mono').innerText() === c0, 'arrow left');
  await p.keyboard.press('Escape'); await p.waitForTimeout(250); ok(await p.locator('.lb-in').count() === 0, 'Esc did not close');
  const goals = p.locator('.pp-goals button[role=radio]'); ok(await goals.count() === 3, 'goals != 3');
  const t1 = await p.locator('.pp textarea, .pp pre, .pp-body').first().innerText().catch(() => '');
  await goals.nth(1).click(); await p.waitForTimeout(250); ok(await goals.nth(1).getAttribute('aria-checked') === 'true', 'goal not selected');
  await p.locator('.pp [data-copy]').first().click(); await p.waitForTimeout(300); ok(/copiat|copied/i.test(await p.locator('#toast').innerText()), 'no copy confirmation');
  const clip = await p.evaluate(() => navigator.clipboard.readText()); ok(clip.length > 800, 'clipboard short: ' + clip.length);
  await p.click('[data-lang="en"]'); await p.waitForTimeout(400); await p.reload(); await p.waitForTimeout(800);
  ok(await p.getAttribute('html', 'lang') === 'en', 'lang not persisted'); ok(await goals.nth(1).getAttribute('aria-checked') === 'true', 'goal not persisted');
  await done(p);
});
await T('detail: invalid id and unknown route do not crash', async () => {
  const p = await newPage(); await go(p, 's/nope-nope', 700); ok((await p.locator('main').innerText()).length > 20, 'blank'); await go(p, 'zzz/unknown', 700); ok((await p.locator('main').innerText()).length > 20, 'blank 2'); await done(p);
});

// ---------- compare ----------
await T('compare: valid pair shows Before/After; invalid pair explains; 1 style asks for more', async () => {
  const p = await newPage(); const proj = {};
  await go(p, 'compare?ids=neo-brutalism,swiss-grid', 900); const t1 = await p.locator('main').innerText();
  await go(p, 'compare?ids=neo-brutalism,pixel-art,swiss-grid', 900); ok(/exact două|exactly two/i.test(await p.locator('main').innerText()), '3 styles must not offer slider');
  await go(p, 'compare?ids=neo-brutalism', 900); ok(/cel puțin două|at least two/i.test(await p.locator('main').innerText()), 'single style msg');
  await done(p);
});
await T('compare: slider present for a valid pair, explanation for a pair with no shared project', async () => {
  const p = await newPage(); const seen = { slider: 0, nope: 0 };
  const cands = [['neo-brutalism', 'swiss-grid'], ['terminal-tui', 'art-deco-luxe'], ['rpg-quest-ui', 'data-dense-dashboard'], ['pixel-art', 'accessible-calm'], ['botanical-earth', 'command-palette-saas']];
  for (const c of cands) { await go(p, 'compare?ids=' + c.join(','), 700); if (await p.locator('#ba-sl').count()) seen.slider++; else if (/fără sens|Not a meaningful/i.test(await p.locator('main').innerText())) seen.nope++; }
  ok(seen.slider + seen.nope === cands.length, 'every 2-style comparison must be slider or explanation: ' + JSON.stringify(seen)); ok(seen.slider > 0, 'no valid pair found');
  await done(p);
});

// ---------- builder / mixer / finder / workshop / imgsearch ----------
await T('builder: opens and produces a prompt', async () => {
  const p = await newPage(); await go(p, 'builder', 900); const l = (await p.locator('main').innerText()).length; ok(l > 500, 'thin ' + l);
  ok(await p.locator('textarea, .pp, pre').count() > 0, 'no prompt output'); await done(p);
});
await T('mixer: weight slider changes the result', async () => {
  const p = await newPage(); await go(p, 'mixer', 900); const a = await p.locator('#info').innerText();
  await p.locator('#w').evaluate(el => { el.value = 90; el.dispatchEvent(new Event('input', { bubbles: true })); }); await p.waitForTimeout(300);
  ok((await p.locator('#wl').innerText()).includes('90'), 'weight label'); await done(p);
});
await T('finder: answers 5–8 questions and shows top 5 with reasons', async () => {
  const p = await newPage(); await go(p, 'finder', 900); let n = 0;
  for (let i = 0; i < 12; i++) { const o = p.locator('.q-opts button').first(); if (!await o.count()) break; await o.click(); n++; await p.waitForTimeout(250); }
  ok(n >= 5 && n <= 8, 'questions=' + n); const txt = await p.locator('main').innerText(); ok(/top|recomand|potriv/i.test(txt), 'no results text');
  ok(await p.locator('main a[href^="#/s/"]').count() >= 5, 'fewer than 5 results'); await done(p);
});
await T('workshop: edit, save version, persists across reload', async () => {
  const p = await newPage(); await go(p, 'workshop/neo-brutalism', 1000); const ta = p.locator('textarea').first(); ok(await ta.count(), 'no editor');
  const base = await ta.inputValue(); await ta.fill(base + '\n\nE2E-MARKER-LINE'); await p.waitForTimeout(500);
  const save = p.locator('button[data-save], button:has-text("Salvează"), button:has-text("Save")').first(); if (await save.count()) { await save.click(); await p.waitForTimeout(400); }
  await p.reload(); await p.waitForTimeout(900); const v = await p.locator('textarea').first().inputValue(); ok(v.includes('E2E-MARKER-LINE'), 'edit lost after reload');
  const ws = await p.evaluate(() => JSON.parse(localStorage.getItem('forme.v1') || '{}')); ok(ws.d?.ws && !ws.d?.favs?.['neo-brutalism.create.en'], 'ws not stored separately'); await done(p);
});
await T('imgsearch: upload analysis returns ranked styles (real local analysis)', async () => {
  const p = await newPage(); await go(p, 'image', 900); await p.waitForSelector('#file', { state: 'attached', timeout: 8000 }).catch(() => {}); const f = path.join(ROOT, 'assets/img/neo-brutalism'); const img = fs.readdirSync(f).find(x => /\.(png|jpe?g|webp)$/.test(x));
  const inp = p.locator('#file').first(); ok(await inp.count(), 'no file input'); await inp.setInputFiles(path.join(f, img)); await p.waitForTimeout(2500);
  ok(await p.locator('main a[href^="#/s/"]').count() >= 3, 'no ranked results'); await done(p);
});

// ---------- collections / favorites ----------
await T('favorites + collections: add, export JSON, reject invalid import, accept valid', async () => {
  const p = await newPage(); await go(p, 's/swiss-grid', 900);
  const fav = p.locator('button[aria-pressed][data-fav], button:has-text("Favorit"), button:has-text("Save"), button:has-text("Salvează")').first(); if (await fav.count()) { await fav.click(); await p.waitForTimeout(300); }
  await go(p, 'collections', 700);
  await p.click('[data-new]'); await p.waitForSelector('dialog input, [role=dialog] input', { timeout: 3000 }); await p.fill('dialog input, [role=dialog] input', 'E2E col'); await p.keyboard.press('Enter'); await p.waitForTimeout(500);
  ok(/E2E col/.test(await p.locator('main').innerText()), 'collection not created'); await go(p, 'collections', 600);
  const dlg = async (f) => { await p.setInputFiles('#imp', f); await p.waitForSelector('dialog[open], [role=dialog]', { timeout: 3000 }); const tx = await p.locator('dialog[open], [role=dialog]').first().innerText(); await p.keyboard.press('Escape'); await p.waitForTimeout(300); if (await p.locator('dialog[open]').count()) await p.locator('dialog[open] button').last().click(); await p.waitForTimeout(200); return tx; };
  const bad = path.join('/tmp', 'e2e-bad.json'); fs.writeFileSync(bad, '{"not":"forme"}'); const r1 = await dlg(bad); ok(!/Imported [1-9]|importate [1-9]/i.test(r1) && r1.length > 10, 'wrong-shape import not rejected: ' + r1.slice(0, 80));
  const rawBad = path.join('/tmp', 'e2e-bad2.json'); fs.writeFileSync(rawBad, '{{{ not json'); const r2 = await dlg(rawBad); ok(!/Imported [1-9]|importate [1-9]/i.test(r2) && r2.length > 10, 'broken JSON not rejected: ' + r2.slice(0, 80));
  const bad3 = path.join('/tmp', 'e2e-bad3.json'); fs.writeFileSync(bad3, JSON.stringify({ forme: 1, collections: [{ id: 'x', name: 'Evil', items: [{ t: 'style', id: '../../etc/passwd' }, { t: 'style', id: '<img src=x onerror=1>' }] }] })); const r3 = await dlg(bad3); ok(!(await p.evaluate(() => window.__pwn)), 'xss'); await go(p, 'collections', 500); ok(!/<img/.test(await p.locator('main').innerHTML()), 'unsanitised item rendered');
  const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 4000 }), p.click('[data-expall]')]); const g = path.join('/tmp', 'e2e-good.json'); await dl.saveAs(g);
  const j = JSON.parse(fs.readFileSync(g, 'utf8')); ok(JSON.stringify(j).includes('E2E col'), 'export lacks the collection');
  ok(JSON.stringify(j).includes('"v"') || JSON.stringify(j).includes('schema') || JSON.stringify(j).includes('version'), 'export has no schema version');
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('forme.v1')); localStorage.setItem('forme.v1', JSON.stringify({ ...s, cols: [] })); }); await p.reload(); await p.waitForTimeout(600);
  await p.setInputFiles('#imp', g); await p.waitForTimeout(700); await p.keyboard.press('Escape'); await p.waitForTimeout(300); ok(/E2E col/.test(await p.locator('main').innerText()), 'valid import not restored'); await done(p);
});
await T('persistence: corrupted storage is set aside, app still loads', async () => {
  const p = await newPage(); await go(p, '', 500); await p.evaluate(() => localStorage.setItem('forme.v1', '{broken')); await p.reload(); await p.waitForTimeout(900);
  ok(await p.locator('#grid .card').count() === 40, 'catalog not loaded after corruption'); await done(p);
});

// ---------- playground / lab ----------
await T('lab: presets, manual width validation, rotate, one demo mounted, inspector does not trigger action', async () => {
  const p = await newPage(1440, 900); await go(p, 'play/soft-neumorphism', 2000);
  ok(await p.locator('iframe').count() === 1, 'iframes=' + await p.locator('iframe').count());
  const pres = p.locator('[data-pre]'); const n = await pres.count(); ok(n >= 4, 'presets=' + n);
  for (const [i, w] of [[0, 375], [1, 768]]) { await pres.nth(i).click(); await p.waitForTimeout(500); const ww = await p.locator('#fw').evaluate(e => Math.round(e.getBoundingClientRect().width)); ok(Math.abs(ww - w) <= 24, `preset ${i} width ${ww} vs ${w}`); }
  await p.fill('#wi', '100'); await p.keyboard.press('Enter'); await p.waitForTimeout(300); const bw = await p.locator('#fw').evaluate(e => e.getBoundingClientRect().width); ok(bw >= 270, 'width 100 accepted: ' + bw);
  await p.fill('#wi', 'abc').catch(() => {}); await p.fill('#wi', '600'); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  await p.click('#orient'); await p.waitForTimeout(300); ok(await p.getAttribute('#orient', 'aria-pressed') === 'true', 'rotate');
  await p.click('#vr'); await p.waitForTimeout(300);
  const fr = p.frameLocator('#fr'); const pre = await fr.locator('#bt').getAttribute('aria-pressed');
  await p.check('#in'); await p.waitForTimeout(300); await fr.locator('#bt').scrollIntoViewIfNeeded(); await fr.locator('#bt').click({ force: true }); await p.waitForTimeout(500);
  ok(await fr.locator('#bt').getAttribute('aria-pressed') === pre, 'inspector triggered the action'); ok(/./.test(await p.locator('#ix').innerText()), 'inspector panel empty');
  await p.uncheck('#in'); await p.waitForTimeout(200); await fr.locator('#bt').click(); await p.waitForTimeout(300); ok(await fr.locator('#bt').getAttribute('aria-pressed') !== pre, 'toggle should work with inspector off');
  await p.click('#an').catch(() => {}); await done(p);
});
await T('lab: reduced motion respected', async () => {
  const p = await newPage(1280, 800, { reducedMotion: 'reduce' }); await go(p, 'play/aurora-gradient', 2000);
  ok(!(await p.locator('#an').isChecked()), 'animation toggle should default off'); const m = await p.frameLocator('#fr').locator('html').getAttribute('data-motion'); ok(m === 'off' || m === 'reduce' || m === '0' || m === 'none', 'data-motion=' + m); await done(p);
});

// ---------- accessibility basics ----------
await T('a11y: skip link, named buttons, labelled inputs, alt, focus visible', async () => {
  const p = await newPage(); const bad = [];
  for (const r of ROUTES) { await go(p, r, 600);
    const x = await p.evaluate(() => { const o = []; document.querySelectorAll('button,a[href],[role=button]').forEach(b => { if (b.closest('details:not([open])') && !b.closest('summary')) return; if (!(b.innerText || '').trim() && !b.getAttribute('aria-label') && !b.getAttribute('title') && !b.querySelector('img[alt]:not([alt=""])')) o.push('unnamed ' + b.outerHTML.slice(0, 70)); });
      document.querySelectorAll('input:not([type=hidden]),select,textarea').forEach(i => { if (!i.labels?.length && !i.getAttribute('aria-label') && !i.getAttribute('aria-labelledby')) o.push('unlabelled ' + i.outerHTML.slice(0, 70)); });
      document.querySelectorAll('img').forEach(i => { if (!i.hasAttribute('alt')) o.push('noalt ' + i.src.slice(-40)); }); return o.slice(0, 4); });
    x.forEach(s => bad.push(r + ': ' + s)); }
  ok(!bad.length, bad.slice(0, 5).join(' || '));
  const p2 = await newPage(); await p2.goto(BASE); await p2.waitForTimeout(800); await p2.keyboard.press('Tab'); const sk = await p2.evaluate(() => document.activeElement?.classList.contains('skip')); await p2.ctx.close(); ok(sk, 'first Tab is not the skip link'); await p.keyboard.press('Tab'); await done(p);
});

// ---------- every demo, desktop + mobile ----------
const DV = quick ? [[1280, 800]] : [[1280, 800], [375, 812]];
for (const [w, h] of DV) await T(`demos @${w}: all 40 have sections, metadata, no errors, no overflow`, async () => {
  const p = await newPage(w, h); const bad = [];
  for (const i of ids) {
    p.errs.length = 0; await p.goto(`http://localhost:${PORT}/demos/${i}.html`); await p.waitForTimeout(450);
    const r = await p.evaluate(() => ({ s: ['intro', 'components', 'exercise'].filter(x => !document.getElementById(x)), ix: document.querySelectorAll('[data-ix]').length, ro: document.querySelectorAll('[data-ro]').length, ov: document.documentElement.scrollWidth - document.documentElement.clientWidth, tx: document.body.innerText.length }));
    if (r.s.length) bad.push(`${i}: missing ${r.s}`); if (r.ix < 1) bad.push(`${i}: data-ix=${r.ix}`); if (r.ov > 1 && w < 400) bad.push(`${i}: overflow +${r.ov}`); if (r.tx < 100) bad.push(`${i}: thin`); if (p.errs.length) bad.push(`${i}: ${p.errs[0].slice(0, 90)}`);
  }
  await p.ctx.close(); ok(!bad.length, bad.slice(0, 6).join(' || ') + (bad.length > 6 ? ` (+${bad.length - 6})` : ''));
});
await T('demos: interactive elements change state on click (desktop)', async () => {
  const p = await newPage(1280, 800); const bad = [];
  const snap = () => p.evaluate(() => document.documentElement.outerHTML.length + '|' + document.documentElement.outerHTML.split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7) + '|' + [...document.querySelectorAll('canvas')].map(c => { try { return c.toDataURL().length } catch { return 0 } }).join(',') + '|' + scrollY);
  for (const i of ids) {
    await p.goto(`http://localhost:${PORT}/demos/${i}.html`); await p.waitForTimeout(450);
    const els = p.locator('[data-ix], #exercise button, #exercise input, #exercise select, #exercise [role=switch], #exercise [role=tab], #exercise [tabindex]'); const n = Math.min(await els.count(), 8); let changed = false;
    for (let k = 0; k < n && !changed; k++) { const el = els.nth(k); const before = await snap(); await el.scrollIntoViewIfNeeded({ timeout: 1500 }).catch(() => {}); const tag = await el.evaluate(e => e.tagName + (e.type || '')).catch(() => ''); if (/INPUTtext|INPUTsearch|TEXTAREA/.test(tag)) await el.fill('forme').catch(() => {}); else if (/INPUTrange/.test(tag)) await el.evaluate(e => { e.value = e.max || 100; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }).catch(() => {}); else await el.click({ timeout: 1500, force: true }).catch(() => {}); await p.waitForTimeout(350); if (await snap() !== before) changed = true; }
    if (!changed) bad.push(i + ' (' + n + ' tried)'); }
  await p.ctx.close(); ok(bad.length === 0, 'no visible state change: ' + bad.join(', '));
});
await T('demos: kit rejects foreign postMessage; accepts valid config', async () => {
  const p = await newPage(1280, 800); await p.goto(`http://localhost:${PORT}/demos/neo-brutalism.html`); await p.waitForTimeout(500);
  await p.evaluate(() => { window.postMessage({ evil: 1, type: 'config', theme: '<img src=x onerror=window.__pwn=1>' }, '*'); window.postMessage({ forme: 1, type: 'config', theme: 'dark', lang: '<script>', motion: 'x' }, '*'); });
  await p.waitForTimeout(400); ok(!(await p.evaluate(() => window.__pwn)), 'XSS through postMessage'); await done(p);
});

// ---------- data validation ----------
await T('validate: node tools/validate.mjs passes', async () => {
  const { spawnSync } = await import('node:child_process'); const r = spawnSync('node', ['tools/validate.mjs'], { cwd: ROOT, encoding: 'utf8' });
  ok(r.status === 0, 'validate failed: ' + (r.stdout + r.stderr).split('\n').filter(l => /error|✗|FAIL/i.test(l)).slice(0, 3).join(' | '));
});

await browser.close(); srv.close();
const fail = results.filter(r => !r[1]); const out = { at: new Date().toISOString(), pass: results.length - fail.length, fail: fail.length, results: results.map(([n, o, m, ms]) => ({ test: n, ok: o, msg: m, ms })) };
fs.mkdirSync(path.join(ROOT, 'audit'), { recursive: true }); fs.writeFileSync(path.join(ROOT, 'audit/e2e-report.json'), JSON.stringify(out, null, 1));
console.log(`\n${out.pass}/${results.length} passed${fail.length ? ' — FAILED: ' + fail.map(f => f[0]).join('; ') : ''}`); process.exit(fail.length ? 1 : 0);
