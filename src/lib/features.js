// Pure image-feature extraction + similarity. Same code runs in the browser (canvas) and in Node (sharp) so features match.
export function extract(px, w, h, stride = 4) {
  const n = w * h; const lum = new Float32Array(n); let L = 0, S = 0, warm = 0; const pts = []; let rg = [], yb = [];
  for (let i = 0; i < n; i++) { const o = i * stride; const r = px[o], g = px[o + 1], b = px[o + 2]; const y = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; lum[i] = y; L += y; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); S += mx ? (mx - mn) / mx : 0; warm += (r - b) / 255; pts.push(i); rg.push(r - g); yb.push(0.5 * (r + g) - b); }
  L /= n; S /= n; warm /= n; let v = 0; for (let i = 0; i < n; i++) v += (lum[i] - L) ** 2; const Lsd = Math.sqrt(v / n);
  const mean = a => a.reduce((x, y) => x + y, 0) / a.length, sd = a => { const m = mean(a); return Math.sqrt(mean(a.map(x => (x - m) ** 2))); };
  const color = Math.min(1, (Math.sqrt(sd(rg) ** 2 + sd(yb) ** 2) + 0.3 * Math.sqrt(mean(rg) ** 2 + mean(yb) ** 2)) / 150);
  let e = 0, ec = 0; for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; const gx = lum[i - w + 1] + 2 * lum[i + 1] + lum[i + w + 1] - lum[i - w - 1] - 2 * lum[i - 1] - lum[i + w - 1]; const gy = lum[i + w - 1] + 2 * lum[i + w] + lum[i + w + 1] - lum[i - w - 1] - 2 * lum[i - w] - lum[i - w + 1]; e += Math.abs(gx) + Math.abs(gy); ec++; }
  const edge = Math.min(1, (e / Math.max(1, ec)) / 4 * 8);
  // deterministic k-means (K=5), init at luminance quantiles
  pts.sort((a, b) => lum[a] - lum[b] || a - b); const K = 5; let cs = [0.08, 0.28, 0.5, 0.72, 0.92].map(q => { const i = pts[Math.min(n - 1, Math.floor(q * n))] * stride; return [px[i], px[i + 1], px[i + 2]]; }); let cnt = new Array(K).fill(0);
  const step = Math.max(1, Math.floor(n / 4000));
  for (let it = 0; it < 8; it++) { const sum = cs.map(() => [0, 0, 0]); cnt = new Array(K).fill(0); for (let i = 0; i < n; i += step) { const o = i * stride; let bi = 0, bd = 1e9; for (let k = 0; k < K; k++) { const d = (px[o] - cs[k][0]) ** 2 + (px[o + 1] - cs[k][1]) ** 2 + (px[o + 2] - cs[k][2]) ** 2; if (d < bd) { bd = d; bi = k; } } sum[bi][0] += px[o]; sum[bi][1] += px[o + 1]; sum[bi][2] += px[o + 2]; cnt[bi]++; } cs = cs.map((c, k) => (cnt[k] ? sum[k].map(x => x / cnt[k]) : c)); }
  const tot = cnt.reduce((a, b) => a + b, 0) || 1; const palette = cs.map((c, k) => ({ rgb: c.map(Math.round), w: cnt[k] / tot })).filter(p => p.w > 0.01).sort((a, b) => b.w - a.w);
  return { L, Lsd, S, warm, edge, color, palette };
}
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) / 441.7;
export function paletteSim(A, B) { const side = (X, Y) => X.reduce((s, p) => s + p.w * Math.min(...Y.map(q => d3(p.rgb, q.rgb))), 0) / (X.reduce((s, p) => s + p.w, 0) || 1); return Math.max(0, 1 - (side(A, B) + side(B, A)) / 2 * 2.2); }
export const ASPECTS = { palette: ['Culori', 'Colour palette'], L: ['Luminozitate', 'Lightness'], Lsd: ['Contrast', 'Contrast'], S: ['Saturație', 'Saturation'], warm: ['Cald / rece', 'Warm / cool'], edge: ['Detaliu / zgomot vizual', 'Visual detail / busyness'] };
export const WEIGHTS = { palette: 0.4, L: 0.15, Lsd: 0.1, S: 0.1, warm: 0.1, edge: 0.15 };
export function similarity(a, b, only) {
  const parts = { palette: paletteSim(a.palette, b.palette), L: 1 - Math.abs(a.L - b.L), Lsd: 1 - Math.abs(a.Lsd - b.Lsd) * 2.5, S: 1 - Math.abs(a.S - b.S), warm: 1 - Math.abs(a.warm - b.warm) / 1.2, edge: 1 - Math.abs(a.edge - b.edge) };
  let tot = 0, ws = 0; for (const k in WEIGHTS) { if (only && !only.includes(k)) continue; parts[k] = Math.max(0, Math.min(1, parts[k])); tot += parts[k] * WEIGHTS[k]; ws += WEIGHTS[k]; }
  return { score: tot / ws, parts };
}
export const hexOf = rgb => '#' + rgb.map(x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('').toUpperCase();
