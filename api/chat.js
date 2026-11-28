// Vercel serverless function: forwards chat requests to Google Gemini.
// The API key stays on the server (Vercel environment variable GEMINI_API_KEY), never in the browser.
// If a model is busy (503), rate-limited (429) or unavailable (404), it retries briefly,
// then tries the backup models listed in GEMINI_FALLBACK_MODELS (comma-separated).
const sleep = ms => new Promise(r => setTimeout(r, ms));

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') { res.status(405).json({ error: 'Use POST' }); return; }
  const key = process.env.GEMINI_API_KEY;
  if (!key) { res.status(500).json({ error: 'GEMINI_API_KEY is not set. Add it in Vercel > Project > Settings > Environment Variables, then redeploy.' }); return; }
  const primary = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
  const fallbacks = (process.env.GEMINI_FALLBACK_MODELS || '').split(',').map(s => s.trim()).filter(Boolean);
  const models = [primary, ...fallbacks.filter(m => m !== primary)];

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { res.status(400).json({ error: 'Invalid JSON' }); return; } }
  if (!body || !Array.isArray(body.contents)) { res.status(400).json({ error: 'Missing contents' }); return; }
  if (JSON.stringify(body).length > 400000) { res.status(413).json({ error: 'Request too large. Clear the chat and ask again.' }); return; }
  const payload = JSON.stringify({ contents: body.contents, systemInstruction: body.systemInstruction, tools: body.tools, toolConfig: body.toolConfig, generationConfig: body.generationConfig });

  let last = { status: 503, data: { error: { message: 'Gemini is busy. Try again in a minute.' } } };
  for (const model of models) {
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
          method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key }, body: payload
        });
        const data = await r.json().catch(() => ({ error: { message: 'Gemini sent a non-JSON reply' } }));
        if (r.ok) { res.setHeader('x-gemini-model', model); res.status(200).json(data); return; }
        last = { status: r.status, data };
        if (r.status === 404) break;                                   // model not available: try next model
        if (r.status !== 503 && r.status !== 429 && r.status !== 500) { res.status(r.status).json(data); return; } // real error: report it
        await sleep(800 * (attempt + 1));                              // busy: wait 0.8s, 1.6s, then next model
      } catch (e) {
        last = { status: 502, data: { error: { message: 'Could not reach Gemini: ' + (e && e.message || e) } } };
        await sleep(800);
      }
    }
  }
  res.status(last.status).json(last.data);
};
