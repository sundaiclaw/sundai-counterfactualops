import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(express.static(__dirname));

const BASE_URL = process.env.CC_BASE_URL || 'https://computecommunity.com/sundai-server/v1';
const MODEL = process.env.CC_MODEL || 'MiniMaxAI/MiniMax-M2.5';

app.post('/api/chat', async (req, res) => {
  try {
    const apiKey = process.env.CC_API_KEY;
    if (!apiKey) return res.status(500).json({ error: 'CC_API_KEY missing on server' });
    const { decision, context } = req.body || {};
    if (!decision) return res.status(400).json({ error: 'decision required' });

    const prompt = `You are an AI risk architect.\nGiven a planned rollout and context, produce:\n1) Top 3 counterfactual failure scenarios\n2) Early warning signals for each\n3) Concrete mitigations\n4) One go/no-go recommendation.\n\nDecision:\n${decision}\n\nContext:\n${context || ''}\n\nBe concise and operational.`;

    let lastErr = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      const resp = await fetch(`${BASE_URL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ model: MODEL, messages: [{ role: 'user', content: prompt }] })
      });
      if (resp.status === 500 && attempt < 2) {
        await new Promise(r => setTimeout(r, 5000));
        continue;
      }
      if (!resp.ok) {
        const text = await resp.text();
        lastErr = `${resp.status}: ${text.slice(0, 300)}`;
        break;
      }
      const data = await resp.json();
      return res.json({ content: data?.choices?.[0]?.message?.content || '' });
    }
    return res.status(502).json({ error: `Upstream failed: ${lastErr || 'unknown'}` });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

const port = process.env.PORT || 10000;
app.listen(port, () => console.log(`CounterfactualOps listening on ${port}`));
