import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  Check,
  CheckCircle2,
  Copy,
  FileSpreadsheet,
  Flame,
  Gamepad2,
  Globe,
  Keyboard,
  Layers,
  Lightbulb,
  ListChecks,
  Lock,
  MapPin,
  MessageCircle,
  Palette,
  Play,
  RotateCcw,
  ShieldCheck,
  Square,
  Terminal,
  Volume2,
  VolumeX,
  Workflow,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { sharedTtsPlayer } from '../utils/voiceClient';
import { TECH_COURSES, TECH_COURSE_CATEGORIES } from '../data/courses';
import type { GradingMode } from '../types/languages';
import type {
  TechCourse,
  TechCourseCategory,
  TechIconKey,
  TechLesson,
  TechProgressState,
  TechStep,
} from '../types/techCourses';
import {
  buildProgressiveTypeHint,
  gradeWrittenAnswer,
  type GradingResult,
  type WordDiffToken,
} from '../utils/languageGrading';
import { playFeedbackTone } from '../utils/languageProgress';
import {
  loadTechProgress,
  saveTechProgress,
  updateTechStreak,
} from '../utils/techProgress';
import {
  CODE_FARM_SCENARIOS,
  getLabScenario,
  getLabScenariosForCourse,
} from '../data/codeFarmLevels';
import type { LabScenario } from '../utils/codeFarmEngine';
import { CodeFarmLab } from './CodeFarmLab';
import { OfficeVisualLab, type OfficeLabMode } from './OfficeVisualLab';
import officeLabBanner from '../assets/images/office_lab_banner_1798489091333.jpg';

const MAX_ATTEMPTS = 3;

type RunnerStatus =
  | 'idle'
  | 'correct'
  | 'accepted_special'
  | 'almost'
  | 'retry'
  | 'wrong';

interface OrderChip {
  id: string;
  label: string;
}

const ICON_MAP: Record<TechIconKey, typeof Layers> = {
  layers: Layers,
  terminal: Terminal,
  spreadsheet: FileSpreadsheet,
  bot: Bot,
  workflow: Workflow,
  globe: Globe,
  palette: Palette,
  mappin: MapPin,
};

const LEVEL_BADGE_STYLE: Record<TechLesson['level'], string> = {
  'Nível 0': 'bg-zinc-800 border-zinc-700 text-zinc-200',
  Iniciante: 'bg-[#00A3FF]/12 border-[#00A3FF]/35 text-[#7DD3FC]',
  Intermediário: 'bg-indigo-500/15 border-indigo-400/35 text-indigo-200',
  Pro: 'bg-[#10E589]/15 border-[#10E589]/40 text-[#6EE7B7]',
};

