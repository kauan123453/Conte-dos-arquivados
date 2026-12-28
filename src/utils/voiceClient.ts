export type VoiceLang = 'pt' | 'en' | 'de';

export interface RecordedAudio {
  blob: Blob;
  base64: string;
  mimeType: string;
  durationMs: number;
}

export interface VoiceCoachResult {
  transcript: string;
  reply: string;
  pronunciationScore: number | null;
  pronunciationFeedback: string;
  grammarTip: string;
  correctedPhrase: string;
  replyLang: VoiceLang;
}

export function stripMarkdownForSpeech(raw: string): string {
  return raw
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*_~]+/g, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}

function base64ToUint8Array(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function getPreferredMimeType(): string {
  if (typeof MediaRecorder === 'undefined') return 'audio/webm';
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
  ];
  for (const mime of candidates) {
    if (MediaRecorder.isTypeSupported(mime)) {
      return mime;
    }
  }
  return '';
}

export class VoiceRecorder {
  private mediaRecorder: MediaRecorder | null = null;
  private stream: MediaStream | null = null;
  private chunks: Blob[] = [];
  private startedAt = 0;
  private mimeType = 'audio/webm';
  private maxTimer: number | null = null;

  async start(onMaxReached?: () => void, maxDurationMs = 45_000): Promise<void> {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error('Seu navegador não suporta gravação de microfone.');
    }

    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
      },
    });
    this.stream = stream;
    this.chunks = [];

    const preferred = getPreferredMimeType();
    const recorder = preferred
      ? new MediaRecorder(stream, { mimeType: preferred })
      : new MediaRecorder(stream);

    this.mimeType = (recorder.mimeType || preferred || 'audio/webm').split(';')[0];
    this.mediaRecorder = recorder;
    this.startedAt = Date.now();

    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) {
        this.chunks.push(ev.data);
      }
    };

    recorder.start(200);

    if (this.maxTimer) window.clearTimeout(this.maxTimer);
    this.maxTimer = window.setTimeout(() => {
      if (this.mediaRecorder && this.mediaRecorder.state === 'recording') {
        onMaxReached?.();
      }
    }, maxDurationMs);
  }

  async stop(): Promise<RecordedAudio> {
    if (this.maxTimer) {
      window.clearTimeout(this.maxTimer);
      this.maxTimer = null;
    }

    const recorder = this.mediaRecorder;
    if (!recorder || recorder.state === 'inactive') {
      this.cleanupStream();
      throw new Error('Nenhuma gravação ativa encontrada.');
    }

    const durationMs = Math.max(0, Date.now() - this.startedAt);

    await new Promise<void>((resolve) => {
      recorder.onstop = () => resolve();
      recorder.stop();
    });

    this.cleanupStream();
    this.mediaRecorder = null;

    const blob = new Blob(this.chunks, { type: this.mimeType });
    this.chunks = [];

    if (blob.size < 256) {
      throw new Error('Gravação muito curta. Segure um pouco mais e fale perto do microfone.');
    }

    const buffer = await blob.arrayBuffer();
    const base64 = arrayBufferToBase64(buffer);

    return {
      blob,
      base64,
      mimeType: this.mimeType,
      durationMs,
    };
  }

  cancel(): void {
    if (this.maxTimer) {
      window.clearTimeout(this.maxTimer);
      this.maxTimer = null;
    }
    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      this.mediaRecorder.onstop = null;
      this.mediaRecorder.stop();
    }
    this.mediaRecorder = null;
    this.chunks = [];
    this.cleanupStream();
  }

  private cleanupStream(): void {
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
  }
}

export async function transcribeAudio(params: {
  audioBase64: string;
  mimeType: string;
  languageHint: VoiceLang;
  signal?: AbortSignal;
}): Promise<string> {
  const res = await fetch('/api/tutor/transcribe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      audioBase64: params.audioBase64,
      mimeType: params.mimeType,
      languageHint: params.languageHint,
    }),
    signal: params.signal,
  });

  const data = (await res.json().catch(() => ({}))) as { text?: string; error?: string };
  if (!res.ok) {
    throw new Error(data.error || 'Erro ao transcrever áudio.');
  }
  return (data.text || '').trim();
}

