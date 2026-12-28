import { ArrowLeft, ArrowRight, Bookmark, Plus } from 'lucide-react';
import { getTopicsForGradeAndSubject } from '../data';
import { getGradeById, GRADES, SUBJECTS } from '../data/structure';
import {
  STATUS_LABELS,
  type GradeId,
  type SubjectId,
  type Topic,
  type TopicProgressRecord,
} from '../types/curriculum';

interface GradeViewProps {
  gradeId: GradeId;
  selectedSubjectId: SubjectId;
  topics: Topic[];
  progressMap: Record<string, TopicProgressRecord>;
  onChangeGrade: (gradeId: GradeId) => void;
  onChangeSubject: (subjectId: SubjectId) => void;
  onOpenTopic: (topic: Topic, actId?: string) => void;
  onBackHome: () => void;
  onCreateCustom: (gradeId: GradeId, subjectId: SubjectId) => void;
}

export function GradeView({
  gradeId,
  selectedSubjectId,
  topics,
  progressMap,
  onChangeGrade,
  onChangeSubject,
  onOpenTopic,
  onBackHome,
  onCreateCustom,
}: GradeViewProps) {
  const grade = getGradeById(gradeId) || GRADES[0];
  const activeSubjectId = grade.subjects.includes(selectedSubjectId)
    ? selectedSubjectId
    : grade.subjects[0];
  const activeSubject = SUBJECTS[activeSubjectId];
  const subjectTopics = getTopicsForGradeAndSubject(
    topics,
    grade.id,
    activeSubjectId,
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8">
      {/* Top Breadcrumb + Grade Quick Switcher */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Todos os anos
          </button>

          <button
            type="button"
            onClick={() => onCreateCustom(grade.id, activeSubjectId)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            Arquivar conteúdo
          </button>
        </div>

        {/* Grade Segmented Switcher — single line horizontal scroll on mobile */}
        <div className="overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800">
            {GRADES.map((g) => {
              const isActive = g.id === grade.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => onChangeGrade(g.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {g.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        <header className="space-y-2 pt-2">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {grade.stageLabel}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            {grade.label}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-[68ch]">
            {grade.description}
          </p>
        </header>
      </div>

      {/* Main Split: Subjects List + Subject Contents */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Subjects column */}
        <aside className="lg:col-span-3 space-y-2">
          <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-2 pb-1">
            Matérias da BNCC
          </h2>
          <div className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
            {grade.subjects.map((subId) => {
              const info = SUBJECTS[subId];
              const isActive = subId === activeSubjectId;
              const count = getTopicsForGradeAndSubject(
                topics,
                grade.id,
                subId,
              ).length;
              return (
                <button
                  key={subId}
                  type="button"
                  onClick={() => onChangeSubject(subId)}
                  className={`flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm rounded-lg transition-all whitespace-nowrap shrink-0 text-left ${
                    isActive
                      ? `${info.color.bgClass} font-medium shadow-sm`
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800/80'
                  }`}
                >
                  <span>{info.name}</span>
                  <span
                    className={`text-xs tabular-nums ${
                      isActive
                        ? 'text-white/85'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Topics column */}
        <section className="lg:col-span-9 space-y-6 animate-view-enter">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-4 space-y-1">
            <p className={`text-xs font-medium ${activeSubject.color.textClass}`}>
              {activeSubject.area} · {subjectTopics.length}{' '}
              {subjectTopics.length === 1 ? 'conteúdo' : 'conteúdos'}
            </p>
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-50">
              {activeSubject.name}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {activeSubject.description}
            </p>
          </div>

          {subjectTopics.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center space-y-4">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Ainda não há conteúdos cadastrados para esta matéria neste ano
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                Você pode arquivar suas próprias aulas, resumos e capítulos divididos por atos diretamente aqui.
              </p>
              <button
                type="button"
                onClick={() => onCreateCustom(grade.id, activeSubjectId)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-lg bg-blue-700 text-white hover:bg-blue-800 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Arquivar primeiro conteúdo
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {subjectTopics.map((topic) => {
                const record = progressMap[topic.id];
                const status = record?.status ?? 'nao_iniciado';
                const completedActs = record?.completedActs ?? [];
                const isFav = record?.isFavorite ?? false;

                return (
                  <article
                    key={topic.id}
                    className={`bg-white dark:bg-slate-900 rounded-xl p-6 space-y-5 border transition-colors ${
                      topic.featured
                        ? 'border-blue-300 dark:border-blue-800'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          {topic.featured && (
                            <>
                              <span className="font-semibold text-blue-700 dark:text-blue-400">
                                Destaque BNCC
                              </span>
                              <span aria-hidden="true">·</span>
                            </>
                          )}
                          {topic.isCustom && (
                            <>
                              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                                Meu arquivo
                              </span>
                              <span aria-hidden="true">·</span>
                            </>
                          )}
                          {topic.bnccCodes.length > 0 && (
                            <>
                              <span className="font-mono">
                                {topic.bnccCodes.join(' / ')}
                              </span>
                              <span aria-hidden="true">·</span>
                            </>
                          )}
                          <span className="tabular-nums">
                            {topic.acts.length}{' '}
                            {topic.acts.length === 1 ? 'ato' : 'atos'}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {topic.estimatedMinutes} min
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-50">
                          <button
                            type="button"
                            onClick={() => onOpenTopic(topic)}
                            className="text-left hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                          >
                            {topic.title}
                          </button>
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 text-xs text-slate-500 dark:text-slate-400">
                        {isFav && (
                          <Bookmark className="w-3.5 h-3.5 text-amber-600 fill-current" />
                        )}
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          {STATUS_LABELS[status]}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-[68ch]">
                      {topic.summary}
                    </p>

                    {/* Acts preview list */}
                    {topic.acts.length > 0 && (
                      <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-2">
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          Etapas incluídas neste capítulo
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                          {topic.acts.map((act) => {
                            const done = completedActs.includes(act.id);
                            return (
                              <button
                                key={act.id}
                                type="button"
                                onClick={() => onOpenTopic(topic, act.id)}
                                className="text-left py-1 text-sm text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 transition-colors flex items-baseline gap-2.5 min-w-0"
                              >
                                <span className="font-mono text-xs text-blue-700 dark:text-blue-400 shrink-0">
                                  {act.label}
                                </span>
                                <span className="truncate">{act.title}</span>
                                {done && (
                                  <span className="text-[11px] text-emerald-700 dark:text-emerald-400 shrink-0 ml-auto">
                                    OK
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="pt-2 flex items-center justify-between gap-4">
                      <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        {record?.note?.trim()
                          ? 'Possui anotação pessoal'
                          : 'Sem anotações ainda'}
                      </span>

                      <button
                        type="button"
                        onClick={() => onOpenTopic(topic)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
                      >
                        Estudar capítulo
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
