import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  Heart,
  Lightbulb,
  MessageCircle,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { LANGUAGE_TRACKS } from '../data/languages';
import type {
  ArrangeStep,
  LanguageCode,
  LanguageLesson,
  LanguageProgressState,
  LessonStep,
} from '../types/languages';
import {
  MAX_HEARTS,
  loadLanguageProgress,
  normalizeAnswer,
  playFeedbackTone,
  saveLanguageProgress,
  speakText,
  updateStreakForCompletion,
} from '../utils/languageProgress';

interface LanguageCourseViewProps {
  initialLanguage?: LanguageCode;
  onBackHome?: () => void;
  onPracticeWithTutor?: (prompt: string) => void;
  onProgressChange?: (next: LanguageProgressState) => void;
}

type RunnerStatus = 'idle' | 'correct' | 'wrong';

interface WordChip {
  id: string;
  word: string;
}

function buildBankChips(step: ArrangeStep): WordChip[] {
  return step.wordBank.map((word, idx) => ({ id: `${step.id}-w-${idx}`, word }));
}

export function LanguageCourseView({
  initialLanguage = 'en',
  onBackHome,
  onPracticeWithTutor,
  onProgressChange,
}: LanguageCourseViewProps) {
  const [selectedLang, setSelectedLang] = useState<LanguageCode>(initialLanguage);
  const [progress, setProgress] = useState<LanguageProgressState>(() =>
    loadLanguageProgress(),
  );
  const [muted, setMuted] = useState(false);

  // Active lesson runner state
  const [activeLesson, setActiveLesson] = useState<LanguageLesson | null>(null);
  const [queue, setQueue] = useState<LessonStep[]>([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [status, setStatus] = useState<RunnerStatus>('idle');
  const [lessonFinished, setLessonFinished] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [attemptCount, setAttemptCount] = useState(0);
  const [earnedXp, setEarnedXp] = useState(0);
  const [completedStepCount, setCompletedStepCount] = useState(0);
  const [totalOriginalSteps, setTotalOriginalSteps] = useState(0);
  const [outOfHeartsBanner, setOutOfHeartsBanner] = useState(false);

  // Per-step inputs
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [pickedChips, setPickedChips] = useState<WordChip[]>([]);
  const [typedAnswer, setTypedAnswer] = useState('');

  useEffect(() => {
    setSelectedLang(initialLanguage);
  }, [initialLanguage]);

  const updateProgress = (updater: (prev: LanguageProgressState) => LanguageProgressState) => {
    setProgress((prev) => {
      const next = updater(prev);
      saveLanguageProgress(next);
      onProgressChange?.(next);
      return next;
    });
  };

  const track = LANGUAGE_TRACKS[selectedLang];
  const currentStep = queue[stepIdx] ?? null;

  const bankChips = useMemo<WordChip[]>(() => {
    if (!currentStep || currentStep.type !== 'arrange') return [];
    return buildBankChips(currentStep);
  }, [currentStep]);

  const resetInputs = () => {
    setSelectedChoice(null);
    setPickedChips([]);
    setTypedAnswer('');
    setStatus('idle');
  };

  const startLesson = (lesson: LanguageLesson) => {
    setActiveLesson(lesson);
    setQueue([...lesson.steps]);
    setStepIdx(0);
    setLessonFinished(false);
    setCorrectCount(0);
    setAttemptCount(0);
    setEarnedXp(0);
    setCompletedStepCount(0);
    setTotalOriginalSteps(lesson.steps.length);
    setOutOfHeartsBanner(false);
    resetInputs();
    if (progress.hearts <= 0) {
      updateProgress((prev) => ({ ...prev, hearts: MAX_HEARTS }));
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const exitLesson = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setActiveLesson(null);
    setLessonFinished(false);
    setOutOfHeartsBanner(false);
    resetInputs();
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const canCheck = (): boolean => {
    if (!currentStep) return false;
    if (currentStep.type === 'explain') return true;
    if (currentStep.type === 'choice' || currentStep.type === 'fill') {
      return selectedChoice !== null;
    }
    if (currentStep.type === 'arrange') {
      return pickedChips.length > 0;
    }
    if (currentStep.type === 'type') {
      return typedAnswer.trim().length > 0;
    }
    return false;
  };

  const getCorrectDisplay = (step: LessonStep): string => {
    if (step.type === 'choice' || step.type === 'fill') {
      return step.options[step.correctIndex] || '';
    }
    if (step.type === 'arrange') {
      return step.correctSequence.join(' ');
    }
    if (step.type === 'type') {
      return step.displayAnswer;
    }
    return '';
  };

  const handleCheck = () => {
    if (!currentStep || status !== 'idle' || !canCheck()) return;

    if (currentStep.type === 'explain') {
      handleAdvance(true);
      return;
    }

    let isRight = false;
    if (currentStep.type === 'choice' || currentStep.type === 'fill') {
      isRight = selectedChoice === currentStep.correctIndex;
    } else if (currentStep.type === 'arrange') {
      const userSeq = pickedChips.map((c) => c.word);
      isRight =
        userSeq.length === currentStep.correctSequence.length &&
        userSeq.every((w, i) => w === currentStep.correctSequence[i]);
    } else if (currentStep.type === 'type') {
      const normUser = normalizeAnswer(typedAnswer);
      isRight = currentStep.acceptedAnswers.some((ans) => normalizeAnswer(ans) === normUser);
    }

    setAttemptCount((a) => a + 1);

    if (isRight) {
      setStatus('correct');
      setCorrectCount((c) => c + 1);
      setEarnedXp((x) => x + 10);
      playFeedbackTone('correct', muted);
      if (currentStep.audioText) {
        speakText(currentStep.audioText, track.speechLang, 0.95);
      }
    } else {
      setStatus('wrong');
      playFeedbackTone('wrong', muted);
      // Re-queue the missed exercise at the end, Duolingo-style!
      setQueue((prev) => [...prev, { ...currentStep, id: `${currentStep.id}-retry-${prev.length}` }]);
      updateProgress((prev) => {
        const nextHearts = Math.max(0, prev.hearts - 1);
        if (nextHearts === 0) setOutOfHeartsBanner(true);
        return { ...prev, hearts: nextHearts };
      });
    }
  };

  const handleAdvance = (wasExplain = false) => {
    if (!activeLesson) return;

    if (wasExplain || status === 'correct') {
      setCompletedStepCount((c) => Math.min(totalOriginalSteps, c + 1));
    }

    const nextIdx = stepIdx + 1;
    if (nextIdx >= queue.length) {
      const accuracy =
        attemptCount > 0 ? Math.round((correctCount / attemptCount) * 100) : 100;
      const totalXpGain = activeLesson.xpReward + (accuracy === 100 ? 15 : 0);

      updateProgress((prev) => {
        const { streak, lastStudyDate } = updateStreakForCompletion(prev);
        const alreadyDone = prev.completedLessonIds.includes(activeLesson.id);
        const prevBest = prev.lessonBestScore[activeLesson.id] ?? 0;
        return {
          ...prev,
          xp: prev.xp + (alreadyDone ? Math.round(totalXpGain / 2) : totalXpGain),
          streak,
          lastStudyDate,
          completedLessonIds: alreadyDone
            ? prev.completedLessonIds
            : [...prev.completedLessonIds, activeLesson.id],
          lessonBestScore: {
            ...prev.lessonBestScore,
            [activeLesson.id]: Math.max(prevBest, accuracy),
          },
        };
      });

      setEarnedXp(totalXpGain);
      setLessonFinished(true);
      playFeedbackTone('complete', muted);
      return;
    }

    setStepIdx(nextIdx);
    resetInputs();
  };

  const handleRefillHearts = () => {
    updateProgress((prev) => ({ ...prev, hearts: MAX_HEARTS }));
    setOutOfHeartsBanner(false);
  };

  // Enter shortcut inside lesson runner
  useEffect(() => {
    if (!activeLesson || lessonFinished) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter') return;
      if ((e.target as HTMLElement | null)?.tagName === 'TEXTAREA') return;
      if (status === 'idle') {
        if (canCheck()) {
          e.preventDefault();
          handleCheck();
        }
      } else {
        e.preventDefault();
        handleAdvance();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // Track completion summary for hub
  const trackStats = useMemo(() => {
    const done = track.lessons.filter((l) =>
      progress.completedLessonIds.includes(l.id),
    ).length;
    const total = track.lessons.length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { done, total, pct };
  }, [track, progress.completedLessonIds]);

  const nextLessonAfterCurrent = useMemo(() => {
    if (!activeLesson) return null;
    const idx = track.lessons.findIndex((l) => l.id === activeLesson.id);
    return idx >= 0 && idx < track.lessons.length - 1 ? track.lessons[idx + 1] : null;
  }, [activeLesson, track]);

  // =====================================================================
  // LESSON COMPLETE SCREEN
  // =====================================================================
  if (activeLesson && lessonFinished) {
    const accuracy =
      attemptCount > 0 ? Math.round((correctCount / attemptCount) * 100) : 100;
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 sm:p-10 text-center space-y-6 shadow-sm">
          <div className="mx-auto w-20 h-20 rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white flex items-center justify-center shadow-lg">
            <Award className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              {track.name} · Nível {activeLesson.level}
            </p>
            <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-slate-50">
              Lição concluída!
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Você completou <strong>{activeLesson.title}</strong> e deu mais um passo rumo à fluência.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800 p-4">
              <div className="text-2xl font-extrabold text-amber-700 dark:text-amber-300 tabular-nums">
                +{earnedXp}
              </div>
              <div className="text-[11px] font-semibold text-amber-800/80 dark:text-amber-400/80">
                XP ganho
              </div>
            </div>
            <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800 p-4">
              <div className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-300 tabular-nums">
                {accuracy}%
              </div>
              <div className="text-[11px] font-semibold text-emerald-800/80 dark:text-emerald-400/80">
                Precisão
              </div>
            </div>
            <div className="rounded-2xl bg-orange-50 dark:bg-orange-950/35 border border-orange-200 dark:border-orange-800 p-4">
              <div className="text-2xl font-extrabold text-orange-700 dark:text-orange-300 tabular-nums">
                {progress.streak}
              </div>
              <div className="text-[11px] font-semibold text-orange-800/80 dark:text-orange-400/80">
                {progress.streak === 1 ? 'dia seguido' : 'dias seguidos'}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            {nextLessonAfterCurrent && (
              <button
                type="button"
                onClick={() => startLesson(nextLessonAfterCurrent)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3.5 shadow-sm transition-all"
              >
                Próxima lição: {nextLessonAfterCurrent.level}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={exitLesson}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-sm px-6 py-3.5 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Voltar para a trilha
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =====================================================================
  // ACTIVE DUOLINGO-STYLE LESSON RUNNER
  // =====================================================================
  if (activeLesson && currentStep) {
    const progressPct = Math.round(
      (completedStepCount / Math.max(1, totalOriginalSteps)) * 100,
    );
    const isRetryStep = currentStep.id.includes('-retry-');

    return (
      <div className="min-h-[calc(100vh-3.5rem)] flex flex-col justify-between bg-slate-50 dark:bg-slate-950">
        {/* Top progress header */}
        <div className="sticky top-14 z-20 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={exitLesson}
              aria-label="Sair da lição"
              className="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex-1 h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300"
                style={{ width: `${Math.max(4, progressPct)}%` }}
              />
            </div>

            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Ativar sons' : 'Silenciar sons'}
              className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <div className="inline-flex items-center gap-1.5 text-sm font-bold text-rose-500 tabular-nums shrink-0">
              <Heart className="w-4 h-4 fill-rose-500" />
              {progress.hearts}
            </div>
          </div>
        </div>

        {/* Center Stage */}
        <div className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
          {/* Free heart refill notice */}
          {outOfHeartsBanner && (
            <div className="rounded-2xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-rose-800 dark:text-rose-200">
              <span>
                Seus corações acabaram, mas aqui você pode recarregar grátis e continuar praticando!
              </span>
              <button
                type="button"
                onClick={handleRefillHearts}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shrink-0"
              >
                <Heart className="w-3.5 h-3.5 fill-white" />
                Recarregar 5 corações
              </button>
            </div>
          )}

          {isRetryStep && (
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400">
              <RotateCcw className="w-3.5 h-3.5" />
              Vamos revisar esta que você errou antes!
            </div>
          )}

          {/* EXPLAIN CARD */}
          {currentStep.type === 'explain' && (
            <article className="rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 shadow-xs">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  <BookOpen className="w-4 h-4" />
                  {currentStep.badge || `${track.name} · ${activeLesson.level}`}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
                  {currentStep.title}
                </h2>
                <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  {currentStep.body}
                </p>
              </div>

              <div className="space-y-3">
                {currentStep.examples.map((ex, i) => (
                  <div
                    key={i}
                    className="rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4 flex items-center justify-between gap-4"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50">
                        {ex.target}
                      </div>
                      {ex.pronunciation && (
                        <div className="text-xs text-blue-700 dark:text-blue-400 font-medium">
                          Pronúncia aproximada: {ex.pronunciation}
                        </div>
                      )}
                      <div className="text-sm text-slate-600 dark:text-slate-300">
                        {ex.translation}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(ex.target.split('→')[0].trim(), track.speechLang)}
                      aria-label={`Ouvir ${ex.target}`}
                      className="w-11 h-11 rounded-2xl bg-blue-100 hover:bg-blue-200 dark:bg-blue-950 dark:hover:bg-blue-900 text-blue-700 dark:text-blue-300 flex items-center justify-center shrink-0 transition-colors"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>

              {currentStep.tip && (
                <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70 p-4 flex items-start gap-3 text-sm text-amber-900 dark:text-amber-200">
                  <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Dica de ouro: </span>
                    {currentStep.tip}
                  </div>
                </div>
              )}
            </article>
          )}

          {/* CHOICE STEP */}
          {currentStep.type === 'choice' && (
            <div className="space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                  Escolha a resposta certa
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 leading-snug">
                  {currentStep.prompt}
                </h2>
                {currentStep.audioText && (
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => speakText(currentStep.audioText!, track.speechLang, 0.95)}
                      className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 text-sm font-semibold shadow-xs"
                    >
                      <Volume2 className="w-4 h-4" />
                      Ouvir
                    </button>
                    <button
                      type="button"
                      onClick={() => speakText(currentStep.audioText!, track.speechLang, 0.65)}
                      className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-300 dark:border-slate-700 px-3.5 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      Devagar
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3">
                {currentStep.options.map((opt, idx) => {
                  const selected = selectedChoice === idx;
                  const locked = status !== 'idle';
                  const isCorrectOpt = idx === currentStep.correctIndex;
                  let cls =
                    'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-blue-400 hover:bg-blue-50/40 dark:hover:bg-blue-950/25';
                  if (locked && isCorrectOpt) {
                    cls =
                      'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-100';
                  } else if (locked && selected && !isCorrectOpt) {
                    cls =
                      'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-950 dark:text-rose-100';
                  } else if (selected) {
                    cls =
                      'bg-blue-50 dark:bg-blue-950/40 border-blue-600 text-blue-950 dark:text-blue-50 shadow-xs';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={locked}
                      onClick={() => setSelectedChoice(idx)}
                      className={`w-full text-left rounded-2xl border-2 px-5 py-4 flex items-center gap-4 font-semibold text-base transition-all ${cls}`}
                    >
                      <span className="w-8 h-8 rounded-xl border border-current/25 flex items-center justify-center text-xs font-bold shrink-0 opacity-75">
                        {idx + 1}
                      </span>
                      <span className="flex-1">{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* FILL IN THE BLANK STEP */}
          {currentStep.type === 'fill' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                  Complete a frase
                </span>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50">
                  {currentStep.prompt}
                </h2>
              </div>

              <div className="rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-6 sm:p-7 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50 leading-relaxed">
                  {currentStep.sentenceBefore !== '___' && (
                    <span>{currentStep.sentenceBefore}</span>
                  )}
                  <span
                    className={`inline-flex items-center justify-center min-w-[92px] px-4 py-1 rounded-xl border-2 border-dashed transition-all ${
                      selectedChoice !== null
                        ? status === 'correct'
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-solid'
                          : status === 'wrong'
                            ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-solid'
                            : 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-solid'
                        : 'border-slate-300 dark:border-slate-600 text-slate-400'
                    }`}
                  >
                    {selectedChoice !== null ? currentStep.options[selectedChoice] : '_____'}
                  </span>
                  <span>{currentStep.sentenceAfter}</span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    Tradução: {currentStep.translationHint}
                  </span>
                  {currentStep.audioText && (
                    <button
                      type="button"
                      onClick={() => speakText(currentStep.audioText!, track.speechLang, 0.9)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                    >
                      <Volume2 className="w-4 h-4" />
                      Ouvir frase completa
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {currentStep.options.map((opt, idx) => {
                  const selected = selectedChoice === idx;
                  const locked = status !== 'idle';
                  let cls =
                    'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-blue-400';
                  if (locked && idx === currentStep.correctIndex) {
                    cls =
                      'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-800 dark:text-emerald-200';
                  } else if (locked && selected) {
                    cls =
                      'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-800 dark:text-rose-200';
                  } else if (selected) {
                    cls =
                      'bg-blue-50 dark:bg-blue-950/40 border-blue-600 text-blue-800 dark:text-blue-200';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={locked}
                      onClick={() => setSelectedChoice(idx)}
                      className={`rounded-2xl border-2 px-4 py-4 font-bold text-base transition-all ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ARRANGE WORD BANK STEP (CLÁSSICO DUOLINGO!) */}
          {currentStep.type === 'arrange' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-400">
                  Monte a frase tocando nas palavras
                </span>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50">
                  {currentStep.prompt}
                </h2>
              </div>

              <div className="rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-5 sm:p-6 flex items-center justify-between gap-4">
                <span className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100">
                  “{currentStep.sourceSentence}”
                </span>
                {currentStep.audioText && (
                  <button
                    type="button"
                    onClick={() => speakText(currentStep.audioText!, track.speechLang, 0.9)}
                    aria-label="Ouvir frase"
                    className="w-11 h-11 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center shrink-0"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* Answer tray */}
              <div className="min-h-[76px] rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 p-3.5 flex flex-wrap items-center gap-2">
                {pickedChips.length === 0 ? (
                  <span className="text-sm text-slate-400">
                    Toque nas palavras abaixo para montar a resposta...
                  </span>
                ) : (
                  pickedChips.map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      disabled={status !== 'idle'}
                      onClick={() =>
                        setPickedChips((prev) => prev.filter((c) => c.id !== chip.id))
                      }
                      className="px-4 py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-sm sm:text-base shadow-xs hover:bg-blue-700 disabled:opacity-90 transition-all"
                    >
                      {chip.word}
                    </button>
                  ))
                )}
              </div>

              {/* Word bank */}
              <div className="flex flex-wrap gap-2.5 justify-center pt-1">
                {bankChips.map((chip) => {
                  const used = pickedChips.some((p) => p.id === chip.id);
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      disabled={used || status !== 'idle'}
                      onClick={() => setPickedChips((prev) => [...prev, chip])}
                      className={`px-4 py-2.5 rounded-xl border-2 font-semibold text-sm sm:text-base transition-all ${
                        used
                          ? 'bg-slate-200 dark:bg-slate-800 border-slate-200 dark:border-slate-800 text-transparent cursor-default'
                          : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:border-blue-400 shadow-[0_2px_0_rgba(148,163,184,0.35)] active:translate-y-[1px]'
                      }`}
                    >
                      {chip.word}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TYPE TRANSLATION STEP */}
          {currentStep.type === 'type' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  Escreva em {track.name}
                </span>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50">
                  {currentStep.prompt}
                </h2>
              </div>

              <div className="rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-5 sm:p-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50">
                    “{currentStep.sourceSentence}”
                  </p>
                  {currentStep.hint && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Dica: {currentStep.hint}
                    </p>
                  )}
                </div>
                {currentStep.audioText && (
                  <button
                    type="button"
                    onClick={() => speakText(currentStep.audioText!, track.speechLang, 0.9)}
                    aria-label="Ouvir resposta"
                    className="w-11 h-11 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center shrink-0"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                )}
              </div>

              <div className="space-y-3">
                <input
                  type="text"
                  value={typedAnswer}
                  disabled={status !== 'idle'}
                  onChange={(e) => setTypedAnswer(e.target.value)}
                  placeholder={`Digite sua resposta em ${track.name}...`}
                  autoFocus
                  className="w-full h-14 px-5 rounded-2xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-base sm:text-lg font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
                />

                {track.specialChars.length > 0 && status === 'idle' && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Letras especiais:
                    </span>
                    {track.specialChars.map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => setTypedAnswer((t) => t + ch)}
                        className="w-10 h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold text-sm hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/40"
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Fixed bottom Duolingo Check / Feedback bar */}
        <div
          className={`sticky bottom-14 md:bottom-0 z-20 border-t-2 transition-colors ${
            status === 'correct'
              ? 'bg-emerald-50 dark:bg-emerald-950/90 border-emerald-300 dark:border-emerald-700'
              : status === 'wrong'
                ? 'bg-rose-50 dark:bg-rose-950/90 border-rose-300 dark:border-rose-700'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
          }`}
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              {status === 'correct' && currentStep.type !== 'explain' && (
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-7 h-7 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <div className="font-extrabold text-emerald-800 dark:text-emerald-200">
                      Muito bem! +10 XP
                    </div>
                    <p className="text-xs sm:text-sm text-emerald-900/90 dark:text-emerald-100/90">
                      {currentStep.explanation}
                    </p>
                  </div>
                </div>
              )}

              {status === 'wrong' && currentStep.type !== 'explain' && (
                <div className="flex items-start gap-3">
                  <XCircle className="w-7 h-7 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <div className="font-extrabold text-rose-800 dark:text-rose-200">
                      Resposta correta: {getCorrectDisplay(currentStep)}
                    </div>
                    <p className="text-xs sm:text-sm text-rose-900/90 dark:text-rose-100/90">
                      {currentStep.explanation}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {status === 'idle' ? (
              <button
                type="button"
                disabled={!canCheck()}
                onClick={handleCheck}
                className="w-full sm:w-auto sm:min-w-[180px] rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white font-extrabold text-sm tracking-wide uppercase px-6 py-3.5 shadow-[0_3px_0_rgba(4,120,87,0.9)] disabled:shadow-none active:translate-y-[1px] transition-all"
              >
                {currentStep.type === 'explain' ? 'Entendi, continuar' : 'Verificar'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleAdvance()}
                className={`w-full sm:w-auto sm:min-w-[180px] rounded-2xl text-white font-extrabold text-sm tracking-wide uppercase px-6 py-3.5 transition-all ${
                  status === 'correct'
                    ? 'bg-emerald-600 hover:bg-emerald-700'
                    : 'bg-rose-600 hover:bg-rose-700'
                }`}
              >
                Continuar
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // =====================================================================
  // COURSE HUB: TRILHA INGLÊS & ALEMÃO (A1 → C1)
  // =====================================================================
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Hero Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-emerald-950 via-teal-950 to-indigo-950 text-white p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            {onBackHome && (
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-200/90 hover:text-white mb-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Voltar aos anos escolares
              </button>
            )}
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
              <Sparkles className="w-4 h-4" />
              Ano Extra · Idiomas do Básico ao Fluente
            </div>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
              Inglês &amp; Alemão com exercícios no meio das explicações
            </h1>
            <p className="text-sm text-emerald-100/90 leading-relaxed">
              Aprenda no ritmo do A1 ao C1 com explicações curtas, pronúncia em áudio, montagem de
              frases, lacunas, tradução e revisão automática das que você errar.
            </p>
          </div>

          {/* Gamified HUD */}
          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-3 text-center">
              <Zap className="w-4 h-4 text-amber-300 mx-auto mb-1" />
              <div className="text-xl font-extrabold tabular-nums">{progress.xp}</div>
              <div className="text-[11px] text-emerald-100/80">XP total</div>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-3 text-center">
              <Flame className="w-4 h-4 text-orange-300 mx-auto mb-1" />
              <div className="text-xl font-extrabold tabular-nums">{progress.streak}</div>
              <div className="text-[11px] text-emerald-100/80">dias seguidos</div>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-3 text-center">
              <Heart className="w-4 h-4 text-rose-300 fill-rose-300 mx-auto mb-1" />
              <div className="text-xl font-extrabold tabular-nums">
                {progress.hearts}/{MAX_HEARTS}
              </div>
              <div className="text-[11px] text-emerald-100/80">corações</div>
            </div>
          </div>
        </div>
      </section>

      {/* Language Switcher + Progress bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Escolha o idioma"
          className="inline-flex rounded-2xl bg-slate-200/80 dark:bg-slate-800 p-1.5 gap-1.5"
        >
          {(['en', 'de'] as LanguageCode[]).map((code) => {
            const info = LANGUAGE_TRACKS[code];
            const active = selectedLang === code;
            const doneCount = info.lessons.filter((l) =>
              progress.completedLessonIds.includes(l.id),
            ).length;
            return (
              <button
                key={code}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedLang(code)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${
                  active
                    ? code === 'en'
                      ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                      : 'bg-white dark:bg-slate-900 text-amber-700 dark:text-amber-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span className="font-mono text-xs uppercase px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                  {code}
                </span>
                <span>{info.name}</span>
                <span className="text-[11px] font-medium opacity-70 tabular-nums">
                  {doneCount}/{info.lessons.length}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {progress.hearts < MAX_HEARTS && (
            <button
              type="button"
              onClick={handleRefillHearts}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-semibold hover:bg-rose-100"
            >
              <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
              Recarregar corações
            </button>
          )}
          {onPracticeWithTutor && (
            <button
              type="button"
              onClick={() =>
                onPracticeWithTutor(
                  selectedLang === 'en'
                    ? 'Vamos praticar conversação em Inglês! Fale comigo com frases simples, corrija meus erros em português e vá subindo o nível aos poucos.'
                    : 'Vamos praticar conversação em Alemão! Fale comigo com frases simples, explique os artigos der/die/das e corrija meus erros em português.',
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-semibold shadow-xs"
            >
              <MessageCircle className="w-4 h-4" />
              Praticar conversa com Tutor IA
            </button>
          )}
        </div>
      </div>

      {/* Track Overview */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
            Trilha de {track.name} ({track.nativeName}) · A1 até C1
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">{track.tagline}</p>
        </div>
        <div className="w-full sm:w-56 space-y-1.5 shrink-0">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
            <span>Progresso total</span>
            <span>
              {trackStats.done}/{trackStats.total} ({trackStats.pct}%)
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                selectedLang === 'en' ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
              style={{ width: `${trackStats.pct}%` }}
            />
          </div>
        </div>
      </section>

      {/* CEFR Level Path (A1 → C1) */}
      <div className="space-y-6">
        {track.levels.map((lvl) => {
          const levelLessons = track.lessons.filter((l) => l.level === lvl.level);
          const lvlDone = levelLessons.filter((l) =>
            progress.completedLessonIds.includes(l.id),
          ).length;
          const lvlPct =
            levelLessons.length > 0 ? Math.round((lvlDone / levelLessons.length) * 100) : 0;

          return (
            <section
              key={lvl.level}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs"
            >
              <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div
                    className={`w-12 h-12 rounded-2xl ${lvl.barClass} text-white font-display font-bold text-lg flex items-center justify-center shrink-0 shadow-xs`}
                  >
                    {lvl.level}
                  </div>
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                        Nível {lvl.level} · {lvl.label}
                      </h3>
                      {lvlDone === levelLessons.length && levelLessons.length > 0 && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {lvl.description}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                  {lvlDone}/{levelLessons.length} lições ({lvlPct}%)
                </span>
              </div>

              <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {levelLessons.map((lesson) => {
                  const isDone = progress.completedLessonIds.includes(lesson.id);
                  const best = progress.lessonBestScore[lesson.id];
                  const exerciseCount = lesson.steps.filter((s) => s.type !== 'explain').length;

                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => startLesson(lesson)}
                      className={`group text-left rounded-2xl border-2 p-5 flex items-center justify-between gap-4 transition-all hover:-translate-y-0.5 hover:shadow-md ${
                        isDone
                          ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800/80'
                          : 'bg-slate-50/60 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-600'
                      }`}
                    >
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                          <span className={lvl.accentClass}>Lição {lesson.order}</span>
                          <span className="text-slate-300 dark:text-slate-600">•</span>
                          <span className="text-slate-500 dark:text-slate-400">
                            {exerciseCount} exercícios · ~{lesson.estimatedMinutes} min
                          </span>
                          <span className="text-slate-300 dark:text-slate-600">•</span>
                          <span className="text-amber-600 dark:text-amber-400">
                            +{lesson.xpReward} XP
                          </span>
                        </div>
                        <h4 className="font-bold text-base text-slate-900 dark:text-slate-50 truncate">
                          {lesson.title}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                          {lesson.subtitle}
                        </p>
                        {isDone && best !== undefined && (
                          <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                            Concluída · Melhor precisão: {best}%
                          </div>
                        )}
                      </div>

                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                          isDone
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-6 h-6" />
                        ) : (
                          <Play className="w-5 h-5 ml-0.5 fill-current" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