export async function askVoiceCoach(params: {
  audioBase64: string;
  mimeType: string;
  targetLang: VoiceLang;
  expectedPhrase?: string;
  lessonContext?: string;
  history?: Array<{ role: 'user' | 'assistant'; text: string }>;
  studentProfile?: {
    name?: string;
    age?: number | null;
    gradeLabel?: string;
    studyGoal?: string;
  };
  signal?: AbortSignal;
}): Promise<VoiceCoachResult> {
  const res = await fetch('/api/tutor/voice-coach', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
    signal: params.signal,
  });

  const data = (await res.json().catch(() => ({}))) as Partial<VoiceCoachResult> & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || 'Erro ao analisar sua pronúncia.');
  }
  return {
    transcript: data.transcript || '',
    reply: data.reply || 'Ótima tentativa! Continue praticando.',
    pronunciationScore:
      typeof data.pronunciationScore === 'number' ? data.pronunciationScore : null,
    pronunciationFeedback: data.pronunciationFeedback || '',
    grammarTip: data.grammarTip || '',
    correctedPhrase: data.correctedPhrase || '',
    replyLang: (data.replyLang === 'en' || data.replyLang === 'de' ? data.replyLang : params.targetLang),
  };
}

// In-memory cache para frases curtas (replay instantâneo zero lag nos cursos de idiomas)
const ttsCache = new Map<string, string>();
const MAX_TTS_CACHE = 60;

function getCacheKey(text: string, language: VoiceLang, voice: string): string {
  return `${language}:${voice}:${text.toLowerCase().trim()}`;
}

export function mapVoiceLangToLocale(lang: VoiceLang): 'pt-BR' | 'en-US' | 'de-DE' {
  if (lang === 'en') return 'en-US';
  if (lang === 'de') return 'de-DE';
  return 'pt-BR';
}

export class StreamingTtsPlayer {
  private audioCtx: AudioContext | null = null;
  private abortController: AbortController | null = null;
  private activeAudioEl: HTMLAudioElement | null = null;
  private activeSources: AudioBufferSourceNode[] = [];
  private playing = false;
  private playToken = 0;

  isPlaying(): boolean {
    return this.playing;
  }

  stop(): void {
    this.playToken += 1;
    this.playing = false;

    if (this.abortController) {
      this.abortController.abort();
      this.abortController = null;
    }

    for (const src of this.activeSources) {
      try {
        src.stop();
      } catch {
        // already stopped
      }
    }
    this.activeSources = [];

    if (this.activeAudioEl) {
      this.activeAudioEl.pause();
      this.activeAudioEl.src = '';
      this.activeAudioEl = null;
    }
  }

