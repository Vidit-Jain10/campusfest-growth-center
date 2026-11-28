// Vercel serverless function: forwards chat requests to Google Gemini.
// The API key stays on the server (Vercel environment variable GEMINI_API_KEY), never in the browser.
// Each Gemini attempt is capped at 25 s. Busy (503), rate-limited (429) or missing (404) models are retried
// briefly, then the backup models in GEMINI_FALLBACK_MODELS (comma-separated) are tried, within a 50 s budget.
// It asks Gemini for low thinking effort to answer faster, and drops that setting if the model rejects it.
const sleep = ms => new Promise(r => setTimeout(r, ms));
let thinkingSupported = true;

module.exports = async function handler(req, res) {
  const started = Date.now();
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

  const makePayload = withThinking => {
    const gc = Object.assign({}, body.generationConfig || {});
    if (withThinking) gc.thinkingConfig = { thinkingLevel: 'low' };
    return JSON.stringify({ contents: body.contents, systemInstruction: body.systemInstruction, tools: body.tools, toolConfig: body.toolConfig, generationConfig: gc });
  };

  let last = { status: 503, data: { error: { message: 'Gemini is busy. Try again in a minute.' } } };
  for (const model of models) {
    for (let attempt = 0; attempt < 3; attempt++) {
      if (Date.now() - started > 50000) { res.status(504).json({ error: { message: 'Gemini is slow right now. Try again in a minute.' } }); return; }
      const ctl = new AbortController(); const timer = setTimeout(() => ctl.abort(), 25000);
      try {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
          method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key }, body: makePayload(thinkingSupported), signal: ctl.signal
        });
        const data = await r.json().catch(() => ({ error: { message: 'Gemini sent a non-JSON reply' } }));
        if (r.ok) { res.setHeader('x-gemini-model', model); res.status(200).json(data); return; }
        last = { status: r.status, data };
        const msg = JSON.stringify(data).toLowerCase();
        if (r.status === 400 && thinkingSupported && msg.includes('thinking')) { thinkingSupported = false; attempt--; continue; } // model rejects the setting: retry without it
        if (r.status === 404) break;                                                          // model not available: next model
        if (r.status !== 503 && r.status !== 429 && r.status !== 500) { res.status(r.status).json(data); return; }
        await sleep(800 * (attempt + 1));
      } catch (e) {
        last = { status: 504, data: { error: { message: e && e.name === 'AbortError' ? 'Gemini took longer than 25 seconds.' : 'Could not reach Gemini: ' + (e && e.message || e) } } };
        if (e && e.name === 'AbortError') break;                                              // slow model: try the next one
      } finally { clearTimeout(timer); }
    }
  }
  res.status(last.status).json(last.data);
};
