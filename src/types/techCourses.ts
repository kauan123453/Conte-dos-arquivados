import type { GradingMode } from './languages';

export type TechCourseCategory =
  | 'Programação & Sistemas'
  | 'Produtividade & Office'
  | 'Negócios & Digital';

export type TechLevel = 'Nível 0' | 'Iniciante' | 'Intermediário' | 'Pro';

export type TechIconKey =
  | 'layers'
  | 'terminal'
  | 'spreadsheet'
  | 'bot'
  | 'workflow'
  | 'globe'
  | 'palette'
  | 'mappin';

export interface GuideWalkthroughStep {
  title: string;
  detail: string;
}

export interface TechGuideStep {
  id: string;
  type: 'guide';
  badge?: string;
  title: string;
  summary: string;
  walkthrough: GuideWalkthroughStep[];
  snippet?: {
    label: string;
    content: string;
  };
  tip?: string;
}

export interface TechChoiceStep {
  id: string;
  type: 'choice';
  prompt: string;
  contextHint?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TechFillStep {
  id: string;
  type: 'fill';
  prompt: string;
  sentenceBefore: string;
  sentenceAfter: string;
  hint: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TechOrderStep {
  id: string;
  type: 'order';
  prompt: string;
  items: string[];
  correctOrder: string[];
  explanation: string;
}

export interface TechTypeStep {
  id: string;
  type: 'type';
  prompt: string;
  scenario: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  hint?: string;
  explanation: string;
}

export interface TechLabStep {
  id: string;
  type: 'lab';
  labId: string;
  badge?: string;
  prompt?: string;
}

export interface TechOfficeLabStep {
  id: string;
  type: 'office-lab';
  officeMode: 'excel-formulas' | 'excel-dashboard' | 'word-styles' | 'ppt-slides';
  badge?: string;
}

export type TechStep =
  | TechGuideStep
  | TechChoiceStep
  | TechFillStep
  | TechOrderStep
  | TechTypeStep
  | TechLabStep
  | TechOfficeLabStep;

export interface TechLesson {
  id: string;
  level: TechLevel;
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  xpReward: number;
  steps: TechStep[];
}

export interface TechCourse {
  id: string;
  category: TechCourseCategory;
  title: string;
  shortTitle: string;
  tagline: string;
  accent: 'blue' | 'green';
  iconKey: TechIconKey;
  isPrivate?: boolean;
  lessons: TechLesson[];
}

export interface TechProgressState {
  xp: number;
  streak: number;
  lastStudyDate: string | null;
  completedLessonIds: string[];
  lessonBestScore: Record<string, number>;
  gradingMode: GradingMode;
}
