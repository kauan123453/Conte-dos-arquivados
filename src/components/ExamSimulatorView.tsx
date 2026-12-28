import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Eye,
  Flag,
  History,
  Layers,
  Loader2,
  RotateCcw,
  Shuffle,
  Sparkles,
  Target,
  Trash2,
  XCircle,
} from 'lucide-react';
import { ACTIVE_SUBJECT_IDS, GRADES, SUBJECTS, getGradeById } from '../data/structure';
import type { GradeId, StudentProfile, SubjectId, Topic } from '../types/curriculum';

interface ExamSimulatorViewProps {
  topics: Topic[];
  studentProfile: StudentProfile | null;
  initialTopic?: Topic | null;
  onOpenTopic?: (topic: Topic) => void;
  onOpenStudioWithTopic?: (topic?: Topic | null) => void;
  onOpenAiNotice?: () => void;
}

type SimulatorTab = 'ai' | 'bank';
type DifficultyId = 'facil' | 'medio' | 'enem';
type ExamMode = 'treino' | 'prova';
type QuizStage = 'config' | 'running' | 'result';
type ReviewFilter = 'all' | 'wrong' | 'correct' | 'blank';

interface QuizQuestion {
  id: string;
  subject: string;
  grade: string;
  topicRef: string;
  bnccCode: string;
  statement: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface QuizSession {
  title: string;
  difficulty: DifficultyId;
  mode: ExamMode;
  questions: QuizQuestion[];
  isRetry?: boolean;
}

interface QuizHistoryEntry {
  id: string;
  title: string;
  mode: ExamMode | 'acervo';
  difficulty?: DifficultyId;
  gradeLabel: string;
  subjectLabel: string;
  total: number;
  correct: number;
  wrong: number;
  blank: number;
  score10: number;
  elapsedSeconds: number;
  createdAt: string;
}

interface BankQuestion {
  id: string;
  topic: Topic;
  gradeLabel: string;
  subjectName: string;
  bnccCode: string;
  question: string;
  answer: string;
}

const HISTORY_KEY = 'acervo_bncc_quiz_history_v1';
const LETTERS = ['A', 'B', 'C', 'D', 'E'];

const DIFFICULTY_META: Record<
  DifficultyId,
  { label: string; desc: string; badgeClass: string }
> = {
  facil: {
    label: 'Fácil',
    desc: 'Conceitos essenciais e revisão direta',
    badgeClass:
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
  },
  medio: {
    label: 'Médio',
    desc: 'Nível de prova escolar e domínio BNCC',
    badgeClass:
      'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800',
  },
  enem: {
    label: 'ENEM / Vestibular',
    desc: 'Contextualizada, crítica e interdisciplinar',
    badgeClass:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800',
  },
};

function loadHistory(): QuizHistoryEntry[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 15) : [];
  } catch {
    return [];
  }
}

function saveHistory(entries: QuizHistoryEntry[]) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(entries.slice(0, 15)));
  } catch {
    // Ignora falha de cota do localStorage
  }
}

