import type { LanguageCode, LanguageTrackInfo } from '../types/languages';
import { GERMAN_LESSONS, GERMAN_LEVELS } from './languages-de';
import { ENGLISH_LESSONS, ENGLISH_LEVELS } from './languages-en';

export const LANGUAGE_TRACKS: Record<LanguageCode, LanguageTrackInfo> = {
  en: {
    code: 'en',
    name: 'Inglês',
    nativeName: 'English',
    speechLang: 'en-US',
    tagline: 'Do primeiro "Hello" à fluência natural (A1 → C1) com exercícios interativos.',
    specialChars: [],
    levels: ENGLISH_LEVELS,
    lessons: ENGLISH_LESSONS,
  },
  de: {
    code: 'de',
    name: 'Alemão',
    nativeName: 'Deutsch',
    speechLang: 'de-DE',
    tagline: 'De "Hallo" e der/die/das até Konjunktiv e expressões fluentes (A1 → C1).',
    specialChars: ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'],
    levels: GERMAN_LEVELS,
    lessons: GERMAN_LESSONS,
  },
};

export const LANGUAGE_TRACK_LIST: LanguageTrackInfo[] = [
  LANGUAGE_TRACKS.en,
  LANGUAGE_TRACKS.de,
];
