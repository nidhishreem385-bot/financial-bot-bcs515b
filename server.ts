import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req, res) => {
    const { query, lang, contextSummary } = req.body ?? {};
    if (typeof query !== 'string' || !query.trim()) {
      res.status(400).json({ error: 'Query text is required.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({ error: 'GEMINI_API_KEY is not configured.' });
      return;
    }

    const targetLanguage = lang === 'kn' ? 'Kannada script' : 'English';
    const systemInstruction = `You are FINANCIAL BOT, a concise, practical bilingual personal finance assistant for Indian users (currency INR ₹). Reply strictly in ${targetLanguage}. Use clean markdown bolding (**text**) and short bullet points where helpful. Live user financial context: ${typeof contextSummary === 'string' ? contextSummary : 'Not provided'}.`;

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: query.trim(),
        system_instruction: systemInstruction,
        store: false,
      });

      const replyText = interaction.output_text?.trim();
      if (!replyText) {
        res.status(502).json({ error: 'Empty response from Gemini API.' });
        return;
      }

      res.json({ reply: replyText, mode: 'LIVE GEMINI AI' });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gemini API request failed.';
      res.status(502).json({ error: message });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FINANCIAL BOT server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
