// Shared AI logic for Prompt Workshop suggestions (used by the Vercel functions in api/ and by tools/server.mjs).
// The API key and the access code live only on the server (environment variables), never in the browser.
import crypto from 'node:crypto';
export const AI_KEY = () => process.env.ANTHROPIC_API_KEY || process.env.FORME_AI_KEY || '';
export const ACCESS_CODE = () => process.env.FORME_ACCESS_CODE || '';
export const status = () => ({ enabled: !!AI_KEY(), needsCode: !!ACCESS_CODE() });

export function codeOk(given) {
  const want = ACCESS_CODE(); if (!want) return true;
  const a = crypto.createHash('sha256').update(String(given || '')).digest(), b = crypto.createHash('sha256').update(want).digest();
  return crypto.timingSafeEqual(a, b);
}

// Simple per-visitor limit. In-memory, so on serverless it is per instance: a guard, not a budget.
// Set a monthly spend limit in the Anthropic Console as the real cap.
const LIMIT = +(process.env.FORME_AI_LIMIT_PER_HOUR || 30); const hits = new Map();
export function rateOk(id) {
  const now = Date.now(), list = (hits.get(id) || []).filter(t => now - t < 3600e3);
  if (list.length >= LIMIT) { hits.set(id, list); return false; }
  list.push(now); hits.set(id, list); if (hits.size > 5000) hits.clear(); return true;
}

export async function suggest(input) {
  const { text, instruction } = input || {};
  if (typeof text !== 'string' || !text.trim() || text.length > 40000 || typeof instruction !== 'string' || !instruction.trim() || instruction.length > 600) { const e = new Error('bad input'); e.code = 400; throw e; }
  const r = await fetch(process.env.FORME_AI_URL || 'https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': AI_KEY(), 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({
      model: process.env.FORME_AI_MODEL || 'claude-sonnet-5-5', max_tokens: 4000,
      system: 'You improve web-design prompts for coding agents. Return ONLY the revised prompt text, in the same language as the input, keeping its section structure. Apply the user\'s requested change and nothing else.',
      messages: [{ role: 'user', content: `Requested change: ${instruction}\n\n--- PROMPT ---\n${text}` }]
    })
  });
  if (!r.ok) { const e = new Error('upstream ' + r.status); e.code = 502; throw e; }
  const j = await r.json(); return (j.content || []).map(c => c.text || '').join('').trim();
}

// One handler for both hosts. req.body may be an object (Vercel) or a string (plain Node).
export async function handleSuggest({ body, code, ip }) {
  if (!AI_KEY()) return [503, { error: 'not_configured' }];
  if (!codeOk(code)) return [401, { error: 'bad_code' }];
  if (!rateOk(ip || 'anon')) return [429, { error: 'rate_limited' }];
  let input = body; if (typeof body === 'string') { try { input = JSON.parse(body); } catch { return [400, { error: 'bad_json' }]; } }
  try { return [200, { text: await suggest(input) }]; }
  catch (e) { return [e.code || 500, { error: e.code === 400 ? 'bad_input' : 'upstream' }]; }
}
