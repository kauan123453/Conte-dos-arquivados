import { GEOGRAFIA_TOPICS } from './topics/geografia';
import { HISTORIA_TOPICS } from './topics/historia';
import { LINGUAGENS_HUMANAS_TOPICS } from './topics/linguagens_humanas';
import { MATEMATICA_TOPICS } from './topics/matematica';
import { NATUREZA_TOPICS } from './topics/natureza';
import type {
  CustomTopicRecord,
  GradeId,
  SubjectId,
  Topic,
} from '../types/curriculum';

export const ALL_BUILTIN_TOPICS: Topic[] = [
  ...HISTORIA_TOPICS,
  ...GEOGRAFIA_TOPICS,
  ...NATUREZA_TOPICS,
  ...MATEMATICA_TOPICS,
  ...LINGUAGENS_HUMANAS_TOPICS,
];

export function customRecordToTopic(record: CustomTopicRecord): Topic {
  return {
    id: record.id,
    gradeId: record.gradeId,
    subjectId: record.subjectId,
    title: record.title,
    bnccCodes: record.bnccCode
      ? record.bnccCode
          .split(/[,\s]+/)
          .map((c) => c.trim())
          .filter(Boolean)
      : [],
    estimatedMinutes: Math.max(10, record.acts.length * 10 || 15),
    summary: record.summary || 'Conteúdo arquivado manualmente no seu caderno BNCC.',
    context:
      'Registro personalizado salvo na sua biblioteca de estudos. Você pode editar os atos, atualizar o status ou complementar suas anotações a qualquer momento.',
    acts: record.acts.map((act, idx) => ({
      id: act.id || `${record.id}-ato-${idx + 1}`,
      label: act.label || `Ato ${idx + 1}`,
      period: act.period,
      title: act.title || `Etapa ${idx + 1}`,
      paragraphs: act.content
        .split(/\n{2,}|\n/)
        .map((p) => p.trim())
        .filter(Boolean),
      keyPoint:
        act.keyPoint ||
        'Ponto de atenção personalizado adicionado ao seu arquivo de estudos.',
    })),
    glossary: [],
    consequences: [],
    reviewQuestions: [],
    isCustom: true,
  };
}

export function getAllTopics(customRecords: CustomTopicRecord[]): Topic[] {
  return [...customRecords.map(customRecordToTopic), ...ALL_BUILTIN_TOPICS];
}

export function getTopicsForGrade(
  topics: Topic[],
  gradeId: GradeId,
): Topic[] {
  return topics.filter((t) => t.gradeId === gradeId);
}

export function getTopicsForGradeAndSubject(
  topics: Topic[],
  gradeId: GradeId,
  subjectId: SubjectId,
): Topic[] {
  return topics
    .filter((t) => t.gradeId === gradeId && t.subjectId === subjectId)
    .sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      if (a.isCustom && !b.isCustom) return -1;
      if (!a.isCustom && b.isCustom) return 1;
      return 0;
    });
}

export function searchTopics(
  topics: Topic[],
  queryText: string,
  notesMap: Record<string, string>,
  gradeFilter?: GradeId | 'all',
  subjectFilter?: SubjectId | 'all',
): Topic[] {
  const q = queryText.trim().toLowerCase();
  return topics.filter((topic) => {
    if (gradeFilter && gradeFilter !== 'all' && topic.gradeId !== gradeFilter) {
      return false;
    }
    if (
      subjectFilter &&
      subjectFilter !== 'all' &&
      topic.subjectId !== subjectFilter
    ) {
      return false;
    }
    if (!q) return true;

    const note = (notesMap[topic.id] || '').toLowerCase();
    const inTitle = topic.title.toLowerCase().includes(q);
    const inSummary = topic.summary.toLowerCase().includes(q);
    const inCodes = topic.bnccCodes.some((c) => c.toLowerCase().includes(q));
    const inActs = topic.acts.some(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.label.toLowerCase().includes(q) ||
        a.keyPoint.toLowerCase().includes(q) ||
        a.paragraphs.some((p) => p.toLowerCase().includes(q)),
    );
    const inGlossary = topic.glossary.some(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        g.definition.toLowerCase().includes(q),
    );
    return inTitle || inSummary || inCodes || inActs || inGlossary || note.includes(q);
  });
}
