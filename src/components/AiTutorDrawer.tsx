import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Cloud,
  HardDrive,
  History,
  MessageSquarePlus,
  Pencil,
  RotateCcw,
  Search,
  Send,
  Sparkles,
  Square,
  Trash2,
  X,
} from 'lucide-react';
import tutorIconImg from '../assets/images/tutor_ia_minimal_1798430132323.jpg';
import { getGradeById, SUBJECTS } from '../data/structure';
import {
  deleteTutorChatCloud,
  fetchUserTutorChats,
  generateTutorChatId,
  importLocalTutorChatsToCloud,
  loadLocalTutorChats,
  renameTutorChatCloud,
  saveLocalTutorChats,
  saveTutorChatCloud,
} from '../lib/storage';
import type {
  StudentProfile,
  Topic,
  TutorChatMessage,
  TutorChatThread,
} from '../types/curriculum';
import { SafeMarkdown } from '../utils/safeMarkdown';
import { consumeSseStream } from '../utils/sseClient';

interface AiTutorDrawerProps {
  isOpen: boolean;
  topic: Topic | null;
  studentProfile: StudentProfile | null;
  userId?: string | null;
  onClose: () => void;
  onOpenAiNotice?: () => void;
  onOpenStudio?: (topic?: Topic | null) => void;
  onOpenAuth?: () => void;
}

const ACTIVE_CHAT_STORAGE_KEY = 'acervo_bncc_active_tutor_chat_v1';

const QUICK_PROMPTS_WITH_TOPIC = [
  'Resuma este capítulo em 5 tópicos fáceis',
  'Explique cada ato de forma bem simples',
  'Crie 3 questões estilo ENEM com gabarito',
  'Monte um mini esquema de mapa mental em texto',
];

const QUICK_PROMPTS_GENERAL = [
  'Resumo completo da Ditadura Militar',
  'Explique a Queda da Bastilha passo a passo',
  'Me ajude com uma dúvida de Matemática',
  'Como organizar um cronograma semanal BNCC?',
];

function buildSmartTitle(rawQuestion: string): string {
  const cleaned = rawQuestion
    .replace(/\s+/g, ' ')
    .replace(/^(oi|olá|ola|ei|por favor|pfv|me explica|me explique|explique|fale sobre|qual é|o que é|quero um|quero uma|cria um|crie um)\s+/i, '')
    .replace(/[?!.]+$/, '')
    .trim();
  const base = cleaned || rawQuestion.replace(/\s+/g, ' ').trim();
  if (!base) return 'Nova conversa';
  const capitalized = base.charAt(0).toUpperCase() + base.slice(1);
  return capitalized.length > 52 ? `${capitalized.slice(0, 51).trim()}…` : capitalized;
}

function formatRelativeDate(ms: number): string {
  const now = new Date();
  const target = new Date(ms);
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startTarget = new Date(target.getFullYear(), target.getMonth(), target.getDate()).getTime();
  const diffDays = Math.round((startToday - startTarget) / 86_400_000);
  if (diffDays === 0) return 'Hoje';
  if (diffDays === 1) return 'Ontem';
  if (diffDays < 7) return `Há ${diffDays}d`;
  return target.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
}

