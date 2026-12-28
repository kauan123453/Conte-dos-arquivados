import type { LanguageProgressState } from '../types/languages';

export const LANGUAGE_PROGRESS_KEY = 'acervo_bncc_languages_v1';
export const MAX_HEARTS = 5;

const DEFAULT_STATE: LanguageProgressState = {
  xp: 0,
  streak: 0,
  lastStudyDate: null,
  hearts: MAX_HEARTS,
  completedLessonIds: [],
  lessonBestScore: {},
  gradingMode: 'flexible',
};

export function getTodayKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate(),
  ).padStart(2, '0')}`;
}

export function loadLanguageProgress(): LanguageProgressState {
  try {
    const raw = localStorage.getItem(LANGUAGE_PROGRESS_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw) as Partial<LanguageProgressState>;
    return {
      xp: Number.isFinite(parsed.xp) ? Math.max(0, Number(parsed.xp)) : 0,
      streak: Number.isFinite(parsed.streak) ? Math.max(0, Number(parsed.streak)) : 0,
      lastStudyDate: typeof parsed.lastStudyDate === 'string' ? parsed.lastStudyDate : null,
      hearts: Number.isFinite(parsed.hearts)
        ? Math.min(MAX_HEARTS, Math.max(0, Number(parsed.hearts)))
        : MAX_HEARTS,
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds.filter((id): id is string => typeof id === 'string')
        : [],
      lessonBestScore:
        parsed.lessonBestScore && typeof parsed.lessonBestScore === 'object'
          ? (parsed.lessonBestScore as Record<string, number>)
          : {},
      gradingMode: parsed.gradingMode === 'strict' ? 'strict' : 'flexible',
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveLanguageProgress(state: LanguageProgressState): void {
  try {
    localStorage.setItem(LANGUAGE_PROGRESS_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function updateStreakForCompletion(
  current: LanguageProgressState,
): { streak: number; lastStudyDate: string } {
  const today = getTodayKey();
  if (current.lastStudyDate === today) {
    return { streak: Math.max(1, current.streak), lastStudyDate: today };
  }
  if (current.lastStudyDate) {
    const prev = new Date(`${current.lastStudyDate}T00:00:00`);
    const now = new Date(`${today}T00:00:00`);
    const diffDays = Math.round((now.getTime() - prev.getTime()) / 86_400_000);
    if (diffDays === 1) {
      return { streak: current.streak + 1, lastStudyDate: today };
    }
  }
  return { streak: 1, lastStudyDate: today };
}

export function normalizeAnswer(input: string): string {
  return input
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[.,!?;:"()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function speakText(text: string, lang: string, rate = 0.95): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = rate;
    window.speechSynthesis.speak(utter);
  } catch {
    // ignore unavailable speech engine
  }
}

export function playFeedbackTone(
  kind: 'correct' | 'almost' | 'wrong' | 'complete',
  muted: boolean,
): void {
  if (muted || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const beep = (freq: number, start: number, dur: number, type: OscillatorType = 'sine', gainPeak = 0.08) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + start);
      gain.gain.setValueAtTime(0.001, now + start);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur + 0.02);
    };

    if (kind === 'correct') {
      beep(587.33, 0, 0.14);
      beep(880, 0.09, 0.22);
    } else if (kind === 'almost') {
      beep(440, 0, 0.12, 'sine', 0.07);
      beep(523.25, 0.1, 0.16, 'sine', 0.06);
    } else if (kind === 'wrong') {
      beep(240, 0, 0.18, 'triangle', 0.09);
      beep(190, 0.12, 0.24, 'triangle', 0.08);
    } else {
      beep(523.25, 0, 0.14);
      beep(659.25, 0.1, 0.14);
      beep(783.99, 0.2, 0.16);
      beep(1046.5, 0.31, 0.32);
    }
    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 900);
  } catch {
    // ignore audio errors
  }
}
