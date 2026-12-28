import type { StudyStatus } from '../types/curriculum';

// Synchronized verbatim with firebase-blueprint.json and firestore.rules
export const VALIDATION_LIMITS = {
  ID_MAX: 128,
  ID_PATTERN: /^[a-zA-Z0-9_\-]+$/,
  DISPLAY_NAME_MIN: 1,
  DISPLAY_NAME_MAX: 100,
  GRADE_ID_MAX: 24,
  SUBJECT_ID_MAX: 40,
  NOTE_MAX: 12000,
  COMPLETED_ACTS_MAX: 30,
  CUSTOM_TITLE_MIN: 2,
  CUSTOM_TITLE_MAX: 140,
  CUSTOM_BNCC_MAX: 64,
  CUSTOM_SUMMARY_MAX: 2000,
  CUSTOM_ACTS_MAX: 20,
  CUSTOM_ACT_ID_MAX: 80,
  CUSTOM_ACT_LABEL_MAX: 60,
  CUSTOM_ACT_TITLE_MAX: 160,
  CUSTOM_ACT_CONTENT_MAX: 8000,
  CUSTOM_ACT_PERIOD_MAX: 80,
  CUSTOM_ACT_KEYPOINT_MAX: 1000,
  AGE_MIN: 5,
  AGE_MAX: 120,
  SCHOOL_NAME_MAX: 100,
  STUDY_GOAL_MAX: 240,
  TERMS_VERSION_MAX: 32,
  TERMS_ACCEPTED_AT_MAX: 40,
  TUTOR_CHAT_TITLE_MIN: 1,
  TUTOR_CHAT_TITLE_MAX: 100,
  TUTOR_CHAT_TOPIC_TITLE_MAX: 140,
  TUTOR_CHAT_MESSAGES_MAX: 60,
  TUTOR_CHAT_MSG_ID_MAX: 80,
  TUTOR_CHAT_MSG_TEXT_MAX: 12000,
} as const;

export const ALLOWED_STATUSES: readonly StudyStatus[] = [
  'nao_iniciado',
  'em_estudo',
  'revisando',
  'concluido',
];

export function isValidId(value: string): boolean {
  return (
    typeof value === 'string' &&
    value.length >= 1 &&
    value.length <= VALIDATION_LIMITS.ID_MAX &&
    VALIDATION_LIMITS.ID_PATTERN.test(value)
  );
}

export function clampString(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

export function sanitizeNote(note: string): string {
  return note.slice(0, VALIDATION_LIMITS.NOTE_MAX);
}

export function sanitizeDisplayName(name: string | null | undefined): string {
  const cleaned = (name || 'Estudante').trim();
  if (!cleaned) return 'Estudante';
  return cleaned.slice(0, VALIDATION_LIMITS.DISPLAY_NAME_MAX);
}

export function sanitizeCompletedActs(acts: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const act of acts) {
    if (
      typeof act === 'string' &&
      act.length >= 1 &&
      act.length <= VALIDATION_LIMITS.ID_MAX &&
      !seen.has(act)
    ) {
      seen.add(act);
      result.push(act);
      if (result.length >= VALIDATION_LIMITS.COMPLETED_ACTS_MAX) break;
    }
  }
  return result;
}
