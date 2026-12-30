import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProd = process.env.NODE_ENV === 'production';

// Firebase Admin apenas com projectId: verifyIdToken() não exige IAM e funciona em qualquer ambiente
function loadFirebaseProjectId(): string {
  try {
    const cfgPath = path.join(__dirname, 'firebase-applet-config.json');
    const raw = JSON.parse(fs.readFileSync(cfgPath, 'utf-8')) as { projectId?: string };
    const id = typeof raw.projectId === 'string' ? raw.projectId.trim() : '';
    if (!id || id === 'remixed-project-id') return '';
    return id;
  } catch {
    return '';
  }
}

const FIREBASE_PROJECT_ID = loadFirebaseProjectId();
const adminApp = FIREBASE_PROJECT_ID
  ? (getApps().length ? getApp() : initializeApp({ projectId: FIREBASE_PROJECT_ID }))
  : null;

const PRIVATE_COURSE_OWNER_EMAILS = new Set(
  (process.env.PRIVATE_COURSE_OWNER_EMAIL || 'limaguerrak@gmail.com')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean),
);

function loadPrivateCourses(): unknown[] {
  try {
    const filePath = path.join(__dirname, 'private', 'courses.json');
    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error('Erro ao carregar cursos privados:', err instanceof Error ? err.message : String(err));
    return [];
  }
}

const PRIVATE_COURSES = loadPrivateCourses();

// Timeout explícito evita requisições travadas por minutos caso a rede ou upstream oscile
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    timeout: 60_000,
    headers: { 'User-Agent': 'aistudio-build' },
  },
});

// Áudio (transcrição e TTS Gemini 3.5/3.8) exige apiVersion: "v1beta"
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    timeout: 45_000,
    headers: { 'User-Agent': 'aistudio-build' },
  },
});

type TutorLang = 'pt' | 'en' | 'de';

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

interface TopicContextPayload {
  title?: string;
  gradeLabel?: string;
  subjectName?: string;
  bnccCodes?: string[];
  summary?: string;
  actsSummary?: string;
}

interface StudentProfilePayload {
  name?: string;
  age?: number | null;
  gradeLabel?: string;
  studyGoal?: string;
}

interface TutorRequestBody {
  question?: string;
  history?: ChatTurn[];
  topicContext?: TopicContextPayload;
  studentProfile?: StudentProfilePayload;
  tutorLang?: TutorLang;
}

function clamp(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`TIMEOUT:${label}`));
    }, ms);
    promise.then(
      (val) => {
        clearTimeout(timer);
        resolve(val);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      },
    );
  });
}

function mapGeminiError(error: unknown, fallback: string): { status: number; message: string } {
  const msg = error instanceof Error ? error.message : String(error);
  console.error('Erro Gemini:', msg.slice(0, 160));
  if (msg.startsWith('TIMEOUT:')) {
    return {
      status: 504,
      message: 'A resposta demorou mais que o esperado. Tente uma pergunta mais objetiva ou clique em tentar novamente.',
    };
  }
  if (msg.includes('429') || msg.toLowerCase().includes('quota')) {
    return {
      status: 429,
      message: 'Limite temporário da IA atingido. Aguarde alguns segundos e tente novamente.',
    };
  }
  if (msg.includes('403') || msg.includes('API_KEY_INVALID') || msg.includes('401')) {
    return {
      status: 403,
      message: 'Não foi possível autenticar com a IA. Verifique a chave em Settings > Secrets.',
    };
  }
  return { status: 500, message: fallback };
}

function ensureApiKey(res: Response): boolean {
  if (!process.env.GEMINI_API_KEY) {
    res.status(503).json({
      error: 'Chave da IA não configurada no ambiente. Verifique o painel Settings > Secrets.',
    });
    return false;
  }
  return true;
}

function buildStudentContext(profile?: StudentProfilePayload): string {
  if (!profile) return '';
  const parts: string[] = [];
  if (profile.name) parts.push(`Nome: ${clamp(profile.name, 80)}`);
  if (
    typeof profile.age === 'number' &&
    Number.isFinite(profile.age) &&
    profile.age >= 5 &&
    profile.age <= 120
  ) {
    parts.push(`Idade: ${Math.floor(profile.age)} anos`);
  }
  if (profile.gradeLabel) parts.push(`Série/Ano: ${clamp(profile.gradeLabel, 60)}`);
  if (profile.studyGoal) parts.push(`Objetivo: ${clamp(profile.studyGoal, 200)}`);
  return parts.length > 0 ? `Perfil do estudante:\n${parts.join('\n')}` : '';
}

function buildTopicContext(topic?: TopicContextPayload): string {
  if (!topic) return '';
  const parts: string[] = [];
  if (topic.title) parts.push(`Capítulo: ${clamp(topic.title, 180)}`);
  if (topic.gradeLabel) parts.push(`Ano: ${clamp(topic.gradeLabel, 80)}`);
  if (topic.subjectName) parts.push(`Matéria: ${clamp(topic.subjectName, 80)}`);
  if (Array.isArray(topic.bnccCodes) && topic.bnccCodes.length > 0) {
    parts.push(
      `Códigos BNCC: ${topic.bnccCodes.slice(0, 8).map((c) => clamp(c, 24)).join(', ')}`,
    );
  }
  if (topic.summary) parts.push(`Resumo: ${clamp(topic.summary, 600)}`);
  if (topic.actsSummary) parts.push(`Etapas/Atos:\n${clamp(topic.actsSummary, 1200)}`);
  return parts.length > 0 ? `Contexto do conteúdo:\n${parts.join('\n')}` : '';
}

function normalizeTutorLang(raw: unknown): TutorLang {
  if (raw === 'en' || raw === 'de') return raw;
  return 'pt';
}

