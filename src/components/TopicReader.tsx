import { Fragment, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Bot,
  Check,
  ChevronDown,
  ChevronUp,
  Pencil,
  Printer,
  Trash2,
} from 'lucide-react';
import { MindMap } from './MindMap';
import { getGradeById, SUBJECTS } from '../data/structure';
import { VALIDATION_LIMITS } from '../lib/validation';
import {
  STATUS_LABELS,
  type StudyStatus,
  type Topic,
  type TopicProgressRecord,
} from '../types/curriculum';

interface TopicReaderProps {
  topic: Topic;
  progress: TopicProgressRecord | undefined;
  initialActId?: string;
  isCloudUser: boolean;
  onBack: () => void;
  onUpdateStatus: (topic: Topic, status: StudyStatus) => void;
  onToggleFavorite: (topic: Topic) => void;
  onToggleActCompleted: (topic: Topic, actId: string) => void;
  onSaveNote: (topic: Topic, note: string) => Promise<void>;
  onAskAi: (topic: Topic) => void;
  onEditCustom?: (topicId: string) => void;
  onDeleteCustom?: (topicId: string) => void;
}

const STATUS_OPTIONS: StudyStatus[] = [
  'nao_iniciado',
  'em_estudo',
  'revisando',
  'concluido',
];

function renderFormattedText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong
          key={idx}
          className="font-semibold text-slate-900 dark:text-slate-50"
        >
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

