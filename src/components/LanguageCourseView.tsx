import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  Heart,
  Keyboard,
  Lightbulb,
  ListChecks,
  MessageCircle,
  Mic,
  Play,
  RotateCcw,
  ShieldCheck,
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
  GradingMode,
  LanguageCode,
  LanguageLesson,
  LanguageProgressState,
  LessonStep,
} from '../types/languages';
import {
  MAX_HEARTS,
  loadLanguageProgress,
  playFeedbackTone,
  saveLanguageProgress,
  speakText,
  updateStreakForCompletion,
} from '../utils/languageProgress';
import {
  buildProgressiveTypeHint,
  gradeWrittenAnswer,
  type GradingResult,
  type WordDiffToken,
} from '../utils/languageGrading';
import enBanner from '../assets/images/languages_en_banner_1798487941028.jpg';
import deBanner from '../assets/images/languages_de_banner_1798487941846.jpg';
import { PronunciationPracticePanel } from './PronunciationPracticeCard';
import { playHumanizedPhrase, sharedTtsPlayer } from '../utils/voiceClient';

const TRACK_BANNERS: Record<LanguageCode, string> = {
  en: enBanner,
  de: deBanner,
};

const LEVEL_ACCENT_STYLES: Record<
  string,
  { headerBg: string; topBar: string; numberBg: string }
> = {
  A1: {
    headerBg: 'bg-gradient-to-r from-emerald-50/90 via-teal-50/50 to-transparent dark:from-emerald-950/40 dark:via-teal-950/20 dark:to-transparent',
    topBar: 'from-emerald-500 to-teal-400',
    numberBg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200',
  },
  A2: {
    headerBg: 'bg-gradient-to-r from-sky-50/90 via-cyan-50/50 to-transparent dark:from-sky-950/40 dark:via-cyan-950/20 dark:to-transparent',
    topBar: 'from-sky-500 to-cyan-400',
    numberBg: 'bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-200',
  },
  B1: {
    headerBg: 'bg-gradient-to-r from-indigo-50/90 via-blue-50/50 to-transparent dark:from-indigo-950/40 dark:via-blue-950/20 dark:to-transparent',
    topBar: 'from-indigo-500 to-blue-400',
    numberBg: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200',
  },
  B2: {
    headerBg: 'bg-gradient-to-r from-amber-50/90 via-orange-50/50 to-transparent dark:from-amber-950/40 dark:via-orange-950/20 dark:to-transparent',
    topBar: 'from-amber-500 to-orange-400',
    numberBg: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200',
  },
  C1: {
    headerBg: 'bg-gradient-to-r from-rose-50/90 via-pink-50/50 to-transparent dark:from-rose-950/40 dark:via-pink-950/20 dark:to-transparent',
    topBar: 'from-rose-500 to-pink-400',
    numberBg: 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200',
  },
};

interface LanguageCourseViewProps {
  initialLanguage?: LanguageCode;
  onBackHome?: () => void;
  onPracticeWithTutor?: (prompt: string) => void;
  onProgressChange?: (next: LanguageProgressState) => void;
}

const MAX_ATTEMPTS = 3;

type RunnerStatus =
  | 'idle'
  | 'correct'
  | 'accepted_special'
  | 'almost'
  | 'retry'
  | 'wrong';

interface WordChip {
  id: string;
  word: string;
}

function buildBankChips(step: ArrangeStep): WordChip[] {
  return step.wordBank.map((word, idx) => ({ id: `${step.id}-w-${idx}`, word }));
}

