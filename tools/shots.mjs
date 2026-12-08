// Captures real screenshots of every demo. Usage: node tools/shots.mjs [--ids a,b] [--iter first|final] [--views cover,components,...]
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { start } from './server.mjs';
import { STYLES } from '../data/registry.js';
const PW = process.env.PW_PATH || '/opt/npm-tools/node_modules/playwright/index.mjs', SHARP = process.env.SHARP_PATH || '/opt/npm-tools/node_modules/sharp/dist/index.cjs';
const { chromium } = await import(PW); const sharpMod = await import(SHARP); const sharp = sharpMod.default || sharpMod;
const root = path.resolve(import.meta.dirname, '..'); const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const ids = (arg('ids', '') || '').split(',').filter(Boolean); const iter = arg('iter', 'final'); const only = (arg('views', '') || '').split(',').filter(Boolean);
const VIEWS = [['cover', 'desktop'], ['components', 'desktop'], ['exercise', 'desktop'], ['active', 'desktop'], ['m-top', 'mobile'], ['m-exercise', 'mobile']];
const ALT = { cover: [n => `Ecranul principal al demo-ului ${n} pe desktop`, n => `Main screen of the ${n} demo on desktop`], components: [n => `Componentele funcționale ale stilului ${n}`, n => `Working components of the ${n} style`], exercise: [n => `Zona de exercițiu interactiv a stilului ${n}`, n => `Interactive exercise zone of the ${n} style`], active: [n => `Stilul ${n} într-o stare interactivă (după o acțiune)`, n => `The ${n} style in an interactive state (after an action)`], 'm-top': [n => `Layout real de telefon (375 px) pentru ${n}`, n => `Real phone layout (375 px) for ${n}`], 'm-exercise': [n => `Exercițiul interactiv ${n} pe telefon`, n => `The ${n} interactive exercise on a phone`] };
const srv = await start(0, true); const base = `http://localhost:${srv.address().port}`;
const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const dctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const mctx = await browser.newContext({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const manFile = path.join(root, 'data/images.json'); const man = fs.existsSync(manFile) ? JSON.parse(fs.readFileSync(manFile, 'utf8')) : {};
const list = STYLES.filter(s => !ids.length || ids.includes(s.id)); const errors = [];
async function one(s) {
  const dir = iter === 'final' ? path.join(root, 'assets/img', s.id) : path.join(root, 'audit', iter, s.id); fs.mkdirSync(dir, { recursive: true }); const entries = [];
  for (const mode of ['desktop', 'mobile']) {
    const page = await (mode === 'desktop' ? dctx : mctx).newPage(); page.on('pageerror', e => errors.push(`${s.id}: ${e.message}`)); page.on('console', m => { if (m.type() === 'error') errors.push(`${s.id}: console ${m.text().slice(0, 120)}`); });
    await page.goto(`${base}/demos/${s.id}.html?lang=en`, { waitUntil: 'load' }); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(700);
    for (const [v, m] of VIEWS) { if (m !== mode || (only.length && !only.includes(v))) continue;
      await page.evaluate(() => window.scrollTo(0, 0));
      if (v === 'components' || v === 'exercise') await page.evaluate(x => FORME.shot(x), v);
      if (v === 'active') await page.evaluate(() => { FORME.shot('exercise'); if (FORME.shots.active) FORME.shots.active(); });
      if (v === 'm-exercise') await page.evaluate(() => { FORME.shot('exercise'); });
      await page.waitForTimeout(650); const buf = await page.screenshot({ type: 'png' });
      const meta = await sharp(buf).metadata(); const hash = crypto.createHash('sha1').update(buf).digest('hex').slice(0, 16);
      if (iter === 'final') { await sharp(buf).webp({ quality: 80 }).toFile(path.join(dir, v + '.webp')); await sharp(buf).resize({ width: 480 }).webp({ quality: 72 }).toFile(path.join(dir, v + '-sm.webp')); }
      else await sharp(buf).resize({ width: mode === 'mobile' ? 375 : 1280 }).webp({ quality: 76 }).toFile(path.join(dir, v + '.webp'));
      const [ra, ea] = ALT[v]; entries.push({ id: `${s.id}:${v}`, key: v, view: v, src: `assets/img/${s.id}/${v}.webp`, sm: `assets/img/${s.id}/${v}-sm.webp`, w: mode === 'mobile' ? 750 : 1280, h: mode === 'mobile' ? 1624 : 800, hash, alt: { ro: ra(s.name.ro), en: ea(s.name.en) } });
    }
    await page.close();
  }
  if (iter === 'final') { const c = entries.find(e => e.key === 'cover'); const g = VIEWS.map(v => v[0]).filter(k => k !== 'cover').map(k => entries.find(e => e.key === k)).filter(Boolean);
    if (!only.length) man[s.id] = { cover: c, gallery: g }; else { man[s.id] = man[s.id] || { cover: null, gallery: [] }; for (const e of entries) { if (e.key === 'cover') man[s.id].cover = e; else { const i = man[s.id].gallery.findIndex(x => x.key === e.key); if (i >= 0) man[s.id].gallery[i] = e; else man[s.id].gallery.push(e); } } } }
  else fs.writeFileSync(path.join(dir, 'hashes.json'), JSON.stringify(entries.map(e => [e.key, e.hash])));
  process.stdout.write('.');
}
const q = [...list]; await Promise.all([0, 1, 2].map(async () => { while (q.length) await one(q.shift()).catch(e => errors.push('FAIL ' + e.message)); }));
if (iter === 'final') fs.writeFileSync(manFile, JSON.stringify(man, null, 1)); await browser.close(); srv.close();
console.log(`\ncaptured ${list.length} styles (${iter}). errors: ${errors.length}`); [...new Set(errors)].slice(0, 20).forEach(e => console.log('  ', e));