export function TopicReader({
  topic,
  progress,
  initialActId,
  isCloudUser,
  onBack,
  onUpdateStatus,
  onToggleFavorite,
  onToggleActCompleted,
  onSaveNote,
  onAskAi,
  onEditCustom,
  onDeleteCustom,
}: TopicReaderProps) {
  const grade = getGradeById(topic.gradeId);
  const subject = SUBJECTS[topic.subjectId];
  const currentStatus: StudyStatus = progress?.status ?? 'nao_iniciado';
  const isFavorite = progress?.isFavorite ?? false;
  const completedActs = progress?.completedActs ?? [];

  const [noteDraft, setNoteDraft] = useState(progress?.note ?? '');
  const [noteSavedState, setNoteSavedState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [openQuestions, setOpenQuestions] = useState<Record<number, boolean>>({});
  const [imgFailed, setImgFailed] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const lastTopicIdRef = useRef(topic.id);

  useEffect(() => {
    if (lastTopicIdRef.current !== topic.id) {
      lastTopicIdRef.current = topic.id;
      setNoteDraft(progress?.note ?? '');
      setNoteSavedState('idle');
      setOpenQuestions({});
      setImgFailed(false);
      setConfirmDelete(false);
    } else if (progress?.note !== undefined && noteSavedState === 'idle') {
      setNoteDraft(progress.note);
    }
  }, [topic.id, progress?.note, noteSavedState]);

  useEffect(() => {
    if (!initialActId) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`act-${initialActId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [initialActId, topic.id]);

  const handleSaveNoteClick = async () => {
    setNoteSavedState('saving');
    try {
      await onSaveNote(topic, noteDraft);
      setNoteSavedState('saved');
      window.setTimeout(() => setNoteSavedState('idle'), 2000);
    } catch {
      setNoteSavedState('idle');
    }
  };

  const scrollToAct = (actId: string) => {
    const el = document.getElementById(`act-${actId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const completedCount = topic.acts.filter((a) =>
    completedActs.includes(a.id),
  ).length;
  const pct =
    topic.acts.length > 0
      ? Math.round((completedCount / topic.acts.length) * 100)
      : 0;

  return (
    <article className="animate-view-enter max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-10">
      {/* Breadcrumb & Back */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar para {grade?.shortLabel} · {subject?.name}
        </button>

        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <button
            type="button"
            onClick={() => onAskAi(topic)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-gradient-to-r from-blue-700 to-indigo-600 text-white hover:from-blue-800 hover:to-indigo-700 transition-all shadow-sm whitespace-nowrap shrink-0"
          >
            <Bot className="w-3.5 h-3.5" />
            Perguntar à IA
          </button>
          <button
            type="button"
            onClick={() => onToggleFavorite(topic)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              isFavorite
                ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300'
                : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current' : ''}`} />
            {isFavorite ? 'Favorito' : 'Favoritar'}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            Imprimir
          </button>

          {topic.isCustom && onEditCustom && (
            <button
              type="button"
              onClick={() => onEditCustom(topic.id)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Pencil className="w-3.5 h-3.5" />
              Editar
            </button>
          )}

          {topic.isCustom && onDeleteCustom && !confirmDelete && (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              aria-label="Excluir conteúdo personalizado"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-red-600 hover:border-red-300 dark:hover:border-red-800 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}

          {confirmDelete && onDeleteCustom && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onDeleteCustom(topic.id)}
                className="px-3 py-2 text-xs font-medium rounded-lg bg-red-600 text-white hover:bg-red-700 whitespace-nowrap"
              >
                Confirmar exclusão
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="px-2.5 py-2 text-xs font-medium text-slate-600 dark:text-slate-400"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
          <span>{grade?.label}</span>
          <span aria-hidden="true">·</span>
          <span>{subject?.name}</span>
          {topic.bnccCodes.length > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{topic.bnccCodes.join(' / ')}</span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{topic.estimatedMinutes} min de estudo</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.15] text-slate-900 dark:text-slate-50">
          {topic.title}
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-[68ch]">
          {topic.summary}
        </p>

        {/* Status Selector */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6 print:hidden">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-lg w-fit border border-slate-200/80 dark:border-slate-800">
            {STATUS_OPTIONS.map((statusKey) => {
              const active = currentStatus === statusKey;
              return (
                <button
                  key={statusKey}
                  type="button"
                  onClick={() => onUpdateStatus(topic, statusKey)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {STATUS_LABELS[statusKey]}
                </button>
              );
            })}
          </div>

          {topic.acts.length > 0 && (
            <div className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-3 tabular-nums">
              <span>
                {completedCount} de {topic.acts.length} atos estudados ({pct}%)
              </span>
              <div className="w-24 h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-transform origin-left duration-300 ${subject.color.barClass}`}
                  style={{ transform: `scaleX(${pct / 100})` }}
                />
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Banner Plate Illustration */}
      {topic.bannerImage && !imgFailed && (
        <figure className="space-y-2.5">
          <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-800 border border-slate-200 dark:border-slate-800">
            <img
              src={topic.bannerImage}
              alt={topic.bannerCaption || topic.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          </div>
          {topic.bannerCaption && (
            <figcaption className="text-xs text-slate-500 dark:text-slate-400">
              {topic.bannerCaption}
            </figcaption>
          )}
        </figure>
      )}

      {/* Context */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Por que este conteúdo importa
        </h2>
        <p className="text-[15px] sm:text-base text-slate-700 dark:text-slate-300 leading-[1.75] max-w-[70ch]">
          {topic.context}
        </p>
      </section>

      {/* Interactive Mind Map */}
      <MindMap
        topic={topic}
        completedActs={completedActs}
        onJumpToAct={scrollToAct}
      />

      {/* Act Index */}
      {topic.acts.length > 1 && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Roteiro por atos e etapas
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {topic.acts.length} partes
            </span>
          </div>

          <ol className="divide-y divide-slate-100 dark:divide-slate-800">
            {topic.acts.map((act) => {
              const done = completedActs.includes(act.id);
              return (
                <li key={act.id}>
                  <button
                    type="button"
                    onClick={() => scrollToAct(act.id)}
                    className="w-full py-3 flex items-center justify-between gap-4 text-left hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                  >
                    <div className="min-w-0 flex items-baseline gap-3">
                      <span className="text-xs font-mono font-medium text-blue-700 dark:text-blue-400 shrink-0 w-20">
                        {act.label}
                      </span>
                      <div className="min-w-0">
                        <span className="text-sm font-medium text-slate-900 dark:text-slate-100 block">
                          {act.title}
                        </span>
                        {act.period && (
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            {act.period}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="text-xs font-medium shrink-0 text-slate-500 dark:text-slate-400">
                      {done ? 'Estudado' : 'Ir'}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {/* Detailed Acts */}
      <section className="space-y-10">
        {topic.acts.map((act) => {
          const done = completedActs.includes(act.id);
          return (
            <div
              key={act.id}
              id={`act-${act.id}`}
              className="scroll-mt-24 pt-8 border-t border-slate-200 dark:border-slate-800 first:border-t-0 first:pt-0 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-blue-700 dark:text-blue-400 font-medium">
                    <span className="font-mono">{act.label}</span>
                    {act.period && (
                      <>
                        <span aria-hidden="true" className="text-slate-400">
                          ·
                        </span>
                        <span className="text-slate-500 dark:text-slate-400 font-normal">
                          {act.period}
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="text-2xl sm:text-[1.65rem] font-semibold tracking-tight leading-snug text-slate-900 dark:text-slate-50">
                    {act.title}
                  </h3>
                  {act.subtitle && (
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {act.subtitle}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onToggleActCompleted(topic, act.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 self-start print:hidden ${
                    done
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                      : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  {done ? 'Ato estudado' : 'Marcar como estudado'}
                </button>
              </div>

              <div className="space-y-4">
                {act.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] sm:text-base text-slate-700 dark:text-slate-300 leading-[1.8] max-w-[70ch]"
                  >
                    {renderFormattedText(paragraph)}
                  </p>
                ))}
              </div>

              {/* Key point box — clean all-around hairline border with subject tint */}
              <div className={`${subject.color.softBgClass} border ${subject.color.borderClass} rounded-xl p-4 sm:p-5 space-y-1.5`}>
                <p className={`text-xs font-semibold ${subject.color.textClass}`}>
                  Ponto-chave para fixação e provas
                </p>
                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  {renderFormattedText(act.keyPoint)}
                </p>
              </div>

              {act.keyFiguresOrConcepts && act.keyFiguresOrConcepts.length > 0 && (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    Conceitos e nomes centrais:{' '}
                  </span>
                  {act.keyFiguresOrConcepts.join(' · ')}
                </p>
              )}
            </div>
          );
        })}
      </section>

      {/* Glossary */}
      {topic.glossary.length > 0 && (
        <section className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-5">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
            Glossário essencial
          </h2>
          <dl className="divide-y divide-slate-200 dark:divide-slate-800">
            {topic.glossary.map((item) => (
              <div
                key={item.term}
                className="py-4 grid grid-cols-1 sm:grid-cols-4 gap-1.5 sm:gap-6"
              >
                <dt className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {item.term}
                </dt>
                <dd className="sm:col-span-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.definition}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Consequences & Legacy */}
      {topic.consequences.length > 0 && (
        <section className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-4">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
            Consequências e legado
          </h2>
          <ul className="space-y-3 text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed max-w-[70ch]">
            {topic.consequences.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="font-mono text-xs text-slate-400 mt-1 shrink-0 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Interactive Self-Check Review Questions */}
      {topic.reviewQuestions.length > 0 && (
        <section className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-4">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
            Questões de revisão rápida
          </h2>
          <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900">
            {topic.reviewQuestions.map((q, idx) => {
              const isOpen = Boolean(openQuestions[idx]);
              return (
                <div key={idx} className="p-5 space-y-3">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenQuestions((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                    className="w-full flex items-start justify-between gap-4 text-left"
                  >
                    <span className="text-sm sm:text-[15px] font-medium text-slate-900 dark:text-slate-100 leading-snug">
                      {idx + 1}. {q.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                      {q.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Personal Study Notes */}
      <section className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-4 print:hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
              Suas anotações pessoais
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {isCloudUser
                ? 'Sincronizado na sua conta para acessar no PC, notebook e celular.'
                : 'Salvo neste navegador. Entre com sua conta Google para sincronizar entre dispositivos.'}
            </p>
          </div>
          <span className="text-xs font-mono text-slate-400 tabular-nums">
            {noteDraft.length}/{VALIDATION_LIMITS.NOTE_MAX}
          </span>
        </div>

        <textarea
          rows={6}
          value={noteDraft}
          onChange={(e) => setNoteDraft(e.target.value)}
          maxLength={VALIDATION_LIMITS.NOTE_MAX}
          placeholder="Escreva seu resumo, dúvidas para levar ao professor, datas importantes ou dicas para prova..."
          className="w-full p-4 text-sm sm:text-[15px] leading-relaxed rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
        />

        <div className="flex items-center justify-end gap-3">
          {noteSavedState === 'saved' && (
            <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              Anotação salva
            </span>
          )}
          <button
            type="button"
            onClick={handleSaveNoteClick}
            disabled={noteSavedState === 'saving'}
            className="px-5 py-2.5 text-sm font-medium rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-60 transition-colors"
          >
            {noteSavedState === 'saving' ? 'Salvando...' : 'Salvar anotação'}
          </button>
        </div>
      </section>
    </article>
  );
}
