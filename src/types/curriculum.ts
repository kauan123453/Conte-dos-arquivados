export type GradeId =
  | 'ef-6'
  | 'ef-7'
  | 'ef-8'
  | 'ef-9'
  | 'em-1'
  | 'em-2'
  | 'em-3';

export type StageId = 'ef' | 'em';

export type SubjectId =
  | 'historia'
  | 'geografia'
  | 'portugues'
  | 'matematica'
  | 'ciencias'
  | 'ingles'
  | 'arte'
  | 'educacao_fisica'
  | 'fisica'
  | 'quimica'
  | 'biologia'
  | 'filosofia'
  | 'sociologia';

export type StudyStatus =
  | 'nao_iniciado'
  | 'em_estudo'
  | 'revisando'
  | 'concluido';

export interface GradeLevel {
  id: GradeId;
  shortLabel: string;
  label: string;
  stage: StageId;
  stageLabel: string;
  description: string;
  subjects: SubjectId[];
}

export interface SubjectColorTheme {
  hex: string;
  softHex: string;
  textClass: string;
  bgClass: string;
  softBgClass: string;
  borderClass: string;
  barClass: string;
  hoverBorderClass: string;
}

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  shortName: string;
  area: string;
  description: string;
  plateImage?: string;
  color: SubjectColorTheme;
}

export interface StudentProfile {
  displayName: string;
  age?: number | null;
  schoolName?: string;
  studyGoal?: string;
  preferredGradeId?: GradeId;
  termsVersion?: string;
  termsAcceptedAt?: string;
  guardianConsent?: boolean;
}

export interface TopicAct {
  id: string;
  label: string;
  period?: string;
  title: string;
  subtitle?: string;
  paragraphs: string[];
  keyPoint: string;
  keyFiguresOrConcepts?: string[];
}

export interface GlossaryItem {
  term: string;
  definition: string;
}

export interface ReviewQuestion {
  question: string;
  answer: string;
}

export interface Topic {
  id: string;
  gradeId: GradeId;
  subjectId: SubjectId;
  title: string;
  bnccCodes: string[];
  estimatedMinutes: number;
  featured?: boolean;
  bannerImage?: string;
  bannerCaption?: string;
  summary: string;
  context: string;
  acts: TopicAct[];
  glossary: GlossaryItem[];
  consequences: string[];
  reviewQuestions: ReviewQuestion[];
  isCustom?: boolean;
}

export interface TopicProgressRecord {
  ownerId: string;
  topicId: string;
  gradeId: GradeId;
  subjectId: SubjectId;
  status: StudyStatus;
  isFavorite: boolean;
  completedActs: string[];
  note: string;
  updatedAtMs: number;
}

export interface CustomActInput {
  id: string;
  label: string;
  period?: string;
  title: string;
  content: string;
  keyPoint?: string;
}

export interface CustomTopicRecord {
  id: string;
  ownerId: string;
  title: string;
  gradeId: GradeId;
  subjectId: SubjectId;
  bnccCode: string;
  summary: string;
  acts: CustomActInput[];
  status: StudyStatus;
  isFavorite: boolean;
  note: string;
  updatedAtMs: number;
}

export interface TutorVoiceFeedback {
  transcript?: string;
  pronunciationScore?: number | null;
  pronunciationFeedback?: string;
  grammarTip?: string;
  correctedPhrase?: string;
  replyLang?: 'pt' | 'en' | 'de';
  voiceUsed?: boolean;
}

export interface TutorChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  createdAtMs: number;
  voiceFeedback?: TutorVoiceFeedback;
}

export interface TutorChatThread {
  id: string;
  ownerId: string;
  title: string;
  topicId?: string;
  topicTitle?: string;
  messages: TutorChatMessage[];
  updatedAtMs: number;
}

export const STATUS_LABELS: Record<StudyStatus, string> = {
  nao_iniciado: 'Não iniciado',
  em_estudo: 'Em estudo',
  revisando: 'Revisando',
  concluido: 'Concluído',
};