  async playStream(params: {
    text: string;
    language: VoiceLang;
    voice?: string;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: (message: string) => void;
  }): Promise<void> {
    this.stop();
    const token = this.playToken;
    const cleanText = stripMarkdownForSpeech(params.text).slice(0, 1400);
    if (!cleanText) {
      params.onEnd?.();
      return;
    }

    const voice = params.voice || 'Kore';
    const locale = mapVoiceLangToLocale(params.language);

    // Frases curtas em cache tocam instantaneamente sem rede!
    if (cleanText.length <= 240) {
      const cached = ttsCache.get(getCacheKey(cleanText, params.language, voice));
      if (cached) {
        await this.playWavBase64(cached, token, params.onStart, params.onEnd, params.onError);
        return;
      }
    }

    const controller = new AbortController();
    this.abortController = controller;
    this.playing = true;

    try {
      const AudioCtxCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

      if (!AudioCtxCtor) {
        throw new Error('NO_WEB_AUDIO');
      }

      if (!this.audioCtx || this.audioCtx.state === 'closed') {
        this.audioCtx = new AudioCtxCtor({ sampleRate: 24000 });
      }
      if (this.audioCtx.state === 'suspended') {
        await this.audioCtx.resume();
      }

      const res = await fetch('/api/tutor/tts-stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: cleanText,
          language: locale,
          voice,
        }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const errData = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(errData.error || 'Falha ao iniciar voz humanizada.');
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let sseBuffer = '';
      let carryByte: number | null = null;
      let nextStartTime = 0;
      let startedPlayback = false;
      const sampleRate = 24000;

      const schedulePcmChunk = (rawChunk: Uint8Array) => {
        if (!this.audioCtx || this.playToken !== token) return;

        let combined: Uint8Array;
        if (carryByte !== null) {
          combined = new Uint8Array(rawChunk.length + 1);
          combined[0] = carryByte;
          combined.set(rawChunk, 1);
          carryByte = null;
        } else {
          combined = rawChunk;
        }

        if (combined.length % 2 === 1) {
          carryByte = combined[combined.length - 1];
          combined = combined.subarray(0, combined.length - 1);
        }
        if (combined.length === 0) return;

        const sampleCount = combined.length / 2;
        const view = new DataView(combined.buffer, combined.byteOffset, combined.byteLength);
        const floatSamples = new Float32Array(sampleCount);
        for (let i = 0; i < sampleCount; i++) {
          floatSamples[i] = view.getInt16(i * 2, true) / 32768;
        }

        const audioBuffer = this.audioCtx.createBuffer(1, sampleCount, sampleRate);
        audioBuffer.copyToChannel(floatSamples, 0);

        const source = this.audioCtx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(this.audioCtx.destination);

        const now = this.audioCtx.currentTime;
        const startAt = Math.max(now + 0.04, nextStartTime);
        source.start(startAt);
        nextStartTime = startAt + audioBuffer.duration;

        this.activeSources.push(source);
        source.onended = () => {
          this.activeSources = this.activeSources.filter((s) => s !== source);
        };

        if (!startedPlayback) {
          startedPlayback = true;
          params.onStart?.();
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done || this.playToken !== token) break;

        sseBuffer += decoder.decode(value, { stream: true });
        const events = sseBuffer.split('\n\n');
        sseBuffer = events.pop() ?? '';

        for (const ev of events) {
          const lines = ev.split('\n');
          for (const line of lines) {
            if (!line.startsWith('data:')) continue;
            const jsonStr = line.slice(5).trim();
            if (!jsonStr) continue;
            let payload: { audioChunk?: string; done?: boolean; error?: string };
            try {
              payload = JSON.parse(jsonStr) as {
                audioChunk?: string;
                done?: boolean;
                error?: string;
              };
            } catch {
              continue;
            }
            if (payload.error) {
              throw new Error(payload.error);
            }
            if (payload.audioChunk) {
              schedulePcmChunk(base64ToUint8Array(payload.audioChunk));
            }
          }
        }
      }

      if (this.playToken !== token) return;

      // Aguarda terminar o último trecho agendado no AudioContext
      if (this.audioCtx && startedPlayback) {
        const remainingMs = Math.max(0, (nextStartTime - this.audioCtx.currentTime) * 1000);
        await new Promise<void>((resolve) => window.setTimeout(resolve, remainingMs + 40));
      }

      if (this.playToken === token) {
        this.playing = false;
        params.onEnd?.();
      }
    } catch (err) {
      if (controller.signal.aborted || this.playToken !== token) return;

      // Se o Web Audio streaming não estiver disponível, tenta WAV unary
      const msg = err instanceof Error ? err.message : '';
      if (msg === 'NO_WEB_AUDIO') {
        await this.playCachedOrFetchWav(params, token);
        return;
      }

      this.playing = false;
      params.onError?.(msg || 'Não foi possível reproduzir o áudio humanizado.');
      params.onEnd?.();
    } finally {
      if (this.abortController === controller) {
        this.abortController = null;
      }
    }
  }