function WordDiffStrip({
  tokens,
  revealExpected,
}: {
  tokens: WordDiffToken[];
  revealExpected: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
      {tokens.map((tok, idx) => {
        if (tok.kind === 'ok') {
          return (
            <span
              key={idx}
              className="px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200 font-semibold"
            >
              {tok.userWord ?? tok.expectedWord}
            </span>
          );
        }

        if (tok.kind === 'special') {
          return (
            <span
              key={idx}
              className="px-2 py-0.5 rounded-lg bg-amber-100 dark:bg-amber-900/50 border border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-100 font-semibold"
              title={
                revealExpected && tok.expectedWord
                  ? `Grafia com acento/letra especial: ${tok.expectedWord}`
                  : 'Confira os acentos ou letras especiais'
              }
            >
              {revealExpected && tok.charDiff
                ? tok.charDiff.map((seg, si) => (
                    <span
                      key={si}
                      className={
                        seg.kind === 'special'
                          ? 'underline decoration-2 decoration-amber-600 dark:decoration-amber-400 font-extrabold'
                          : ''
                      }
                    >
                      {seg.text}
                    </span>
                  ))
                : tok.userWord}
            </span>
          );
        }

        if (tok.kind === 'typo') {
          return (
            <span
              key={idx}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-orange-100 dark:bg-orange-950/70 border border-orange-300 dark:border-orange-700 text-orange-900 dark:text-orange-100 font-semibold"
            >
              <span className="line-through opacity-65">{tok.userWord}</span>
              {revealExpected && tok.charDiff && (
                <>
                  <span aria-hidden="true" className="opacity-60">→</span>
                  <span>
                    {tok.charDiff.map((seg, si) => (
                      <span
                        key={si}
                        className={
                          seg.kind === 'diff'
                            ? 'underline decoration-2 decoration-orange-600 dark:decoration-orange-400 font-extrabold text-orange-950 dark:text-orange-50'
                            : seg.kind === 'special'
                              ? 'underline decoration-2 decoration-amber-500 font-extrabold'
                              : ''
                        }
                      >
                        {seg.text}
                      </span>
                    ))}
                  </span>
                </>
              )}
            </span>
          );
        }

        if (tok.kind === 'missing') {
          return (
            <span
              key={idx}
              className="px-2 py-0.5 rounded-lg border border-dashed border-sky-400 dark:border-sky-600 bg-sky-50 dark:bg-sky-950/40 text-sky-800 dark:text-sky-200 font-semibold"
            >
              {revealExpected ? tok.expectedWord : 'faltou palavra'}
            </span>
          );
        }

        if (tok.kind === 'extra') {
          return (
            <span
              key={idx}
              className="px-2 py-0.5 rounded-lg bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200 line-through font-medium"
            >
              {tok.userWord}
            </span>
          );
        }

        return (
          <span
            key={idx}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-rose-100 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-100 font-semibold"
          >
            <span className="line-through opacity-70">{tok.userWord}</span>
            {revealExpected && tok.expectedWord && (
              <>
                <span aria-hidden="true" className="opacity-60">→</span>
                <span className="font-extrabold">{tok.expectedWord}</span>
              </>
            )}
          </span>
        );
      })}
    </div>
  );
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
  const [bannerErr, setBannerErr] = useState<Partial<Record<LanguageCode, boolean>>>({});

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

  // Per-step inputs & 3-chance correction state
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [pickedChips, setPickedChips] = useState<WordChip[]>([]);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [fillUseTyping, setFillUseTyping] = useState(false);
  const [attemptsUsed, setAttemptsUsed] = useState(0);
  const [lastXpAwarded, setLastXpAwarded] = useState(10);
  const [eliminatedChoices, setEliminatedChoices] = useState<number[]>([]);
  const [arrangeFeedback, setArrangeFeedback] = useState<('ok' | 'wrong')[] | null>(null);
  const [gradingResult, setGradingResult] = useState<GradingResult | null>(null);
  const [retryHint, setRetryHint] = useState<string | null>(null);
  const [practiceExampleKey, setPracticeExampleKey] = useState<string | null>(null);
  const typeInputRef = useRef<HTMLInputElement | null>(null);

  const playNaturalVoice = (text: string, fallbackRate = 0.95) => {
    const clean = text.trim();
    if (!clean) return;
    if (fallbackRate < 0.8) {
      // Modo "Devagar" usa velocidade controlada para treinar o ouvido
      speakText(clean, track.speechLang, fallbackRate);
      return;
    }
    void playHumanizedPhrase(clean, selectedLang, {
      onError: () => {
        speakText(clean, track.speechLang, fallbackRate);
      },
    });
  };

  const gradingMode: GradingMode = progress.gradingMode === 'strict' ? 'strict' : 'flexible';

  const setGradingMode = (nextMode: GradingMode) => {
    updateProgress((prev) => ({ ...prev, gradingMode: nextMode }));
  };

  useEffect(() => {
    setSelectedLang(initialLanguage);
  }, [initialLanguage]);

  const progressRef = useRef<LanguageProgressState>(progress);
  progressRef.current = progress;

  const updateProgress = (updater: (prev: LanguageProgressState) => LanguageProgressState) => {
    const next = updater(progressRef.current);
    progressRef.current = next;
    setProgress(next);
    saveLanguageProgress(next);
    onProgressChange?.(next);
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
    setFillUseTyping(false);
    setAttemptsUsed(0);
    setLastXpAwarded(10);
    setEliminatedChoices([]);
    setArrangeFeedback(null);
    setGradingResult(null);
    setRetryHint(null);
    setPracticeExampleKey(null);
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
    sharedTtsPlayer.stop();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setPracticeExampleKey(null);
    setActiveLesson(null);
    setLessonFinished(false);
    setOutOfHeartsBanner(false);
    resetInputs();
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const canCheck = (): boolean => {
    if (!currentStep) return false;
    if (currentStep.type === 'explain') return true;
    if (currentStep.type === 'choice') {
      return selectedChoice !== null && !eliminatedChoices.includes(selectedChoice);
    }
    if (currentStep.type === 'fill') {
      if (fillUseTyping) return typedAnswer.trim().length > 0;
      return selectedChoice !== null && !eliminatedChoices.includes(selectedChoice);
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

  const markStepSolved = (
    variant: 'correct' | 'accepted_special',
    usedAttemptsBeforeThis: number,
  ) => {
    const xp = usedAttemptsBeforeThis === 0 ? 10 : usedAttemptsBeforeThis === 1 ? 7 : 5;
    setLastXpAwarded(xp);
    setStatus(variant);
    setCorrectCount((c) => c + 1);
    setAttemptCount((a) => a + 1);
    setEarnedXp((x) => x + xp);
    playFeedbackTone('correct', muted);
    if (!muted && currentStep && currentStep.type !== 'explain' && currentStep.audioText) {
      playNaturalVoice(currentStep.audioText, 0.95);
    }
  };

  const finalizeWrongStep = () => {
    if (!currentStep) return;
    setStatus('wrong');
    setAttemptCount((a) => a + 1);
    playFeedbackTone('wrong', muted);
    setQueue((prev) => [
      ...prev,
      { ...currentStep, id: `${currentStep.id}-retry-${prev.length}` },
    ]);
    const nextHearts = Math.max(0, progressRef.current.hearts - 1);
    updateProgress((prev) => ({ ...prev, hearts: Math.max(0, prev.hearts - 1) }));
    if (nextHearts === 0) {
      setOutOfHeartsBanner(true);
    }
  };

  const handleRetryEdit = () => {
    if (!currentStep) return;
    if (currentStep.type === 'choice' || (currentStep.type === 'fill' && !fillUseTyping)) {
      setSelectedChoice(null);
    }
    setStatus('idle');
    if (currentStep.type === 'type' || (currentStep.type === 'fill' && fillUseTyping)) {
      window.setTimeout(() => typeInputRef.current?.focus(), 30);
    }
  };

  const handleAcceptNearMiss = () => {
    if (!currentStep || status !== 'almost') return;
    markStepSolved('accepted_special', attemptsUsed);
  };

  const handleRevealAnswer = () => {
    if (!currentStep) return;
    setAttemptsUsed(MAX_ATTEMPTS);
    setRetryHint(null);
    if (currentStep.type === 'type' || (currentStep.type === 'fill' && fillUseTyping)) {
      const targetAns =
        currentStep.type === 'type'
          ? currentStep.displayAnswer
          : currentStep.options[currentStep.correctIndex] || '';
      const accepted =
        currentStep.type === 'type' ? currentStep.acceptedAnswers : [targetAns];
      setGradingResult(
        gradeWrittenAnswer(typedAnswer, accepted, targetAns, selectedLang, gradingMode),
      );
    }
    finalizeWrongStep();
  };

  const handleCheck = () => {
    if (!currentStep || status !== 'idle' || !canCheck()) return;

    if (currentStep.type === 'explain') {
      handleAdvance(true);
      return;
    }

    // Written answers (type step OR fill step when user chose typing mode)
    if (currentStep.type === 'type' || (currentStep.type === 'fill' && fillUseTyping)) {
      const displayAns =
        currentStep.type === 'type'
          ? currentStep.displayAnswer
          : currentStep.options[currentStep.correctIndex] || '';
      const accepted =
        currentStep.type === 'type' ? currentStep.acceptedAnswers : [displayAns];
      const result = gradeWrittenAnswer(
        typedAnswer,
        accepted,
        displayAns,
        selectedLang,
        gradingMode,
      );
      setGradingResult(result);

      if (result.verdict === 'exact') {
        markStepSolved('correct', attemptsUsed);
        return;
      }

      if (result.verdict === 'accepted_special') {
        markStepSolved('accepted_special', attemptsUsed);
        return;
      }

      if (result.verdict === 'near_miss_typo') {
        // Does NOT waste a chance or heart! Lets user correct or accept right away.
        setStatus('almost');
        playFeedbackTone('almost', muted);
        return;
      }

      // Wrong
      const nextAttempt = attemptsUsed + 1;
      setAttemptsUsed(nextAttempt);
      if (nextAttempt < MAX_ATTEMPTS) {
        setStatus('retry');
        const progressive =
          result.reason === 'special_chars' ||
          result.reason === 'accents' ||
          result.reason === 'digraph'
            ? `${result.message} ${result.detailHint || ''}`.trim()
            : buildProgressiveTypeHint(result.tokens, nextAttempt, result.bestExpected);
        setRetryHint(progressive);
        playFeedbackTone('almost', muted);
      } else {
        setRetryHint(null);
        finalizeWrongStep();
      }
      return;
    }

    // Choice or Fill (button mode)
    if (currentStep.type === 'choice' || currentStep.type === 'fill') {
      if (selectedChoice === currentStep.correctIndex) {
        markStepSolved('correct', attemptsUsed);
        return;
      }

      const nextAttempt = attemptsUsed + 1;
      setAttemptsUsed(nextAttempt);
      if (selectedChoice !== null && !eliminatedChoices.includes(selectedChoice)) {
        setEliminatedChoices((prev) => [...prev, selectedChoice]);
      }

      if (nextAttempt < MAX_ATTEMPTS) {
        setStatus('retry');
        const correctOpt = currentStep.options[currentStep.correctIndex] || '';
        if (nextAttempt === 1) {
          setRetryHint(
            currentStep.type === 'choice' && currentStep.contextHint
              ? `Dica: ${currentStep.contextHint}`
              : 'Eliminamos esta opção para você. Tente outra!',
          );
        } else {
          setRetryHint(
            `Dica forte: a resposta certa começa com “${correctOpt.slice(0, 1)}”.`,
          );
        }
        playFeedbackTone('almost', muted);
      } else {
        setRetryHint(null);
        finalizeWrongStep();
      }
      return;
    }

    // Arrange word bank
    if (currentStep.type === 'arrange') {
      const userSeq = pickedChips.map((c) => c.word);
      const isRight =
        userSeq.length === currentStep.correctSequence.length &&
        userSeq.every((w, i) => w === currentStep.correctSequence[i]);

      if (isRight) {
        setArrangeFeedback(null);
        markStepSolved('correct', attemptsUsed);
        return;
      }

      const nextAttempt = attemptsUsed + 1;
      setAttemptsUsed(nextAttempt);
      const feedback = userSeq.map((w, i) =>
        w === currentStep.correctSequence[i] ? 'ok' : 'wrong',
      );
      setArrangeFeedback(feedback);

      if (nextAttempt < MAX_ATTEMPTS) {
        setStatus('retry');
        const rightPos = feedback.filter((f) => f === 'ok').length;
        const expectedLen = currentStep.correctSequence.length;
        if (nextAttempt === 1) {
          setRetryHint(
            `Você acertou ${rightPos} de ${expectedLen} palavra${expectedLen > 1 ? 's' : ''} na posição certa (em verde). Ajuste as outras!`,
          );
        } else {
          setRetryHint(
            `Dica forte: a frase começa com “${currentStep.correctSequence[0]}” e tem ${expectedLen} palavra${expectedLen > 1 ? 's' : ''}.`,
          );
        }
        playFeedbackTone('almost', muted);
      } else {
        setRetryHint(null);
        finalizeWrongStep();
      }
    }
  };

  const handleAdvance = (wasExplain = false) => {
    if (!activeLesson) return;

    if (wasExplain || status === 'correct' || status === 'accepted_special') {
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
      } else if (status === 'retry' || status === 'almost') {
        e.preventDefault();
        handleRetryEdit();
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
      <div
        className={`min-h-[calc(100vh-3.5rem)] flex flex-col justify-between transition-colors ${
          selectedLang === 'en'
            ? 'bg-gradient-to-b from-emerald-50/60 via-slate-50 to-slate-50 dark:from-emerald-950/20 dark:via-slate-950 dark:to-slate-950'
            : 'bg-gradient-to-b from-amber-50/60 via-slate-50 to-slate-50 dark:from-amber-950/20 dark:via-slate-950 dark:to-slate-950'
        }`}
      >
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
                className={`h-full rounded-full transition-all duration-300 ${
                  selectedLang === 'en'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                    : 'bg-gradient-to-r from-amber-500 to-orange-400'
                }`}
                style={{ width: `${Math.max(4, progressPct)}%` }}
              />
            </div>

            <button
              type="button"
              onClick={() => setGradingMode(gradingMode === 'flexible' ? 'strict' : 'flexible')}
              title={
                gradingMode === 'flexible'
                  ? 'Modo Flexível: aceita acentos/letras especiais com aviso e dá margem para pequenos erros de digitação. Clique para mudar.'
                  : 'Modo Rigoroso: exige acentos e ortografia exatos (mantendo 3 chances). Clique para mudar.'
              }
              className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition-colors shrink-0 ${
                gradingMode === 'flexible'
                  ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                  : 'border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              {gradingMode === 'flexible' ? 'Flexível' : 'Rigoroso'}
            </button>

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

          {/* 3-Chances Indicator Bar for Interactive Exercises */}
          {currentStep.type !== 'explain' && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="inline-flex items-center gap-2 font-semibold text-slate-600 dark:text-slate-300">
                <span>Chances nesta questão:</span>
                <span className="inline-flex items-center gap-1" aria-label={`${Math.max(0, MAX_ATTEMPTS - attemptsUsed)} chances restantes`}>
                  {Array.from({ length: MAX_ATTEMPTS }).map((_, idx) => {
                    const remaining = idx < MAX_ATTEMPTS - attemptsUsed;
                    return (
                      <span
                        key={idx}
                        className={`w-2.5 h-2.5 rounded-full transition-all ${
                          remaining
                            ? attemptsUsed === 0
                              ? 'bg-emerald-500'
                              : attemptsUsed === 1
                                ? 'bg-amber-500'
                                : 'bg-orange-500'
                            : 'bg-slate-300 dark:bg-slate-700'
                        }`}
                      />
                    );
                  })}
                </span>
                <span className="tabular-nums text-slate-500 dark:text-slate-400">
                  {Math.max(0, MAX_ATTEMPTS - attemptsUsed)}/{MAX_ATTEMPTS}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setGradingMode(gradingMode === 'flexible' ? 'strict' : 'flexible')}
                className="sm:hidden inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300 underline decoration-dotted"
              >
                Correção: {gradingMode === 'flexible' ? 'Flexível' : 'Rigoroso'}
              </button>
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
                {currentStep.examples.map((ex, i) => {
                  const targetPhrase = ex.target.split('→')[0].trim();
                  const practiceKey = `${currentStep.id}-ex-${i}`;
                  const isPracticing = practiceExampleKey === practiceKey;
                  return (
                    <div
                      key={i}
                      className="rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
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
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              setPracticeExampleKey((cur) => (cur === practiceKey ? null : practiceKey))
                            }
                            aria-label={`Praticar pronúncia de ${targetPhrase}`}
                            title="Praticar pronúncia com IA"
                            className={`h-11 px-3 rounded-2xl flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                              isPracticing
                                ? 'bg-indigo-600 text-white'
                                : 'bg-indigo-100 hover:bg-indigo-200 dark:bg-indigo-950 dark:hover:bg-indigo-900 text-indigo-700 dark:text-indigo-300'
                            }`}
                          >
                            <Mic className="w-4 h-4" />
                            <span className="hidden sm:inline">Falar</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => playNaturalVoice(targetPhrase, 0.95)}
                            aria-label={`Ouvir ${ex.target}`}
                            title="Ouvir com voz natural (IA)"
                            className="w-11 h-11 rounded-2xl bg-blue-100 hover:bg-blue-200 dark:bg-blue-950 dark:hover:bg-blue-900 text-blue-700 dark:text-blue-300 flex items-center justify-center shrink-0 transition-colors"
                          >
                            <Volume2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                      {isPracticing && (
                        <PronunciationPracticePanel
                          phrase={targetPhrase}
                          lang={selectedLang}
                          contextLabel={`${activeLesson.title} — ${ex.translation}`}
                          onClose={() => setPracticeExampleKey(null)}
                        />
                      )}
                    </div>
                  );
                })}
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
                      onClick={() => playNaturalVoice(currentStep.audioText!, 0.95)}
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
                  const eliminated = eliminatedChoices.includes(idx);
                  const locked = status !== 'idle' || eliminated;
                  const isCorrectOpt = idx === currentStep.correctIndex;
                  let cls =
                    'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-blue-400 hover:bg-blue-50/40 dark:hover:bg-blue-950/25';
                  if ((status === 'correct' || status === 'wrong') && isCorrectOpt) {
                    cls =
                      'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-100';
                  } else if (eliminated && !isCorrectOpt) {
                    cls =
                      'bg-slate-100 dark:bg-slate-900/50 border-rose-200 dark:border-rose-900/60 text-slate-400 dark:text-slate-500 line-through opacity-75 cursor-not-allowed';
                  } else if (status === 'wrong' && selected && !isCorrectOpt) {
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
                      {eliminated && status !== 'wrong' && (
                        <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* FILL IN THE BLANK STEP */}
          {currentStep.type === 'fill' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                    Complete a frase
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50">
                    {currentStep.prompt}
                  </h2>
                </div>
                {status === 'idle' && attemptsUsed === 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setFillUseTyping((v) => !v);
                      setSelectedChoice(null);
                      setTypedAnswer('');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-400 transition-colors shrink-0"
                  >
                    {fillUseTyping ? (
                      <>
                        <ListChecks className="w-3.5 h-3.5" />
                        Usar opções
                      </>
                    ) : (
                      <>
                        <Keyboard className="w-3.5 h-3.5" />
                        Prefiro digitar
                      </>
                    )}
                  </button>
                )}
              </div>

              <div className="rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-6 sm:p-7 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50 leading-relaxed">
                  {currentStep.sentenceBefore !== '___' && (
                    <span>{currentStep.sentenceBefore}</span>
                  )}
                  <span
                    className={`inline-flex items-center justify-center min-w-[92px] px-4 py-1 rounded-xl border-2 border-dashed transition-all ${
                      (fillUseTyping ? typedAnswer.trim().length > 0 : selectedChoice !== null)
                        ? status === 'correct' || status === 'accepted_special'
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-solid'
                          : status === 'almost' || status === 'retry'
                            ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200 border-solid'
                            : status === 'wrong'
                              ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-solid'
                              : 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-solid'
                        : 'border-slate-300 dark:border-slate-600 text-slate-400'
                    }`}
                  >
                    {fillUseTyping
                      ? typedAnswer.trim() || '_____'
                      : selectedChoice !== null
                        ? currentStep.options[selectedChoice]
                        : '_____'}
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
                      onClick={() => playNaturalVoice(currentStep.audioText!, 0.9)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                    >
                      <Volume2 className="w-4 h-4" />
                      Ouvir frase completa
                    </button>
                  )}
                </div>
              </div>

              {fillUseTyping ? (
                <div className="space-y-3">
                  <input
                    ref={typeInputRef}
                    type="text"
                    value={typedAnswer}
                    disabled={status !== 'idle'}
                    onChange={(e) => setTypedAnswer(e.target.value)}
                    placeholder={`Digite a palavra em ${track.name}...`}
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
                          onClick={() => {
                            setTypedAnswer((t) => t + ch);
                            typeInputRef.current?.focus();
                          }}
                          className="w-10 h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold text-sm hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/40"
                        >
                          {ch}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {currentStep.options.map((opt, idx) => {
                    const selected = selectedChoice === idx;
                    const eliminated = eliminatedChoices.includes(idx);
                    const locked = status !== 'idle' || eliminated;
                    let cls =
                      'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-blue-400';
                    if (
                      (status === 'correct' || status === 'wrong') &&
                      idx === currentStep.correctIndex
                    ) {
                      cls =
                        'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-800 dark:text-emerald-200';
                    } else if (eliminated) {
                      cls =
                        'bg-slate-100 dark:bg-slate-900/50 border-rose-200 dark:border-rose-900/60 text-slate-400 dark:text-slate-500 line-through opacity-70 cursor-not-allowed';
                    } else if (status === 'wrong' && selected) {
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
              )}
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
                    onClick={() => playNaturalVoice(currentStep.audioText!, 0.9)}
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
                  pickedChips.map((chip, idx) => {
                    const fb = arrangeFeedback?.[idx];
                    const chipCls =
                      fb === 'ok'
                        ? 'bg-emerald-600 text-white ring-2 ring-emerald-300 dark:ring-emerald-700'
                        : fb === 'wrong'
                          ? 'bg-amber-500 text-white ring-2 ring-amber-300 dark:ring-amber-700'
                          : 'bg-blue-600 text-white hover:bg-blue-700';
                    return (
                      <button
                        key={chip.id}
                        type="button"
                        disabled={status !== 'idle'}
                        onClick={() => {
                          setArrangeFeedback(null);
                          setPickedChips((prev) => prev.filter((c) => c.id !== chip.id));
                        }}
                        className={`px-4 py-2.5 rounded-xl font-semibold text-sm sm:text-base shadow-xs disabled:opacity-90 transition-all ${chipCls}`}
                      >
                        {chip.word}
                      </button>
                    );
                  })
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
                      onClick={() => {
                        setArrangeFeedback(null);
                        setPickedChips((prev) => [...prev, chip]);
                      }}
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
                    onClick={() => playNaturalVoice(currentStep.audioText!, 0.9)}
                    aria-label="Ouvir resposta"
                    className="w-11 h-11 rounded-2xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center shrink-0"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                )}
              </div>

              <div className="space-y-3">
                <input
                  ref={typeInputRef}
                  type="text"
                  value={typedAnswer}
                  disabled={status !== 'idle'}
                  onChange={(e) => setTypedAnswer(e.target.value)}
                  placeholder={`Digite sua resposta em ${track.name}...`}
                  autoFocus
                  className={`w-full h-14 px-5 rounded-2xl border-2 bg-white dark:bg-slate-900 text-base sm:text-lg font-medium text-slate-900 dark:text-slate-100 focus:outline-none transition-colors ${
                    status === 'almost' || status === 'retry'
                      ? 'border-amber-400 dark:border-amber-600'
                      : status === 'correct' || status === 'accepted_special'
                        ? 'border-emerald-500'
                        : status === 'wrong'
                          ? 'border-rose-500'
                          : 'border-slate-300 dark:border-slate-700 focus:border-blue-600'
                  }`}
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
                        onClick={() => {
                          setTypedAnswer((t) => t + ch);
                          typeInputRef.current?.focus();
                        }}
                        className="w-10 h-10 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-bold text-sm hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/40"
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                )}

                {status === 'idle' && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {gradingMode === 'flexible'
                      ? selectedLang === 'de'
                        ? 'Modo Flexível: aceita acentos/letras especiais (ä ö ü ß ou ae/oe/ue/ss) com aviso e deixa corrigir 1–2 letras sem perder chance.'
                        : 'Modo Flexível: aceita acentos/contrações (ex.: I\'m / I am) e deixa corrigir 1–2 letras sem perder chance.'
                      : 'Modo Rigoroso: exige acentos e ortografia exata. Você tem até 3 chances por questão.'}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Fixed bottom Duolingo Check / Feedback bar */}
        <div
          className={`sticky bottom-14 md:bottom-0 z-20 border-t-2 transition-colors ${
            status === 'correct' || status === 'accepted_special'
              ? 'bg-emerald-50 dark:bg-emerald-950/90 border-emerald-300 dark:border-emerald-700'
              : status === 'almost' || status === 'retry'
                ? 'bg-amber-50 dark:bg-amber-950/90 border-amber-300 dark:border-amber-700'
                : status === 'wrong'
                  ? 'bg-rose-50 dark:bg-rose-950/90 border-rose-300 dark:border-rose-700'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
          }`}
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0 flex-1 space-y-2">
              {status === 'correct' && currentStep.type !== 'explain' && (
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-7 h-7 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <div className="font-extrabold text-emerald-800 dark:text-emerald-200">
                      {attemptsUsed === 0
                        ? `Muito bem! +${lastXpAwarded} XP`
                        : `Boa recuperação! Acertou na ${attemptsUsed + 1}ª chance (+${lastXpAwarded} XP)`}
                    </div>
                    <p className="text-xs sm:text-sm text-emerald-900/90 dark:text-emerald-100/90">
                      {currentStep.explanation}
                    </p>
                  </div>
                </div>
              )}

              {status === 'accepted_special' && currentStep.type !== 'explain' && (
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-7 h-7 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="space-y-1.5 min-w-0">
                    <div className="font-extrabold text-emerald-800 dark:text-emerald-200">
                      {gradingResult?.message || 'Correto!'} (+{lastXpAwarded} XP)
                    </div>
                    {gradingResult?.tokens && gradingResult.tokens.length > 0 && (
                      <WordDiffStrip tokens={gradingResult.tokens} revealExpected />
                    )}
                    <p className="text-xs sm:text-sm text-emerald-900/90 dark:text-emerald-100/90">
                      {gradingResult?.detailHint ? `${gradingResult.detailHint} • ` : ''}
                      {currentStep.explanation}
                    </p>
                  </div>
                </div>
              )}

              {status === 'almost' && currentStep.type !== 'explain' && gradingResult && (
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-7 h-7 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div className="space-y-1.5 min-w-0">
                    <div className="font-extrabold text-amber-900 dark:text-amber-100">
                      {gradingResult.message}
                    </div>
                    <WordDiffStrip tokens={gradingResult.tokens} revealExpected />
                    <p className="text-xs sm:text-sm text-amber-900/85 dark:text-amber-100/85">
                      {gradingResult.detailHint}
                    </p>
                  </div>
                </div>
              )}

              {status === 'retry' && currentStep.type !== 'explain' && (
                <div className="flex items-start gap-3">
                  <Lightbulb className="w-7 h-7 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div className="space-y-1.5 min-w-0">
                    <div className="font-extrabold text-amber-900 dark:text-amber-100">
                      Ainda não foi dessa vez — restam {MAX_ATTEMPTS - attemptsUsed}{' '}
                      {MAX_ATTEMPTS - attemptsUsed === 1 ? 'chance' : 'chances'}
                    </div>
                    {(currentStep.type === 'type' ||
                      (currentStep.type === 'fill' && fillUseTyping)) &&
                      gradingResult?.tokens && (
                        <WordDiffStrip tokens={gradingResult.tokens} revealExpected={false} />
                      )}
                    {retryHint && (
                      <p className="text-xs sm:text-sm text-amber-900/90 dark:text-amber-100/90">
                        {retryHint}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {status === 'wrong' && currentStep.type !== 'explain' && (
                <div className="flex items-start gap-3">
                  <XCircle className="w-7 h-7 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  <div className="space-y-1.5 min-w-0">
                    <div className="font-extrabold text-rose-800 dark:text-rose-200">
                      Resposta correta: {getCorrectDisplay(currentStep)}
                    </div>
                    {(currentStep.type === 'type' ||
                      (currentStep.type === 'fill' && fillUseTyping)) &&
                      gradingResult?.tokens && (
                        <WordDiffStrip tokens={gradingResult.tokens} revealExpected />
                      )}
                    <p className="text-xs sm:text-sm text-rose-900/90 dark:text-rose-100/90">
                      {currentStep.explanation}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {status === 'idle' && (
              <button
                type="button"
                disabled={!canCheck()}
                onClick={handleCheck}
                className="w-full sm:w-auto sm:min-w-[180px] rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white font-extrabold text-sm tracking-wide uppercase px-6 py-3.5 shadow-[0_3px_0_rgba(4,120,87,0.9)] disabled:shadow-none active:translate-y-[1px] transition-all shrink-0"
              >
                {currentStep.type === 'explain' ? 'Entendi, continuar' : 'Verificar'}
              </button>
            )}

            {status === 'almost' && (
              <div className="flex flex-col sm:flex-row gap-2 shrink-0 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleAcceptNearMiss}
                  className="rounded-2xl border-2 border-emerald-600 bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 font-bold text-xs sm:text-sm px-4 py-3 transition-all"
                >
                  Aceitar como certa
                </button>
                <button
                  type="button"
                  onClick={handleRetryEdit}
                  className="rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-xs sm:text-sm tracking-wide uppercase px-5 py-3 transition-all"
                >
                  Corrigir agora
                </button>
              </div>
            )}

            {status === 'retry' && (
              <div className="flex flex-col sm:flex-row gap-2 shrink-0 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleRevealAnswer}
                  className="rounded-2xl border border-amber-400 dark:border-amber-700 bg-white/80 dark:bg-slate-900 text-amber-900 dark:text-amber-200 hover:bg-amber-100/70 dark:hover:bg-amber-900/40 font-semibold text-xs sm:text-sm px-4 py-3 transition-all"
                >
                  Ver resposta
                </button>
                <button
                  type="button"
                  onClick={handleRetryEdit}
                  className="rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-xs sm:text-sm tracking-wide uppercase px-5 py-3 transition-all"
                >
                  Tentar novamente
                </button>
              </div>
            )}

            {(status === 'correct' || status === 'accepted_special' || status === 'wrong') && (
              <button
                type="button"
                onClick={() => handleAdvance()}
                className={`w-full sm:w-auto sm:min-w-[180px] rounded-2xl text-white font-extrabold text-sm tracking-wide uppercase px-6 py-3.5 transition-all shrink-0 ${
                  status === 'wrong'
                    ? 'bg-rose-600 hover:bg-rose-700'
                    : 'bg-emerald-600 hover:bg-emerald-700'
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
  // COURSE HUB: TRILHA INGLÊS & ALEMÃO (DO ZERO AO C1)
  // =====================================================================
  const totalExercisesForTrack = track.lessons.reduce(
    (sum, l) => sum + l.steps.filter((s) => s.type !== 'explain').length,
    0,
  );
  const nextRecommendedLesson =
    track.lessons.find((l) => !progress.completedLessonIds.includes(l.id)) ?? track.lessons[0];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Illustrated Editorial Hero Banner */}
      <section
        className={`relative rounded-3xl overflow-hidden text-white shadow-lg min-h-[280px] sm:min-h-[320px] flex flex-col justify-end ${
          selectedLang === 'en'
            ? 'bg-gradient-to-br from-emerald-900 via-teal-900 to-sky-950'
            : 'bg-gradient-to-br from-amber-900 via-orange-950 to-stone-950'
        }`}
      >
        {!bannerErr[selectedLang] && (
          <img
            src={TRACK_BANNERS[selectedLang]}
            alt={
              selectedLang === 'en'
                ? 'Ilustração editorial em aquarela de Londres com o rio Tâmisa, parque ensolarado, caderno aberto e fones de ouvido'
                : 'Ilustração editorial em aquarela de cidade histórica alemã com montanhas ao fundo, livro aberto e xícara de chá'
            }
            referrerPolicy="no-referrer"
            onError={() =>
              setBannerErr((prev) => ({ ...prev, [selectedLang]: true }))
            }
            className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-slate-950/25"
        />

        <div className="relative z-10 p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            {onBackHome && (
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/85 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Voltar aos anos escolares
              </button>
            )}
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-200">
              <Sparkles className="w-4 h-4" />
              Ano Extra · Do Zero Absoluto ao Fluente (A1 → C1)
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              {track.name}{' '}
              <span className="font-normal text-white/75">· {track.nativeName}</span>
            </h1>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl">
              {track.tagline} Lições curtinhas explicadas do zero, com áudio, tradução e{' '}
              <strong className="text-white tabular-nums">{totalExercisesForTrack} exercícios</strong>{' '}
              com 3 chances para você aprender no seu ritmo.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {nextRecommendedLesson && (
                <button
                  type="button"
                  onClick={() => startLesson(nextRecommendedLesson)}
                  className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 ${
                    selectedLang === 'en'
                      ? 'bg-emerald-600 hover:bg-emerald-500'
                      : 'bg-amber-600 hover:bg-amber-500'
                  }`}
                >
                  <Play className="w-4 h-4 fill-current" />
                  {trackStats.done > 0 ? 'Continuar trilha' : 'Começar do zero'}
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
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-sm font-semibold border border-white/20 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Conversar com Tutor IA
                </button>
              )}
            </div>
          </div>

          {/* Crisp Gamified HUD */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 shrink-0">
            <div className="rounded-2xl bg-slate-950/55 backdrop-blur-md border border-white/20 px-4 py-3 text-center">
              <Zap className="w-4 h-4 text-amber-300 mx-auto mb-1" />
              <div className="text-xl font-extrabold tabular-nums">{progress.xp}</div>
              <div className="text-[11px] text-white/75">XP total</div>
            </div>
            <div className="rounded-2xl bg-slate-950/55 backdrop-blur-md border border-white/20 px-4 py-3 text-center">
              <Flame className="w-4 h-4 text-orange-300 mx-auto mb-1" />
              <div className="text-xl font-extrabold tabular-nums">{progress.streak}</div>
              <div className="text-[11px] text-white/75">dias seguidos</div>
            </div>
            <div className="rounded-2xl bg-slate-950/55 backdrop-blur-md border border-white/20 px-4 py-3 text-center">
              <Heart className="w-4 h-4 text-rose-300 fill-rose-300 mx-auto mb-1" />
              <div className="text-xl font-extrabold tabular-nums">
                {progress.hearts}/{MAX_HEARTS}
              </div>
              <div className="text-[11px] text-white/75">corações</div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Illustrated Language Track Switcher */}
      <div
        role="tablist"
        aria-label="Escolha o idioma"
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {(['en', 'de'] as LanguageCode[]).map((code) => {
          const info = LANGUAGE_TRACKS[code];
          const active = selectedLang === code;
          const isEn = code === 'en';
          const doneCount = info.lessons.filter((l) =>
            progress.completedLessonIds.includes(l.id),
          ).length;
          const exerciseTotal = info.lessons.reduce(
            (sum, l) => sum + l.steps.filter((s) => s.type !== 'explain').length,
            0,
          );
          const pct =
            info.lessons.length > 0 ? Math.round((doneCount / info.lessons.length) * 100) : 0;

          return (
            <button
              key={code}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedLang(code)}
              className={`group text-left rounded-2xl overflow-hidden border transition-all duration-200 flex items-stretch ${
                active
                  ? isEn
                    ? 'bg-white dark:bg-slate-900 border-emerald-500 ring-2 ring-emerald-500/25 shadow-md'
                    : 'bg-white dark:bg-slate-900 border-amber-500 ring-2 ring-amber-500/25 shadow-md'
                  : 'bg-white/80 dark:bg-slate-900/70 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-sm'
              }`}
            >
              <div
                className={`relative w-28 sm:w-36 shrink-0 overflow-hidden ${
                  isEn
                    ? 'bg-gradient-to-br from-emerald-700 to-teal-900'
                    : 'bg-gradient-to-br from-amber-700 to-orange-900'
                }`}
              >
                {!bannerErr[code] && (
                  <img
                    src={TRACK_BANNERS[code]}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setBannerErr((prev) => ({ ...prev, [code]: true }))
                    }
                    className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                      active ? 'opacity-100' : 'opacity-80 group-hover:opacity-100'
                    }`}
                  />
                )}
              </div>

              <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between gap-2.5 min-w-0">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider ${
                        isEn
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {info.code.toUpperCase()} · A1 → C1
                    </span>
                    {active && (
                      <span
                        className={`text-[11px] font-bold ${
                          isEn
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-amber-600 dark:text-amber-400'
                        }`}
                      >
                        Selecionado
                      </span>
                    )}
                  </div>
                  <div className="font-display text-lg font-bold text-slate-900 dark:text-slate-50 truncate">
                    {info.name}{' '}
                    <span className="font-normal text-sm text-slate-400">· {info.nativeName}</span>
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {info.lessons.length} lições · {exerciseTotal} exercícios
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isEn ? 'bg-emerald-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                    {doneCount}/{info.lessons.length} concluídas ({pct}%)
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Grading Mode & Hearts Bar */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-slate-50">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            Sistema de correção com 3 chances por questão
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {gradingMode === 'flexible'
              ? 'Flexível: aceita erros apenas de acentos/letras especiais (ä, ö, ü, ß, ae/oe/ue/ss) com aviso e deixa corrigir 1–2 letras erradas sem perder chance.'
              : 'Rigoroso: exige acentos, letras especiais e ortografia exatos, mantendo 3 chances e dicas progressivas.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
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
          <div
            role="group"
            aria-label="Modo de correção"
            className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1"
          >
            <button
              type="button"
              onClick={() => setGradingMode('flexible')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                gradingMode === 'flexible'
                  ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Flexível
            </button>
            <button
              type="button"
              onClick={() => setGradingMode('strict')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                gradingMode === 'strict'
                  ? 'bg-white dark:bg-slate-900 text-amber-700 dark:text-amber-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Rigoroso
            </button>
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
          const lvlStyle = LEVEL_ACCENT_STYLES[lvl.level] ?? LEVEL_ACCENT_STYLES.A1;

          return (
            <section
              key={lvl.level}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs"
            >
              <div className={`h-1.5 w-full bg-gradient-to-r ${lvlStyle.topBar}`} />
              <div
                className={`p-5 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${lvlStyle.headerBg}`}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`w-12 h-12 rounded-2xl ${lvl.barClass} text-white font-display font-bold text-lg flex items-center justify-center shrink-0 shadow-sm`}
                  >
                    {lvl.level}
                  </div>
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50">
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
                <div className="w-full sm:w-44 space-y-1.5 shrink-0">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                    <span>
                      {lvlDone}/{levelLessons.length} lições
                    </span>
                    <span>{lvlPct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/80 dark:bg-slate-800 overflow-hidden border border-slate-200/70 dark:border-slate-700/70">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${lvlStyle.topBar} transition-all duration-300`}
                      style={{ width: `${lvlPct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {levelLessons.map((lesson, lessonIdx) => {
                  const isDone = progress.completedLessonIds.includes(lesson.id);
                  const isNext = nextRecommendedLesson?.id === lesson.id && !isDone;
                  const best = progress.lessonBestScore[lesson.id];
                  const exerciseCount = lesson.steps.filter((s) => s.type !== 'explain').length;

                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => startLesson(lesson)}
                      className={`group text-left rounded-2xl border p-5 flex items-center justify-between gap-4 transition-all hover:-translate-y-0.5 hover:shadow-md ${
                        isDone
                          ? 'bg-emerald-50/45 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/80'
                          : isNext
                            ? selectedLang === 'en'
                              ? 'bg-emerald-50/35 dark:bg-emerald-950/15 border-emerald-400 dark:border-emerald-600 ring-2 ring-emerald-500/15'
                              : 'bg-amber-50/35 dark:bg-amber-950/15 border-amber-400 dark:border-amber-600 ring-2 ring-amber-500/15'
                            : 'bg-slate-50/60 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                      }`}
                    >
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                          <span className={`px-2 py-0.5 rounded-md font-bold ${lvlStyle.numberBg}`}>
                            {lessonIdx + 1}
                          </span>
                          {isNext && (
                            <span
                              className={`font-bold ${
                                selectedLang === 'en'
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : 'text-amber-700 dark:text-amber-400'
                              }`}
                            >
                              Próxima ·
                            </span>
                          )}
                          <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                            {exerciseCount} exercícios · ~{lesson.estimatedMinutes} min
                          </span>
                          <span className="text-slate-300 dark:text-slate-600">·</span>
                          <span className="text-amber-600 dark:text-amber-400 tabular-nums">
                            +{lesson.xpReward} XP
                          </span>
                        </div>
                        <h4 className="font-bold text-base text-slate-900 dark:text-slate-50">
                          {lesson.title}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                          {lesson.subtitle}
                        </p>
                        {isDone && best !== undefined && (
                          <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                            Concluída · Melhor precisão: {best}%
                          </div>
                        )}
                      </div>

                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 shadow-xs ${
                          isDone
                            ? 'bg-emerald-600 text-white'
                            : isNext
                              ? selectedLang === 'en'
                                ? 'bg-emerald-600 text-white'
                                : 'bg-amber-600 text-white'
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