export function AiTutorDrawer({
  isOpen,
  topic,
  studentProfile,
  userId = null,
  onClose,
  onOpenAiNotice,
  onOpenStudio,
  onOpenAuth,
}: AiTutorDrawerProps) {
  const [threads, setThreads] = useState<TutorChatThread[]>(() => loadLocalTutorChats());
  const [activeChatId, setActiveChatId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(ACTIVE_CHAT_STORAGE_KEY);
    } catch {
      return null;
    }
  });
  const [cloudSyncedIds, setCloudSyncedIds] = useState<Set<string>>(() => new Set());
  const [cloudLoading, setCloudLoading] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  const [historyOpen, setHistoryOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true,
  );
  const [historySearch, setHistorySearch] = useState('');
  const [editingChatId, setEditingChatId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [error, setError] = useState('');
  const [lastQuestion, setLastQuestion] = useState('');

  const endRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const loadedUidRef = useRef<string | null>(null);
  const threadsRef = useRef<TutorChatThread[]>(threads);
  const cloudSyncedRef = useRef<Set<string>>(cloudSyncedIds);

  useEffect(() => {
    threadsRef.current = threads;
  }, [threads]);

  useEffect(() => {
    cloudSyncedRef.current = cloudSyncedIds;
  }, [cloudSyncedIds]);

  // Persist active chat selection across page reloads
  useEffect(() => {
    try {
      if (activeChatId) {
        localStorage.setItem(ACTIVE_CHAT_STORAGE_KEY, activeChatId);
      } else {
        localStorage.removeItem(ACTIVE_CHAT_STORAGE_KEY);
      }
    } catch {
      // ignore storage quota errors
    }
  }, [activeChatId]);

  // Sync conversations from Firestore when user is logged in (once per uid change)
  useEffect(() => {
    if (!userId) {
      loadedUidRef.current = null;
      setCloudSyncedIds(new Set());
      return;
    }
    if (loadedUidRef.current === userId) return;
    loadedUidRef.current = userId;

    let cancelled = false;
    setCloudLoading(true);

    (async () => {
      try {
        const cloudChats = await fetchUserTutorChats(userId);
        const cloudIds = new Set(cloudChats.map((c) => c.id));
        const localChats = loadLocalTutorChats();

        // Import any guest/local conversations into the user's cloud account
        const importedCount = await importLocalTutorChatsToCloud(
          userId,
          localChats,
          cloudIds,
        );

        let merged = cloudChats;
        if (importedCount > 0) {
          const localOnly = localChats.filter(
            (c) => !cloudIds.has(c.id) && c.messages.length > 0,
          );
          merged = [...localOnly, ...cloudChats].sort(
            (a, b) => b.updatedAtMs - a.updatedAtMs,
          );
          localOnly.forEach((c) => cloudIds.add(c.id));
        }

        if (!cancelled) {
          setThreads(merged);
          saveLocalTutorChats(merged);
          setCloudSyncedIds(cloudIds);
          setActiveChatId((prev) =>
            prev && merged.some((c) => c.id === prev) ? prev : (merged[0]?.id ?? null),
          );
        }
      } catch {
        // Fallback silently to local conversations if cloud fetch fails
        if (!cancelled) {
          setSyncStatus('error');
        }
      } finally {
        if (!cancelled) setCloudLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  // If the stored activeChatId no longer exists, pick the newest thread (or null for new chat)
  useEffect(() => {
    if (activeChatId && !threads.some((t) => t.id === activeChatId)) {
      setActiveChatId(threads[0]?.id ?? null);
    }
  }, [activeChatId, threads]);

  const activeThread = useMemo(
    () => (activeChatId ? threads.find((t) => t.id === activeChatId) ?? null : null),
    [activeChatId, threads],
  );

  const messages = activeThread?.messages ?? [];

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages.length, loading, isOpen, activeChatId]);

  useEffect(() => {
    if (!loading) {
      setElapsedSec(0);
      return;
    }
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [loading]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const filteredThreads = useMemo(() => {
    const q = historySearch.trim().toLowerCase();
    if (!q) return threads;
    return threads.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        (t.topicTitle && t.topicTitle.toLowerCase().includes(q)) ||
        t.messages.some((m) => m.text.toLowerCase().includes(q)),
    );
  }, [threads, historySearch]);

  const persistThread = useCallback(
    async (thread: TutorChatThread) => {
      // Save locally first so refresh never loses data
      setThreads((prev) => {
        const without = prev.filter((t) => t.id !== thread.id);
        const next = [thread, ...without]
          .sort((a, b) => b.updatedAtMs - a.updatedAtMs)
          .slice(0, 50);
        saveLocalTutorChats(next);
        return next;
      });

      if (!userId || thread.messages.length === 0) return;

      setSyncStatus('saving');
      const exists = cloudSyncedRef.current.has(thread.id);
      try {
        await saveTutorChatCloud(
          userId,
          {
            id: thread.id,
            title: thread.title,
            topicId: thread.topicId,
            topicTitle: thread.topicTitle,
            messages: thread.messages,
          },
          exists,
        );
        if (!exists) {
          setCloudSyncedIds((prev) => {
            const next = new Set(prev);
            next.add(thread.id);
            return next;
          });
        }
        setSyncStatus('saved');
      } catch {
        setSyncStatus('error');
      }
    },
    [userId],
  );

  if (!isOpen) return null;

  const subject = topic ? SUBJECTS[topic.subjectId] : null;
  const grade = topic ? getGradeById(topic.gradeId) : null;
  const profileGrade = studentProfile?.preferredGradeId
    ? getGradeById(studentProfile.preferredGradeId)
    : null;

  const stopGeneration = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setLoading(false);
  };

  const handleNewChat = () => {
    stopGeneration();
    setActiveChatId(null);
    setError('');
    setInput('');
    setConfirmDeleteId(null);
    setEditingChatId(null);
    if (window.innerWidth < 768) {
      setHistoryOpen(false);
    }
  };

  const handleSelectChat = (chatId: string) => {
    stopGeneration();
    setActiveChatId(chatId);
    setError('');
    setConfirmDeleteId(null);
    setEditingChatId(null);
    if (window.innerWidth < 768) {
      setHistoryOpen(false);
    }
  };

  const handleStartRename = (thread: TutorChatThread) => {
    setEditingChatId(thread.id);
    setEditingTitle(thread.title);
    setConfirmDeleteId(null);
  };

  const handleSaveRename = async (chatId: string) => {
    const clean = editingTitle.trim();
    setEditingChatId(null);
    if (!clean) return;

    setThreads((prev) => {
      const next = prev.map((t) =>
        t.id === chatId ? { ...t, title: clean, updatedAtMs: Date.now() } : t,
      );
      saveLocalTutorChats(next);
      return next;
    });

    if (userId && cloudSyncedRef.current.has(chatId)) {
      setSyncStatus('saving');
      try {
        await renameTutorChatCloud(userId, chatId, clean);
        setSyncStatus('saved');
      } catch {
        setSyncStatus('error');
      }
    }
  };

  const handleDeleteChat = async (chatId: string) => {
    setConfirmDeleteId(null);
    if (activeChatId === chatId) {
      stopGeneration();
      setActiveChatId(null);
    }
    setThreads((prev) => {
      const next = prev.filter((t) => t.id !== chatId);
      saveLocalTutorChats(next);
      return next;
    });
    if (userId && cloudSyncedRef.current.has(chatId)) {
      setCloudSyncedIds((prev) => {
        const next = new Set(prev);
        next.delete(chatId);
        return next;
      });
      try {
        await deleteTutorChatCloud(userId, chatId);
      } catch {
        setSyncStatus('error');
      }
    }
  };

  const sendQuestion = async (rawText: string) => {
    const question = rawText.trim();
    if (!question || loading) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const clientTimeout = window.setTimeout(() => {
      controller.abort('timeout');
    }, 45_000);

    const nowMs = Date.now();
    const existingThread = activeChatId
      ? threadsRef.current.find((t) => t.id === activeChatId) ?? null
      : null;

    const chatId = existingThread?.id ?? generateTutorChatId();
    const threadTitle = existingThread?.title ?? buildSmartTitle(question);
    const threadTopicId = existingThread?.topicId ?? topic?.id;
    const threadTopicTitle = existingThread?.topicTitle ?? topic?.title;

    const priorHistory = (existingThread?.messages ?? []).slice(-8).map((m) => ({
      role: m.role,
      text: m.text,
    }));

    const userMsg: TutorChatMessage = {
      id: `u-${nowMs}`,
      role: 'user',
      text: question,
      createdAtMs: nowMs,
    };
    const assistantId = `a-${nowMs + 1}`;
    const placeholderAssistant: TutorChatMessage = {
      id: assistantId,
      role: 'assistant',
      text: '',
      createdAtMs: nowMs + 1,
    };

    const baseMessages = [...(existingThread?.messages ?? []), userMsg];
    const optimisticThread: TutorChatThread = {
      id: chatId,
      ownerId: userId ?? 'local',
      title: threadTitle,
      topicId: threadTopicId,
      topicTitle: threadTopicTitle,
      messages: [...baseMessages, placeholderAssistant],
      updatedAtMs: nowMs,
    };

    setActiveChatId(chatId);
    setThreads((prev) => {
      const without = prev.filter((t) => t.id !== chatId);
      const next = [optimisticThread, ...without].slice(0, 50);
      saveLocalTutorChats(
        next.map((t) =>
          t.id === chatId ? { ...t, messages: baseMessages } : t,
        ),
      );
      return next;
    });

    setLastQuestion(question);
    setInput('');
    setError('');
    setLoading(true);

    let accumulated = '';
    try {
      await consumeSseStream({
        url: '/api/tutor/stream',
        body: {
          question,
          history: priorHistory,
          topicContext: topic
            ? {
                title: topic.title,
                gradeLabel: grade?.label,
                subjectName: subject?.name,
                bnccCodes: topic.bnccCodes,
                summary: topic.summary,
                actsSummary: topic.acts
                  .map((a) => `${a.label}: ${a.title} — ${a.keyPoint}`)
                  .join('\n'),
              }
            : undefined,
          studentProfile: studentProfile
            ? {
                name: studentProfile.displayName,
                age: studentProfile.age,
                gradeLabel: profileGrade?.label,
                studyGoal: studentProfile.studyGoal,
              }
            : undefined,
        },
        signal: controller.signal,
        onDelta: (chunk) => {
          accumulated += chunk;
          setThreads((prev) =>
            prev.map((t) =>
              t.id === chatId
                ? {
                    ...t,
                    messages: t.messages.map((m) =>
                      m.id === assistantId ? { ...m, text: accumulated } : m,
                    ),
                  }
                : t,
            ),
          );
        },
      });

      if (!accumulated.trim()) {
        throw new Error('Não recebi texto da IA. Tente novamente.');
      }

      // Persist completed conversation once (saves Firestore writes!)
      const finalThread: TutorChatThread = {
        id: chatId,
        ownerId: userId ?? 'local',
        title: threadTitle,
        topicId: threadTopicId,
        topicTitle: threadTopicTitle,
        messages: [
          ...baseMessages,
          {
            id: assistantId,
            role: 'assistant',
            text: accumulated,
            createdAtMs: Date.now(),
          },
        ],
        updatedAtMs: Date.now(),
      };
      await persistThread(finalThread);
    } catch (err) {
      if (controller.signal.aborted && controller.signal.reason === 'timeout') {
        setError(
          'A resposta passou de 45s. Tente uma pergunta mais curta ou clique em tentar novamente.',
        );
      } else if (!controller.signal.aborted) {
        const message =
          err instanceof Error ? err.message : 'Erro de conexão com o tutor de IA.';
        setError(message);
      }

      if (accumulated.trim()) {
        const partialThread: TutorChatThread = {
          id: chatId,
          ownerId: userId ?? 'local',
          title: threadTitle,
          topicId: threadTopicId,
          topicTitle: threadTopicTitle,
          messages: [
            ...baseMessages,
            {
              id: assistantId,
              role: 'assistant',
              text: accumulated,
              createdAtMs: Date.now(),
            },
          ],
          updatedAtMs: Date.now(),
        };
        await persistThread(partialThread);
      } else {
        // Save the user's question so it doesn't vanish on error either
        const failedThread: TutorChatThread = {
          id: chatId,
          ownerId: userId ?? 'local',
          title: threadTitle,
          topicId: threadTopicId,
          topicTitle: threadTopicTitle,
          messages: baseMessages,
          updatedAtMs: Date.now(),
        };
        await persistThread(failedThread);
      }
    } finally {
      window.clearTimeout(clientTimeout);
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setLoading(false);
    }
  };

  const quickPrompts = topic ? QUICK_PROMPTS_WITH_TOPIC : QUICK_PROMPTS_GENERAL;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Tutor de Estudos IA"
    >
      <div
        className={`w-full h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col animate-drawer-enter transition-[max-width] duration-200 ${
          historyOpen ? 'max-w-3xl' : 'max-w-lg'
        }`}
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-500 shrink-0" />

        <div className="flex-1 flex min-h-0 relative">
          {/* Sidebar: Saved Conversations (ChatGPT / Gemini style) */}
          {historyOpen && (
            <aside className="absolute md:static inset-y-0 left-0 z-20 w-72 md:w-64 bg-slate-50 dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 flex flex-col shadow-xl md:shadow-none shrink-0">
              <div className="p-3 border-b border-slate-200 dark:border-slate-800 space-y-2.5 shrink-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Conversas ({threads.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setHistoryOpen(false)}
                    aria-label="Ocultar histórico"
                    className="md:hidden p-1 rounded-lg text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleNewChat}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-blue-700 to-indigo-600 hover:from-blue-800 hover:to-indigo-700 text-white text-xs font-semibold shadow-xs transition-all"
                >
                  <MessageSquarePlus className="w-4 h-4" />
                  Nova conversa
                </button>

                {threads.length > 3 && (
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={historySearch}
                      onChange={(e) => setHistorySearch(e.target.value)}
                      placeholder="Buscar conversa..."
                      className="w-full h-8 pl-8 pr-2.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                )}
              </div>

              <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {cloudLoading ? (
                  <p className="text-xs text-slate-400 text-center py-6">
                    Sincronizando conversas...
                  </p>
                ) : filteredThreads.length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-6 px-3 leading-relaxed">
                    {threads.length === 0
                      ? 'Suas conversas ficam salvas aqui automaticamente para continuar depois.'
                      : 'Nenhuma conversa encontrada.'}
                  </p>
                ) : (
                  filteredThreads.map((thread) => {
                    const isActive = thread.id === activeChatId;
                    const isEditing = editingChatId === thread.id;
                    const isConfirming = confirmDeleteId === thread.id;

                    return (
                      <div
                        key={thread.id}
                        className={`group rounded-xl p-2 transition-colors ${
                          isActive
                            ? 'bg-blue-100/80 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/80'
                            : 'border border-transparent hover:bg-slate-200/60 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        {isEditing ? (
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              handleSaveRename(thread.id);
                            }}
                            className="flex items-center gap-1"
                          >
                            <input
                              type="text"
                              value={editingTitle}
                              onChange={(e) => setEditingTitle(e.target.value)}
                              autoFocus
                              maxLength={100}
                              className="flex-1 min-w-0 h-7 px-2 text-xs rounded-md border border-blue-400 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none"
                            />
                            <button
                              type="submit"
                              aria-label="Salvar nome"
                              className="p-1 text-emerald-600 hover:bg-emerald-100 dark:hover:bg-emerald-950 rounded"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingChatId(null)}
                              aria-label="Cancelar"
                              className="p-1 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 rounded"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </form>
                        ) : isConfirming ? (
                          <div className="space-y-1.5 px-1">
                            <p className="text-[11px] font-medium text-rose-700 dark:text-rose-300">
                              Apagar esta conversa?
                            </p>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleDeleteChat(thread.id)}
                                className="px-2 py-1 rounded-md bg-rose-600 text-white text-[11px] font-semibold"
                              >
                                Apagar
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-2 py-1 rounded-md border border-slate-300 dark:border-slate-700 text-[11px]"
                              >
                                Não
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-start gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleSelectChat(thread.id)}
                              className="flex-1 min-w-0 text-left space-y-0.5"
                            >
                              <p
                                className={`text-xs font-semibold truncate ${
                                  isActive
                                    ? 'text-blue-900 dark:text-blue-100'
                                    : 'text-slate-800 dark:text-slate-200'
                                }`}
                              >
                                {thread.title}
                              </p>
                              <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                                {formatRelativeDate(thread.updatedAtMs)} ·{' '}
                                {thread.messages.length}{' '}
                                {thread.messages.length === 1 ? 'msg' : 'msgs'}
                                {thread.topicTitle ? ` · ${thread.topicTitle}` : ''}
                              </p>
                            </button>
                            <div className="flex items-center shrink-0 opacity-80 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                              <button
                                type="button"
                                onClick={() => handleStartRename(thread)}
                                aria-label="Renomear conversa"
                                className="p-1 rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                              >
                                <Pencil className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(thread.id)}
                                aria-label="Excluir conversa"
                                className="p-1 rounded text-slate-400 hover:text-rose-600 dark:hover:text-rose-400"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>

              {/* Cloud sync status footer */}
              <div className="p-3 border-t border-slate-200 dark:border-slate-800 text-[11px] shrink-0">
                {userId ? (
                  <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-medium">
                    <Cloud className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">
                      {syncStatus === 'saving'
                        ? 'Salvando na nuvem...'
                        : syncStatus === 'error'
                          ? 'Salvo no aparelho (erro nuvem)'
                          : 'Conversas salvas na nuvem'}
                    </span>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300 font-medium">
                      <HardDrive className="w-3.5 h-3.5 shrink-0" />
                      <span>Salvo neste aparelho</span>
                    </div>
                    {onOpenAuth && (
                      <button
                        type="button"
                        onClick={() => {
                          stopGeneration();
                          onClose();
                          onOpenAuth();
                        }}
                        className="text-blue-700 dark:text-blue-400 font-semibold hover:underline"
                      >
                        Entrar para salvar na nuvem →
                      </button>
                    )}
                  </div>
                )}
              </div>
            </aside>
          )}

          {/* Main Chat Column */}
          <div className="flex-1 flex flex-col min-w-0">
            {/* Header */}
            <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setHistoryOpen((o) => !o)}
                  aria-label="Alternar histórico de conversas"
                  title="Conversas salvas"
                  className={`p-2 rounded-xl border transition-colors shrink-0 ${
                    historyOpen
                      ? 'bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-950/50 dark:border-blue-800 dark:text-blue-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <History className="w-4 h-4" />
                </button>
                <img
                  src={tutorIconImg}
                  alt="Tutor IA"
                  className="w-10 h-10 rounded-full object-cover border border-indigo-200 dark:border-indigo-700 shrink-0 shadow-xs"
                />
                <div className="min-w-0">
                  <h2 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-50 truncate">
                    {activeThread ? activeThread.title : 'Tutor IA · BNCC'}
                  </h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {activeThread?.topicTitle
                      ? activeThread.topicTitle
                      : topic
                        ? topic.title
                        : userId
                          ? 'Salvo automaticamente na nuvem'
                          : 'Salvo automaticamente neste aparelho'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleNewChat}
                  aria-label="Nova conversa"
                  title="Nova conversa"
                  className="p-2 rounded-lg text-slate-500 hover:text-blue-700 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <MessageSquarePlus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopGeneration();
                    onClose();
                  }}
                  aria-label="Fechar tutor"
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Atalho para o Estúdio IA */}
            {onOpenStudio && (
              <div className="px-4 sm:px-5 py-2 bg-indigo-50/70 dark:bg-indigo-950/30 border-b border-indigo-100 dark:border-indigo-900/60 flex items-center justify-between gap-2 shrink-0">
                <span className="text-[11px] font-medium text-indigo-800 dark:text-indigo-200 truncate">
                  Quer slides, mapa mental em imagem ou vídeos?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    stopGeneration();
                    onClose();
                    onOpenStudio(topic);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors whitespace-nowrap shrink-0"
                >
                  <Sparkles className="w-3 h-3" />
                  Abrir Estúdio IA
                </button>
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 space-y-4">
              {messages.length === 0 ? (
                <div className="space-y-5 py-4">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      Olá{studentProfile?.displayName ? `, ${studentProfile.displayName.split(' ')[0]}` : ''}! Como posso ajudar nos seus estudos hoje?
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {topic
                        ? `Estou lendo o capítulo "${topic.title}" com você. Cada conversa cria uma aba salva automaticamente para você revisar depois.`
                        : 'Pergunte qualquer tema da BNCC — cada nova conversa ganha um título automático e fica salva no histórico.'}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Sugestões rápidas
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {quickPrompts.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => sendQuestion(prompt)}
                          className="text-left px-3.5 py-2.5 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 hover:border-blue-400 dark:hover:border-blue-600 hover:bg-blue-50/60 dark:hover:bg-blue-950/30 transition-colors"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                messages.map((msg) => {
                  const isStreamingEmpty = msg.role === 'assistant' && !msg.text && loading;
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                          msg.role === 'user'
                            ? 'bg-gradient-to-r from-blue-700 to-indigo-600 text-white rounded-br-sm whitespace-pre-wrap'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-sm'
                        }`}
                      >
                        {isStreamingEmpty ? (
                          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                            <span className="inline-flex gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce" />
                              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce [animation-delay:120ms]" />
                              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce [animation-delay:240ms]" />
                            </span>
                            <span>
                              Preparando explicação... {elapsedSec > 0 ? `(${elapsedSec}s)` : ''}
                            </span>
                          </div>
                        ) : msg.role === 'assistant' ? (
                          <SafeMarkdown content={msg.text} compact />
                        ) : (
                          msg.text
                        )}
                      </div>
                    </div>
                  );
                })
              )}

              {error && (
                <div className="text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl px-3.5 py-2.5 space-y-2">
                  <p>{error}</p>
                  {lastQuestion && !loading && (
                    <button
                      type="button"
                      onClick={() => sendQuestion(lastQuestion)}
                      className="inline-flex items-center gap-1 font-semibold underline hover:opacity-80"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Tentar novamente
                    </button>
                  )}
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Input + Legal/Safety disclaimer */}
            <div className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shrink-0">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendQuestion(input);
                }}
                className="p-4 pb-2.5 flex items-end gap-2"
              >
                <textarea
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      sendQuestion(input);
                    }
                  }}
                  placeholder="Digite sua dúvida..."
                  className="flex-1 resize-none max-h-28 px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                {loading ? (
                  <button
                    type="button"
                    onClick={stopGeneration}
                    aria-label="Parar resposta"
                    className="w-10 h-10 rounded-xl bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900 flex items-center justify-center hover:opacity-90 transition-all shrink-0"
                  >
                    <Square className="w-4 h-4 fill-current" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    aria-label="Enviar pergunta"
                    className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-700 to-indigo-600 text-white flex items-center justify-center hover:from-blue-800 hover:to-indigo-700 disabled:opacity-50 transition-all shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                )}
              </form>
              <p className="px-4 pb-3 text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                A IA pode cometer erros e não substitui professores. Não envie dados pessoais (CPF, endereço, senhas).{' '}
                {onOpenAiNotice && (
                  <button
                    type="button"
                    onClick={onOpenAiNotice}
                    className="underline hover:text-slate-800 dark:hover:text-slate-200"
                  >
                    Aviso de IA
                  </button>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
