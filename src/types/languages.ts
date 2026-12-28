export type LanguageCode = 'en' | 'de';
export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export interface ExplainExample {
  target: string;
  pronunciation?: string;
  translation: string;
}

export interface ExplainStep {
  id: string;
  type: 'explain';
  badge?: string;
  title: string;
  body: string;
  examples: ExplainExample[];
  tip?: string;
}

export interface ChoiceStep {
  id: string;
  type: 'choice';
  prompt: string;
  audioText?: string;
  contextHint?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ArrangeStep {
  id: string;
  type: 'arrange';
  prompt: string;
  sourceSentence: string;
  audioText?: string;
  direction: 'to_target' | 'to_pt';
  wordBank: string[];
  correctSequence: string[];
  explanation: string;
}

export interface FillStep {
  id: string;
  type: 'fill';
  prompt: string;
  sentenceBefore: string;
  sentenceAfter: string;
  translationHint: string;
  audioText?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TypeStep {
  id: string;
  type: 'type';
  prompt: string;
  sourceSentence: string;
  audioText?: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  hint?: string;
  explanation: string;
}

export type LessonStep =
  | ExplainStep
  | ChoiceStep
  | ArrangeStep
  | FillStep
  | TypeStep;

export interface LanguageLesson {
  id: string;
  language: LanguageCode;
  level: CefrLevel;
  order: number;
  title: string;
  subtitle: string;
  xpReward: number;
  estimatedMinutes: number;
  steps: LessonStep[];
}

export interface LanguageLevelInfo {
  level: CefrLevel;
  label: string;
  description: string;
  accentClass: string;
  barClass: string;
}

export interface LanguageTrackInfo {
  code: LanguageCode;
  name: string;
  nativeName: string;
  speechLang: string;
  tagline: string;
  specialChars: string[];
  levels: LanguageLevelInfo[];
  lessons: LanguageLesson[];
}

export type GradingMode = 'flexible' | 'strict';

export interface LanguageProgressState {
  xp: number;
  streak: number;
  lastStudyDate: string | null;
  hearts: number;
  completedLessonIds: string[];
  lessonBestScore: Record<string, number>;
  gradingMode?: GradingMode;
}