function buildTutorSystemInstruction(
  studentProfile?: StudentProfilePayload,
  topicContext?: TopicContextPayload,
  tutorLang: TutorLang = 'pt',
): string {
  const languageDirective =
    tutorLang === 'en'
      ? 'Modo de conversação em INGLÊS: responda principalmente em inglês natural, claro e acolhedor, adequado ao nível do aluno. Quando o aluno cometer um erro em inglês, inclua ao final uma dica rápida e gentil em português do Brasil explicando como melhorar.'
      : tutorLang === 'de'
        ? 'Modo de conversação em ALEMÃO (Deutsch): responda principalmente em alemão natural, claro e acolhedor, adequado ao nível do aluno. Quando o aluno cometer um erro em alemão (artigos der/die/das, ordem verbal, tremas ä/ö/ü/ß), inclua ao final uma dica rápida e gentil em português do Brasil explicando como melhorar.'
        : 'Responda sempre em português do Brasil claro, direto, bem estruturado em Markdown leve (títulos curtos, listas e negrito em termos-chave).';

  return [
    'Você é um tutor didático brasileiro especialista na BNCC (6º ano do EF à 3ª série do EM), ENEM, Inglês, Alemão e cursos práticos de tecnologia.',
    languageDirective,
    'Priorize agilidade e clareza pedagógica: vá direto ao ponto sem enrolação, trazendo exemplos concretos e fáceis de entender.',
    'Quando o aluno pedir questões de revisão, inclua o gabarito explicado ao final.',
    'Adapte vocabulário e exemplos à idade e série do aluno quando informadas.',
    'Segurança e privacidade: atende menores de idade. Nunca peça dados pessoais sensíveis (CPF, endereço, telefone, senhas, fotos) e recuse com cordialidade conteúdos impróprios, perigosos ou ilegais.',
    buildStudentContext(studentProfile),
    buildTopicContext(topicContext),
  ]
    .filter(Boolean)
    .join('\n\n');
}

function buildHistoryPrompt(question: string, rawHistory?: ChatTurn[]): string {
  const history = Array.isArray(rawHistory)
    ? rawHistory
        .slice(-8)
        .filter(
          (m): m is ChatTurn =>
            (m?.role === 'user' || m?.role === 'assistant') &&
            typeof m?.text === 'string' &&
            m.text.trim().length > 0,
        )
    : [];

  if (history.length === 0) return question;
  return (
    history
      .map((m) => `${m.role === 'user' ? 'Aluno' : 'Tutor'}: ${clamp(m.text, 1500)}`)
      .join('\n\n') +
    `\n\nAluno: ${question}\n\nResponda à última pergunta mantendo a continuidade da conversa:`
  );
}

function initSse(res: Response) {
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders?.();
}

function writeSse(res: Response, payload: Record<string, unknown>) {
  if (!res.writableEnded) {
    res.write(`data: ${JSON.stringify(payload)}\n\n`);
  }
}

const FAST_MODEL = 'gemini-3.5-flash-lite';

async function streamGeminiToSse(
  req: Request,
  res: Response,
  options: {
    input: string;
    systemInstruction: string;
    thinkingLevel: 'minimal' | 'low' | 'medium';
    timeoutMs?: number;
  },
) {
  initSse(res);
  let closed = false;
  // Em Node.js 18+, req 'close' dispara assim que o body do POST termina de ser lido;
  // usar res 'close' com !res.writableEnded detecta desconexão real do cliente.
  res.on('close', () => {
    if (!res.writableEnded) {
      closed = true;
    }
  });

  // Watchdog para encerrar conexões que fiquem silenciosas sem chunks
  const idleMs = options.timeoutMs ?? 25_000;
  let lastActivity = Date.now();
  const watchdog = setInterval(() => {
    if (Date.now() - lastActivity > idleMs && !closed && !res.writableEnded) {
      writeSse(res, {
        error: 'A conexão com a IA demorou mais que o esperado. Tente novamente.',
      });
      res.end();
      closed = true;
      clearInterval(watchdog);
    }
  }, 1500);

  try {
    const stream = await withTimeout(
      ai.interactions.create({
        model: FAST_MODEL,
        input: options.input,
        system_instruction: options.systemInstruction,
        generation_config: {
          thinking_level: options.thinkingLevel,
        },
        stream: true,
        store: false,
      }),
      18_000,
      'stream-open',
    );

    let receivedAny = false;
    for await (const event of stream) {
      if (closed || res.writableEnded) break;
      lastActivity = Date.now();

      // Captura eventos de erro emitidos pelo próprio stream (evita travar em silêncio)
      if ((event as { event_type?: string }).event_type === 'error') {
        const errPayload = (event as { error?: { message?: string; code?: string } }).error;
        const msg = errPayload?.message || 'A IA está temporariamente indisponível.';
        throw new Error(errPayload?.code === 'service_unavailable' ? `503:${msg}` : msg);
      }

      if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
        receivedAny = true;
        writeSse(res, { delta: event.delta.text });
      }
    }

    if (!closed && !res.writableEnded) {
      if (!receivedAny) {
        writeSse(res, {
          delta: 'Não consegui gerar uma explicação completa agora. Tente reformular sua pergunta.',
        });
      }
      writeSse(res, { done: true });
      res.end();
    }
  } catch (error) {
    if (!closed && !res.writableEnded) {
      const mapped = mapGeminiError(
        error,
        'Erro ao consultar a IA. Tente novamente em instantes.',
      );
      writeSse(res, { error: mapped.message });
      res.end();
    }
  } finally {
    clearInterval(watchdog);
  }
}

function extractYouTubeId(rawUrl: string): string | null {
  try {
    const url = new URL(rawUrl);
    const host = url.hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'youtu.be') {
      const id = url.pathname.slice(1).split('/')[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host.endsWith('youtube.com')) {
      const v = url.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const parts = url.pathname.split('/').filter(Boolean);
      const markerIdx = parts.findIndex((p) => p === 'embed' || p === 'shorts' || p === 'live');
      if (markerIdx >= 0 && parts[markerIdx + 1] && /^[a-zA-Z0-9_-]{11}$/.test(parts[markerIdx + 1])) {
        return parts[markerIdx + 1];
      }
    }
  } catch {
    return null;
  }
  return null;
}

