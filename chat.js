// Vercel serverless function: forwards chat requests to Google Gemini.
// The API key stays on the server (Vercel environment variable GEMINI_API_KEY), never in the browser.
module.exports = async function handler(req, res) {
  if (req.method !== 'POST') { res.status(405).json({ error: 'Use POST' }); return; }
  const key = process.env.GEMINI_API_KEY;
  if (!key) { res.status(500).json({ error: 'GEMINI_API_KEY is not set. Add it in Vercel > Project > Settings > Environment Variables, then redeploy.' }); return; }
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { res.status(400).json({ error: 'Invalid JSON' }); return; } }
  if (!body || !Array.isArray(body.contents)) { res.status(400).json({ error: 'Missing contents' }); return; }
  if (JSON.stringify(body).length > 400000) { res.status(413).json({ error: 'Request too large. Clear the chat and ask again.' }); return; }
  const payload = { contents: body.contents, systemInstruction: body.systemInstruction, tools: body.tools, toolConfig: body.toolConfig, generationConfig: body.generationConfig };
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(payload)
    });
    const data = await r.json().catch(() => ({ error: { message: 'Gemini sent a non-JSON reply' } }));
    res.status(r.status).json(data);
  } catch (e) {
    res.status(502).json({ error: 'Could not reach Gemini: ' + (e && e.message || e) });
  }
};
