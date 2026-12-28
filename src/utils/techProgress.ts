import type { TechProgressState } from '../types/techCourses';
import { getTodayKey } from './languageProgress';

export const TECH_PROGRESS_KEY = 'acervo_bncc_tech_courses_v1';

const DEFAULT_STATE: TechProgressState = {
  xp: 0,
  streak: 0,
  lastStudyDate: null,
  completedLessonIds: [],
  lessonBestScore: {},
  gradingMode: 'flexible',
};

export function loadTechProgress(): TechProgressState {
  try {
    const raw = localStorage.getItem(TECH_PROGRESS_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw) as Partial<TechProgressState>;
    return {
      xp: Number.isFinite(parsed.xp) ? Math.max(0, Number(parsed.xp)) : 0,
      streak: Number.isFinite(parsed.streak) ? Math.max(0, Number(parsed.streak)) : 0,
      lastStudyDate: typeof parsed.lastStudyDate === 'string' ? parsed.lastStudyDate : null,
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

export function saveTechProgress(state: TechProgressState): void {
  try {
    localStorage.setItem(TECH_PROGRESS_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function updateTechStreak(current: TechProgressState): {
  streak: number;
  lastStudyDate: string;
} {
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
