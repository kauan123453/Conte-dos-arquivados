import { useState } from 'react';
import { ArrowRight, Flame, Languages, Zap } from 'lucide-react';
import { LANGUAGE_TRACK_LIST } from '../data/languages';
import {
  ACTIVE_SUBJECT_IDS,
  FRENCH_REVOLUTION_IMAGE,
  GRADES,
  HERO_ARCHIVE_IMAGE,
  SUBJECTS,
} from '../data/structure';
import type {
  GradeId,
  SubjectId,
  Topic,
  TopicProgressRecord,
} from '../types/curriculum';
import type { LanguageCode, LanguageProgressState } from '../types/languages';
import enBanner from '../assets/images/languages_en_banner_1798487941028.jpg';
import deBanner from '../assets/images/languages_de_banner_1798487941846.jpg';

const HOME_LANG_BANNERS: Record<LanguageCode, string> = {
  en: enBanner,
  de: deBanner,
};

interface HomeViewProps {
  topics: Topic[];
  progressMap: Record<string, TopicProgressRecord>;
  languageProgress?: LanguageProgressState;
  onSelectGrade: (gradeId: GradeId, subjectId?: SubjectId) => void;
  onOpenTopic: (topic: Topic, actId?: string) => void;
  onOpenLanguages?: (lang: LanguageCode) => void;
  onOpenCourses?: () => void;
}