  private async playCachedOrFetchWav(
    params: {
      text: string;
      language: VoiceLang;
      voice?: string;
      onStart?: () => void;
      onEnd?: () => void;
      onError?: (message: string) => void;
    },
    token: number,
  ): Promise<void> {
    const cleanText = stripMarkdownForSpeech(params.text).slice(0, 900);
    const voice = params.voice || 'Kore';
    const key = getCacheKey(cleanText, params.language, voice);
    let base64 = ttsCache.get(key);

    if (!base64) {
      const res = await fetch('/api/tutor/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: cleanText,
          language: mapVoiceLangToLocale(params.language),
          voice,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        audioBase64?: string;
        error?: string;
      };
      if (!res.ok || !data.audioBase64) {
        if (this.playToken === token) {
          this.playing = false;
          params.onError?.(data.error || 'Erro ao gerar voz humanizada.');
          params.onEnd?.();
        }
        return;
      }
      base64 = data.audioBase64;
      if (ttsCache.size >= MAX_TTS_CACHE) {
        const firstKey = ttsCache.keys().next().value;
        if (firstKey) ttsCache.delete(firstKey);
      }
      ttsCache.set(key, base64);
    }

    await this.playWavBase64(base64, token, params.onStart, params.onEnd, params.onError);
  }

  private async playWavBase64(
    base64: string,
    token: number,
    onStart?: () => void,
    onEnd?: () => void,
    onError?: (message: string) => void,
  ): Promise<void> {
    if (this.playToken !== token) return;
    this.playing = true;
    const audio = new Audio(`data:audio/wav;base64,${base64}`);
    this.activeAudioEl = audio;

    audio.onplay = () => {
      if (this.playToken === token) onStart?.();
    };
    audio.onended = () => {
      if (this.playToken === token) {
        this.playing = false;
        this.activeAudioEl = null;
        onEnd?.();
      }
    };
    audio.onerror = () => {
      if (this.playToken === token) {
        this.playing = false;
        this.activeAudioEl = null;
        onError?.('Não foi possível tocar o áudio.');
        onEnd?.();
      }
    };

    try {
      await audio.play();
    } catch {
      if (this.playToken === token) {
        this.playing = false;
        this.activeAudioEl = null;
        onError?.('Toque novamente para permitir reprodução de áudio.');
        onEnd?.();
      }
    }
  }
}

export const sharedTtsPlayer = new StreamingTtsPlayer();

export async function playHumanizedPhrase(
  text: string,
  language: VoiceLang,
  callbacks?: {
    voice?: string;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: (message: string) => void;
  },
): Promise<void> {
  const cleanText = stripMarkdownForSpeech(text).slice(0, 900);
  if (!cleanText) return;
  const voice = callbacks?.voice || 'Kore';
  const key = getCacheKey(cleanText, language, voice);

  // Tenta usar cache local instantâneo antes de abrir requisição
  if (ttsCache.has(key)) {
    await sharedTtsPlayer.playStream({
      text: cleanText,
      language,
      voice,
      onStart: callbacks?.onStart,
      onEnd: callbacks?.onEnd,
      onError: callbacks?.onError,
    });
    return;
  }

  // Frases curtas (<220 chars): busca unary WAV e cacheia para replay instantâneo!
  if (cleanText.length <= 220) {
    try {
      const res = await fetch('/api/tutor/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: cleanText,
          language: mapVoiceLangToLocale(language),
          voice,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        audioBase64?: string;
        error?: string;
      };
      if (!res.ok || !data.audioBase64) {
        callbacks?.onError?.(data.error || 'Erro ao gerar voz humanizada.');
        return;
      }
      if (ttsCache.size >= MAX_TTS_CACHE) {
        const firstKey = ttsCache.keys().next().value;
        if (firstKey) ttsCache.delete(firstKey);
      }
      ttsCache.set(key, data.audioBase64);
      await sharedTtsPlayer.playStream({
        text: cleanText,
        language,
        voice,
        onStart: callbacks?.onStart,
        onEnd: callbacks?.onEnd,
        onError: callbacks?.onError,
      });
      return;
    } catch (err) {
      callbacks?.onError?.(err instanceof Error ? err.message : 'Erro ao tocar áudio.');
      return;
    }
  }

  // Textos maiores usam streaming PCM L16 para resposta imediata
  await sharedTtsPlayer.playStream({
    text: cleanText,
    language,
    voice,
    onStart: callbacks?.onStart,
    onEnd: callbacks?.onEnd,
    onError: callbacks?.onError,
  });
}