function extractJsonText(raw: string | undefined): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('```')) {
    return trimmed
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/, '')
      .trim();
  }
  return trimmed;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  // Cursos privados (servidos apenas para o proprietário com token Firebase verificado)
  app.get('/api/courses/private', async (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    if (!adminApp) {
      res.status(503).json({ error: 'Autenticação do servidor indisponível.' });
      return;
    }

    const authHeader = String(req.headers.authorization || '');
    if (!authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Autenticação necessária.' });
      return;
    }

    const idToken = authHeader.slice('Bearer '.length).trim();
    if (!idToken) {
      res.status(401).json({ error: 'Token ausente.' });
      return;
    }

    try {
      const decoded = await getAuth(adminApp).verifyIdToken(idToken);
      const email = typeof decoded.email === 'string' ? decoded.email.trim().toLowerCase() : '';
      if (!email || !PRIVATE_COURSE_OWNER_EMAILS.has(email)) {
        res.status(403).json({ error: 'Acesso restrito ao proprietário.' });
        return;
      }
      if (!decoded.email_verified) {
        res.status(403).json({ error: 'Confirme seu e-mail (ou entre com Google) para acessar cursos privados.' });
        return;
      }
      res.json({ courses: PRIVATE_COURSES });
    } catch {
      res.status(401).json({ error: 'Sessão inválida ou expirada.' });
    }
  });

  // 1) Tutor rápido em STREAMING (SSE) — começa a exibir em ~1-2 segundos
  app.post('/api/tutor/stream', async (req: Request, res: Response) => {
    if (!ensureApiKey(res)) return;
    const body = (req.body || {}) as TutorRequestBody;
    const question = clamp(body.question, 2000);
    if (!question) {
      res.status(400).json({ error: 'Digite uma pergunta para o tutor.' });
      return;
    }

    const tutorLang = normalizeTutorLang(body.tutorLang);
    await streamGeminiToSse(req, res, {
      input: buildHistoryPrompt(question, body.history),
      systemInstruction: buildTutorSystemInstruction(body.studentProfile, body.topicContext, tutorLang),
      thinkingLevel: 'minimal',
      timeoutMs: 35_000,
    });
  });

  // 2) Tutor fallback não-streaming (rápido + timeout)
  app.post('/api/tutor/ask', async (req: Request, res: Response) => {
    if (!ensureApiKey(res)) return;
    try {
      const body = (req.body || {}) as TutorRequestBody;
      const question = clamp(body.question, 2000);
      if (!question) {
        res.status(400).json({ error: 'Digite uma pergunta para o tutor.' });
        return;
      }

      const tutorLang = normalizeTutorLang(body.tutorLang);
      const interaction = await withTimeout(
        ai.interactions.create({
          model: FAST_MODEL,
          input: buildHistoryPrompt(question, body.history),
          system_instruction: buildTutorSystemInstruction(body.studentProfile, body.topicContext, tutorLang),
          generation_config: {
            thinking_level: 'minimal',
          },
          store: false,
        }),
        20_000,
        'tutor-ask',
      );

      const answer =
        interaction.output_text?.trim() ||
        'Não consegui gerar uma explicação completa agora. Tente reformular sua pergunta.';
      res.json({ answer });
    } catch (error) {
      const mapped = mapGeminiError(
        error,
        'Erro ao consultar o tutor de IA. Tente novamente em instantes.',
      );
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // Helpers de validação para rotas de áudio
  const audioJsonParser = express.json({ limit: '12mb' });
  const ALLOWED_AUDIO_MIMES = new Set([
    'audio/webm',
    'audio/mp4',
    'audio/mpeg',
    'audio/mp3',
    'audio/wav',
    'audio/ogg',
    'audio/x-m4a',
    'audio/aac',
  ]);
  const ALLOWED_VOICES = new Set(['Kore', 'Puck', 'Charon', 'Fenrir', 'Zephyr']);

  function normalizeAudioMime(raw: unknown): string {
    const clean = typeof raw === 'string' ? raw.split(';')[0].trim().toLowerCase() : '';
    return ALLOWED_AUDIO_MIMES.has(clean) ? clean : 'audio/webm';
  }

  function normalizeTtsLanguage(raw: unknown): string {
    if (raw === 'en' || raw === 'en-US') return 'en-US';
    if (raw === 'de' || raw === 'de-DE') return 'de-DE';
    return 'pt-BR';
  }

  function cleanTextForSpeech(raw: unknown, maxLen = 1400): string {
    if (typeof raw !== 'string') return '';
    return raw
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/^#{1,6}\s+/gm, '')
      .replace(/[*_~]+/g, '')
      .replace(/^\s*[-*+]\s+/gm, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, maxLen);
  }

  function validateAudioPayload(body: Record<string, unknown>): {
    data: string;
    mimeType: string;
  } | null {
    const rawBase64 = typeof body.audioBase64 === 'string' ? body.audioBase64.trim() : '';
    const cleaned = rawBase64.replace(/^data:[^;]+;base64,/i, '');
    if (!cleaned || cleaned.length < 100 || cleaned.length > 10_000_000) {
      return null;
    }
    return {
      data: cleaned,
      mimeType: normalizeAudioMime(body.mimeType),
    };
  }

  // 2.1) Transcrição de áudio (gemini-3.5-transcribe)
  app.post('/api/tutor/transcribe', audioJsonParser, async (req: Request, res: Response) => {
    if (!ensureApiKey(res)) return;
    try {
      const body = (req.body || {}) as Record<string, unknown>;
      const audio = validateAudioPayload(body);
      if (!audio) {
        res.status(400).json({ error: 'Áudio inválido ou muito curto. Grave novamente.' });
        return;
      }

      const langCode = normalizeTtsLanguage(body.languageHint);
      const langLabel =
        langCode === 'en-US'
          ? 'English'
          : langCode === 'de-DE'
            ? 'German'
            : 'Brazilian Portuguese';

      const interaction = await withTimeout(
        audioAi.interactions.create({
          model: 'gemini-3.5-transcribe',
          input: [
            {
              type: 'audio',
              data: audio.data,
              mime_type: audio.mimeType,
            },
            {
              type: 'text',
              text: `Transcribe this spoken audio accurately in its original language (expected language hint: ${langLabel}). Return only the exact transcribed speech with proper punctuation, no extra commentary.`,
            },
          ],
          store: false,
        }),
        25_000,
        'audio-transcribe',
      );

      const text = (interaction.output_text || '').trim();
      if (!text) {
        res.status(422).json({ error: 'Não consegui ouvir nenhuma fala clara no áudio. Tente falar mais perto do microfone.' });
        return;
      }
      res.json({ text });
    } catch (error) {
      const mapped = mapGeminiError(
        error,
        'Erro ao transcrever o áudio. Tente novamente em instantes.',
      );
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // 2.2) TTS humanizado em unary WAV (ótimo para frases curtas com cache instantâneo)
  app.post('/api/tutor/tts', async (req: Request, res: Response) => {
    if (!ensureApiKey(res)) return;
    try {
      const body = (req.body || {}) as Record<string, unknown>;
      const text = cleanTextForSpeech(body.text, 900);
      if (!text) {
        res.status(400).json({ error: 'Texto vazio para gerar voz.' });
        return;
      }
      const language = normalizeTtsLanguage(body.language);
      const voice = typeof body.voice === 'string' && ALLOWED_VOICES.has(body.voice) ? body.voice : 'Kore';
      const style = clamp(
        body.style ||
          (language === 'pt-BR'
            ? 'Voz brasileira jovem, acolhedora, natural e expressiva, como uma professora particular gentil conversando sem pressa.'
            : language === 'de-DE'
              ? 'Warm, natural, native German tutor speaking clearly with authentic pronunciation.'
              : 'Warm, natural, friendly English tutor speaking clearly with authentic pronunciation.'),
        240,
      );

      const interaction = await withTimeout(
        audioAi.interactions.create({
          model: 'gemini-3.8-flash-lite-tts',
          input: [
            {
              type: 'text',
              text,
              annotations: [
                {
                  type: 'speech_metadata',
                  style,
                },
              ],
            },
          ],
          response_format: { type: 'audio' },
          generation_config: {
            speech_config: [
              {
                language,
                voice,
              },
            ],
          },
          store: false,
        }),
        25_000,
        'tts-unary',
      );

      const audio = interaction.output_audio;
      if (!audio?.data) {
        throw new Error('Modelo de voz não retornou áudio.');
      }

      res.json({
        audioBase64: audio.data,
        mimeType: 'audio/wav',
      });
    } catch (error) {
      const mapped = mapGeminiError(
        error,
        'Não foi possível gerar o áudio humanizado agora.',
      );
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // 2.3) TTS humanizado em STREAMING SSE (PCM L16 24kHz — começa a falar com mínimo lag!)
  app.post('/api/tutor/tts-stream', async (req: Request, res: Response) => {
    if (!ensureApiKey(res)) return;
    const body = (req.body || {}) as Record<string, unknown>;
    const text = cleanTextForSpeech(body.text, 1400);
    if (!text) {
      res.status(400).json({ error: 'Texto vazio para gerar voz.' });
      return;
    }

    const language = normalizeTtsLanguage(body.language);
    const voice = typeof body.voice === 'string' && ALLOWED_VOICES.has(body.voice) ? body.voice : 'Kore';
    const style = clamp(
      body.style ||
        (language === 'pt-BR'
          ? 'Warm, natural, friendly Brazilian Portuguese tutor speaking smoothly and conversationally.'
          : language === 'de-DE'
            ? 'Warm, natural, friendly German tutor speaking clearly and conversationally.'
            : 'Warm, natural, friendly English tutor speaking clearly and conversationally.'),
      240,
    );

    initSse(res);
    let closed = false;
    res.on('close', () => {
      if (!res.writableEnded) {
        closed = true;
      }
    });

    try {
      const stream = await withTimeout(
        audioAi.interactions.create({
          model: 'gemini-3.8-flash-lite-tts',
          input: [
            {
              type: 'text',
              text,
              annotations: [
                {
                  type: 'speech_metadata',
                  style,
                },
              ],
            },
          ],
          response_format: { type: 'audio' },
          generation_config: {
            speech_config: [
              {
                language,
                voice,
              },
            ],
          },
          stream: true,
          store: false,
        }),
        20_000,
        'tts-stream-open',
      );

      let sentAny = false;
      for await (const event of stream) {
        if (closed || res.writableEnded) break;
        if ((event as { event_type?: string }).event_type === 'error') {
          const errPayload = (event as { error?: { message?: string } }).error;
          throw new Error(errPayload?.message || 'Erro durante geração de voz.');
        }
        if (event.event_type === 'step.delta' && event.delta.type === 'audio' && event.delta.data) {
          sentAny = true;
          writeSse(res, { audioChunk: event.delta.data });
        }
      }

      if (!closed && !res.writableEnded) {
        if (!sentAny) {
          writeSse(res, { error: 'Não foi possível sintetizar o áudio agora.' });
        } else {
          writeSse(res, { done: true });
        }
        res.end();
      }
    } catch (error) {
      if (!closed && !res.writableEnded) {
        const mapped = mapGeminiError(error, 'Erro ao transmitir áudio humanizado.');
        writeSse(res, { error: mapped.message });
        res.end();
      }
    }
  });

  // 2.4) Conversa por voz multimodal + avaliação real de pronúncia (ouve o áudio direto!)
  app.post('/api/tutor/voice-coach', audioJsonParser, async (req: Request, res: Response) => {
    if (!ensureApiKey(res)) return;
    try {
      const body = (req.body || {}) as Record<string, unknown>;
      const audio = validateAudioPayload(body);
      if (!audio) {
        res.status(400).json({ error: 'Áudio inválido ou muito curto. Grave novamente.' });
        return;
      }

      const targetLang = normalizeTutorLang(body.targetLang);
      const expectedPhrase = clamp(body.expectedPhrase, 300);
      const lessonContext = clamp(body.lessonContext, 600);
      const studentProfile = body.studentProfile as StudentProfilePayload | undefined;
      const rawHistory = Array.isArray(body.history) ? (body.history as ChatTurn[]) : [];
      const historySnippet = rawHistory
        .slice(-6)
        .filter((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m?.text === 'string')
        .map((m) => `${m.role === 'user' ? 'Aluno' : 'Tutor'}: ${clamp(m.text, 500)}`)
        .join('\n');

      const langName =
        targetLang === 'en' ? 'Inglês' : targetLang === 'de' ? 'Alemão' : 'Português do Brasil';

      const promptParts = [
        expectedPhrase
          ? `O aluno gravou um áudio tentando pronunciar exatamente esta frase em ${langName}: "${expectedPhrase}".`
          : `O aluno enviou uma mensagem de voz para conversar em ${langName}.`,
        'OUÇA O ÁUDIO COM ATENÇÃO (não invente o que não ouviu).',
        lessonContext ? `Contexto da lição: ${lessonContext}` : '',
        historySnippet ? `Histórico recente da conversa:\n${historySnippet}` : '',
        'Retorne EXCLUSIVAMENTE um JSON válido com estas chaves:',
        '{',
        '  "transcript": "exatamente o que o aluno falou no áudio",',
        '  "reply": "resposta natural e curta (2 a 4 frases) para continuar a conversa no idioma alvo (ou incentivar/exemplificar se for treino de frase)",',
        '  "pronunciationScore": 0 a 100 (inteiro avaliando clareza, entonação e pronúncia; use null se não der para ouvir fala),',
        '  "pronunciationFeedback": "feedback acolhedor em português do Brasil sobre a pronúncia ouvida (ex: como melhorar sons específicos como th, r, ch, ü, ö, ä, sílaba tônica)",',
        '  "grammarTip": "dica curta em português do Brasil se houver erro de gramática/vocabulário, ou string vazia se estiver ótimo",',
        '  "correctedPhrase": "forma mais natural/correta da frase dita pelo aluno no idioma alvo, ou string vazia se já estiver perfeita"',
        '}',
      ]
        .filter(Boolean)
        .join('\n');

      const systemInstruction = [
        'Você é um professor particular acolhedor e especialista em pronúncia de Inglês, Alemão e Português do Brasil.',
        'Seja honesto, porém encorajador: avalie a pronúncia real ouvida no áudio de forma prática, dando dicas fonéticas fáceis para brasileiros (ex: som do TH, R americano, CH alemão, tremas ä/ö/ü).',
        'Mantenha "reply" curto, conversacional e pronto para ser lido em voz alta sem emojis e sem markdown.',
        'Segurança: atende menores de idade. Nunca peça dados pessoais sensíveis.',
        buildStudentContext(studentProfile),
      ]
        .filter(Boolean)
        .join('\n\n');

      const interaction = await withTimeout(
        ai.interactions.create({
          model: FAST_MODEL,
          input: [
            {
              type: 'audio',
              data: audio.data,
              mime_type: audio.mimeType,
            },
            {
              type: 'text',
              text: promptParts,
            },
          ],
          system_instruction: systemInstruction,
          generation_config: {
            thinking_level: 'minimal',
          },
          response_format: {
            type: 'json_object',
          },
          store: false,
        }),
        30_000,
        'voice-coach',
      );

      const rawJson = extractJsonText(interaction.output_text);
      let parsed: Record<string, unknown> = {};
      try {
        parsed = JSON.parse(rawJson) as Record<string, unknown>;
      } catch {
        parsed = {
          transcript: '',
          reply: (interaction.output_text || '').trim() || 'Ouvi seu áudio! Pode repetir mais devagar para eu avaliar melhor?',
          pronunciationScore: null,
          pronunciationFeedback: 'Não consegui analisar os detalhes fonéticos agora. Tente falar novamente mais perto do microfone.',
          grammarTip: '',
          correctedPhrase: '',
        };
      }

      const rawScore = parsed.pronunciationScore;
      const score =
        typeof rawScore === 'number' && Number.isFinite(rawScore)
          ? Math.max(0, Math.min(100, Math.round(rawScore)))
          : null;

      res.json({
        transcript: clamp(parsed.transcript, 1000),
        reply: clamp(parsed.reply, 1200) || 'Ótima tentativa! Vamos praticar mais uma vez.',
        pronunciationScore: score,
        pronunciationFeedback: clamp(parsed.pronunciationFeedback, 600),
        grammarTip: clamp(parsed.grammarTip, 500),
        correctedPhrase: clamp(parsed.correctedPhrase, 400),
        replyLang: targetLang,
      });
    } catch (error) {
      const mapped = mapGeminiError(
        error,
        'Não foi possível analisar sua voz agora. Tente novamente em instantes.',
      );
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // 3) Estúdio IA — Explicação Profunda (SSE streaming)
  app.post('/api/studio/explain', async (req: Request, res: Response) => {
    if (!ensureApiKey(res)) return;
    const body = (req.body || {}) as {
      topic?: string;
      gradeLabel?: string;
      subjectName?: string;
      level?: 'simples' | 'prova' | 'enem';
      topicContext?: TopicContextPayload;
      studentProfile?: StudentProfilePayload;
    };

    const topicText = clamp(body.topic || body.topicContext?.title, 400);
    if (!topicText) {
      res.status(400).json({ error: 'Informe um tema ou escolha um capítulo da BNCC.' });
      return;
    }

    const level = body.level === 'simples' || body.level === 'enem' ? body.level : 'prova';
    const levelGuide =
      level === 'simples'
        ? 'Explique do absoluto zero com linguagem acessível, analogias do dia a dia e exemplos curtos.'
        : level === 'enem'
          ? 'Explique em profundidade nível ENEM e vestibulares: contexto completo, causas e consequências, conceitos técnicos, repertório sociocultural, pegadinhas clássicas e conexões interdisciplinares.'
          : 'Explique em nível completo para prova escolar: introdução clara, desenvolvimento dividido em tópicos/atos com datas, leis ou fórmulas essenciais, tabela/resumo de memorização e armadilhas comuns.';

    const systemInstruction = [
      'Você é um professor brasileiro experiente em material didático da BNCC e preparação para provas.',
      'Escreva sempre em português do Brasil claro e bem formatado em Markdown (## títulos, listas, **negrito** em datas/conceitos/fórmulas).',
      'Estrutura obrigatória da aula:',
      '## 1. Visão Geral e Analogia Inicial',
      '## 2. Explicação Completa (passo a passo / atos)',
      '## 3. Pontos-Chave que Mais Caem em Prova (datas, fórmulas ou regras)',
      '## 4. Erros e Pegadinhas Comuns',
      '## 5. 3 Questões de Revisão com Gabarito Comentado',
      levelGuide,
      'Segurança: mantenha o conteúdo exclusivamente educacional e adequado para estudantes.',
      buildStudentContext(body.studentProfile),
      buildTopicContext(body.topicContext),
    ]
      .filter(Boolean)
      .join('\n\n');

    const prompt = [
      `Prepare uma aula completa sobre: **${topicText}**.`,
      body.gradeLabel ? `Ano escolar: ${clamp(body.gradeLabel, 60)}.` : '',
      body.subjectName ? `Matéria: ${clamp(body.subjectName, 60)}.` : '',
    ]
      .filter(Boolean)
      .join(' ');

    await streamGeminiToSse(req, res, {
      input: prompt,
      systemInstruction,
      thinkingLevel: 'minimal',
      timeoutMs: 30_000,
    });
  });

  // 4) Estúdio IA — Gerador de Slides (JSON estruturado)
  app.post('/api/studio/slides', async (req: Request, res: Response) => {
    if (!ensureApiKey(res)) return;
    try {
      const body = (req.body || {}) as {
        topic?: string;
        gradeLabel?: string;
        subjectName?: string;
        slideCount?: number;
        style?: 'escolar' | 'enem' | 'resumo';
        topicContext?: TopicContextPayload;
      };

      const topicText = clamp(body.topic || body.topicContext?.title, 300);
      if (!topicText) {
        res.status(400).json({ error: 'Informe um tema para gerar os slides.' });
        return;
      }

      const rawCount = Number(body.slideCount);
      const slideCount = Number.isFinite(rawCount) ? Math.min(10, Math.max(5, Math.round(rawCount))) : 7;
      const styleLabel =
        body.style === 'enem'
          ? 'Revisão ENEM (foco em conexões e dicas de prova)'
          : body.style === 'resumo'
            ? 'Resumo rápido e visual'
            : 'Apresentação escolar didática';

      const interaction = await withTimeout(
        ai.interactions.create({
          model: FAST_MODEL,
          input: [
            `Crie uma apresentação com exatamente ${slideCount} slides em português do Brasil sobre "${topicText}".`,
            body.gradeLabel ? `Série: ${clamp(body.gradeLabel, 60)}.` : '',
            body.subjectName ? `Matéria: ${clamp(body.subjectName, 60)}.` : '',
            `Estilo: ${styleLabel}.`,
            'O primeiro slide deve ser a capa/introdução do tema e o último deve ser um resumo final ou revisão com 1 pergunta-desafio.',
            'Cada bullet deve ser curto, informativo e fácil de ler em sala de aula ou tela de celular (até ~18 palavras por tópico).',
            'Em speakerNotes, inclua um roteiro curto do que o estudante pode falar ao apresentar aquele slide.',
            buildTopicContext(body.topicContext),
          ]
            .filter(Boolean)
            .join('\n'),
          system_instruction:
            'Você cria apresentações educacionais impecáveis em português do Brasil alinhadas à BNCC. Retorne estritamente o JSON conforme o schema pedido.',
          generation_config: {
            thinking_level: 'minimal',
          },
          store: false,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: {
              type: 'object',
              properties: {
                deckTitle: { type: 'string' },
                subtitle: { type: 'string' },
                slides: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      title: { type: 'string' },
                      tag: { type: 'string' },
                      bullets: {
                        type: 'array',
                        items: { type: 'string' },
                      },
                      highlight: { type: 'string' },
                      speakerNotes: { type: 'string' },
                    },
                    required: ['title', 'tag', 'bullets', 'highlight', 'speakerNotes'],
                  },
                },
              },
              required: ['deckTitle', 'subtitle', 'slides'],
            },
          },
        }),
        25_000,
        'studio-slides',
      );

      const parsed = JSON.parse(extractJsonText(interaction.output_text) || '{}');
      if (!Array.isArray(parsed?.slides) || parsed.slides.length === 0) {
        throw new Error('Formato de slides incompleto.');
      }
      res.json(parsed);
    } catch (error) {
      const mapped = mapGeminiError(
        error,
        'Não foi possível gerar os slides agora. Tente novamente.',
      );
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // 5) Estúdio IA — Mapa Mental estruturado (renderizado em tela + download PNG nítido em português)
  app.post('/api/studio/mindmap', async (req: Request, res: Response) => {
    if (!ensureApiKey(res)) return;
    try {
      const body = (req.body || {}) as {
        topic?: string;
        gradeLabel?: string;
        subjectName?: string;
        topicContext?: TopicContextPayload;
      };

      const topicText = clamp(body.topic || body.topicContext?.title, 300);
      if (!topicText) {
        res.status(400).json({ error: 'Informe um tema para gerar o mapa mental.' });
        return;
      }

      const interaction = await withTimeout(
        ai.interactions.create({
          model: FAST_MODEL,
          input: [
            `Crie um mapa mental completo e super claro em português do Brasil sobre "${topicText}".`,
            body.gradeLabel ? `Série: ${clamp(body.gradeLabel, 60)}.` : '',
            body.subjectName ? `Matéria: ${clamp(body.subjectName, 60)}.` : '',
            'Crie de 5 a 6 ramos principais (títulos curtos de 2 a 4 palavras) e de 3 a 4 subtópicos objetivos em cada ramo (até 7 palavras cada) — excelente para memorização visual e prova.',
            buildTopicContext(body.topicContext),
          ]
            .filter(Boolean)
            .join('\n'),
          system_instruction:
            'Você é especialista em aprendizagem visual e mapas mentais escolares brasileiros (BNCC/ENEM). Retorne estritamente o JSON no formato solicitado.',
          generation_config: {
            thinking_level: 'minimal',
          },
          store: false,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: {
              type: 'object',
              properties: {
                centralTitle: { type: 'string' },
                subtitle: { type: 'string' },
                branches: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      title: { type: 'string' },
                      summary: { type: 'string' },
                      color: {
                        type: 'string',
                        description: 'Nome da cor: blue, emerald, amber, rose, indigo ou violet',
                      },
                      items: {
                        type: 'array',
                        items: { type: 'string' },
                      },
                    },
                    required: ['title', 'summary', 'color', 'items'],
                  },
                },
              },
              required: ['centralTitle', 'subtitle', 'branches'],
            },
          },
        }),
        25_000,
        'studio-mindmap',
      );

      const parsed = JSON.parse(extractJsonText(interaction.output_text) || '{}');
      if (!parsed?.centralTitle || !Array.isArray(parsed?.branches) || parsed.branches.length === 0) {
        throw new Error('Estrutura de mapa mental incompleta.');
      }
      res.json(parsed);
    } catch (error) {
      const mapped = mapGeminiError(
        error,
        'Não foi possível gerar o mapa mental agora. Tente novamente.',
      );
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // 6) Estúdio IA — Sugestões reais de Vídeos no YouTube (Google Search Grounding)
  app.post('/api/studio/videos', async (req: Request, res: Response) => {
    if (!ensureApiKey(res)) return;
    try {
      const body = (req.body || {}) as {
        topic?: string;
        gradeLabel?: string;
        subjectName?: string;
      };

      const topicText = clamp(body.topic, 260);
      if (!topicText) {
        res.status(400).json({ error: 'Informe um tema para buscar videoaulas.' });
        return;
      }

      const subjectHint = body.subjectName ? ` de ${clamp(body.subjectName, 60)}` : '';
      const gradeHint = body.gradeLabel ? ` (${clamp(body.gradeLabel, 60)})` : '';

      const searchQueries = [
        `${topicText}${subjectHint} aula completa`,
        `${topicText} resumo ENEM`,
        `${topicText} exercícios resolvidos`,
      ].map((q) => ({
        label: q,
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`,
      }));

      // Tenta busca real via Google Search grounding com timeout curto (8s)
      const seenUrls = new Set<string>();
      const youtubeVideos: Array<{ title: string; url: string; videoId: string | null }> = [];
      const webSources: Array<{ title: string; url: string }> = [];
      let guideMarkdown = '';
      let searchLimited = false;

      try {
        const searchInteraction = await withTimeout(
          ai.interactions.create({
            model: FAST_MODEL,
            input: `Pesquise no YouTube videoaulas reais, gratuitas e confiáveis em português do Brasil sobre "${topicText}"${subjectHint}${gradeHint}, voltadas para estudantes do Ensino Fundamental/Médio e ENEM (ex.: canais educacionais como Khan Academy Brasil, Descomplica, Parabólica, Professor Noslen, Professor Ferretto, Brasil Escola, Débora Aladim, Toda Matéria, Se Liga). Apresente um breve guia de como estudar o tema com esses vídeos.`,
            system_instruction:
              'Você é um orientador pedagógico brasileiro. Indique somente conteúdos educacionais encontrados na busca atual. Nunca invente links ou títulos falsos.',
            tools: [{ type: 'google_search' }],
            generation_config: {
              thinking_level: 'minimal',
            },
            store: false,
          }),
          8_000,
          'studio-videos-search',
        );

        guideMarkdown = searchInteraction.output_text?.trim() || '';

        for (const step of searchInteraction.steps ?? []) {
          if (step.type === 'model_output') {
            for (const block of step.content ?? []) {
              if (block.type === 'text') {
                for (const ann of block.annotations ?? []) {
                  if (ann.type === 'url_citation' && ann.url && !seenUrls.has(ann.url)) {
                    try {
                      const parsedUrl = new URL(ann.url);
                      if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
                        continue;
                      }
                      seenUrls.add(ann.url);
                      const host = parsedUrl.hostname.toLowerCase();
                      const title = clamp(ann.title || parsedUrl.hostname, 160);
                      if (host.includes('youtube.com') || host.includes('youtu.be')) {
                        youtubeVideos.push({
                          title,
                          url: ann.url,
                          videoId: extractYouTubeId(ann.url),
                        });
                      } else {
                        webSources.push({ title, url: ann.url });
                      }
                    } catch {
                      // ignora URLs inválidas
                    }
                  }
                }
              }
            }
          }
        }
      } catch (searchErr) {
        // Fallback rápido e honesto quando a cota de busca ao vivo está limitada (ex.: plano gratuito)
        console.warn(
          'Google Search grounding indisponível, usando guia rápido:',
          searchErr instanceof Error ? searchErr.message.slice(0, 100) : String(searchErr),
        );
        searchLimited = true;
        const fallback = await withTimeout(
          ai.interactions.create({
            model: FAST_MODEL,
            input: `Monte um roteiro rápido em português de como estudar "${topicText}"${subjectHint}${gradeHint} usando videoaulas gratuitas no YouTube. Sugira 3 a 4 canais educacionais brasileiros conhecidos nessa matéria (sem inventar links diretos nem URLs!) e explique o que o aluno deve pesquisar e anotar em cada etapa do vídeo (introdução, desenvolvimento e exercícios).`,
            system_instruction:
              'Você é um orientador de estudos brasileiro. NUNCA invente URLs ou títulos específicos de vídeos. Apenas indique canais reais conhecidos e estratégias de estudo por vídeo.',
            generation_config: {
              thinking_level: 'minimal',
            },
            store: false,
          }),
          15_000,
          'studio-videos-fallback',
        );
        guideMarkdown = fallback.output_text?.trim() || '';
      }

      res.json({
        guideMarkdown,
        youtubeVideos,
        webSources: webSources.slice(0, 8),
        searchQueries,
        searchLimited,
      });
    } catch (error) {
      const mapped = mapGeminiError(
        error,
        'Não foi possível buscar vídeos agora. Tente novamente.',
      );
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // 7) Simulados & Exercícios — Gerador de Prova com Múltipla Escolha (A–E) e Gabarito Comentado
  app.post('/api/studio/quiz', async (req: Request, res: Response) => {
    if (!ensureApiKey(res)) return;
    try {
      const body = (req.body || {}) as {
        scope?: 'topic' | 'subject' | 'grade' | 'all';
        topicTitle?: string;
        gradeLabel?: string;
        subjectName?: string;
        difficulty?: 'facil' | 'medio' | 'enem';
        questionCount?: number;
        availableTopics?: string[];
      };

      const rawCount = Number(body.questionCount);
      const questionCount = Number.isFinite(rawCount)
        ? Math.min(15, Math.max(3, Math.round(rawCount)))
        : 5;

      const difficulty =
        body.difficulty === 'facil' || body.difficulty === 'enem'
          ? body.difficulty
          : 'medio';

      const difficultyGuide =
        difficulty === 'facil'
          ? 'Nível Fácil (revisão básica): enunciados diretos, conceitos fundamentais e alternativas bem distintas.'
          : difficulty === 'enem'
            ? 'Nível ENEM / Vestibular: enunciados contextualizados e interdisciplinares, leitura crítica, situações-problema e distratores plausíveis que testam interpretação real.'
            : 'Nível Médio (prova escolar): enunciados claros e completos exigindo domínio do conteúdo, aplicação de fórmulas/conceitos e boa interpretação.';

      const scopeLines: string[] = [];
      if (body.gradeLabel) scopeLines.push(`Ano/Série: ${clamp(body.gradeLabel, 80)}`);
      if (body.subjectName) scopeLines.push(`Matéria: ${clamp(body.subjectName, 80)}`);
      if (body.topicTitle) scopeLines.push(`Conteúdo específico: ${clamp(body.topicTitle, 200)}`);
      if (Array.isArray(body.availableTopics) && body.availableTopics.length > 0) {
        scopeLines.push(
          `Baseie as questões preferencialmente nestes conteúdos do acervo: ${body.availableTopics
            .slice(0, 12)
            .map((t) => clamp(t, 120))
            .join('; ')}`,
        );
      }

      const interaction = await withTimeout(
        ai.interactions.create({
          model: FAST_MODEL,
          input: [
            `Crie um simulado completo com exatamente ${questionCount} questões inéditas de múltipla escolha (5 alternativas: A, B, C, D, E) em português do Brasil, alinhadas à BNCC.`,
            scopeLines.length > 0
              ? scopeLines.join('\n')
              : 'Abrangência: simulado geral misturando matérias do Ensino Fundamental II (6º–9º) e Ensino Médio (1ª–3ª série).',
            difficultyGuide,
            'Regras obrigatórias:',
            '- Cada questão deve ter exatamente 5 alternativas distintas em "options" (sem colocar prefixos como "A)", "B)" no texto da opção).',
            '- "correctIndex" deve ser um inteiro entre 0 e 4 correspondendo à alternativa correta.',
            '- Varie a posição da alternativa correta (não coloque sempre na mesma letra!).',
            '- Em "explanation", explique de forma didática por que a resposta correta está certa e o erro principal de quem cai em pegadinha.',
            '- Nunca invente fórmulas ou fatos incorretos. Se for questão de cálculo, confira a conta passo a passo antes de definir correctIndex.',
          ].join('\n'),
          system_instruction:
            'Você é uma banca elaboradora de provas escolares brasileiras e simulados BNCC/ENEM. Retorne estritamente o JSON válido conforme o schema.',
          generation_config: {
            thinking_level: 'minimal',
          },
          store: false,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: {
              type: 'object',
              properties: {
                quizTitle: { type: 'string' },
                questions: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      subject: { type: 'string' },
                      grade: { type: 'string' },
                      topicRef: { type: 'string' },
                      bnccCode: { type: 'string' },
                      statement: { type: 'string' },
                      options: {
                        type: 'array',
                        items: { type: 'string' },
                      },
                      correctIndex: { type: 'integer' },
                      explanation: { type: 'string' },
                    },
                    required: [
                      'subject',
                      'grade',
                      'topicRef',
                      'bnccCode',
                      'statement',
                      'options',
                      'correctIndex',
                      'explanation',
                    ],
                  },
                },
              },
              required: ['quizTitle', 'questions'],
            },
          },
        }),
        30_000,
        'studio-quiz',
      );

      const parsed = JSON.parse(extractJsonText(interaction.output_text) || '{}') as {
        quizTitle?: string;
        questions?: Array<{
          subject?: string;
          grade?: string;
          topicRef?: string;
          bnccCode?: string;
          statement?: string;
          options?: string[];
          correctIndex?: number;
          explanation?: string;
        }>;
      };

      const validQuestions = (Array.isArray(parsed?.questions) ? parsed.questions : [])
        .map((q, idx) => {
          const cleanOptions = Array.isArray(q.options)
            ? q.options
                .map((opt) =>
                  String(opt || '')
                    .replace(/^[A-Ea-e][).:-]\s*/, '')
                    .trim(),
                )
                .filter(Boolean)
                .slice(0, 5)
            : [];
          const ci = Number(q.correctIndex);
          if (
            !q.statement?.trim() ||
            cleanOptions.length < 4 ||
            !Number.isInteger(ci) ||
            ci < 0 ||
            ci >= cleanOptions.length
          ) {
            return null;
          }
          return {
            id: `q-${Date.now()}-${idx}`,
            subject: clamp(q.subject || body.subjectName || 'Geral', 60),
            grade: clamp(q.grade || body.gradeLabel || 'BNCC', 40),
            topicRef: clamp(q.topicRef || body.topicTitle || '', 160),
            bnccCode: clamp(q.bnccCode || '', 24),
            statement: q.statement.trim(),
            options: cleanOptions,
            correctIndex: ci,
            explanation: (q.explanation || 'Confira a justificativa conceitual revisando o capítulo no acervo.').trim(),
          };
        })
        .filter((q): q is NonNullable<typeof q> => q !== null);

      if (validQuestions.length === 0) {
        throw new Error('Não foi possível montar as questões no formato válido.');
      }

      res.json({
        quizTitle: clamp(parsed.quizTitle || 'Simulado BNCC', 140),
        difficulty,
        questions: validQuestions,
      });
    } catch (error) {
      const mapped = mapGeminiError(
        error,
        'Não foi possível gerar o simulado agora. Tente novamente.',
      );
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  const resolveBaseUrl = (req: Request): string => {
    const envUrl = process.env.APP_URL?.trim().replace(/\/+$/, '');
    if (envUrl && /^https?:\/\//i.test(envUrl)) return envUrl;
    const forwardedProto = String(req.headers['x-forwarded-proto'] || req.protocol || 'https')
      .split(',')[0]
      .trim();
    const safeProto = forwardedProto === 'http' ? 'http' : 'https';
    const host = String(req.headers['x-forwarded-host'] || req.get('host') || `localhost:${PORT}`)
      .split(',')[0]
      .trim()
      .replace(/[^a-zA-Z0-9.:-]/g, '');
    return `${safeProto}://${host}`;
  };

  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req);
    res
      .type('text/plain')
      .send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req);
    const today = new Date().toISOString().split('T')[0];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
    res.type('application/xml').send(xml);
  });

  app.get('/google3624640a99066246.html', (_req: Request, res: Response) => {
    res
      .type('text/html; charset=utf-8')
      .send('google-site-verification: google3624640a99066246.html');
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Acervo BNCC server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