function DiffTokens({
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
              className="px-2 py-0.5 rounded-lg bg-[#10E589]/15 text-[#6EE7B7] font-semibold"
            >
              {tok.userWord ?? tok.expectedWord}
            </span>
          );
        }
        if (tok.kind === 'special') {
          return (
            <span
              key={idx}
              className="px-2 py-0.5 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-200 font-semibold"
            >
              {revealExpected && tok.charDiff
                ? tok.charDiff.map((seg, si) => (
                    <span
                      key={si}
                      className={seg.kind === 'special' ? 'underline decoration-2 font-extrabold' : ''}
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
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-orange-500/20 border border-orange-400/40 text-orange-200 font-semibold"
            >
              <span className="line-through opacity-70">{tok.userWord}</span>
              {revealExpected && tok.charDiff && (
                <>
                  <span aria-hidden="true" className="opacity-60">→</span>
                  <span>
                    {tok.charDiff.map((seg, si) => (
                      <span
                        key={si}
                        className={seg.kind !== 'same' ? 'underline decoration-2 font-extrabold' : ''}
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
              className="px-2 py-0.5 rounded-lg border border-dashed border-[#00A3FF]/50 bg-[#00A3FF]/10 text-[#7DD3FC] font-semibold"
            >
              {revealExpected ? tok.expectedWord : 'faltou'}
            </span>
          );
        }
        if (tok.kind === 'extra') {
          return (
            <span
              key={idx}
              className="px-2 py-0.5 rounded-lg bg-rose-500/20 text-rose-200 line-through font-medium"
            >
              {tok.userWord}
            </span>
          );
        }
        return (
          <span
            key={idx}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-rose-500/20 border border-rose-400/40 text-rose-200 font-semibold"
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

interface TechCoursesViewProps {
  user?: User | null;
  onBackHome?: () => void;
  onAskTutor?: () => void;
}

export function TechCoursesView({ user = null, onBackHome, onAskTutor }: TechCoursesViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | TechCourseCategory>('Todos');
  const [privateCourses, setPrivateCourses] = useState<TechCourse[]>([]);
  const [progress, setProgress] = useState<TechProgressState>(() => loadTechProgress());
  const progressRef = useRef<TechProgressState>(progress);
  progressRef.current = progress;

  const [muted, setMuted] = useState(false);
  const [copiedSnippetId, setCopiedSnippetId] = useState<string | null>(null);
  const [speakingStepId, setSpeakingStepId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      sharedTtsPlayer.stop();
    };
  }, []);

  const toggleSpeakGuide = (stepId: string, text: string) => {
    if (speakingStepId === stepId) {
      sharedTtsPlayer.stop();
      setSpeakingStepId(null);
      return;
    }
    setSpeakingStepId(stepId);
    void sharedTtsPlayer.playStream({
      text,
      language: 'pt',
      onEnd: () => setSpeakingStepId((cur) => (cur === stepId ? null : cur)),
      onError: () => setSpeakingStepId((cur) => (cur === stepId ? null : cur)),
    });
  };

  // Navigation: Hub -> Course Roadmap -> Active Lesson Runner (or standalone Labs)
  const [selectedCourse, setSelectedCourse] = useState<TechCourse | null>(null);
  const [activeLesson, setActiveLesson] = useState<TechLesson | null>(null);
  const [standaloneLab, setStandaloneLab] = useState<LabScenario | null>(null);
  const [standaloneOfficeLab, setStandaloneOfficeLab] = useState<OfficeLabMode | null>(null);
  const [officeBannerErr, setOfficeBannerErr] = useState(false);
  const [labSolvedIds, setLabSolvedIds] = useState<string[]>([]);

  // Lesson runner state
  const [queue, setQueue] = useState<TechStep[]>([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [status, setStatus] = useState<RunnerStatus>('idle');
  const [lessonFinished, setLessonFinished] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [attemptCount, setAttemptCount] = useState(0);
  const [earnedXp, setEarnedXp] = useState(0);
  const [completedStepCount, setCompletedStepCount] = useState(0);
  const [totalOriginalSteps, setTotalOriginalSteps] = useState(0);

  // Per-step interaction & 3-chance correction state
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [pickedOrder, setPickedOrder] = useState<OrderChip[]>([]);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [fillUseTyping, setFillUseTyping] = useState(false);
  const [attemptsUsed, setAttemptsUsed] = useState(0);
  const [lastXpAwarded, setLastXpAwarded] = useState(10);
  const [eliminatedChoices, setEliminatedChoices] = useState<number[]>([]);
  const [orderFeedback, setOrderFeedback] = useState<('ok' | 'wrong')[] | null>(null);
  const [gradingResult, setGradingResult] = useState<GradingResult | null>(null);
  const [retryHint, setRetryHint] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const gradingMode: GradingMode = progress.gradingMode === 'strict' ? 'strict' : 'flexible';

  const updateProgress = (updater: (prev: TechProgressState) => TechProgressState) => {
    const next = updater(progressRef.current);
    progressRef.current = next;
    setProgress(next);
    saveTechProgress(next);
  };

  const setGradingMode = (mode: GradingMode) => {
    updateProgress((prev) => ({ ...prev, gradingMode: mode }));
  };

  const currentStep = queue[stepIdx] ?? null;

  const orderChips = useMemo<OrderChip[]>(() => {
    if (!currentStep || currentStep.type !== 'order') return [];
    return currentStep.items.map((label, idx) => ({ id: `${currentStep.id}-o-${idx}`, label }));
  }, [currentStep]);

  useEffect(() => {
    let cancelled = false;
    if (!user) {
      setPrivateCourses([]);
      setSelectedCourse((cur) => (cur?.isPrivate ? null : cur));
      return;
    }

    (async () => {
      try {
        const token = await user.getIdToken();
        const res = await fetch('/api/courses/private', {
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        });
        if (!res.ok) {
          if (!cancelled) {
            setPrivateCourses([]);
            setSelectedCourse((cur) => (cur?.isPrivate ? null : cur));
          }
          return;
        }
        const data = (await res.json()) as { courses?: TechCourse[] };
        if (!cancelled) {
          const list = Array.isArray(data.courses) ? data.courses : [];
          setPrivateCourses(list);
        }
      } catch {
        if (!cancelled) {
          setPrivateCourses([]);
          setSelectedCourse((cur) => (cur?.isPrivate ? null : cur));
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [user]);

  const allCourses = useMemo(
    () => [...TECH_COURSES, ...privateCourses],
    [privateCourses],
  );

  const filteredCourses = useMemo(
    () =>
      selectedCategory === 'Todos'
        ? allCourses
        : allCourses.filter((c) => c.category === selectedCategory),
    [selectedCategory, allCourses],
  );

  const totalStats = useMemo(() => {
    const totalLessons = allCourses.reduce((acc, c) => acc + c.lessons.length, 0);
    const doneLessons = progress.completedLessonIds.length;
    return { totalLessons, doneLessons };
  }, [allCourses, progress.completedLessonIds]);

  const resetInputs = () => {
    setSelectedChoice(null);
    setPickedOrder([]);
    setTypedAnswer('');
    setFillUseTyping(false);
    setAttemptsUsed(0);
    setLastXpAwarded(10);
    setEliminatedChoices([]);
    setOrderFeedback(null);
    setGradingResult(null);
    setRetryHint(null);
    setStatus('idle');
  };

  const openCourse = (course: TechCourse) => {
    setSelectedCourse(course);
    setActiveLesson(null);
    setLessonFinished(false);
    resetInputs();
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const startLesson = (course: TechCourse, lesson: TechLesson) => {
    setSelectedCourse(course);
    setActiveLesson(lesson);
    setQueue([...lesson.steps]);
    setStepIdx(0);
    setLessonFinished(false);
    setCorrectCount(0);
    setAttemptCount(0);
    setEarnedXp(0);
    setCompletedStepCount(0);
    setTotalOriginalSteps(lesson.steps.length);
    resetInputs();
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const exitLesson = () => {
    setActiveLesson(null);
    setLessonFinished(false);
    resetInputs();
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleCopySnippet = async (id: string, content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedSnippetId(id);
      window.setTimeout(() => setCopiedSnippetId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const canCheck = (): boolean => {
    if (!currentStep) return false;
    if (currentStep.type === 'guide' || currentStep.type === 'lab' || currentStep.type === 'office-lab') return true;
    if (currentStep.type === 'choice') {
      return selectedChoice !== null && !eliminatedChoices.includes(selectedChoice);
    }
    if (currentStep.type === 'fill') {
      if (fillUseTyping) return typedAnswer.trim().length > 0;
      return selectedChoice !== null && !eliminatedChoices.includes(selectedChoice);
    }
    if (currentStep.type === 'order') {
      return pickedOrder.length === currentStep.correctOrder.length;
    }
    if (currentStep.type === 'type') {
      return typedAnswer.trim().length > 0;
    }
    return false;
  };

  const getCorrectDisplay = (step: TechStep): string => {
    if (step.type === 'choice' || step.type === 'fill') return step.options[step.correctIndex] || '';
    if (step.type === 'order') return step.correctOrder.join(' → ');
    if (step.type === 'type') return step.displayAnswer;
    return '';
  };

  const markSolved = (variant: 'correct' | 'accepted_special', usedBefore: number) => {
    const xp = usedBefore === 0 ? 10 : usedBefore === 1 ? 7 : 5;
    setLastXpAwarded(xp);
    setStatus(variant);
    setCorrectCount((c) => c + 1);
    setAttemptCount((a) => a + 1);
    setEarnedXp((x) => x + xp);
    playFeedbackTone('correct', muted);
  };

  const finalizeWrong = () => {
    if (!currentStep) return;
    setStatus('wrong');
    setAttemptCount((a) => a + 1);
    playFeedbackTone('wrong', muted);
    setQueue((prev) => [
      ...prev,
      { ...currentStep, id: `${currentStep.id}-retry-${prev.length}` },
    ]);
  };

  const handleRetryEdit = () => {
    if (!currentStep) return;
    if (currentStep.type === 'choice' || (currentStep.type === 'fill' && !fillUseTyping)) {
      setSelectedChoice(null);
    }
    setStatus('idle');
    if (currentStep.type === 'type' || (currentStep.type === 'fill' && fillUseTyping)) {
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  };

  const handleRevealAnswer = () => {
    if (!currentStep) return;
    setAttemptsUsed(MAX_ATTEMPTS);
    setRetryHint(null);
    if (currentStep.type === 'type' || (currentStep.type === 'fill' && fillUseTyping)) {
      const target =
        currentStep.type === 'type'
          ? currentStep.displayAnswer
          : currentStep.options[currentStep.correctIndex] || '';
      const accepted = currentStep.type === 'type' ? currentStep.acceptedAnswers : [target];
      setGradingResult(gradeWrittenAnswer(typedAnswer, accepted, target, 'en', gradingMode));
    }
    finalizeWrong();
  };

  const handleCheck = () => {
    if (!currentStep || status !== 'idle' || !canCheck()) return;
    if (currentStep.type === 'guide' || currentStep.type === 'lab' || currentStep.type === 'office-lab') {
      handleAdvance(true);
      return;
    }

    if (currentStep.type === 'type' || (currentStep.type === 'fill' && fillUseTyping)) {
      const displayAns =
        currentStep.type === 'type'
          ? currentStep.displayAnswer
          : currentStep.options[currentStep.correctIndex] || '';
      const accepted =
        currentStep.type === 'type' ? currentStep.acceptedAnswers : [displayAns];
      const result = gradeWrittenAnswer(typedAnswer, accepted, displayAns, 'en', gradingMode);
      setGradingResult(result);

      if (result.verdict === 'exact') {
        markSolved('correct', attemptsUsed);
        return;
      }
      if (result.verdict === 'accepted_special') {
        markSolved('accepted_special', attemptsUsed);
        return;
      }
      if (result.verdict === 'near_miss_typo') {
        setStatus('almost');
        playFeedbackTone('almost', muted);
        return;
      }

      const nextAttempt = attemptsUsed + 1;
      setAttemptsUsed(nextAttempt);
      if (nextAttempt < MAX_ATTEMPTS) {
        setStatus('retry');
        setRetryHint(buildProgressiveTypeHint(result.tokens, nextAttempt, result.bestExpected));
        playFeedbackTone('almost', muted);
      } else {
        setRetryHint(null);
        finalizeWrong();
      }
      return;
    }

    if (currentStep.type === 'choice' || currentStep.type === 'fill') {
      if (selectedChoice === currentStep.correctIndex) {
        markSolved('correct', attemptsUsed);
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
        setRetryHint(
          nextAttempt === 1
            ? currentStep.type === 'choice' && currentStep.contextHint
              ? `Dica: ${currentStep.contextHint}`
              : 'Eliminamos esta alternativa. Tente outra!'
            : `Dica forte: a resposta correta começa com “${correctOpt.slice(0, 1)}”.`,
        );
        playFeedbackTone('almost', muted);
      } else {
        setRetryHint(null);
        finalizeWrong();
      }
      return;
    }

    if (currentStep.type === 'order') {
      const userLabels = pickedOrder.map((c) => c.label);
      const isRight =
        userLabels.length === currentStep.correctOrder.length &&
        userLabels.every((w, i) => w === currentStep.correctOrder[i]);
      if (isRight) {
        setOrderFeedback(null);
        markSolved('correct', attemptsUsed);
        return;
      }
      const nextAttempt = attemptsUsed + 1;
      setAttemptsUsed(nextAttempt);
      const fb = userLabels.map((w, i) => (w === currentStep.correctOrder[i] ? 'ok' : 'wrong'));
      setOrderFeedback(fb);
      if (nextAttempt < MAX_ATTEMPTS) {
        setStatus('retry');
        const rightCount = fb.filter((x) => x === 'ok').length;
        setRetryHint(
          nextAttempt === 1
            ? `${rightCount} de ${currentStep.correctOrder.length} etapas já estão na posição certa (em verde). Ajuste as demais!`
            : `Dica forte: a 1ª etapa é “${currentStep.correctOrder[0]}”.`,
        );
        playFeedbackTone('almost', muted);
      } else {
        setRetryHint(null);
        finalizeWrong();
      }
    }
  };

  const handleAdvance = (wasGuide = false) => {
    if (!activeLesson || !selectedCourse) return;
    if (wasGuide || status === 'correct' || status === 'accepted_special') {
      setCompletedStepCount((c) => Math.min(totalOriginalSteps, c + 1));
    }

    const nextIdx = stepIdx + 1;
    if (nextIdx >= queue.length) {
      const accuracy = attemptCount > 0 ? Math.round((correctCount / attemptCount) * 100) : 100;
      const totalXpGain = activeLesson.xpReward + (accuracy === 100 ? 15 : 0);

      updateProgress((prev) => {
        const { streak, lastStudyDate } = updateTechStreak(prev);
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

  const nextLessonAfterCurrent = useMemo(() => {
    if (!selectedCourse || !activeLesson) return null;
    const idx = selectedCourse.lessons.findIndex((l) => l.id === activeLesson.id);
    return idx >= 0 && idx < selectedCourse.lessons.length - 1
      ? selectedCourse.lessons[idx + 1]
      : null;
  }, [selectedCourse, activeLesson]);

  // =====================================================================
  // 0a) STANDALONE LABORATÓRIO VISUAL PACOTE OFFICE
  // =====================================================================
  if (standaloneOfficeLab) {
    return (
      <div className="min-h-[calc(100vh-3.5rem)] bg-[#0B0B0D] text-zinc-100 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setStandaloneOfficeLab(null);
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" />
              {selectedCourse ? `Voltar para ${selectedCourse.shortTitle}` : 'Voltar para todos os cursos'}
            </button>
            <span className="inline-flex items-center gap-1 font-bold text-xs text-[#38BDF8] tabular-nums">
              <Zap className="w-3.5 h-3.5" /> {progress.xp} XP
            </span>
          </div>

          {/* Illustrated Office Header Banner */}
          <div className="relative rounded-3xl overflow-hidden border border-zinc-800 bg-gradient-to-br from-[#0d1f18] via-[#0e1522] to-[#0B0B0D] min-h-[160px] flex items-end p-6 sm:p-8">
            {!officeBannerErr && (
              <img
                src={officeLabBanner}
                alt="Ilustração de planilha do Excel, documento do Word e slide do PowerPoint com transições visuais"
                referrerPolicy="no-referrer"
                onError={() => setOfficeBannerErr(true)}
                className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/70 to-transparent"
            />
            <div className="relative z-10 space-y-1.5 max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-wider text-[#10E589]">
                Laboratório Visual · Pacote Office ao Vivo
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Veja fórmulas, formatação e slides mudarem diante dos seus olhos
              </h1>
              <p className="text-xs sm:text-sm text-zinc-300">
                Alterne entre Excel, PROCX, Word e PowerPoint abaixo — tudo reage na hora com
                animações e transições reais.
              </p>
            </div>
          </div>

          <OfficeVisualLab
            mode={standaloneOfficeLab}
            muted={muted}
            showModeTabs
            onSelectMode={(m) => setStandaloneOfficeLab(m)}
            onGoalComplete={(xpGain) => {
              const id = `office-${standaloneOfficeLab}`;
              if (!labSolvedIds.includes(id)) {
                setLabSolvedIds((prev) => [...prev, id]);
                updateProgress((prev) => {
                  const { streak, lastStudyDate } = updateTechStreak(prev);
                  return { ...prev, xp: prev.xp + xpGain, streak, lastStudyDate };
                });
              }
            }}
          />
        </div>
      </div>
    );
  }

  // =====================================================================
  // 0b) STANDALONE LABORATÓRIO AO VIVO (FAZENDA DE CÓDIGO & SISTEMAS)
  // =====================================================================
  if (standaloneLab) {
    const scopeScenarios = selectedCourse
      ? getLabScenariosForCourse(selectedCourse.id)
      : CODE_FARM_SCENARIOS;

    return (
      <div className="min-h-[calc(100vh-3.5rem)] bg-[#0B0B0D] text-zinc-100 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setStandaloneLab(null);
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" />
              {selectedCourse ? `Voltar para ${selectedCourse.shortTitle}` : 'Voltar para todos os cursos'}
            </button>

            <div className="inline-flex items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1 font-bold text-[#38BDF8] tabular-nums">
                <Zap className="w-3.5 h-3.5" /> {progress.xp} XP
              </span>
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? 'Ativar sons' : 'Silenciar sons'}
                className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800"
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#10E589]">
              <Gamepad2 className="w-4 h-4" />
              Laboratório Interativo · Programe e Veja Acontecer
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {standaloneLab.mode === 'farm'
                ? 'Fazenda de Código (estilo The Farmer Was Replaced)'
                : 'Simulador de Sistemas & APIs ao Vivo'}
            </h1>
            <p className="text-sm text-zinc-400 max-w-3xl">
              Escreva comandos (ou clique nos atalhos), acompanhe cada linha acender em tempo real e
              veja seu robô plantar, colher ou processar pedidos no servidor!
            </p>
          </div>

          <CodeFarmLab
            scenario={standaloneLab}
            muted={muted}
            allScenarios={scopeScenarios.length > 0 ? scopeScenarios : CODE_FARM_SCENARIOS}
            onSelectScenario={(next) => setStandaloneLab(next)}
            onGoalComplete={(xpGain) => {
              if (!labSolvedIds.includes(standaloneLab.id)) {
                setLabSolvedIds((prev) => [...prev, standaloneLab.id]);
                updateProgress((prev) => {
                  const { streak, lastStudyDate } = updateTechStreak(prev);
                  return {
                    ...prev,
                    xp: prev.xp + xpGain,
                    streak,
                    lastStudyDate,
                  };
                });
              }
            }}
          />
        </div>
      </div>
    );
  }

  // =====================================================================
  // 1) LESSON COMPLETE SCREEN
  // =====================================================================
  if (selectedCourse && activeLesson && lessonFinished) {
    const accuracy = attemptCount > 0 ? Math.round((correctCount / attemptCount) * 100) : 100;
    return (
      <div className="min-h-[calc(100vh-3.5rem)] bg-[#0B0B0D] text-zinc-100 py-12 px-4">
        <div className="max-w-2xl mx-auto rounded-3xl bg-[#121216] border border-zinc-800 p-8 sm:p-10 text-center space-y-6">
          <div className="mx-auto w-20 h-20 rounded-3xl bg-gradient-to-br from-[#00A3FF] to-[#10E589] text-[#0B0B0D] flex items-center justify-center shadow-[0_0_32px_-6px_rgba(16,229,137,0.55)]">
            <Award className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#10E589]">
              {selectedCourse.shortTitle} · {activeLesson.level}
            </p>
            <h1 className="font-display text-3xl font-bold text-white">
              Módulo concluído!
            </h1>
            <p className="text-sm text-zinc-400">
              Você concluiu <strong className="text-white">{activeLesson.title}</strong> na trilha
              do 0 ao Pro.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-[#00A3FF]/10 border border-[#00A3FF]/30 p-4">
              <div className="text-2xl font-extrabold text-[#7DD3FC] tabular-nums">+{earnedXp}</div>
              <div className="text-[11px] font-semibold text-zinc-400">XP ganho</div>
            </div>
            <div className="rounded-2xl bg-[#10E589]/10 border border-[#10E589]/30 p-4">
              <div className="text-2xl font-extrabold text-[#6EE7B7] tabular-nums">{accuracy}%</div>
              <div className="text-[11px] font-semibold text-zinc-400">Precisão</div>
            </div>
            <div className="rounded-2xl bg-amber-500/10 border border-amber-400/30 p-4">
              <div className="text-2xl font-extrabold text-amber-300 tabular-nums">
                {progress.streak}
              </div>
              <div className="text-[11px] font-semibold text-zinc-400">
                {progress.streak === 1 ? 'dia seguido' : 'dias seguidos'}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
            {nextLessonAfterCurrent && (
              <button
                type="button"
                onClick={() => startLesson(selectedCourse, nextLessonAfterCurrent)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10E589] hover:bg-[#0dd07c] text-[#0B0B0D] font-bold text-sm px-6 py-3.5 transition-colors"
              >
                Avançar para {nextLessonAfterCurrent.level}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={exitLesson}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 hover:border-zinc-500 text-zinc-200 font-semibold text-sm px-6 py-3.5"
            >
              Voltar à trilha do curso
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =====================================================================
  // 2) ACTIVE INTERACTIVE STEP-BY-STEP LESSON RUNNER
  // =====================================================================
  if (selectedCourse && activeLesson && currentStep) {
    const progressPct = Math.round((completedStepCount / Math.max(1, totalOriginalSteps)) * 100);
    const isRetryStep = currentStep.id.includes('-retry-');

    return (
      <div className="min-h-[calc(100vh-3.5rem)] flex flex-col justify-between bg-[#0B0B0D] text-zinc-100">
        {/* Sticky top progress header */}
        <div className="sticky top-14 z-20 bg-[#0B0B0D]/95 backdrop-blur-sm border-b border-zinc-800">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-3">
            <button
              type="button"
              onClick={exitLesson}
              aria-label="Sair da aula"
              className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex-1 h-2.5 rounded-full bg-zinc-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#00A3FF] to-[#10E589] transition-all duration-300"
                style={{ width: `${Math.max(4, progressPct)}%` }}
              />
            </div>

            <button
              type="button"
              onClick={() => setGradingMode(gradingMode === 'flexible' ? 'strict' : 'flexible')}
              className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold shrink-0 ${
                gradingMode === 'flexible'
                  ? 'border-[#10E589]/40 bg-[#10E589]/10 text-[#6EE7B7]'
                  : 'border-amber-400/40 bg-amber-500/10 text-amber-200'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              {gradingMode === 'flexible' ? 'Flexível' : 'Rigoroso'}
            </button>

            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Ativar sons' : 'Silenciar sons'}
              className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Center stage */}
        <div
          className={`flex-1 w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6 ${
            currentStep.type === 'lab' || currentStep.type === 'office-lab'
              ? 'max-w-6xl'
              : 'max-w-3xl'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-zinc-400 font-medium">
              {selectedCourse.shortTitle} · <span className="text-white">{activeLesson.level}</span> ·{' '}
              {activeLesson.title}
            </span>

            {currentStep.type !== 'guide' && currentStep.type !== 'lab' && currentStep.type !== 'office-lab' && (
              <div className="inline-flex items-center gap-2 font-semibold text-zinc-300">
                <span>Chances:</span>
                <span className="inline-flex items-center gap-1">
                  {Array.from({ length: MAX_ATTEMPTS }).map((_, idx) => {
                    const left = idx < MAX_ATTEMPTS - attemptsUsed;
                    return (
                      <span
                        key={idx}
                        className={`w-2.5 h-2.5 rounded-full ${
                          left
                            ? attemptsUsed === 0
                              ? 'bg-[#10E589]'
                              : attemptsUsed === 1
                                ? 'bg-amber-400'
                                : 'bg-orange-500'
                            : 'bg-zinc-700'
                        }`}
                      />
                    );
                  })}
                </span>
                <span className="tabular-nums text-zinc-400">
                  {Math.max(0, MAX_ATTEMPTS - attemptsUsed)}/{MAX_ATTEMPTS}
                </span>
              </div>
            )}
          </div>

          {isRetryStep && (
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300">
              <RotateCcw className="w-3.5 h-3.5" />
              Revisão rápida desta questão que você errou antes!
            </div>
          )}

          {/* GUIDE STEP (Passo a Passo!) */}
          {currentStep.type === 'guide' && (
            <article className="rounded-3xl bg-[#121216] border border-zinc-800 p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                    <BookOpen className="w-4 h-4" />
                    {currentStep.badge || 'Guia Passo a Passo'}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const speech = [
                        currentStep.title,
                        currentStep.summary,
                        ...currentStep.walkthrough.map((w) => `${w.title}. ${w.detail}`),
                        currentStep.tip ? `Dica prática: ${currentStep.tip}` : '',
                      ]
                        .filter(Boolean)
                        .join('. ');
                      toggleSpeakGuide(currentStep.id, speech);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                      speakingStepId === currentStep.id
                        ? 'bg-[#00A3FF] border-[#00A3FF] text-white'
                        : 'bg-[#0B0B0D] border-zinc-700 text-zinc-200 hover:border-[#00A3FF]'
                    }`}
                  >
                    {speakingStepId === currentStep.id ? (
                      <>
                        <Square className="w-3.5 h-3.5 fill-current" />
                        Parar áudio
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" />
                        Ouvir explicação (IA)
                      </>
                    )}
                  </button>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                  {currentStep.title}
                </h2>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                  {currentStep.summary}
                </p>
              </div>

              <ol className="space-y-3">
                {currentStep.walkthrough.map((item, idx) => (
                  <li
                    key={idx}
                    className="rounded-2xl bg-[#0B0B0D] border border-zinc-800/90 p-4 space-y-1"
                  >
                    <div className="text-sm font-bold text-white">{item.title}</div>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{item.detail}</p>
                  </li>
                ))}
              </ol>

              {currentStep.snippet && (
                <div className="rounded-2xl bg-[#070709] border border-zinc-800 overflow-hidden">
                  <div className="px-4 py-2 border-b border-zinc-800 flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-[#10E589]">
                      {currentStep.snippet.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopySnippet(currentStep.id, currentStep.snippet!.content)}
                      className="inline-flex items-center gap-1 text-zinc-400 hover:text-white"
                    >
                      {copiedSnippetId === currentStep.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#10E589]" />
                          Copiado
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copiar exemplo
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-4 text-xs sm:text-sm font-mono text-zinc-200 overflow-x-auto leading-relaxed">
                    {currentStep.snippet.content}
                  </pre>
                </div>
              )}

              {currentStep.tip && (
                <div className="rounded-2xl bg-amber-500/10 border border-amber-400/30 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-100">
                  <Lightbulb className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-amber-300">Dica prática: </span>
                    {currentStep.tip}
                  </div>
                </div>
              )}
            </article>
          )}

          {/* LAB STEP (Jogo prático estilo The Farmer Was Replaced!) */}
          {currentStep.type === 'lab' && (() => {
            const labScenario = getLabScenario(currentStep.labId);
            if (!labScenario) return null;
            return (
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#10E589]">
                  <Gamepad2 className="w-4 h-4" />
                  {currentStep.badge || 'Laboratório ao Vivo'}
                </div>
                <CodeFarmLab
                  scenario={labScenario}
                  muted={muted}
                  onGoalComplete={(xpGain) => {
                    if (!labSolvedIds.includes(labScenario.id)) {
                      setLabSolvedIds((prev) => [...prev, labScenario.id]);
                      setEarnedXp((x) => x + xpGain);
                      updateProgress((prev) => ({ ...prev, xp: prev.xp + xpGain }));
                    }
                  }}
                />
              </div>
            );
          })()}

          {/* OFFICE VISUAL LAB STEP (Excel / Word / PowerPoint ao vivo!) */}
          {currentStep.type === 'office-lab' && (
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#10E589]">
                <FileSpreadsheet className="w-4 h-4" />
                {currentStep.badge || 'Laboratório Visual Office'}
              </div>
              <OfficeVisualLab
                mode={currentStep.officeMode}
                muted={muted}
                onGoalComplete={(xpGain) => {
                  const id = `office-${currentStep.officeMode}`;
                  if (!labSolvedIds.includes(id)) {
                    setLabSolvedIds((prev) => [...prev, id]);
                    setEarnedXp((x) => x + xpGain);
                    updateProgress((prev) => ({ ...prev, xp: prev.xp + xpGain }));
                  }
                }}
              />
            </div>
          )}

          {/* CHOICE STEP */}
          {currentStep.type === 'choice' && (
            <div className="space-y-5">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                  Escolha a resposta certa
                </span>
                <h2 className="font-display text-2xl font-bold text-white leading-snug">
                  {currentStep.prompt}
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {currentStep.options.map((opt, idx) => {
                  const selected = selectedChoice === idx;
                  const eliminated = eliminatedChoices.includes(idx);
                  const locked = status !== 'idle' || eliminated;
                  const isCorrectOpt = idx === currentStep.correctIndex;
                  let cls =
                    'bg-[#121216] border-zinc-800 text-zinc-200 hover:border-[#00A3FF]/60 hover:bg-[#00A3FF]/5';
                  if ((status === 'correct' || status === 'wrong') && isCorrectOpt) {
                    cls = 'bg-[#10E589]/15 border-[#10E589] text-white';
                  } else if (eliminated && !isCorrectOpt) {
                    cls = 'bg-zinc-900/40 border-rose-500/30 text-zinc-500 line-through cursor-not-allowed';
                  } else if (status === 'wrong' && selected) {
                    cls = 'bg-rose-500/15 border-rose-500 text-rose-100';
                  } else if (selected) {
                    cls = 'bg-[#00A3FF]/15 border-[#00A3FF] text-white';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={locked}
                      onClick={() => setSelectedChoice(idx)}
                      className={`w-full text-left rounded-2xl border-2 px-5 py-4 flex items-center gap-4 font-semibold text-sm sm:text-base transition-all ${cls}`}
                    >
                      <span className="w-8 h-8 rounded-lg border border-current/25 flex items-center justify-center text-xs font-bold shrink-0 opacity-80">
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

          {/* FILL STEP */}
          {currentStep.type === 'fill' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#10E589]">
                    Complete a lacuna
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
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
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-700 bg-[#121216] text-xs font-semibold text-zinc-300 hover:border-[#00A3FF]"
                  >
                    {fillUseTyping ? (
                      <>
                        <ListChecks className="w-3.5 h-3.5" /> Usar opções
                      </>
                    ) : (
                      <>
                        <Keyboard className="w-3.5 h-3.5" /> Prefiro digitar
                      </>
                    )}
                  </button>
                )}
              </div>

              <div className="rounded-2xl bg-[#121216] border border-zinc-800 p-6 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-lg sm:text-xl font-mono font-bold text-white">
                  {currentStep.sentenceBefore && <span>{currentStep.sentenceBefore}</span>}
                  <span
                    className={`inline-flex items-center justify-center min-w-[84px] px-3 py-1 rounded-lg border-2 border-dashed ${
                      (fillUseTyping ? typedAnswer.trim() : selectedChoice !== null)
                        ? status === 'correct' || status === 'accepted_special'
                          ? 'border-[#10E589] bg-[#10E589]/15 text-[#6EE7B7] border-solid'
                          : status === 'almost' || status === 'retry'
                            ? 'border-amber-400 bg-amber-500/15 text-amber-200 border-solid'
                            : status === 'wrong'
                              ? 'border-rose-500 bg-rose-500/15 text-rose-200 border-solid'
                              : 'border-[#00A3FF] bg-[#00A3FF]/15 text-[#7DD3FC] border-solid'
                        : 'border-zinc-600 text-zinc-500'
                    }`}
                  >
                    {fillUseTyping
                      ? typedAnswer.trim() || '____'
                      : selectedChoice !== null
                        ? currentStep.options[selectedChoice]
                        : '____'}
                  </span>
                  <span>{currentStep.sentenceAfter}</span>
                </div>
                <p className="text-xs text-zinc-400">Dica: {currentStep.hint}</p>
              </div>

              {fillUseTyping ? (
                <input
                  ref={inputRef}
                  type="text"
                  value={typedAnswer}
                  disabled={status !== 'idle'}
                  onChange={(e) => setTypedAnswer(e.target.value)}
                  placeholder="Digite o termo exato..."
                  autoFocus
                  className="w-full h-14 px-5 rounded-2xl border-2 border-zinc-700 bg-[#121216] font-mono text-base text-white focus:outline-none focus:border-[#00A3FF]"
                />
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {currentStep.options.map((opt, idx) => {
                    const selected = selectedChoice === idx;
                    const eliminated = eliminatedChoices.includes(idx);
                    const locked = status !== 'idle' || eliminated;
                    let cls =
                      'bg-[#121216] border-zinc-800 text-zinc-200 hover:border-[#00A3FF]/60';
                    if (
                      (status === 'correct' || status === 'wrong') &&
                      idx === currentStep.correctIndex
                    ) {
                      cls = 'bg-[#10E589]/15 border-[#10E589] text-[#6EE7B7]';
                    } else if (eliminated) {
                      cls = 'bg-zinc-900/40 border-rose-500/30 text-zinc-500 line-through cursor-not-allowed';
                    } else if (status === 'wrong' && selected) {
                      cls = 'bg-rose-500/15 border-rose-500 text-rose-200';
                    } else if (selected) {
                      cls = 'bg-[#00A3FF]/15 border-[#00A3FF] text-white';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={locked}
                        onClick={() => setSelectedChoice(idx)}
                        className={`rounded-2xl border-2 px-4 py-4 font-mono font-bold text-sm sm:text-base transition-all ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ORDER STEP (Passo a passo em ordem!) */}
          {currentStep.type === 'order' && (
            <div className="space-y-5">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                  Ordene o passo a passo
                </span>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {currentStep.prompt}
                </h2>
              </div>

              <div className="min-h-[120px] rounded-2xl border-2 border-dashed border-zinc-700 bg-[#121216]/80 p-4 space-y-2">
                {pickedOrder.length === 0 ? (
                  <p className="text-sm text-zinc-500">
                    Toque nas etapas abaixo na ordem correta (1ª até a última)...
                  </p>
                ) : (
                  pickedOrder.map((chip, idx) => {
                    const fb = orderFeedback?.[idx];
                    const cls =
                      fb === 'ok'
                        ? 'bg-[#10E589]/15 border-[#10E589] text-white'
                        : fb === 'wrong'
                          ? 'bg-amber-500/15 border-amber-400 text-amber-100'
                          : 'bg-[#00A3FF]/12 border-[#00A3FF]/60 text-white hover:bg-[#00A3FF]/20';
                    return (
                      <button
                        key={chip.id}
                        type="button"
                        disabled={status !== 'idle'}
                        onClick={() => {
                          setOrderFeedback(null);
                          setPickedOrder((prev) => prev.filter((c) => c.id !== chip.id));
                        }}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium flex items-center gap-3 transition-all ${cls}`}
                      >
                        <span className="w-6 h-6 rounded-md bg-black/30 flex items-center justify-center text-xs font-bold shrink-0">
                          {idx + 1}
                        </span>
                        <span className="flex-1">{chip.label}</span>
                      </button>
                    );
                  })
                )}
              </div>

              <div className="space-y-2">
                {orderChips.map((chip) => {
                  const used = pickedOrder.some((p) => p.id === chip.id);
                  if (used) return null;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      disabled={status !== 'idle'}
                      onClick={() => {
                        setOrderFeedback(null);
                        setPickedOrder((prev) => [...prev, chip]);
                      }}
                      className="w-full text-left px-4 py-3 rounded-xl border border-zinc-800 bg-[#121216] hover:border-[#00A3FF]/60 text-sm text-zinc-200 font-medium transition-all"
                    >
                      {chip.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TYPE STEP */}
          {currentStep.type === 'type' && (
            <div className="space-y-5">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Prática por escrito
                </span>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {currentStep.prompt}
                </h2>
              </div>

              <div className="rounded-2xl bg-[#121216] border border-zinc-800 p-5 space-y-1">
                <p className="text-sm sm:text-base text-zinc-200 font-medium">
                  {currentStep.scenario}
                </p>
                {currentStep.hint && (
                  <p className="text-xs text-zinc-400">Dica: {currentStep.hint}</p>
                )}
              </div>

              <input
                ref={inputRef}
                type="text"
                value={typedAnswer}
                disabled={status !== 'idle'}
                onChange={(e) => setTypedAnswer(e.target.value)}
                placeholder="Digite sua resposta ou comando..."
                autoFocus
                className={`w-full h-14 px-5 rounded-2xl border-2 bg-[#121216] font-mono text-base text-white focus:outline-none ${
                  status === 'almost' || status === 'retry'
                    ? 'border-amber-400'
                    : status === 'correct' || status === 'accepted_special'
                      ? 'border-[#10E589]'
                      : status === 'wrong'
                        ? 'border-rose-500'
                        : 'border-zinc-700 focus:border-[#00A3FF]'
                }`}
              />
            </div>
          )}
        </div>

        {/* Fixed bottom check/feedback bar */}
        <div
          className={`sticky bottom-14 md:bottom-0 z-20 border-t-2 transition-colors ${
            status === 'correct' || status === 'accepted_special'
              ? 'bg-[#081C14] border-[#10E589]'
              : status === 'almost' || status === 'retry'
                ? 'bg-[#1F1707] border-amber-400'
                : status === 'wrong'
                  ? 'bg-[#210C12] border-rose-500'
                  : 'bg-[#121216] border-zinc-800'
          }`}
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0 flex-1 space-y-2">
              {status === 'correct' && currentStep.type !== 'guide' && currentStep.type !== 'lab' && currentStep.type !== 'office-lab' && (
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#10E589] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-extrabold text-[#6EE7B7]">
                      {attemptsUsed === 0
                        ? `Excelente! +${lastXpAwarded} XP`
                        : `Acertou na ${attemptsUsed + 1}ª chance! +${lastXpAwarded} XP`}
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-200">{currentStep.explanation}</p>
                  </div>
                </div>
              )}

              {status === 'accepted_special' && currentStep.type !== 'guide' && currentStep.type !== 'lab' && currentStep.type !== 'office-lab' && (
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#10E589] shrink-0 mt-0.5" />
                  <div className="space-y-1.5 min-w-0">
                    <div className="font-extrabold text-[#6EE7B7]">
                      {gradingResult?.message || 'Correto!'} (+{lastXpAwarded} XP)
                    </div>
                    {gradingResult?.tokens && <DiffTokens tokens={gradingResult.tokens} revealExpected />}
                    <p className="text-xs sm:text-sm text-zinc-200">{currentStep.explanation}</p>
                  </div>
                </div>
              )}

              {status === 'almost' && currentStep.type !== 'guide' && currentStep.type !== 'lab' && currentStep.type !== 'office-lab' && gradingResult && (
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
                  <div className="space-y-1.5 min-w-0">
                    <div className="font-extrabold text-amber-200">{gradingResult.message}</div>
                    <DiffTokens tokens={gradingResult.tokens} revealExpected />
                    <p className="text-xs text-amber-100/80">{gradingResult.detailHint}</p>
                  </div>
                </div>
              )}

              {status === 'retry' && currentStep.type !== 'guide' && currentStep.type !== 'lab' && currentStep.type !== 'office-lab' && (
                <div className="flex items-start gap-3">
                  <Lightbulb className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
                  <div className="space-y-1.5 min-w-0">
                    <div className="font-extrabold text-amber-200">
                      Restam {MAX_ATTEMPTS - attemptsUsed}{' '}
                      {MAX_ATTEMPTS - attemptsUsed === 1 ? 'chance' : 'chances'}
                    </div>
                    {(currentStep.type === 'type' ||
                      (currentStep.type === 'fill' && fillUseTyping)) &&
                      gradingResult?.tokens && (
                        <DiffTokens tokens={gradingResult.tokens} revealExpected={false} />
                      )}
                    {retryHint && <p className="text-xs sm:text-sm text-amber-100/90">{retryHint}</p>}
                  </div>
                </div>
              )}

              {status === 'wrong' && currentStep.type !== 'guide' && currentStep.type !== 'lab' && currentStep.type !== 'office-lab' && (
                <div className="flex items-start gap-3">
                  <XCircle className="w-6 h-6 text-rose-400 shrink-0 mt-0.5" />
                  <div className="space-y-1.5 min-w-0">
                    <div className="font-extrabold text-rose-200">
                      Resposta correta: {getCorrectDisplay(currentStep)}
                    </div>
                    {(currentStep.type === 'type' ||
                      (currentStep.type === 'fill' && fillUseTyping)) &&
                      gradingResult?.tokens && (
                        <DiffTokens tokens={gradingResult.tokens} revealExpected />
                      )}
                    <p className="text-xs sm:text-sm text-rose-100/90">{currentStep.explanation}</p>
                  </div>
                </div>
              )}
            </div>

            {status === 'idle' && (
              <button
                type="button"
                disabled={!canCheck()}
                onClick={handleCheck}
                className="w-full sm:w-auto sm:min-w-[180px] rounded-xl bg-[#00A3FF] hover:bg-[#38BDF8] disabled:bg-zinc-800 disabled:text-zinc-500 text-[#0B0B0D] font-extrabold text-xs sm:text-sm uppercase tracking-wide px-6 py-3.5 transition-colors shrink-0"
              >
                {currentStep.type === 'guide'
                  ? 'Entendi, próximo'
                  : currentStep.type === 'lab' || currentStep.type === 'office-lab'
                    ? 'Continuar aula'
                    : 'Verificar'}
              </button>
            )}

            {status === 'almost' && (
              <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => markSolved('accepted_special', attemptsUsed)}
                  className="rounded-xl border border-[#10E589] text-[#6EE7B7] hover:bg-[#10E589]/10 font-bold text-xs px-4 py-3"
                >
                  Aceitar como certa
                </button>
                <button
                  type="button"
                  onClick={handleRetryEdit}
                  className="rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0B0B0D] font-extrabold text-xs uppercase px-5 py-3"
                >
                  Corrigir
                </button>
              </div>
            )}

            {status === 'retry' && (
              <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleRevealAnswer}
                  className="rounded-xl border border-amber-400/50 text-amber-200 hover:bg-amber-500/10 font-semibold text-xs px-4 py-3"
                >
                  Ver resposta
                </button>
                <button
                  type="button"
                  onClick={handleRetryEdit}
                  className="rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0B0B0D] font-extrabold text-xs uppercase px-5 py-3"
                >
                  Tentar novamente
                </button>
              </div>
            )}

            {(status === 'correct' || status === 'accepted_special' || status === 'wrong') && (
              <button
                type="button"
                onClick={() => handleAdvance()}
                className={`w-full sm:w-auto sm:min-w-[180px] rounded-xl text-[#0B0B0D] font-extrabold text-xs sm:text-sm uppercase tracking-wide px-6 py-3.5 shrink-0 ${
                  status === 'wrong'
                    ? 'bg-rose-400 hover:bg-rose-300'
                    : 'bg-[#10E589] hover:bg-[#34f09d]'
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
  // 3) SELECTED COURSE ROADMAP (NÍVEL 0 → PRO)
  // =====================================================================
  if (selectedCourse) {
    const Icon = ICON_MAP[selectedCourse.iconKey];
    const doneInCourse = selectedCourse.lessons.filter((l) =>
      progress.completedLessonIds.includes(l.id),
    ).length;
    const pct = Math.round((doneInCourse / selectedCourse.lessons.length) * 100);
    const nextLesson =
      selectedCourse.lessons.find((l) => !progress.completedLessonIds.includes(l.id)) ||
      selectedCourse.lessons[0];

    return (
      <div className="min-h-[calc(100vh-3.5rem)] bg-[#0B0B0D] text-zinc-100 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <button
            type="button"
            onClick={() => {
              setSelectedCourse(null);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar para todos os cursos
          </button>

          <section className="rounded-3xl bg-[#121216] border border-zinc-800 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
              <div className="flex items-start gap-4">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${
                    selectedCourse.accent === 'blue'
                      ? 'bg-[#00A3FF]/12 border-[#00A3FF]/30 text-[#38BDF8]'
                      : 'bg-[#10E589]/12 border-[#10E589]/30 text-[#10E589]'
                  }`}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    <span>{selectedCourse.category} · Trilha do 0 ao Pro</span>
                    {selectedCourse.isPrivate && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-400/40 text-amber-200 text-[10px] tracking-normal normal-case font-bold">
                        <Lock className="w-3 h-3" />
                        Privado · Só você
                      </span>
                    )}
                  </div>
                  <h1 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                    {selectedCourse.title}
                  </h1>
                  <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl">
                    {selectedCourse.tagline}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-zinc-800/90">
              <div className="flex-1 space-y-1.5 max-w-sm">
                <div className="flex justify-between text-xs font-semibold text-zinc-300 tabular-nums">
                  <span>Progresso do curso</span>
                  <span>
                    {doneInCourse}/{selectedCourse.lessons.length} módulos ({pct}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-zinc-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#00A3FF] to-[#10E589] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {selectedCourse.id === 'pacote-office-completo' && (
                  <button
                    type="button"
                    onClick={() => {
                      setStandaloneOfficeLab('excel-formulas');
                      window.scrollTo({ top: 0, behavior: 'instant' });
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#10E589]/15 border border-[#10E589]/50 hover:bg-[#10E589]/25 text-[#6EE7B7] text-xs font-bold"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    Abrir Laboratório Visual (Excel, Word &amp; PPT)
                  </button>
                )}
                {getLabScenariosForCourse(selectedCourse.id).length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      const first = getLabScenariosForCourse(selectedCourse.id)[0];
                      if (first) {
                        setStandaloneLab(first);
                        window.scrollTo({ top: 0, behavior: 'instant' });
                      }
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#10E589]/15 border border-[#10E589]/50 hover:bg-[#10E589]/25 text-[#6EE7B7] text-xs font-bold"
                  >
                    <Gamepad2 className="w-4 h-4" />
                    Abrir Laboratório ao Vivo
                  </button>
                )}
                {onAskTutor && (
                  <button
                    type="button"
                    onClick={onAskTutor}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-700 hover:border-zinc-500 text-zinc-200 text-xs font-semibold"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Tirar dúvida com Tutor IA
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => startLesson(selectedCourse, nextLesson)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00A3FF] hover:bg-[#38BDF8] text-[#0B0B0D] text-xs sm:text-sm font-bold"
                >
                  <Play className="w-4 h-4 fill-current" />
                  {doneInCourse > 0 ? 'Continuar trilha' : 'Começar do Nível 0'}
                </button>
              </div>
            </div>
          </section>

          {/* 4 Progressive Levels (Nível 0 -> Pro) */}
          <div className="space-y-4">
            {selectedCourse.lessons.map((lesson) => {
              const isDone = progress.completedLessonIds.includes(lesson.id);
              const best = progress.lessonBestScore[lesson.id];
              const guideCount = lesson.steps.filter((s) => s.type === 'guide').length;
              const labCount = lesson.steps.filter(
                (s) => s.type === 'lab' || s.type === 'office-lab',
              ).length;
              const quizCount = lesson.steps.filter(
                (s) => s.type !== 'guide' && s.type !== 'lab' && s.type !== 'office-lab',
              ).length;

              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => startLesson(selectedCourse, lesson)}
                  className={`w-full text-left rounded-2xl border p-5 sm:p-6 flex items-center justify-between gap-4 transition-all hover:-translate-y-0.5 ${
                    isDone
                      ? 'bg-[#091812] border-[#10E589]/40'
                      : 'bg-[#121216] border-zinc-800 hover:border-[#00A3FF]/60'
                  }`}
                >
                  <div className="space-y-2 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={`px-2.5 py-0.5 rounded-md border font-bold ${LEVEL_BADGE_STYLE[lesson.level]}`}
                      >
                        {lesson.level}
                      </span>
                      <span className="text-zinc-500">·</span>
                      <span className="text-zinc-400">
                        {guideCount} guia{guideCount > 1 ? 's' : ''}
                        {labCount > 0 ? ' + laboratório ao vivo' : ''} + {quizCount}{' '}
                        exercício{quizCount > 1 ? 's' : ''}
                      </span>
                      <span className="text-zinc-500">•</span>
                      <span className="text-zinc-400">~{lesson.estimatedMinutes} min</span>
                      <span className="text-zinc-500">•</span>
                      <span className="text-[#10E589] font-semibold">+{lesson.xpReward} XP</span>
                    </div>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                      {lesson.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-400">{lesson.subtitle}</p>
                    {isDone && best !== undefined && (
                      <div className="text-[11px] font-bold text-[#10E589]">
                        Concluído · Melhor precisão: {best}%
                      </div>
                    )}
                  </div>

                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                      isDone
                        ? 'bg-[#10E589] text-[#0B0B0D]'
                        : 'bg-[#00A3FF]/15 border border-[#00A3FF]/40 text-[#38BDF8]'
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
        </div>
      </div>
    );
  }

  // =====================================================================
  // 4) COURSES CATALOG HUB (8 CURSOS DO 0 AO PRO)
  // =====================================================================
  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-[#0B0B0D] text-zinc-100 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 w-[520px] h-[520px] rounded-full bg-[#00A3FF]/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -right-24 w-[420px] h-[420px] rounded-full bg-[#10E589]/8 blur-[120px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-10">
        {/* Header + HUD */}
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            {onBackHome && (
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Voltar aos anos escolares
              </button>
            )}
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#38BDF8]">
              <span className="w-2 h-2 rounded-full bg-[#10E589]" />
              Cursos Práticos · Do 0 ao Pro
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Aprenda passo a passo com guias e exercícios.
            </h1>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              {allCourses.length} trilhas completas do Nível 0 ao Pro com exemplos prontos para copiar, perguntas
              interativas, 3 chances por questão e correção inteligente.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="rounded-2xl bg-[#121216] border border-zinc-800 px-4 py-3 text-center">
              <Zap className="w-4 h-4 text-[#38BDF8] mx-auto mb-1" />
              <div className="text-lg font-extrabold text-white tabular-nums">{progress.xp}</div>
              <div className="text-[11px] text-zinc-400">XP total</div>
            </div>
            <div className="rounded-2xl bg-[#121216] border border-zinc-800 px-4 py-3 text-center">
              <Flame className="w-4 h-4 text-amber-400 mx-auto mb-1" />
              <div className="text-lg font-extrabold text-white tabular-nums">{progress.streak}</div>
              <div className="text-[11px] text-zinc-400">dias seguidos</div>
            </div>
            <div className="rounded-2xl bg-[#121216] border border-zinc-800 px-4 py-3 text-center">
              <CheckCircle2 className="w-4 h-4 text-[#10E589] mx-auto mb-1" />
              <div className="text-lg font-extrabold text-white tabular-nums">
                {totalStats.doneLessons}/{totalStats.totalLessons}
              </div>
              <div className="text-[11px] text-zinc-400">módulos</div>
            </div>
          </div>
        </section>

        {/* Featured Interactive Coding Lab Banner */}
        <section className="rounded-3xl bg-gradient-to-r from-[#091b14] via-[#0e1522] to-[#0d121d] border border-[#10E589]/35 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#10E589]">
              <Gamepad2 className="w-4 h-4" />
              Novo · Laboratório ao Vivo (estilo The Farmer Was Replaced)
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              Escreva código e veja o robô executar na hora!
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Teste comandos passo a passo na <strong>Fazenda de Código</strong> (plantar, regar,
              colher com <code className="text-[#6EE7B7]">for</code>, <code className="text-[#6EE7B7]">if</code> e <code className="text-[#6EE7B7]">def</code>) ou no{' '}
              <strong>Simulador de Sistemas</strong> (validar pedidos, gravar no banco DB e bloquear ataques).
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSelectedCourse(null);
                setStandaloneLab(CODE_FARM_SCENARIOS.find((s) => s.mode === 'farm') ?? CODE_FARM_SCENARIOS[0]);
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#10E589] hover:bg-[#34f09d] text-[#0B0B0D] text-xs font-extrabold"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Fazenda de Código
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedCourse(null);
                setStandaloneLab(CODE_FARM_SCENARIOS.find((s) => s.mode === 'systems') ?? CODE_FARM_SCENARIOS[0]);
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#00A3FF]/15 border border-[#00A3FF]/50 hover:bg-[#00A3FF]/25 text-[#7DD3FC] text-xs font-bold"
            >
              <Gamepad2 className="w-3.5 h-3.5" />
              Simulador de Sistemas
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedCourse(null);
                setStandaloneOfficeLab('excel-formulas');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 border border-emerald-500/40 hover:border-[#10E589] text-[#6EE7B7] text-xs font-bold"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              Office Visual
            </button>
          </div>
        </section>

        {/* Filters + Grading mode */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
          <div
            role="tablist"
            aria-label="Filtrar cursos por categoria"
            className="flex flex-wrap items-center gap-2"
          >
            {TECH_COURSE_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const count =
                cat === 'Todos'
                  ? allCourses.length
                  : allCourses.filter((c) => c.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                    active
                      ? 'bg-[#00A3FF]/15 border-[#00A3FF]/60 text-white'
                      : 'bg-[#121216] border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                  }`}
                >
                  {cat}
                  <span className={`ml-1.5 text-[11px] ${active ? 'text-[#10E589]' : 'text-zinc-500'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-2 shrink-0 self-start md:self-center">
            <span className="text-xs text-zinc-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#10E589]" />
              Correção:
            </span>
            <div className="inline-flex rounded-lg bg-[#121216] border border-zinc-800 p-0.5">
              <button
                type="button"
                onClick={() => setGradingMode('flexible')}
                className={`px-3 py-1 rounded-md text-xs font-bold ${
                  gradingMode === 'flexible'
                    ? 'bg-[#10E589]/20 text-[#6EE7B7]'
                    : 'text-zinc-400'
                }`}
              >
                Flexível
              </button>
              <button
                type="button"
                onClick={() => setGradingMode('strict')}
                className={`px-3 py-1 rounded-md text-xs font-bold ${
                  gradingMode === 'strict'
                    ? 'bg-amber-500/20 text-amber-200'
                    : 'text-zinc-400'
                }`}
              >
                Rigoroso
              </button>
            </div>
          </div>
        </div>

        {/* 8 Interactive Course Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCourses.map((course) => {
            const Icon = ICON_MAP[course.iconKey];
            const isBlue = course.accent === 'blue';
            const done = course.lessons.filter((l) =>
              progress.completedLessonIds.includes(l.id),
            ).length;
            const total = course.lessons.length;
            const pct = Math.round((done / total) * 100);

            return (
              <button
                key={course.id}
                type="button"
                onClick={() => openCourse(course)}
                className={`group text-left rounded-2xl bg-[#121216] border p-6 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-0.5 ${
                  isBlue
                    ? 'border-zinc-800 hover:border-[#00A3FF]/60'
                    : 'border-zinc-800 hover:border-[#10E589]/60'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center border ${
                        isBlue
                          ? 'bg-[#00A3FF]/10 border-[#00A3FF]/25 text-[#38BDF8]'
                          : 'bg-[#10E589]/10 border-[#10E589]/25 text-[#10E589]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-zinc-800/80 border border-zinc-700 text-zinc-200">
                        0 → Pro · {total} módulos
                      </span>
                      {course.isPrivate && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-400/40 text-amber-200">
                          <Lock className="w-3 h-3" />
                          Privado · Só você
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-[11px] uppercase tracking-wider font-medium text-zinc-500">
                      {course.category}
                    </p>
                    <h2 className="font-display text-lg font-bold text-white leading-snug">
                      {course.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {course.tagline}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-zinc-800/80">
                  <div className="h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isBlue ? 'bg-[#00A3FF]' : 'bg-[#10E589]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-400 tabular-nums">
                      {done}/{total} concluídos ({pct}%)
                    </span>
                    <span
                      className={`font-bold inline-flex items-center gap-1 ${
                        isBlue ? 'text-[#38BDF8]' : 'text-[#10E589]'
                      }`}
                    >
                      {done > 0 ? 'Continuar' : 'Começar'}
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </section>
      </div>
    </div>
  );
}
