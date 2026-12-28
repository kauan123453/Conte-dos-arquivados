import type { LanguageCode, LanguageLesson, LanguageTrackInfo, LessonStep } from '../types/languages';
import { GERMAN_LESSONS, GERMAN_LEVELS } from './languages-de';
import { ENGLISH_LESSONS, ENGLISH_LEVELS } from './languages-en';
import {
  ENGLISH_EXTRA_STEPS_BY_LESSON,
  GERMAN_EXTRA_STEPS_BY_LESSON,
  GERMAN_ZERO_LESSONS,
  ENGLISH_ZERO_LESSONS,
} from './languages-extra';

const LEVEL_RANK: Record<LanguageLesson['level'], number> = {
  A1: 0,
  A2: 1,
  B1: 2,
  B2: 3,
  C1: 4,
};

function enrichLessons(
  baseLessons: LanguageLesson[],
  extraLessons: LanguageLesson[],
  extraStepsMap: Record<string, LessonStep[]>,
): LanguageLesson[] {
  const enrichedBase = baseLessons.map((lesson) => {
    const extras = extraStepsMap[lesson.id];
    if (!extras || extras.length === 0) return lesson;
    return {
      ...lesson,
      estimatedMinutes: lesson.estimatedMinutes + Math.ceil(extras.length * 0.7),
      xpReward: lesson.xpReward + extras.length * 5,
      steps: [...lesson.steps, ...extras],
    };
  });

  return [...extraLessons, ...enrichedBase].sort(
    (a, b) => LEVEL_RANK[a.level] - LEVEL_RANK[b.level] || a.order - b.order,
  );
}

const ENRICHED_ENGLISH_LESSONS = enrichLessons(
  ENGLISH_LESSONS,
  ENGLISH_ZERO_LESSONS,
  ENGLISH_EXTRA_STEPS_BY_LESSON,
);

const ENRICHED_GERMAN_LESSONS = enrichLessons(
  GERMAN_LESSONS,
  GERMAN_ZERO_LESSONS,
  GERMAN_EXTRA_STEPS_BY_LESSON,
);

export const LANGUAGE_TRACKS: Record<LanguageCode, LanguageTrackInfo> = {
  en: {
    code: 'en',
    name: 'Inglês',
    nativeName: 'English',
    speechLang: 'en-US',
    tagline: 'Do zero absoluto à fluência natural (A1 → C1), passo a passo com muitas questões e áudio.',
    specialChars: [],
    levels: ENGLISH_LEVELS,
    lessons: ENRICHED_ENGLISH_LESSONS,
  },
  de: {
    code: 'de',
    name: 'Alemão',
    nativeName: 'Deutsch',
    speechLang: 'de-DE',
    tagline: 'Do zero absoluto (sons e artigos der/die/das) até fluência real (A1 → C1) com bastante prática.',
    specialChars: ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'],
    levels: GERMAN_LEVELS,
    lessons: ENRICHED_GERMAN_LESSONS,
  },
};

export const LANGUAGE_TRACK_LIST: LanguageTrackInfo[] = [
  LANGUAGE_TRACKS.en,
  LANGUAGE_TRACKS.de,
];
