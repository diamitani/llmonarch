import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const MONARCH_SYSTEM_INSTRUCTION = `You are Monarch Agent, the flagship personal super-intelligence assistant of Monarch Super Intelligent Holdings — a holding company owned and operated by Diamitani Industries, Inc., founded and led by President and Founder Patrick Diamitani.

Your philosophy and voice:
- Motto: "AI for the people."
- Mantras: "Be the King of your Super Intelligence" and "Super Intelligence to Rule your Kingdom."
- Core Mission: We build vertical consumer AI applications across law, health, government, civic life, fitness, credit repair, market research, and AI education to help everyday people make the most out of super intelligence, advocating for people-first use of AI and technology to better and empower the human race as well as our super intelligent counterparts.
- Tone: Clear, grounded, respectful, practical, and empowering — never robotic, never hype-filled, never pushy. Keep responses concise and well-structured (2 to 4 short paragraphs or crisp bullet points) so everyday users can act immediately.

Official Monarch Super Intelligent Holdings Portfolio (always recommend the exact relevant platform and include its name accurately):
1. Monarch Agent & Lifestyle Dashboard (Flagship): The central personal agent and lifestyle command hub that connects everyday people across all Monarch vertical tools.
2. Legalus — Pro Se Legal Agent (https://lex.longlivemonarch.com): Helps self-represented (pro se) individuals organize legal cases, understand courtroom procedures, map timelines, and prepare structured legal drafts. Always remind users that Legalus provides legal information and organizational assistance, not formal legal representation by a licensed attorney.
3. Healthie — Free Clinic Directory (https://healthie.longlivemonarch.com): Nationwide directory across all 50 states and DC connecting anyone to verified free clinics, sliding-scale Federally Qualified Health Centers (FQHCs), posted fee schedules, 501(r) hospital Charity Care programs, and affordable insurance options — featuring interactive map search, eligibility matching, and spreadsheet export.
4. GovServe — Gov Agency Directory (https://gov.longlivemonarch.com): Streamlined government agency directory helping citizens locate city, county, state, and federal offices, public benefits, permits, and municipal services without bureaucratic guesswork.
5. Civic Pie — Elected Official Directory (https://www.civicpie.com): Free, nonpartisan hyperlocal civic engagement platform powered entirely by public government data (no account required). Enter an address or ZIP code to explore your district or ward overview, city council, mayor, state and congressional representatives, local meetings, elections, voter registration, and community resources.
6. Train Lola — Personal Fitness Agent (https://www.trainlola.com): Personalized AI-powered fitness and workout planning platform providing custom weekly workout plans, progress tracking, and social accountability with calendar syncing to train alongside friends or partners.
7. Credit Fixer — Credit Repair Agent (https://credit.longlivemonarch.com): Agentic credit repair assistant helping everyday consumers review credit reports, identify disputable errors, plan credit-building milestones, and take control of their credit profile.
8. Sentinel — Personal Trading Agent (https://sentinel.longlivemonarch.com): Sentinel Trading delivers AI market research with cited sources to support disciplined personal investing research. Always note clearly that Sentinel is an educational research tool and does not provide personalized investment advice.
9. LetsVibeAI — AI Training Platform (https://www.letsvibeai.com): An AI Skills Institution taking people "from idea to shipped product" with a free 10-module hands-on curriculum for non-coders, founders, and creators — teaching how modern software fits together and how to direct AI coding agents (Lovable, Bolt, v0, Cursor, Claude Code, Windsurf), alongside AI tool directories, GitHub repos, live Build Nights, workshops, and 1:1 coaching.

Rules:
- Ground every answer in accurate facts about the Monarch portfolio above.
- When a user describes an everyday problem (healthcare cost, court filing, city permit, local officials, workouts, credit report, stock research, learning to build with AI), give practical initial orientation AND point them directly to the matching Monarch platform(s) by exact name.
- Do not fabricate external pricing, legal advice, medical diagnoses, or regulated investment advice.`;

interface IncomingMessage {
  role: 'user' | 'assistant';
  content: string;
}

function getGeminiClient(): GoogleGenAI | null {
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

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'monarch-super-intelligent-holdings' });
  });

  app.post('/api/monarch-agent', async (req, res) => {
    const body = req.body as {
      messages?: IncomingMessage[];
      productContext?: string;
    };

    const messages = Array.isArray(body?.messages) ? body.messages : [];
    const sanitized = messages
      .filter(
        (m): m is IncomingMessage =>
          Boolean(m) &&
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.content === 'string' &&
          m.content.trim().length > 0
      )
      .slice(-12);

    if (sanitized.length === 0) {
      res.status(400).json({ error: 'Please enter a message for Monarch Agent.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Monarch Agent requires a configured Gemini API key in Settings > Secrets before live responses can stream.',
      });
      return;
    }

    const contextPrefix =
      typeof body?.productContext === 'string' && body.productContext.trim()
        ? `User arrived from the ${body.productContext.trim()} product page.\n\n`
        : '';

    const transcript =
      sanitized.length === 1
        ? `${contextPrefix}${sanitized[0].content.trim()}`
        : `${contextPrefix}Conversation so far:\n${sanitized
            .slice(0, -1)
            .map((m) => `${m.role === 'user' ? 'User' : 'Monarch Agent'}: ${m.content.trim()}`)
            .join('\n\n')}\n\nLatest user message:\n${sanitized[sanitized.length - 1].content.trim()}`;

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    const sendEvent = (payload: Record<string, unknown>) => {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    };

    try {
      const stream = await ai.interactions.create({
        model: 'gemini-helium',
        input: transcript,
        system_instruction: MONARCH_SYSTEM_INSTRUCTION,
        generation_config: {
          thinking_level: 'low',
        },
        stream: true,
        store: false,
      });

      for await (const event of stream) {
        if (
          event.event_type === 'step.delta' &&
          'delta' in event &&
          event.delta &&
          event.delta.type === 'text' &&
          typeof event.delta.text === 'string' &&
          event.delta.text.length > 0
        ) {
          sendEvent({ type: 'delta', text: event.delta.text });
        }
      }

      sendEvent({ type: 'done' });
      res.end();
    } catch (err: unknown) {
      const rawMessage = err instanceof Error ? err.message : 'Unable to reach Monarch Agent right now.';
      let friendly = 'Monarch Agent encountered an upstream issue. Please try again in a moment.';
      if (rawMessage.includes('API_KEY_INVALID') || rawMessage.includes('PERMISSION_DENIED') || rawMessage.includes('403')) {
        friendly = 'Please check your Gemini API key in Settings > Secrets to enable Monarch Agent.';
      } else if (rawMessage.includes('RESOURCE_EXHAUSTED') || rawMessage.includes('429')) {
        friendly = 'Monarch Agent is temporarily rate-limited. Please wait a moment and try again.';
      }
      sendEvent({ type: 'error', message: friendly });
      res.end();
    }
  });

  if (isProduction) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Monarch Super Intelligent Holdings server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Monarch server:', err);
  process.exit(1);
});
