import { handleSuggest } from './_ai.js';
export default async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('allow', 'POST'); return res.status(405).json({ error: 'method' }); }
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket?.remoteAddress;
  const [code, out] = await handleSuggest({ body: req.body, code: req.headers['x-forme-code'], ip });
  res.setHeader('cache-control', 'no-store'); res.status(code).json(out);
}