export function HomeView({
  topics,
  progressMap,
  languageProgress,
  onSelectGrade,
  onOpenTopic,
  onOpenLanguages,
  onOpenCourses,
}: HomeViewProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const [revImgError, setRevImgError] = useState(false);
  const [langImgErr, setLangImgErr] = useState<Partial<Record<LanguageCode, boolean>>>({});

  const efGrades = GRADES.filter((g) => g.stage === 'ef');
  const emGrades = GRADES.filter((g) => g.stage === 'em');

  const totalCompleted = topics.filter(
    (t) => progressMap[t.id]?.status === 'concluido',
  ).length;
  const totalNotes = Object.values(progressMap).filter(
    (r) => r.note && r.note.trim().length > 0,
  ).length;

  const frenchRev = topics.find((t) => t.id === 'ef9-hi-revolucao-francesa');
  const ditaduraTopic = topics.find((t) => t.id === 'ef9-hi-ditadura-redemocratizacao');

  return (
    <div className="animate-view-enter max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-14 sm:space-y-16">
      {/* Hero Split — items-stretch for balanced 2-column geometry */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between gap-6 py-1">
          <div className="space-y-4">
            <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-400">
              Base Nacional Comum Curricular · Brasil
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold tracking-tight leading-[1.12] text-slate-900 dark:text-slate-50">
              Seu arquivo completo de estudos do{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-indigo-600 to-teal-600 dark:from-blue-400 dark:via-indigo-400 dark:to-teal-400">
                6º ano à 3ª série
              </span>{' '}
              do Ensino Médio.
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-[54ch]">
              Selecione qualquer ano escolar e matéria para explorar explicações aprofundadas por atos, mapas mentais interativos, tutor de IA para dúvidas e acompanhamento completo da sua evolução.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectGrade('ef-9', 'historia')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-lg bg-gradient-to-r from-blue-700 to-indigo-600 text-white hover:from-blue-800 hover:to-indigo-700 transition-all shadow-sm hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              Explorar 9º Ano · História
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectGrade('ef-6')}
              className="inline-flex items-center px-5 py-3 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              Começar pelo 6º Ano
            </button>
            {onOpenLanguages && (
              <button
                type="button"
                onClick={() => onOpenLanguages('en')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700 transition-all shadow-sm hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <Languages className="w-4 h-4" />
                Inglês &amp; Alemão
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-full min-h-[240px] sm:min-h-[300px] rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-sm">
            {!heroImgError ? (
              <img
                src={HERO_ARCHIVE_IMAGE}
                alt="Atlas de estudos aberto sobre mesa com compasso geométrico"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-8 text-center bg-gradient-to-br from-blue-50 via-indigo-50 to-teal-50 dark:from-slate-900 dark:to-slate-800">
                <span className="font-display text-2xl font-semibold text-slate-700 dark:text-slate-200">
                  Atlas BNCC · 6º Ano ao 3º EM
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Full-width 4-column summary strip below hero */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 py-6 border-y border-slate-200 dark:border-slate-800">
        <div className="space-y-1">
          <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-blue-700 dark:text-blue-400 tabular-nums">
            7 anos
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Do 6º EF à 3ª série EM
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-emerald-700 dark:text-emerald-400 tabular-nums">
            {ACTIVE_SUBJECT_IDS.length} matérias
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Com cores por disciplina
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-amber-700 dark:text-amber-400 tabular-nums">
            {topics.length} capítulos
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Atos e mapas mentais
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-indigo-700 dark:text-indigo-400 tabular-nums">
            {totalCompleted} concluídos
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {totalNotes} {totalNotes === 1 ? 'anotação salva' : 'anotações salvas'}
          </p>
        </div>
      </section>

      {/* Grade Selector — Ensino Fundamental */}
      <section id="anos-escolares" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
              Ensino Fundamental · Anos Finais
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Escolha o ano escolar para acessar todas as matérias e conteúdos detalhados.
            </p>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            8 matérias por ano
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {efGrades.map((grade, idx) => {
            const gradeTopics = topics.filter((t) => t.gradeId === grade.id);
            const doneCount = gradeTopics.filter(
              (t) => progressMap[t.id]?.status === 'concluido',
            ).length;
            const pct =
              gradeTopics.length > 0
                ? Math.round((doneCount / gradeTopics.length) * 100)
                : 0;
            const accents = [
              { bar: 'bg-blue-600', text: 'text-blue-700 dark:text-blue-400', hoverText: 'group-hover:text-blue-700 dark:group-hover:text-blue-400', hover: 'hover:border-blue-400 dark:hover:border-blue-600', top: 'from-blue-600 to-sky-500' },
              { bar: 'bg-emerald-600', text: 'text-emerald-700 dark:text-emerald-400', hoverText: 'group-hover:text-emerald-700 dark:group-hover:text-emerald-400', hover: 'hover:border-emerald-400 dark:hover:border-emerald-600', top: 'from-emerald-600 to-teal-500' },
              { bar: 'bg-violet-600', text: 'text-violet-700 dark:text-violet-400', hoverText: 'group-hover:text-violet-700 dark:group-hover:text-violet-400', hover: 'hover:border-violet-400 dark:hover:border-violet-600', top: 'from-violet-600 to-indigo-500' },
              { bar: 'bg-amber-600', text: 'text-amber-700 dark:text-amber-400', hoverText: 'group-hover:text-amber-700 dark:group-hover:text-amber-400', hover: 'hover:border-amber-400 dark:hover:border-amber-600', top: 'from-amber-500 to-orange-500' },
            ];
            const accent = accents[idx % accents.length];
            return (
              <button
                key={grade.id}
                type="button"
                onClick={() => onSelectGrade(grade.id)}
                className={`group text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 ${accent.hover} rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md`}
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${accent.top}`} />
                <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2">
                    <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {grade.subjects.length} matérias · {gradeTopics.length} conteúdos
                    </div>
                    <h3 className={`text-2xl font-semibold text-slate-900 dark:text-slate-50 ${accent.hoverText} transition-colors`}>
                      {grade.shortLabel}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {grade.description}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full ${accent.bar} transition-transform origin-left duration-300`}
                        style={{ transform: `scaleX(${pct / 100})` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                        {doneCount}/{gradeTopics.length} estudados ({pct}%)
                      </span>
                      <span className={`font-medium inline-flex items-center gap-1 ${accent.text}`}>
                        Abrir
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Grade Selector — Ensino Médio */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
              Ensino Médio
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Aprofundamento por área do conhecimento e preparação para o ENEM e vestibulares.
            </p>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            10 disciplinas por série
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {emGrades.map((grade, idx) => {
            const gradeTopics = topics.filter((t) => t.gradeId === grade.id);
            const doneCount = gradeTopics.filter(
              (t) => progressMap[t.id]?.status === 'concluido',
            ).length;
            const pct =
              gradeTopics.length > 0
                ? Math.round((doneCount / gradeTopics.length) * 100)
                : 0;
            const emAccents = [
              { bar: 'bg-indigo-600', text: 'text-indigo-700 dark:text-indigo-400', hoverText: 'group-hover:text-indigo-700 dark:group-hover:text-indigo-400', hover: 'hover:border-indigo-400 dark:hover:border-indigo-600', top: 'from-indigo-600 to-blue-500' },
              { bar: 'bg-teal-600', text: 'text-teal-700 dark:text-teal-400', hoverText: 'group-hover:text-teal-700 dark:group-hover:text-teal-400', hover: 'hover:border-teal-400 dark:hover:border-teal-600', top: 'from-teal-600 to-emerald-500' },
              { bar: 'bg-rose-600', text: 'text-rose-700 dark:text-rose-400', hoverText: 'group-hover:text-rose-700 dark:group-hover:text-rose-400', hover: 'hover:border-rose-400 dark:hover:border-rose-600', top: 'from-rose-600 to-orange-500' },
            ];
            const accent = emAccents[idx % emAccents.length];
            return (
              <button
                key={grade.id}
                type="button"
                onClick={() => onSelectGrade(grade.id)}
                className={`group text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 ${accent.hover} rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md`}
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${accent.top}`} />
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2">
                    <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {grade.subjects.length} disciplinas · {gradeTopics.length} conteúdos
                    </div>
                    <h3 className={`text-2xl font-semibold text-slate-900 dark:text-slate-50 ${accent.hoverText} transition-colors`}>
                      {grade.shortLabel}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {grade.description}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full ${accent.bar} transition-transform origin-left duration-300`}
                        style={{ transform: `scaleX(${pct / 100})` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                        {doneCount}/{gradeTopics.length} estudados ({pct}%)
                      </span>
                      <span className={`font-medium inline-flex items-center gap-1 ${accent.text}`}>
                        Abrir
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Ano Extra — Idiomas (Inglês & Alemão do Básico ao Fluente, estilo Duolingo) */}
      {onOpenLanguages && (
        <section id="ano-extra-idiomas" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1">
                <Languages className="w-4 h-4" />
                Ano Extra · Do Básico ao Fluente (A1 → C1)
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                Idiomas Interativos: Inglês &amp; Alemão
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Explicações curtas com exercícios práticos no meio de cada lição, áudio de pronúncia, montagem de frases, XP e sequência diária.
              </p>
            </div>
            {languageProgress && (languageProgress.xp > 0 || languageProgress.streak > 0) && (
              <div className="inline-flex items-center gap-3 text-xs font-bold shrink-0">
                <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 tabular-nums">
                  <Zap className="w-3.5 h-3.5" /> {languageProgress.xp} XP
                </span>
                <span className="inline-flex items-center gap-1 text-orange-600 dark:text-orange-400 tabular-nums">
                  <Flame className="w-3.5 h-3.5" /> {languageProgress.streak}d
                </span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {LANGUAGE_TRACK_LIST.map((track) => {
              const done = track.lessons.filter((l) =>
                languageProgress?.completedLessonIds.includes(l.id),
              ).length;
              const exerciseTotal = track.lessons.reduce(
                (sum, l) => sum + l.steps.filter((s) => s.type !== 'explain').length,
                0,
              );
              const pct =
                track.lessons.length > 0
                  ? Math.round((done / track.lessons.length) * 100)
                  : 0;
              const isEn = track.code === 'en';
              const topGrad = isEn
                ? 'from-emerald-600 via-teal-700 to-sky-800'
                : 'from-amber-600 via-orange-700 to-stone-800';
              const hoverBorder = isEn
                ? 'hover:border-emerald-400 dark:hover:border-emerald-600'
                : 'hover:border-amber-400 dark:hover:border-amber-600';
              const barColor = isEn ? 'bg-emerald-500' : 'bg-amber-500';
              const textAccent = isEn
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-amber-700 dark:text-amber-400';

              return (
                <button
                  key={track.code}
                  type="button"
                  onClick={() => onOpenLanguages(track.code)}
                  className={`group text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 ${hoverBorder} rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md`}
                >
                  <div className={`relative h-40 sm:h-44 w-full bg-gradient-to-br ${topGrad} overflow-hidden`}>
                    {!langImgErr[track.code] && (
                      <img
                        src={HOME_LANG_BANNERS[track.code]}
                        alt={
                          isEn
                            ? 'Ilustração da trilha de Inglês'
                            : 'Ilustração da trilha de Alemão'
                        }
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setLangImgErr((prev) => ({ ...prev, [track.code]: true }))
                        }
                        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent"
                    />
                    <div className="absolute bottom-3 left-5 right-5 flex items-end justify-between gap-2 text-white">
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-white/85">
                          {track.code.toUpperCase()} · A1 → C1
                        </div>
                        <h3 className="font-display text-2xl font-bold leading-tight">
                          {track.name}{' '}
                          <span className="text-base font-normal text-white/75">
                            · {track.nativeName}
                          </span>
                        </h3>
                      </div>
                    </div>
                  </div>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                        {track.lessons.length} lições · {exerciseTotal} exercícios com áudio
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {track.tagline}
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${barColor} transition-all duration-300`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                          {done}/{track.lessons.length} lições concluídas ({pct}%)
                        </span>
                        <span className={`font-semibold inline-flex items-center gap-1 ${textAccent}`}>
                          {done > 0 ? 'Continuar' : 'Começar'}
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Cursos Práticos do 0 ao Pro (acesso direto no desktop e celular) */}
      {onOpenCourses && (
        <section className="rounded-3xl bg-[#0B0B0D] border border-zinc-800 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#00A3FF]/15 blur-[80px]"
          />
          <div className="relative space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#38BDF8]">
              <span className="w-2 h-2 rounded-full bg-[#10E589]" />
              Cursos Práticos · Do 0 ao Pro
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Aprenda passo a passo com guias e exercícios.
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              8 trilhas interativas do Nível 0 ao Pro: Desenvolvimento de Sistemas, Programação,
              Pacote Office, IA, Automação, Sites, Design/Canva e Marketing Local — com perguntas e
              correção inteligente.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCourses}
            className="relative inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#00A3FF] hover:bg-[#38BDF8] text-[#0B0B0D] font-bold text-sm transition-colors shrink-0 shadow-[0_0_24px_-6px_rgba(0,163,255,0.55)]"
          >
            Abrir cursos
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      )}

      {/* Featured Deep Dive — Revolução Francesa (9º Ano · História) */}
      {frenchRev && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 bg-slate-200 dark:bg-slate-800 min-h-[220px]">
            {!revImgError ? (
              <img
                src={FRENCH_REVOLUTION_IMAGE}
                alt="Gravura histórica da fortaleza da Bastilha em Paris, 1789"
                referrerPolicy="no-referrer"
                onError={() => setRevImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-6 text-slate-500 dark:text-slate-400 text-sm">
                Paris · 14 de julho de 1789
              </div>
            )}
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                9º Ano · História · Capítulo em destaque ·{' '}
                <span className="font-mono">EF08HI04 / EF09HI01</span>
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                {frenchRev.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-[60ch]">
                Explicação aprofundada ato por ato: clique diretamente em qualquer etapa abaixo para abrir o estudo completo.
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {frenchRev.acts.map((act) => (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => onOpenTopic(frenchRev, act.id)}
                    className="text-left py-1.5 border-b border-slate-100 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-500 transition-colors flex items-baseline gap-2.5"
                  >
                    <span className="text-xs font-mono font-medium text-blue-700 dark:text-blue-400 shrink-0">
                      {act.label}
                    </span>
                    <span className="text-sm text-slate-800 dark:text-slate-200 truncate">
                      {act.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onOpenTopic(frenchRev)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors"
              >
                Ler capítulo completo
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      )}
      {/* Featured Deep Dive — Ditadura Civil-Militar, Diretas Já e Constituição de 1988 */}
      {ditaduraTopic && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
          <div className="h-1.5 w-full bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600" />
          <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                9º Ano · História · Guia completo para provas e ENEM ·{' '}
                <span className="font-mono">EF09HI19 / EF09HI23</span>
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                {ditaduraTopic.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-[74ch]">
                Capítulo expandido do golpe de 1964 à Constituição Cidadã de 1988 (Prólogo + 6 Atos completos): clique em qualquer etapa para ir direto ao estudo aprofundado.
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5">
                {ditaduraTopic.acts.map((act) => (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => onOpenTopic(ditaduraTopic, act.id)}
                    className="text-left py-2 border-b border-slate-100 dark:border-slate-800 hover:border-amber-600 dark:hover:border-amber-500 transition-colors flex items-baseline gap-2.5"
                  >
                    <span className="text-xs font-mono font-semibold text-amber-700 dark:text-amber-400 shrink-0">
                      {act.label}
                    </span>
                    <span className="text-sm text-slate-800 dark:text-slate-200 truncate">
                      {act.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenTopic(ditaduraTopic)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-gradient-to-r from-amber-600 to-orange-600 text-white hover:from-amber-700 hover:to-orange-700 transition-all shadow-sm"
              >
                Estudar capítulo completo ({ditaduraTopic.estimatedMinutes} min)
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