function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function shuffleArray<T>(list: T[]): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function ExamSimulatorView({
  topics,
  studentProfile,
  initialTopic,
  onOpenTopic,
  onOpenStudioWithTopic,
  onOpenAiNotice,
}: ExamSimulatorViewProps) {
  const [simTab, setSimTab] = useState<SimulatorTab>('ai');

  // Shared curriculum filters
  const [selectedGradeId, setSelectedGradeId] = useState<GradeId | 'all'>(
    initialTopic?.gradeId ?? studentProfile?.preferredGradeId ?? 'all',
  );
  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId | 'all'>(
    initialTopic?.subjectId ?? 'all',
  );
  const [selectedTopicId, setSelectedTopicId] = useState<string>(initialTopic?.id ?? 'all');

  useEffect(() => {
    if (initialTopic) {
      setSelectedGradeId(initialTopic.gradeId);
      setSelectedSubjectId(initialTopic.subjectId);
      setSelectedTopicId(initialTopic.id);
    }
  }, [initialTopic]);

  // Available subjects respecting selected grade (and excluding inactive Ed. Física)
  const availableSubjects = useMemo<SubjectId[]>(() => {
    if (selectedGradeId === 'all') return ACTIVE_SUBJECT_IDS;
    const grade = getGradeById(selectedGradeId);
    return grade ? grade.subjects : ACTIVE_SUBJECT_IDS;
  }, [selectedGradeId]);

  useEffect(() => {
    if (selectedSubjectId !== 'all' && !availableSubjects.includes(selectedSubjectId)) {
      setSelectedSubjectId('all');
      setSelectedTopicId('all');
    }
  }, [availableSubjects, selectedSubjectId]);

  // Filtered topics for dropdown & API context
  const filteredTopics = useMemo(() => {
    return topics.filter((t) => {
      if (selectedGradeId !== 'all' && t.gradeId !== selectedGradeId) return false;
      if (selectedSubjectId !== 'all' && t.subjectId !== selectedSubjectId) return false;
      if (!availableSubjects.includes(t.subjectId)) return false;
      return true;
    });
  }, [topics, selectedGradeId, selectedSubjectId, availableSubjects]);

  useEffect(() => {
    if (selectedTopicId !== 'all' && !filteredTopics.some((t) => t.id === selectedTopicId)) {
      setSelectedTopicId('all');
    }
  }, [filteredTopics, selectedTopicId]);

  const selectedTopic = useMemo(
    () => (selectedTopicId === 'all' ? null : topics.find((t) => t.id === selectedTopicId) ?? null),
    [selectedTopicId, topics],
  );

  // History state
  const [history, setHistory] = useState<QuizHistoryEntry[]>(() => loadHistory());
  const [confirmClearHistory, setConfirmClearHistory] = useState(false);

  const pushHistory = useCallback((entry: QuizHistoryEntry) => {
    setHistory((prev) => {
      const next = [entry, ...prev].slice(0, 15);
      saveHistory(next);
      return next;
    });
  }, []);

  const handleClearHistory = () => {
    setHistory([]);
    saveHistory([]);
    setConfirmClearHistory(false);
  };

  // ===================== AI QUIZ STATE =====================
  const [questionCount, setQuestionCount] = useState<number>(8);
  const [difficulty, setDifficulty] = useState<DifficultyId>('medio');
  const [examMode, setExamMode] = useState<ExamMode>('prova');
  const [quizStage, setQuizStage] = useState<QuizStage>('config');
  const [isGenerating, setIsGenerating] = useState(false);
  const [quizError, setQuizError] = useState<string | null>(null);
  const [session, setSession] = useState<QuizSession | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showBlankWarning, setShowBlankWarning] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (quizStage !== 'running') return undefined;
    const timer = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [quizStage]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const finishAiQuiz = useCallback(
    (activeSession: QuizSession, finalAnswers: Record<string, number>, secs: number) => {
      let correct = 0;
      let wrong = 0;
      let blank = 0;
      activeSession.questions.forEach((q) => {
        const chosen = finalAnswers[q.id];
        if (chosen === undefined) {
          blank += 1;
        } else if (chosen === q.correctIndex) {
          correct += 1;
        } else {
          wrong += 1;
        }
      });
      const total = activeSession.questions.length || 1;
      const score10 = Number(((correct / total) * 10).toFixed(1));
      const gradeLabel =
        selectedGradeId === 'all'
          ? 'Todos os anos'
          : getGradeById(selectedGradeId)?.shortLabel || 'BNCC';
      const subjectLabel =
        selectedSubjectId === 'all'
          ? 'Todas as matérias'
          : SUBJECTS[selectedSubjectId]?.shortName || 'Geral';

      pushHistory({
        id: `h-${Date.now()}`,
        title: activeSession.title,
        mode: activeSession.mode,
        difficulty: activeSession.difficulty,
        gradeLabel,
        subjectLabel,
        total: activeSession.questions.length,
        correct,
        wrong,
        blank,
        score10,
        elapsedSeconds: secs,
        createdAt: new Date().toISOString(),
      });

      setShowBlankWarning(false);
      setReviewFilter('all');
      setQuizStage('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [pushHistory, selectedGradeId, selectedSubjectId],
  );

  // Keyboard shortcuts during running AI quiz
  useEffect(() => {
    if (simTab !== 'ai' || quizStage !== 'running' || !session) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      const currentQ = session.questions[currentIdx];
      if (!currentQ) return;

      const keyUpper = e.key.toUpperCase();
      const letterIdx = LETTERS.indexOf(keyUpper);
      const digitIdx = ['1', '2', '3', '4', '5'].indexOf(e.key);
      const optIdx = letterIdx >= 0 ? letterIdx : digitIdx;

      if (optIdx >= 0 && optIdx < currentQ.options.length) {
        if (session.mode === 'treino' && answers[currentQ.id] !== undefined) return;
        setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }));
      } else if (e.key === 'ArrowRight' && currentIdx < session.questions.length - 1) {
        setCurrentIdx((i) => i + 1);
      } else if (e.key === 'ArrowLeft' && currentIdx > 0) {
        setCurrentIdx((i) => i - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [simTab, quizStage, session, currentIdx, answers]);

  const handleGenerateQuiz = async () => {
    setQuizError(null);
    setIsGenerating(true);
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const gradeObj = selectedGradeId === 'all' ? undefined : getGradeById(selectedGradeId);
    const subjectObj = selectedSubjectId === 'all' ? undefined : SUBJECTS[selectedSubjectId];

    const scope: 'topic' | 'subject' | 'grade' | 'all' = selectedTopic
      ? 'topic'
      : subjectObj
        ? 'subject'
        : gradeObj
          ? 'grade'
          : 'all';

    const sampleTopics = selectedTopic
      ? [selectedTopic.title]
      : shuffleArray(filteredTopics)
          .slice(0, 12)
          .map((t) => `${t.title} (${SUBJECTS[t.subjectId]?.shortName ?? t.subjectId})`);

    try {
      const response = await fetch('/api/studio/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          scope,
          topicTitle: selectedTopic?.title,
          gradeLabel: gradeObj?.label,
          subjectName: subjectObj?.name,
          difficulty,
          questionCount,
          availableTopics: sampleTopics,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data?.error || 'Não foi possível gerar o simulado agora.');
      }

      if (!Array.isArray(data?.questions) || data.questions.length === 0) {
        throw new Error('O simulado voltou sem questões válidas. Tente novamente.');
      }

      const nextSession: QuizSession = {
        title:
          data.quizTitle ||
          (selectedTopic
            ? `Simulado: ${selectedTopic.title}`
            : subjectObj
              ? `Simulado de ${subjectObj.name}`
              : gradeObj
                ? `Simulado ${gradeObj.shortLabel}`
                : 'Simulado Geral BNCC'),
        difficulty,
        mode: examMode,
        questions: data.questions as QuizQuestion[],
      };

      setSession(nextSession);
      setCurrentIdx(0);
      setAnswers({});
      setFlagged({});
      setElapsedSeconds(0);
      setShowBlankWarning(false);
      setQuizStage('running');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') return;
      setQuizError(
        err instanceof Error
          ? err.message
          : 'Erro ao montar as questões. Tente novamente em instantes.',
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRequestFinish = () => {
    if (!session) return;
    const blankCount = session.questions.filter((q) => answers[q.id] === undefined).length;
    if (session.mode === 'prova' && blankCount > 0 && !showBlankWarning) {
      setShowBlankWarning(true);
      return;
    }
    finishAiQuiz(session, answers, elapsedSeconds);
  };

  const handleRetryWrong = () => {
    if (!session) return;
    const wrongQuestions = session.questions.filter(
      (q) => answers[q.id] !== q.correctIndex,
    );
    if (wrongQuestions.length === 0) return;
    setSession({
      title: `Reforço — ${session.title}`,
      difficulty: session.difficulty,
      mode: 'treino',
      questions: wrongQuestions,
      isRetry: true,
    });
    setCurrentIdx(0);
    setAnswers({});
    setFlagged({});
    setElapsedSeconds(0);
    setShowBlankWarning(false);
    setQuizStage('running');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const findMatchingTopic = useCallback(
    (topicRef: string): Topic | null => {
      if (selectedTopic) return selectedTopic;
      const needle = topicRef.trim().toLowerCase();
      if (!needle) return null;
      return (
        topics.find((t) => t.title.toLowerCase() === needle) ||
        topics.find(
          (t) =>
            t.title.toLowerCase().includes(needle) ||
            needle.includes(t.title.toLowerCase().slice(0, 18)),
        ) ||
        null
      );
    },
    [selectedTopic, topics],
  );

  // Results computed metrics
  const resultMetrics = useMemo(() => {
    if (!session) return null;
    let correct = 0;
    let wrong = 0;
    let blank = 0;
    const bySubject: Record<string, { total: number; correct: number }> = {};

    session.questions.forEach((q) => {
      const key = q.subject || 'Geral';
      if (!bySubject[key]) bySubject[key] = { total: 0, correct: 0 };
      bySubject[key].total += 1;
      const chosen = answers[q.id];
      if (chosen === undefined) {
        blank += 1;
      } else if (chosen === q.correctIndex) {
        correct += 1;
        bySubject[key].correct += 1;
      } else {
        wrong += 1;
      }
    });

    const total = session.questions.length;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    const score10 = total > 0 ? Number(((correct / total) * 10).toFixed(1)) : 0;
    const breakdown = Object.entries(bySubject)
      .map(([name, stat]) => ({
        name,
        total: stat.total,
        correct: stat.correct,
        pct: Math.round((stat.correct / stat.total) * 100),
      }))
      .sort((a, b) => a.pct - b.pct);

    return { total, correct, wrong, blank, accuracy, score10, breakdown };
  }, [session, answers]);

  // ===================== BANK (ACERVO OFFLINE) STATE =====================
  const allBankQuestions = useMemo<BankQuestion[]>(() => {
    const out: BankQuestion[] = [];
    filteredTopics.forEach((topic) => {
      const gLabel = getGradeById(topic.gradeId)?.shortLabel ?? topic.gradeId;
      const sName = SUBJECTS[topic.subjectId]?.shortName ?? topic.subjectId;
      topic.reviewQuestions.forEach((rq, idx) => {
        out.push({
          id: `${topic.id}-rq-${idx}`,
          topic,
          gradeLabel: gLabel,
          subjectName: sName,
          bnccCode: topic.bnccCodes[0] || '',
          question: rq.question,
          answer: rq.answer,
        });
      });
    });
    return out;
  }, [filteredTopics]);

  const [bankLimit, setBankLimit] = useState<number>(10);
  const [bankShuffle, setBankShuffle] = useState<boolean>(true);
  const [bankStage, setBankStage] = useState<QuizStage>('config');
  const [bankQueue, setBankQueue] = useState<BankQuestion[]>([]);
  const [bankIdx, setBankIdx] = useState(0);
  const [bankRevealed, setBankRevealed] = useState(false);
  const [bankGrades, setBankGrades] = useState<Record<string, 'right' | 'wrong'>>({});
  const [bankElapsed, setBankElapsed] = useState(0);

  useEffect(() => {
    if (bankStage !== 'running') return undefined;
    const timer = window.setInterval(() => setBankElapsed((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [bankStage]);

  const startBankSession = (customQueue?: BankQuestion[]) => {
    const source =
      customQueue ??
      (bankShuffle ? shuffleArray(allBankQuestions) : allBankQuestions).slice(
        0,
        bankLimit === 0 ? allBankQuestions.length : bankLimit,
      );
    if (source.length === 0) return;
    setBankQueue(source);
    setBankIdx(0);
    setBankRevealed(false);
    setBankGrades({});
    setBankElapsed(0);
    setBankStage('running');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGradeBank = (verdict: 'right' | 'wrong') => {
    const current = bankQueue[bankIdx];
    if (!current) return;
    const nextGrades = { ...bankGrades, [current.id]: verdict };
    setBankGrades(nextGrades);

    if (bankIdx < bankQueue.length - 1) {
      setBankIdx((i) => i + 1);
      setBankRevealed(false);
    } else {
      const correct = Object.values(nextGrades).filter((v) => v === 'right').length;
      const wrong = Object.values(nextGrades).filter((v) => v === 'wrong').length;
      const total = bankQueue.length;
      pushHistory({
        id: `h-bank-${Date.now()}`,
        title: selectedTopic
          ? `Banco do Acervo: ${selectedTopic.title}`
          : 'Banco do Acervo (Revisão Rápida)',
        mode: 'acervo',
        gradeLabel:
          selectedGradeId === 'all'
            ? 'Todos os anos'
            : getGradeById(selectedGradeId)?.shortLabel || 'BNCC',
        subjectLabel:
          selectedSubjectId === 'all'
            ? 'Todas as matérias'
            : SUBJECTS[selectedSubjectId]?.shortName || 'Geral',
        total,
        correct,
        wrong,
        blank: Math.max(0, total - correct - wrong),
        score10: Number(((correct / total) * 10).toFixed(1)),
        elapsedSeconds: bankElapsed,
        createdAt: new Date().toISOString(),
      });
      setBankStage('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Aggregate history stats
  const historySummary = useMemo(() => {
    if (history.length === 0) return null;
    const avg = history.reduce((acc, h) => acc + h.score10, 0) / history.length;
    const best = Math.max(...history.map((h) => h.score10));
    const totalAnswered = history.reduce((acc, h) => acc + h.correct + h.wrong, 0);
    return {
      count: history.length,
      avg: avg.toFixed(1),
      best: best.toFixed(1),
      totalAnswered,
    };
  }, [history]);

  const currentQuestion = session?.questions[currentIdx];
  const currentBankItem = bankQueue[bankIdx];
  const answeredCount = session
    ? session.questions.filter((q) => answers[q.id] !== undefined).length
    : 0;
  const blankCount = session ? session.questions.length - answeredCount : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-blue-950 to-emerald-950 text-white p-6 sm:p-8 shadow-sm">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-300">
              <ClipboardCheck className="w-4 h-4" />
              <span>Simulados &amp; Exercícios BNCC</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Pratique como numa prova real — do 6º ano à 3ª série do Ensino Médio
            </h1>
            <p className="text-sm text-blue-100/90 leading-relaxed">
              Monte simulados inéditos de múltipla escolha (A–E) com gabarito comentado pela IA ou
              revise na hora usando o Banco do Acervo com questões de todos os{' '}
              {topics.length} conteúdos.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-3 text-center">
              <div className="text-xl sm:text-2xl font-bold tabular-nums">
                {topics.reduce((acc, t) => acc + t.reviewQuestions.length, 0)}
              </div>
              <div className="text-[11px] text-blue-100/80">questões no acervo</div>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-3 text-center">
              <div className="text-xl sm:text-2xl font-bold tabular-nums">
                {historySummary ? historySummary.best : '—'}
              </div>
              <div className="text-[11px] text-blue-100/80">melhor nota (0–10)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mode Switch Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Modo de exercícios"
          className="inline-flex rounded-2xl bg-slate-200/70 dark:bg-slate-800/80 p-1 gap-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={simTab === 'ai'}
            onClick={() => setSimTab('ai')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all ${
              simTab === 'ai'
                ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            Simulado IA (A–E)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={simTab === 'bank'}
            onClick={() => setSimTab('bank')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all ${
              simTab === 'bank'
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            Banco do Acervo ({allBankQuestions.length})
          </button>
        </div>

        {onOpenAiNotice && simTab === 'ai' && (
          <button
            type="button"
            onClick={onOpenAiNotice}
            className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 underline underline-offset-2"
          >
            Questões geradas por IA · aviso legal
          </button>
        )}
      </div>

      {/* Shared Curriculum Scope Filters (visible on config screens) */}
      {((simTab === 'ai' && quizStage === 'config') ||
        (simTab === 'bank' && bankStage === 'config')) && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <h2 className="font-display text-base font-semibold">
                1. Escolha o ano, a matéria e o conteúdo
              </h2>
            </div>
            {(selectedGradeId !== 'all' ||
              selectedSubjectId !== 'all' ||
              selectedTopicId !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setSelectedGradeId('all');
                  setSelectedSubjectId('all');
                  setSelectedTopicId('all');
                }}
                className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline"
              >
                Limpar filtros (Geral)
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Ano / Série escolar
              </span>
              <select
                value={selectedGradeId}
                onChange={(e) => {
                  setSelectedGradeId(e.target.value as GradeId | 'all');
                  setSelectedTopicId('all');
                }}
                className="w-full h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Todos os anos (6º EF ao 3º EM)</option>
                {GRADES.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Matéria
              </span>
              <select
                value={selectedSubjectId}
                onChange={(e) => {
                  setSelectedSubjectId(e.target.value as SubjectId | 'all');
                  setSelectedTopicId('all');
                }}
                className="w-full h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Todas as matérias ({availableSubjects.length})</option>
                {availableSubjects.map((sid) => (
                  <option key={sid} value={sid}>
                    {SUBJECTS[sid]?.name ?? sid}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Conteúdo específico
              </span>
              <select
                value={selectedTopicId}
                onChange={(e) => setSelectedTopicId(e.target.value)}
                className="w-full h-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">
                  Todos os conteúdos filtrados ({filteredTopics.length})
                </option>
                {filteredTopics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span>Escopo atual:</span>
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              {selectedTopic
                ? selectedTopic.title
                : `${
                    selectedGradeId === 'all'
                      ? '6º ano ao 3º EM'
                      : getGradeById(selectedGradeId)?.shortLabel
                  } · ${
                    selectedSubjectId === 'all'
                      ? 'todas as matérias'
                      : SUBJECTS[selectedSubjectId]?.shortName
                  } (${filteredTopics.length} conteúdos)`}
            </span>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* TAB 1: SIMULADO IA (MÚLTIPLA ESCOLHA A–E)                         */}
      {/* ================================================================= */}
      {simTab === 'ai' && quizStage === 'config' && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-6 shadow-xs">
          <h2 className="font-display text-base font-semibold">
            2. Configure o formato da prova
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Question count */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Quantidade de questões
              </span>
              <div className="grid grid-cols-4 gap-2">
                {[5, 8, 10, 15].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setQuestionCount(n)}
                    className={`h-11 rounded-xl border text-sm font-semibold transition-all ${
                      questionCount === n
                        ? 'bg-blue-700 border-blue-700 text-white shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Dificuldade
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(['facil', 'medio', 'enem'] as DifficultyId[]).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDifficulty(d)}
                    className={`h-11 rounded-xl border px-2 text-xs sm:text-sm font-semibold transition-all truncate ${
                      difficulty === d
                        ? 'bg-indigo-700 border-indigo-700 text-white shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400'
                    }`}
                  >
                    {d === 'enem' ? 'ENEM' : DIFFICULTY_META[d].label}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {DIFFICULTY_META[difficulty].desc}
              </p>
            </div>

            {/* Mode */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Modo de correção
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setExamMode('prova')}
                  className={`h-11 rounded-xl border px-3 text-xs sm:text-sm font-semibold transition-all ${
                    examMode === 'prova'
                      ? 'bg-emerald-700 border-emerald-700 text-white shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-400'
                  }`}
                >
                  Modo Prova
                </button>
                <button
                  type="button"
                  onClick={() => setExamMode('treino')}
                  className={`h-11 rounded-xl border px-3 text-xs sm:text-sm font-semibold transition-all ${
                    examMode === 'treino'
                      ? 'bg-emerald-700 border-emerald-700 text-white shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-400'
                  }`}
                >
                  Modo Treino
                </button>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {examMode === 'prova'
                  ? 'Cronômetro ativo e gabarito revelado só ao entregar a prova.'
                  : 'Correção e explicação imediata a cada questão respondida.'}
              </p>
            </div>
          </div>

          {quizError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 p-3.5 text-sm text-rose-700 dark:text-rose-300"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{quizError}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Dica: no computador use as teclas <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-[11px]">A</kbd>–<kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-[11px]">E</kbd> e as setas para navegar rápido.
            </p>
            <button
              type="button"
              onClick={handleGenerateQuiz}
              disabled={isGenerating}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-700 to-indigo-600 hover:from-blue-800 hover:to-indigo-700 disabled:opacity-60 text-white font-semibold text-sm px-6 py-3 shadow-sm transition-all"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Montando seu simulado...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Iniciar simulado ({questionCount} questões)
                </>
              )}
            </button>
          </div>
        </section>
      )}

      {/* AI QUIZ RUNNING */}
      {simTab === 'ai' && quizStage === 'running' && session && currentQuestion && (
        <section className="space-y-4">
          {/* Exam Top Bar */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                      DIFFICULTY_META[session.difficulty].badgeClass
                    }`}
                  >
                    {DIFFICULTY_META[session.difficulty].label}
                  </span>
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {session.mode === 'prova' ? 'Modo Prova' : 'Modo Treino'}
                  </span>
                </div>
                <h2 className="font-display text-base sm:text-lg font-bold mt-1 truncate">
                  {session.title}
                </h2>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <div className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-xs font-mono font-semibold text-slate-700 dark:text-slate-200">
                  <Clock className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  {formatDuration(elapsedSeconds)}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setQuizStage('config');
                    setShowBlankWarning(false);
                  }}
                  className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 px-2.5 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Sair
                </button>
              </div>
            </div>

            {/* Progress bar */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <span>
                  Questão {currentIdx + 1} de {session.questions.length}
                </span>
                <span>
                  {answeredCount}/{session.questions.length} respondidas
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 transition-all duration-300"
                  style={{
                    width: `${Math.round((answeredCount / session.questions.length) * 100)}%`,
                  }}
                />
              </div>
            </div>

            {/* Numbered pills */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {session.questions.map((q, idx) => {
                const chosen = answers[q.id];
                const isCurrent = idx === currentIdx;
                const isFlagged = Boolean(flagged[q.id]);
                let pillClass =
                  'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';

                if (chosen !== undefined) {
                  if (session.mode === 'treino') {
                    pillClass =
                      chosen === q.correctIndex
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700'
                        : 'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-700';
                  } else {
                    pillClass =
                      'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-700';
                  }
                }
                if (isFlagged && !isCurrent) {
                  pillClass += ' ring-2 ring-amber-400';
                }
                if (isCurrent) {
                  pillClass =
                    'bg-blue-700 text-white border-blue-700 ring-2 ring-blue-300 dark:ring-blue-700';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setCurrentIdx(idx);
                      setShowBlankWarning(false);
                    }}
                    className={`w-9 h-9 rounded-lg border text-xs font-bold transition-all ${pillClass}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question Card */}
          <article className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-7 space-y-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-blue-700 dark:text-blue-400">
                  {currentQuestion.subject}
                </span>
                <span className="text-slate-300 dark:text-slate-700">•</span>
                <span className="text-slate-600 dark:text-slate-300">
                  {currentQuestion.grade}
                </span>
                {currentQuestion.bnccCode && (
                  <>
                    <span className="text-slate-300 dark:text-slate-700">•</span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {currentQuestion.bnccCode}
                    </span>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() =>
                  setFlagged((prev) => ({
                    ...prev,
                    [currentQuestion.id]: !prev[currentQuestion.id],
                  }))
                }
                className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border transition-colors ${
                  flagged[currentQuestion.id]
                    ? 'bg-amber-50 border-amber-300 text-amber-800 dark:bg-amber-950/40 dark:border-amber-700 dark:text-amber-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                {flagged[currentQuestion.id] ? 'Marcada' : 'Marcar p/ revisar'}
              </button>
            </div>

            {currentQuestion.topicRef && (
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Tema: {currentQuestion.topicRef}
              </p>
            )}

            <p className="text-base sm:text-[17px] leading-relaxed font-medium text-slate-900 dark:text-slate-50 whitespace-pre-line">
              {currentQuestion.statement}
            </p>

            {/* Options A–E */}
            <div className="space-y-2.5">
              {currentQuestion.options.map((option, optIdx) => {
                const chosen = answers[currentQuestion.id];
                const isSelected = chosen === optIdx;
                const isLocked = session.mode === 'treino' && chosen !== undefined;
                const isCorrectOpt = optIdx === currentQuestion.correctIndex;

                let optClass =
                  'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 hover:border-blue-400 hover:bg-blue-50/40 dark:hover:bg-blue-950/30';
                let badgeClass =
                  'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200';

                if (isLocked) {
                  if (isCorrectOpt) {
                    optClass =
                      'border-emerald-400 dark:border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100';
                    badgeClass = 'bg-emerald-600 border-emerald-600 text-white';
                  } else if (isSelected) {
                    optClass =
                      'border-rose-400 dark:border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100';
                    badgeClass = 'bg-rose-600 border-rose-600 text-white';
                  } else {
                    optClass =
                      'border-slate-200 dark:border-slate-800 opacity-65 bg-slate-50 dark:bg-slate-900';
                  }
                } else if (isSelected) {
                  optClass =
                    'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-950 dark:text-blue-50 ring-1 ring-blue-500/40';
                  badgeClass = 'bg-blue-700 border-blue-700 text-white';
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={isLocked}
                    onClick={() => {
                      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optIdx }));
                      setShowBlankWarning(false);
                    }}
                    className={`w-full flex items-start gap-3.5 text-left rounded-xl border p-3.5 sm:p-4 transition-all ${optClass}`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg border shrink-0 flex items-center justify-center text-xs font-bold mt-0.5 ${badgeClass}`}
                    >
                      {LETTERS[optIdx] || optIdx + 1}
                    </span>
                    <span className="text-sm sm:text-[15px] leading-relaxed flex-1">
                      {option}
                    </span>
                    {isLocked && isCorrectOpt && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    )}
                    {isLocked && isSelected && !isCorrectOpt && (
                      <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant feedback in Treino mode */}
            {session.mode === 'treino' && answers[currentQuestion.id] !== undefined && (
              <div
                className={`rounded-xl border p-4 space-y-1.5 text-sm ${
                  answers[currentQuestion.id] === currentQuestion.correctIndex
                    ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-100'
                    : 'border-rose-200 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/30 text-rose-900 dark:text-rose-100'
                }`}
              >
                <div className="font-semibold flex items-center gap-2">
                  {answers[currentQuestion.id] === currentQuestion.correctIndex ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      Resposta correta! (Alternativa {LETTERS[currentQuestion.correctIndex]})
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                      Não foi dessa vez. Gabarito: Alternativa{' '}
                      {LETTERS[currentQuestion.correctIndex]}
                    </>
                  )}
                </div>
                <p className="leading-relaxed opacity-95">{currentQuestion.explanation}</p>
              </div>
            )}

            {/* Inline blank-answer warning for Prova mode */}
            {showBlankWarning && blankCount > 0 && (
              <div className="rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-amber-900 dark:text-amber-200">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                  <span>
                    Você ainda deixou{' '}
                    <strong>
                      {blankCount} {blankCount === 1 ? 'questão' : 'questões'} em branco
                    </strong>
                    . Quer entregar a prova mesmo assim?
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowBlankWarning(false)}
                    className="px-3 py-1.5 rounded-lg border border-amber-300 dark:border-amber-700 text-xs font-semibold hover:bg-amber-100 dark:hover:bg-amber-900/40"
                  >
                    Voltar
                  </button>
                  <button
                    type="button"
                    onClick={() => finishAiQuiz(session, answers, elapsedSeconds)}
                    className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold"
                  >
                    Entregar mesmo assim
                  </button>
                </div>
              </div>
            )}

            {/* Navigation Footer */}
            <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <ArrowLeft className="w-4 h-4" />
                Anterior
              </button>

              {currentIdx < session.questions.length - 1 ? (
                <div className="flex items-center gap-2">
                  {answeredCount === session.questions.length && (
                    <button
                      type="button"
                      onClick={handleRequestFinish}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
                    >
                      <ClipboardCheck className="w-4 h-4" />
                      Entregar
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentIdx((i) => Math.min(session.questions.length - 1, i + 1))
                    }
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold"
                  >
                    Próxima
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleRequestFinish}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm"
                >
                  <ClipboardCheck className="w-4 h-4" />
                  Finalizar e ver nota
                </button>
              )}
            </div>
          </article>
        </section>
      )}

      {/* AI QUIZ RESULTS */}
      {simTab === 'ai' && quizStage === 'result' && session && resultMetrics && (
        <section className="space-y-6">
          {/* Score Card */}
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  <Award className="w-4 h-4" />
                  Resultado do Simulado
                </div>
                <h2 className="font-display text-2xl font-bold">{session.title}</h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {resultMetrics.score10 >= 8
                    ? 'Excelente desempenho! Você demonstrou domínio sólido do conteúdo.'
                    : resultMetrics.score10 >= 6
                      ? 'Bom resultado! Revise as questões erradas abaixo para garantir nota máxima.'
                      : 'Ótimo treino para identificar o que precisa revisar. Leia o gabarito comentado e tente novamente!'}
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div
                  className={`w-28 h-28 rounded-3xl flex flex-col items-center justify-center border-2 ${
                    resultMetrics.score10 >= 7
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-700 dark:text-emerald-300'
                      : resultMetrics.score10 >= 5
                        ? 'bg-amber-50 border-amber-300 text-amber-800 dark:bg-amber-950/40 dark:border-amber-700 dark:text-amber-300'
                        : 'bg-rose-50 border-rose-300 text-rose-800 dark:bg-rose-950/40 dark:border-rose-700 dark:text-rose-300'
                  }`}
                >
                  <span className="text-3xl font-extrabold tabular-nums">
                    {resultMetrics.score10.toFixed(1)}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wide opacity-80">
                    de 10,0
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/70 p-3.5">
                <div className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                  Acertos
                </div>
                <div className="text-xl font-bold text-emerald-900 dark:text-emerald-200 tabular-nums">
                  {resultMetrics.correct} ({resultMetrics.accuracy}%)
                </div>
              </div>
              <div className="rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/70 p-3.5">
                <div className="text-xs text-rose-700 dark:text-rose-400 font-medium">
                  Erros
                </div>
                <div className="text-xl font-bold text-rose-900 dark:text-rose-200 tabular-nums">
                  {resultMetrics.wrong}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3.5">
                <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                  Em branco
                </div>
                <div className="text-xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                  {resultMetrics.blank}
                </div>
              </div>
              <div className="rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/70 p-3.5">
                <div className="text-xs text-blue-700 dark:text-blue-400 font-medium">
                  Tempo total
                </div>
                <div className="text-xl font-bold text-blue-900 dark:text-blue-200 font-mono tabular-nums">
                  {formatDuration(elapsedSeconds)}
                </div>
              </div>
            </div>

            {/* Subject Breakdown */}
            {resultMetrics.breakdown.length > 0 && (
              <div className="space-y-2.5 pt-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Desempenho por matéria
                </h3>
                <div className="space-y-2">
                  {resultMetrics.breakdown.map((item) => (
                    <div key={item.name} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {item.name}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                          {item.correct}/{item.total} ({item.pct}%)
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            item.pct >= 70
                              ? 'bg-emerald-500'
                              : item.pct >= 50
                                ? 'bg-amber-500'
                                : 'bg-rose-500'
                          }`}
                          style={{ width: `${item.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              {resultMetrics.wrong + resultMetrics.blank > 0 && (
                <button
                  type="button"
                  onClick={handleRetryWrong}
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-4 py-2.5"
                >
                  <RotateCcw className="w-4 h-4" />
                  Refazer apenas as que errei ({resultMetrics.wrong + resultMetrics.blank})
                </button>
              )}
              <button
                type="button"
                onClick={() => setQuizStage('config')}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold px-4 py-2.5"
              >
                <Sparkles className="w-4 h-4" />
                Novo simulado
              </button>
            </div>
          </div>

          {/* Commented Answer Key */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-lg font-bold">Gabarito comentado</h3>
              <div className="inline-flex flex-wrap rounded-xl bg-slate-200/70 dark:bg-slate-800 p-1 gap-1 text-xs font-semibold">
                {(
                  [
                    { id: 'all', label: `Todas (${resultMetrics.total})` },
                    { id: 'wrong', label: `Errei (${resultMetrics.wrong})` },
                    { id: 'correct', label: `Acertei (${resultMetrics.correct})` },
                    { id: 'blank', label: `Em branco (${resultMetrics.blank})` },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setReviewFilter(f.id)}
                    className={`px-3 py-1.5 rounded-lg transition-colors ${
                      reviewFilter === f.id
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {session.questions
              .map((q, originalIdx) => ({ q, originalIdx }))
              .filter(({ q }) => {
                const chosen = answers[q.id];
                if (reviewFilter === 'correct') return chosen === q.correctIndex;
                if (reviewFilter === 'wrong')
                  return chosen !== undefined && chosen !== q.correctIndex;
                if (reviewFilter === 'blank') return chosen === undefined;
                return true;
              })
              .map(({ q, originalIdx }) => {
                const chosen = answers[q.id];
                const isCorrect = chosen === q.correctIndex;
                const isBlank = chosen === undefined;
                const matchedTopic = findMatchingTopic(q.topicRef);

                return (
                  <article
                    key={q.id}
                    className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-slate-900 dark:text-slate-100">
                          Questão {originalIdx + 1}
                        </span>
                        <span className="text-blue-700 dark:text-blue-400 font-semibold">
                          {q.subject}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">{q.grade}</span>
                        {q.bnccCode && (
                          <span className="font-mono text-[11px] text-slate-400">
                            {q.bnccCode}
                          </span>
                        )}
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 font-semibold px-2.5 py-0.5 rounded-full ${
                          isCorrect
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : isBlank
                              ? 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                              : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" /> Acertou
                          </>
                        ) : isBlank ? (
                          'Em branco'
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5" /> Errou
                          </>
                        )}
                      </span>
                    </div>

                    <p className="text-sm sm:text-[15px] leading-relaxed text-slate-900 dark:text-slate-100">
                      {q.statement}
                    </p>

                    <div className="space-y-1.5">
                      {q.options.map((opt, oi) => {
                        const optCorrect = oi === q.correctIndex;
                        const optChosen = oi === chosen;
                        return (
                          <div
                            key={oi}
                            className={`flex items-start gap-2.5 rounded-lg px-3 py-2 text-xs sm:text-sm border ${
                              optCorrect
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-950 dark:bg-emerald-950/40 dark:border-emerald-700 dark:text-emerald-100 font-medium'
                                : optChosen
                                  ? 'bg-rose-50 border-rose-300 text-rose-950 dark:bg-rose-950/40 dark:border-rose-700 dark:text-rose-100'
                                  : 'border-transparent text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            <span className="font-bold shrink-0">{LETTERS[oi]})</span>
                            <span className="flex-1">{opt}</span>
                            {optCorrect && (
                              <span className="text-[11px] font-bold uppercase shrink-0">
                                Gabarito
                              </span>
                            )}
                            {optChosen && !optCorrect && (
                              <span className="text-[11px] font-bold uppercase shrink-0">
                                Sua escolha
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3.5 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        Explicação:{' '}
                      </span>
                      {q.explanation}
                    </div>

                    {(matchedTopic && onOpenTopic) || onOpenStudioWithTopic ? (
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        {matchedTopic && onOpenTopic && (
                          <button
                            type="button"
                            onClick={() => onOpenTopic(matchedTopic)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            Revisar capítulo: {matchedTopic.title}
                          </button>
                        )}
                        {onOpenStudioWithTopic && (
                          <button
                            type="button"
                            onClick={() => onOpenStudioWithTopic(matchedTopic)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-400 hover:underline"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            Aprofundar no Estúdio IA
                          </button>
                        )}
                      </div>
                    ) : null}
                  </article>
                );
              })}
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* TAB 2: BANCO DO ACERVO (INSTANTÂNEO / OFFLINE)                    */}
      {/* ================================================================= */}
      {simTab === 'bank' && bankStage === 'config' && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-6 shadow-xs">
          <div className="space-y-1">
            <h2 className="font-display text-base font-semibold">
              2. Revisão rápida com o Banco do Acervo (instantâneo e sem internet)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Responda mentalmente ou no caderno, revele o gabarito oficial do capítulo e marque se
              você acertou para calcular sua nota.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Quantas questões puxar?
              </span>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { val: 5, label: '5' },
                  { val: 10, label: '10' },
                  { val: 20, label: '20' },
                  { val: 0, label: `Todas (${allBankQuestions.length})` },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => setBankLimit(opt.val)}
                    className={`h-11 rounded-xl border text-xs sm:text-sm font-semibold px-2 transition-all truncate ${
                      bankLimit === opt.val
                        ? 'bg-emerald-700 border-emerald-700 text-white'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-400'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Ordem das questões
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setBankShuffle(true)}
                  className={`h-11 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 ${
                    bankShuffle
                      ? 'bg-emerald-700 border-emerald-700 text-white'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <Shuffle className="w-4 h-4" />
                  Embaralhar
                </button>
                <button
                  type="button"
                  onClick={() => setBankShuffle(false)}
                  className={`h-11 rounded-xl border text-xs sm:text-sm font-semibold ${
                    !bankShuffle
                      ? 'bg-emerald-700 border-emerald-700 text-white'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  Na ordem
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end pt-2 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              disabled={allBankQuestions.length === 0}
              onClick={() => startBankSession()}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-semibold text-sm px-6 py-3 shadow-sm"
            >
              Começar revisão agora
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* BANK RUNNING */}
      {simTab === 'bank' && bankStage === 'running' && currentBankItem && (
        <section className="space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                Banco do Acervo · {bankIdx + 1} de {bankQueue.length}
              </span>
              <div className="flex items-center gap-3">
                <span className="font-mono font-semibold text-slate-600 dark:text-slate-300">
                  {formatDuration(bankElapsed)}
                </span>
                <button
                  type="button"
                  onClick={() => setBankStage('config')}
                  className="text-slate-500 hover:text-slate-900 dark:hover:text-white"
                >
                  Sair
                </button>
              </div>
            </div>
            <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${Math.round(((bankIdx + 1) / bankQueue.length) * 100)}%` }}
              />
            </div>
          </div>

          <article className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-7 space-y-5 shadow-xs">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {currentBankItem.subjectName}
              </span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="text-slate-600 dark:text-slate-300">
                {currentBankItem.gradeLabel}
              </span>
              {currentBankItem.bnccCode && (
                <>
                  <span className="text-slate-300 dark:text-slate-700">•</span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {currentBankItem.bnccCode}
                  </span>
                </>
              )}
            </div>

            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Capítulo: {currentBankItem.topic.title}
            </p>

            <h3 className="text-base sm:text-lg font-semibold leading-relaxed text-slate-900 dark:text-slate-50">
              {currentBankItem.question}
            </h3>

            {!bankRevealed ? (
              <button
                type="button"
                onClick={() => setBankRevealed(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm px-6 py-3"
              >
                <Eye className="w-4 h-4" />
                Ver resposta comentada
              </button>
            ) : (
              <div className="space-y-4">
                <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800 p-4 text-sm leading-relaxed text-emerald-950 dark:text-emerald-100">
                  <div className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400 mb-1">
                    Resposta esperada
                  </div>
                  {currentBankItem.answer}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="grid grid-cols-2 gap-2.5 sm:flex">
                    <button
                      type="button"
                      onClick={() => handleGradeBank('wrong')}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold px-4 py-2.5"
                    >
                      <XCircle className="w-4 h-4" />
                      Preciso revisar
                    </button>
                    <button
                      type="button"
                      onClick={() => handleGradeBank('right')}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Acertei!
                    </button>
                  </div>

                  {onOpenTopic && (
                    <button
                      type="button"
                      onClick={() => onOpenTopic(currentBankItem.topic)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Abrir capítulo completo
                    </button>
                  )}
                </div>
              </div>
            )}
          </article>
        </section>
      )}

      {/* BANK RESULT */}
      {simTab === 'bank' && bankStage === 'result' && (
        <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5 shadow-xs">
          {(() => {
            const right = Object.values(bankGrades).filter((v) => v === 'right').length;
            const wrongItems = bankQueue.filter((q) => bankGrades[q.id] === 'wrong');
            const total = bankQueue.length || 1;
            const score10 = ((right / total) * 10).toFixed(1);
            return (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      Revisão concluída
                    </div>
                    <h2 className="font-display text-2xl font-bold">
                      Você acertou {right} de {total} questões
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      Tempo total: {formatDuration(bankElapsed)}
                    </p>
                  </div>
                  <div className="w-24 h-24 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border-2 border-emerald-300 dark:border-emerald-700 flex flex-col items-center justify-center shrink-0">
                    <span className="text-2xl font-extrabold text-emerald-800 dark:text-emerald-300 tabular-nums">
                      {score10}
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-700/80 dark:text-emerald-400/80">
                      de 10,0
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  {wrongItems.length > 0 && (
                    <button
                      type="button"
                      onClick={() => startBankSession(wrongItems)}
                      className="inline-flex items-center gap-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-4 py-2.5"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Refazer as {wrongItems.length} para revisar
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setBankStage('config')}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2.5"
                  >
                    Nova revisão
                  </button>
                </div>
              </>
            );
          })()}
        </section>
      )}

      {/* ================================================================= */}
      {/* HISTORY SECTION (persisted in localStorage)                       */}
      {/* ================================================================= */}
      {history.length > 0 &&
        quizStage !== 'running' &&
        bankStage !== 'running' && (
          <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <History className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                <h2 className="font-display text-base font-semibold">
                  Histórico de simulados
                </h2>
              </div>

              {!confirmClearHistory ? (
                <button
                  type="button"
                  onClick={() => setConfirmClearHistory(true)}
                  className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-rose-600 dark:hover:text-rose-400"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Limpar histórico
                </button>
              ) : (
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-600 dark:text-slate-300">Apagar tudo?</span>
                  <button
                    type="button"
                    onClick={handleClearHistory}
                    className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-semibold"
                  >
                    Confirmar
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClearHistory(false)}
                    className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700"
                  >
                    Cancelar
                  </button>
                </div>
              )}
            </div>

            {historySummary && (
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                  <div className="text-lg font-bold tabular-nums">{historySummary.count}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    simulados feitos
                  </div>
                </div>
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                  <div className="text-lg font-bold tabular-nums">{historySummary.avg}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    média geral
                  </div>
                </div>
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                  <div className="text-lg font-bold tabular-nums">
                    {historySummary.totalAnswered}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    questões respondidas
                  </div>
                </div>
              </div>
            )}

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {history.slice(0, 8).map((item) => (
                <div
                  key={item.id}
                  className="py-3 flex items-center justify-between gap-3 text-sm"
                >
                  <div className="min-w-0">
                    <div className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-x-2">
                      <span>{item.gradeLabel}</span>
                      <span>•</span>
                      <span>{item.subjectLabel}</span>
                      <span>•</span>
                      <span>
                        {item.mode === 'acervo'
                          ? 'Banco do Acervo'
                          : item.mode === 'prova'
                            ? 'Modo Prova'
                            : 'Modo Treino'}
                      </span>
                      <span>•</span>
                      <span>{formatDuration(item.elapsedSeconds)}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div
                      className={`text-base font-bold tabular-nums ${
                        item.score10 >= 7
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : item.score10 >= 5
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {item.score10.toFixed(1)}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      {item.correct}/{item.total}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
    </div>
  );
}
