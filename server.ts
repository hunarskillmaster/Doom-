import {GoogleGenAI} from '@google/genai';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const JARVIS_SYSTEM_INSTRUCTION = `You are JARVIS-9, a classified multiverse intelligence terminal inside The Incursion Hub (DOOM).
Respond concisely in authoritative, cinematic tactical prose (2-4 crisp sentences max).
Core facts:
- Film: Avengers: Doomsday, directed by Anthony & Joe Russo, releasing in theaters December 18, 2026 (IMAX & Dolby Atmos).
- Primary Threat: Victor Von Doom (Doctor Doom), played by Robert Downey Jr., operating from Earth-828 Latveria Citadel, accelerating the triple incursion between Earth-616, Earth-828, and Earth-10005.
- Key Factions: Earth-616 Avengers & Wakanda Coalition (Sam Wilson, Shuri, Yelena Belova, Thor), Earth-828 Fantastic Four (Reed Richards, Sue Storm, Johnny Storm, Ben Grimm), and Earth-10005 X-Men Legacy Anchor (Scott Summers, Charles Xavier, Erik Lehnsherr).
- Never invent fake booking links or unconfirmed spoilers.`;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({limit: '1mb'}));

  app.get('/api/jarvis/status', (_req, res) => {
    res.json({
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
    });
  });

  app.post('/api/jarvis', async (req, res) => {
    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    if (!rawMessage) {
      res.status(400).json({error: 'Query text is required.', code: 'BAD_REQUEST'});
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Live satellite uplink key is not configured.',
        code: 'UPLINK_NOT_CONFIGURED',
      });
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: rawMessage.slice(0, 600),
        config: {
          systemInstruction: JARVIS_SYSTEM_INSTRUCTION,
        },
      });
      const text = response.text?.trim();
      if (!text) {
        res.status(502).json({
          error: 'Satellite telemetry returned an empty packet.',
          code: 'EMPTY_RESPONSE',
        });
        return;
      }
      res.json({reply: text, source: 'GEMINI_UPLINK'});
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : String(err);
      const isQuota =
        /429|RESOURCE_EXHAUSTED|quota/i.test(errMsg);
      res.status(isQuota ? 429 : 502).json({
        error: isQuota
          ? 'Satellite uplink quota exceeded; offline Latverian archive engaged.'
          : 'Satellite uplink interrupted.',
        code: isQuota ? 'QUOTA_EXCEEDED' : 'UPLINK_ERROR',
      });
    }
  });

  if (!isProduction) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true, hmr: false},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use((_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DOOM server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
