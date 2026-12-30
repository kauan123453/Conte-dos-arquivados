import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { BookOpen, ClipboardCheck, FolderOpen, GraduationCap, Languages, Layers, Search, Sparkles } from 'lucide-react';
import { AiStudioView } from './components/AiStudioView';
import { AiTutorDrawer } from './components/AiTutorDrawer';
import {
  ArchiveView,
  ReviewView,
  SearchView,
} from './components/ArchiveAndReviewViews';
import { AuthModal } from './components/AuthModal';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { CustomTopicModal } from './components/CustomTopicModal';
import { DeleteAccountModal } from './components/DeleteAccountModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ExamSimulatorView } from './components/ExamSimulatorView';
import { FloatingTutorButton } from './components/FloatingTutorButton';
import { GradeView } from './components/GradeView';
import { HomeView } from './components/HomeView';
import { LanguageCourseView } from './components/LanguageCourseView';
import { TechCoursesView } from './components/TechCoursesView';
import { loadLanguageProgress } from './utils/languageProgress';
import type { LanguageCode, LanguageProgressState } from './types/languages';
import {
  CURRENT_TERMS_VERSION,
  LegalCenterModal,
  type LegalTabId,
} from './components/LegalCenterModal';
import { TopicReader } from './components/TopicReader';
import { getAllTopics } from './data';
import { getGradeById } from './data/structure';
import {
  auth,
  deleteCurrentAuthUser,
  mapFirebaseAuthError,
  signOutUser,
} from './lib/firebase';
import {
  clearAllLocalData,
  deleteAllUserDataCloud,
  deleteCustomTopicCloud,
  ensureUserProfile,
  fetchUserCustomTopics,
  fetchUserProgress,
  generateCustomTopicId,
  importLocalDataToCloud,
  loadLocalCustomTopics,
  loadLocalProfile,
  loadLocalProgress,
  saveCustomTopicCloud,
  saveLocalCustomTopics,
  saveLocalProfile,
  saveLocalProgressMap,
  saveTopicProgressCloud,
} from './lib/storage';
import type {
  CustomActInput,
  CustomTopicRecord,
  GradeId,
  StudentProfile,
  StudyStatus,
  SubjectId,
  Topic,
  TopicProgressRecord,
} from './types/curriculum';

type ActiveTab = 'home' | 'grade' | 'topic' | 'search' | 'studio' | 'quiz' | 'languages' | 'courses' | 'archive' | 'review';

const THEME_STORAGE_KEY = 'acervo_bncc_theme';
const COOKIE_NOTICE_STORAGE_KEY = 'acervo_bncc_cookie_notice_v1';

function AppShell() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [studentProfile, setStudentProfile] = useState<StudentProfile | null>(() =>
    loadLocalProfile(),
  );
  const pendingProfileDraftRef = useRef<Partial<StudentProfile> | null>(null);

  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedGradeId, setSelectedGradeId] = useState<GradeId>('ef-9');
  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId>('historia');
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageCode>('en');
  const [languageProgress, setLanguageProgress] = useState<LanguageProgressState>(() =>
    loadLanguageProgress(),
  );
  const [targetActId, setTargetActId] = useState<string | undefined>(undefined);
  const [previousTab, setPreviousTab] = useState<ActiveTab>('home');

  const [progressMap, setProgressMap] = useState<Record<string, TopicProgressRecord>>(() =>
    loadLocalProgress(),
  );
  const [customTopics, setCustomTopics] = useState<CustomTopicRecord[]>(() =>
    loadLocalCustomTopics(),
  );
  const [localPendingCount, setLocalPendingCount] = useState(0);

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [aiDrawerOpen, setAiDrawerOpen] = useState(false);
  const [aiTopicOverride, setAiTopicOverride] = useState<Topic | null>(null);
  const [studioTopic, setStudioTopic] = useState<Topic | null>(null);
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState<LegalTabId>('termos');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [showCookieBanner, setShowCookieBanner] = useState<boolean>(() => {
    try {
      return !localStorage.getItem(COOKIE_NOTICE_STORAGE_KEY);
    } catch {
      return false;
    }
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [modalGradeId, setModalGradeId] = useState<GradeId>('ef-9');
  const [modalSubjectId, setModalSubjectId] = useState<SubjectId>('historia');
  const [editingCustom, setEditingCustom] = useState<CustomTopicRecord | null>(null);

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });
  const [toast, setToast] = useState<string | null>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  // Theme sync
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

  // Auth listener & Cloud hydration
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);

      if (nextUser) {
        try {
          const draft = pendingProfileDraftRef.current || undefined;
          pendingProfileDraftRef.current = null;

          const profile = await ensureUserProfile(
            nextUser.uid,
            draft?.displayName || nextUser.displayName,
            draft,
          );
          setStudentProfile(profile);
          if (profile.preferredGradeId) {
            setSelectedGradeId(profile.preferredGradeId);
          }

          const [cloudProgress, cloudCustom] = await Promise.all([
            fetchUserProgress(nextUser.uid),
            fetchUserCustomTopics(nextUser.uid),
          ]);
          setProgressMap(cloudProgress);
          setCustomTopics(cloudCustom);

          const localP = loadLocalProgress();
          const localC = loadLocalCustomTopics();
          const pendingP = Object.keys(localP).filter((id) => !cloudProgress[id]).length;
          const cloudCIds = new Set(cloudCustom.map((c) => c.id));
          const pendingC = localC.filter((c) => !cloudCIds.has(c.id)).length;
          setLocalPendingCount(pendingP + pendingC);
        } catch (err) {
          console.error('Erro ao sincronizar com a nuvem:', err);
          showToast('Não foi possível sincronizar agora. Tente novamente.');
        }
      } else {
        setStudentProfile(loadLocalProfile());
        setProgressMap(loadLocalProgress());
        setCustomTopics(loadLocalCustomTopics());
        setLocalPendingCount(0);
      }
    });
    return unsub;
  }, [showToast]);

  const allTopics = useMemo(() => getAllTopics(customTopics), [customTopics]);
  const selectedTopic = useMemo(
    () => allTopics.find((t) => t.id === selectedTopicId) || null,
    [allTopics, selectedTopicId],
  );

  // Navigation helpers
  const navigateToGrade = (gradeId: GradeId, subjectId?: SubjectId) => {
    const grade = getGradeById(gradeId);
    setSelectedGradeId(gradeId);
    if (subjectId && grade?.subjects.includes(subjectId)) {
      setSelectedSubjectId(subjectId);
    } else if (grade && !grade.subjects.includes(selectedSubjectId)) {
      setSelectedSubjectId(grade.subjects[0]);
    }
    setActiveTab('grade');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const openTopic = (topic: Topic, actId?: string) => {
    if (activeTab !== 'topic') {
      setPreviousTab(activeTab);
    }
    setSelectedGradeId(topic.gradeId);
    setSelectedSubjectId(topic.subjectId);
    setSelectedTopicId(topic.id);
    setTargetActId(actId);
    setActiveTab('topic');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSaveProfile = async (nextProfile: StudentProfile) => {
    setStudentProfile(nextProfile);
    if (user) {
      await ensureUserProfile(user.uid, nextProfile.displayName, nextProfile);
      showToast('Perfil atualizado na nuvem');
    } else {
      saveLocalProfile(nextProfile);
      showToast('Perfil salvo neste navegador');
    }
  };

  // Persist topic progress (Cloud or Local)
  const upsertTopicProgress = useCallback(
    async (
      topic: Topic,
      patch: Partial<Pick<TopicProgressRecord, 'status' | 'isFavorite' | 'completedActs' | 'note'>>,
    ) => {
      const existing = progressMap[topic.id];
      const nextRecord: TopicProgressRecord = {
        ownerId: user?.uid || 'local',
        topicId: topic.id,
        gradeId: topic.gradeId,
        subjectId: topic.subjectId,
        status: patch.status ?? existing?.status ?? 'nao_iniciado',
        isFavorite: patch.isFavorite ?? existing?.isFavorite ?? false,
        completedActs: patch.completedActs ?? existing?.completedActs ?? [],
        note: patch.note ?? existing?.note ?? '',
        updatedAtMs: Date.now(),
      };

      const nextMap = { ...progressMap, [topic.id]: nextRecord };
      setProgressMap(nextMap);

      if (user) {
        await saveTopicProgressCloud(
          user.uid,
          {
            topicId: nextRecord.topicId,
            gradeId: nextRecord.gradeId,
            subjectId: nextRecord.subjectId,
            status: nextRecord.status,
            isFavorite: nextRecord.isFavorite,
            completedActs: nextRecord.completedActs,
            note: nextRecord.note,
          },
          Boolean(existing),
        );
      } else {
        saveLocalProgressMap(nextMap);
      }
    },
    [progressMap, user],
  );

  const handleUpdateStatus = (topic: Topic, status: StudyStatus) => {
    upsertTopicProgress(topic, { status }).catch(() => {
      showToast('Erro ao salvar status.');
    });
  };

  const handleToggleFavorite = (topic: Topic) => {
    const nextFav = !(progressMap[topic.id]?.isFavorite ?? false);
    upsertTopicProgress(topic, { isFavorite: nextFav })
      .then(() => showToast(nextFav ? 'Adicionado aos favoritos' : 'Removido dos favoritos'))
      .catch(() => showToast('Erro ao atualizar favorito.'));
  };

  const handleToggleActCompleted = (topic: Topic, actId: string) => {
    const current = progressMap[topic.id]?.completedActs ?? [];
    const exists = current.includes(actId);
    const nextActs = exists
      ? current.filter((id) => id !== actId)
      : [...current, actId];
    const nextStatus =
      !exists && (progressMap[topic.id]?.status ?? 'nao_iniciado') === 'nao_iniciado'
        ? 'em_estudo'
        : progressMap[topic.id]?.status;

    upsertTopicProgress(topic, {
      completedActs: nextActs,
      ...(nextStatus ? { status: nextStatus } : {}),
    }).catch(() => showToast('Erro ao atualizar progresso do ato.'));
  };

  const handleSaveNote = async (topic: Topic, note: string) => {
    try {
      await upsertTopicProgress(topic, { note });
      showToast('Anotação salva com sucesso');
    } catch {
      showToast('Erro ao salvar anotação.');
      throw new Error('Falha ao salvar');
    }
  };

  // Custom archived topics CRUD
  const openCreateModal = (gradeId: GradeId, subjectId: SubjectId) => {
    setEditingCustom(null);
    setModalGradeId(gradeId);
    setModalSubjectId(subjectId);
    setModalOpen(true);
  };

  const openEditCustomModal = (topicId: string) => {
    const found = customTopics.find((c) => c.id === topicId);
    if (!found) return;
    setEditingCustom(found);
    setModalGradeId(found.gradeId);
    setModalSubjectId(found.subjectId);
    setModalOpen(true);
  };

  const handleSaveCustomTopic = async (payload: {
    id?: string;
    title: string;
    gradeId: GradeId;
    subjectId: SubjectId;
    bnccCode: string;
    summary: string;
    acts: CustomActInput[];
    status: StudyStatus;
    isFavorite: boolean;
    note: string;
  }) => {
    const isEdit = Boolean(payload.id);
    const id = payload.id || generateCustomTopicId();
    const record: CustomTopicRecord = {
      id,
      ownerId: user?.uid || 'local',
      title: payload.title,
      gradeId: payload.gradeId,
      subjectId: payload.subjectId,
      bnccCode: payload.bnccCode,
      summary: payload.summary,
      acts: payload.acts,
      status: payload.status,
      isFavorite: payload.isFavorite,
      note: payload.note,
      updatedAtMs: Date.now(),
    };

    if (user) {
      await saveCustomTopicCloud(
        user.uid,
        {
          id: record.id,
          title: record.title,
          gradeId: record.gradeId,
          subjectId: record.subjectId,
          bnccCode: record.bnccCode,
          summary: record.summary,
          acts: record.acts,
          status: record.status,
          isFavorite: record.isFavorite,
          note: record.note,
        },
        isEdit,
      );
    }

    const nextList = isEdit
      ? customTopics.map((item) => (item.id === id ? record : item))
      : [record, ...customTopics];
    setCustomTopics(nextList);
    if (!user) {
      saveLocalCustomTopics(nextList);
    }
    showToast(isEdit ? 'Conteúdo atualizado' : 'Conteúdo arquivado');
  };

  const handleDeleteCustomTopic = async (topicId: string) => {
    if (user) {
      await deleteCustomTopicCloud(user.uid, topicId);
    }
    const nextList = customTopics.filter((c) => c.id !== topicId);
    setCustomTopics(nextList);
    if (!user) {
      saveLocalCustomTopics(nextList);
    }
    setActiveTab('grade');
    setSelectedTopicId(null);
    showToast('Conteúdo removido do arquivo');
  };

  const handleImportLocalToCloud = async () => {
    if (!user) return;
    const localP = loadLocalProgress();
    const localC = loadLocalCustomTopics();
    const imported = await importLocalDataToCloud(
      user.uid,
      localP,
      localC,
      new Set(Object.keys(progressMap)),
      new Set(customTopics.map((c) => c.id)),
    );
    const [cloudProgress, cloudCustom] = await Promise.all([
      fetchUserProgress(user.uid),
      fetchUserCustomTopics(user.uid),
    ]);
    setProgressMap(cloudProgress);
    setCustomTopics(cloudCustom);
    setLocalPendingCount(0);
    showToast(`${imported} registro(s) enviado(s) para a nuvem`);
  };

  const handleExportBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      source: 'Acervo BNCC',
      profile: studentProfile,
      progress: progressMap,
      customTopics,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `acervo-bncc-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup exportado com sucesso');
  };

  const handleSignOut = async () => {
    setShowUserMenu(false);
    await signOutUser();
    showToast('Você saiu da conta');
  };

  const openLegal = (tab: LegalTabId = 'termos') => {
    setLegalModalTab(tab);
    setLegalModalOpen(true);
  };

  const handleAcceptCookies = () => {
    try {
      localStorage.setItem(
        COOKIE_NOTICE_STORAGE_KEY,
        JSON.stringify({ version: CURRENT_TERMS_VERSION, acceptedAt: new Date().toISOString() }),
      );
    } catch {
      // ignore storage errors
    }
    setShowCookieBanner(false);
  };

  const handleResetCookieNotice = () => {
    try {
      localStorage.removeItem(COOKIE_NOTICE_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    setShowCookieBanner(true);
  };

  const handleConfirmDeleteAccount = async () => {
    if (user) {
      const lastSignInMs = user.metadata.lastSignInTime
        ? Date.parse(user.metadata.lastSignInTime)
        : 0;
      if (lastSignInMs > 0 && Date.now() - lastSignInMs > 5 * 60 * 1000) {
        throw new Error(
          'Por segurança, saia da conta e entre novamente antes de excluir seu cadastro (o sistema exige login recente).',
        );
      }
      try {
        await deleteAllUserDataCloud(user.uid);
        await deleteCurrentAuthUser();
      } catch (err) {
        const msg = mapFirebaseAuthError(err);
        throw new Error(msg);
      }
    }
    clearAllLocalData();
    setProgressMap({});
    setCustomTopics([]);
    setStudentProfile(null);
    setLocalPendingCount(0);
    setActiveTab('home');
    showToast(user ? 'Conta e dados excluídos permanentemente' : 'Dados locais apagados');
  };

  const openAiTutor = (topic?: Topic) => {
    setAiTopicOverride(topic ?? (activeTab === 'topic' ? selectedTopic : null));
    setAiDrawerOpen(true);
  };

  const firstName =
    studentProfile?.displayName?.split(' ')[0] ||
    user?.displayName?.split(' ')[0] ||
    'Perfil';

  const openAiStudio = (topic?: Topic | null) => {
    setStudioTopic(topic ?? (activeTab === 'topic' ? selectedTopic : null));
    setActiveTab('studio');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const openLanguages = (lang: LanguageCode = 'en') => {
    setSelectedLanguage(lang);
    setActiveTab('languages');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const openCourses = () => {
    setActiveTab('courses');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const navItems: { id: ActiveTab; label: string; mobileLabel: string; icon: typeof Layers; desktopOnly?: boolean }[] = [
    { id: 'home', label: 'Anos', mobileLabel: 'Anos', icon: Layers },
    { id: 'languages', label: 'Idiomas', mobileLabel: 'Idiomas', icon: Languages, desktopOnly: true },
    { id: 'courses', label: 'Cursos', mobileLabel: 'Cursos', icon: GraduationCap, desktopOnly: true },
    { id: 'search', label: 'Buscar', mobileLabel: 'Buscar', icon: Search },
    { id: 'studio', label: 'Estúdio IA', mobileLabel: 'IA', icon: Sparkles },
    { id: 'quiz', label: 'Simulados', mobileLabel: 'Provas', icon: ClipboardCheck },
    { id: 'archive', label: 'Meu Arquivo', mobileLabel: 'Arquivo', icon: FolderOpen },
    { id: 'review', label: 'Progresso', mobileLabel: 'Status', icon: BookOpen },
  ];

  const isNavActive = (id: ActiveTab) => {
    if (id === 'home') return activeTab === 'home' || activeTab === 'grade' || activeTab === 'topic';
    return activeTab === id;
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors pb-16 md:pb-0">
      {/* Subtle colorful accent line at very top */}
      <div className="h-[3px] w-full bg-gradient-to-r from-blue-600 via-indigo-600 via-emerald-500 to-amber-500 shrink-0 print:hidden" />

      {/* Top Bar — strictly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 h-14 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 print:hidden">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand wordmark */}
          <button
            type="button"
            onClick={() => {
              setActiveTab('home');
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            className="font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap shrink-0"
          >
            Acervo BNCC
          </button>

          {/* Zone 2: Single-line navigation links */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-3 lg:gap-4 text-xs lg:text-sm font-medium"
          >
            {navItems.map((item) => {
              const active = isNavActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    window.scrollTo({ top: 0, behavior: 'instant' });
                  }}
                  className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    active
                      ? 'border-blue-700 dark:border-blue-400 text-slate-900 dark:text-slate-50'
                      : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="relative flex items-center shrink-0">
            {!authReady ? (
              <span className="text-xs text-slate-400 whitespace-nowrap shrink-0">
                Carregando
              </span>
            ) : user ? (
              <>
                <button
                  type="button"
                  onClick={() => setShowUserMenu((v) => !v)}
                  className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                >
                  {firstName}
                </button>
                {showUserMenu && (
                  <div className="absolute right-0 top-11 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-lg p-1.5 z-50">
                    <button
                      type="button"
                      onClick={() => {
                        setShowUserMenu(false);
                        setActiveTab('archive');
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                    >
                      Meu Perfil e Arquivo
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDarkMode((d) => !d);
                        setShowUserMenu(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                    >
                      {darkMode ? 'Tema claro' : 'Tema escuro'}
                    </button>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg"
                    >
                      Sair da conta
                    </button>
                  </div>
                )}
              </>
            ) : (
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="px-4 py-2 text-xs font-medium rounded-lg bg-gradient-to-r from-blue-700 to-indigo-600 text-white hover:from-blue-800 hover:to-indigo-700 transition-all shadow-sm whitespace-nowrap shrink-0"
              >
                Entrar
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeView
            topics={allTopics}
            progressMap={progressMap}
            languageProgress={languageProgress}
            onSelectGrade={navigateToGrade}
            onOpenTopic={openTopic}
            onOpenLanguages={openLanguages}
            onOpenCourses={openCourses}
          />
        )}

        {activeTab === 'languages' && (
          <LanguageCourseView
            initialLanguage={selectedLanguage}
            onBackHome={() => {
              setActiveTab('home');
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onPracticeWithTutor={() => {
              openAiTutor();
            }}
            onProgressChange={(next) => setLanguageProgress(next)}
          />
        )}

        {activeTab === 'courses' && (
          <TechCoursesView
            user={user}
            onBackHome={() => {
              setActiveTab('home');
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onAskTutor={() => openAiTutor()}
          />
        )}

        {activeTab === 'grade' && (
          <GradeView
            gradeId={selectedGradeId}
            selectedSubjectId={selectedSubjectId}
            topics={allTopics}
            progressMap={progressMap}
            onChangeGrade={(g) => navigateToGrade(g)}
            onChangeSubject={(s) => {
              setSelectedSubjectId(s);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            onOpenTopic={openTopic}
            onBackHome={() => setActiveTab('home')}
            onCreateCustom={openCreateModal}
          />
        )}

        {activeTab === 'topic' && selectedTopic && (
          <TopicReader
            topic={selectedTopic}
            progress={progressMap[selectedTopic.id]}
            initialActId={targetActId}
            isCloudUser={Boolean(user)}
            onBack={() => {
              if (previousTab === 'grade') {
                setActiveTab('grade');
              } else if (
                previousTab === 'search' ||
                previousTab === 'quiz' ||
                previousTab === 'archive' ||
                previousTab === 'review'
              ) {
                setActiveTab(previousTab);
              } else {
                setActiveTab('grade');
              }
            }}
            onUpdateStatus={handleUpdateStatus}
            onToggleFavorite={handleToggleFavorite}
            onToggleActCompleted={handleToggleActCompleted}
            onSaveNote={handleSaveNote}
            onAskAi={(t) => openAiTutor(t)}
            onEditCustom={openEditCustomModal}
            onDeleteCustom={handleDeleteCustomTopic}
          />
        )}

        {activeTab === 'search' && (
          <SearchView
            topics={allTopics}
            progressMap={progressMap}
            onOpenTopic={openTopic}
          />
        )}

        {activeTab === 'studio' && (
          <AiStudioView
            topics={allTopics}
            studentProfile={studentProfile}
            initialTopic={studioTopic}
            onOpenAiNotice={() => openLegal('ia')}
            onOpenTutorWithTopic={(t) => openAiTutor(t)}
          />
        )}

        {activeTab === 'quiz' && (
          <ExamSimulatorView
            topics={allTopics}
            studentProfile={studentProfile}
            onOpenTopic={openTopic}
            onOpenStudioWithTopic={(t) => openAiStudio(t)}
            onOpenAiNotice={() => openLegal('ia')}
          />
        )}

        {activeTab === 'archive' && (
          <ArchiveView
            topics={allTopics}
            customTopics={customTopics}
            progressMap={progressMap}
            studentProfile={studentProfile}
            isCloudUser={Boolean(user)}
            darkMode={darkMode}
            localPendingImportCount={localPendingCount}
            onToggleDarkMode={() => setDarkMode((d) => !d)}
            onSaveProfile={handleSaveProfile}
            onCreateCustom={() => openCreateModal(selectedGradeId, selectedSubjectId)}
            onOpenTopic={openTopic}
            onExportBackup={handleExportBackup}
            onImportLocalToCloud={handleImportLocalToCloud}
            onOpenLegal={openLegal}
            onRequestDeleteAccount={() => setDeleteModalOpen(true)}
          />
        )}

        {activeTab === 'review' && (
          <ReviewView
            topics={allTopics}
            progressMap={progressMap}
            onOpenTopic={openTopic}
            onSelectGrade={(g) => navigateToGrade(g)}
            onUpdateStatus={handleUpdateStatus}
            onToggleActCompleted={handleToggleActCompleted}
          />
        )}
      </main>

      {/* Legal & Editorial Footer (Desktop + Mobile) */}
      <footer
        className={`border-t border-slate-200 dark:border-slate-800 py-7 print:hidden ${
          activeTab === 'courses' ? 'mt-0' : 'mt-12'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Acervo BNCC · Guia independente de estudos do 6º ano ao 3º EM
            </span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <button type="button" onClick={() => openLegal('termos')} className="hover:text-slate-900 dark:hover:text-slate-100 hover:underline">
                Termos de Uso
              </button>
              <button type="button" onClick={() => openLegal('privacidade')} className="hover:text-slate-900 dark:hover:text-slate-100 hover:underline">
                Privacidade (LGPD)
              </button>
              <button type="button" onClick={() => openLegal('menores')} className="hover:text-slate-900 dark:hover:text-slate-100 hover:underline">
                Proteção de Menores
              </button>
              <button type="button" onClick={() => openLegal('ia')} className="hover:text-slate-900 dark:hover:text-slate-100 hover:underline">
                Uso da IA
              </button>
              <button type="button" onClick={() => openLegal('cookies')} className="hover:text-slate-900 dark:hover:text-slate-100 hover:underline">
                Cookies
              </button>
              <button type="button" onClick={() => openLegal('autoral')} className="hover:text-slate-900 dark:hover:text-slate-100 hover:underline">
                Direitos Autorais
              </button>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 dark:text-slate-500 leading-relaxed">
            Projeto educacional independente sem vínculo ou afiliação com o MEC ou o Governo Federal. A Base Nacional Comum Curricular é utilizada como referência pedagógica pública. Respostas do Tutor IA podem conter erros e não substituem professores.
          </p>
        </div>
      </footer>

      {/* Floating Draggable AI Tutor launcher (works on desktop & Android) */}
      {!aiDrawerOpen && (
        <FloatingTutorButton
          onOpen={() => openAiTutor()}
          liftForLessonBar={activeTab === 'languages' || activeTab === 'courses'}
        />
      )}

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Navegação móvel"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm border-t border-slate-200 dark:border-slate-800 grid grid-cols-6 print:hidden"
      >
        {navItems
          .filter((item) => !item.desktopOnly)
          .map((item) => {
          const Icon = item.icon;
          const active = isNavActive(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors min-h-[44px] ${
                active
                  ? 'text-blue-700 dark:text-blue-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="truncate max-w-full px-1">{item.mobileLabel}</span>
            </button>
          );
        })}
      </nav>

      {/* Modals & Drawers */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onOpenLegal={openLegal}
        onAuthenticated={(draft) => {
          if (draft) {
            pendingProfileDraftRef.current = draft;
          }
          showToast('Conta conectada — sincronização ativa');
        }}
      />

      <AiTutorDrawer
        isOpen={aiDrawerOpen}
        topic={aiTopicOverride}
        studentProfile={studentProfile}
        userId={user?.uid ?? null}
        onClose={() => setAiDrawerOpen(false)}
        onOpenAiNotice={() => openLegal('ia')}
        onOpenStudio={(t) => openAiStudio(t)}
        onOpenAuth={() => setAuthModalOpen(true)}
      />

      <CustomTopicModal
        isOpen={modalOpen}
        initialGradeId={modalGradeId}
        initialSubjectId={modalSubjectId}
        editingTopic={editingCustom}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveCustomTopic}
      />

      <LegalCenterModal
        isOpen={legalModalOpen}
        initialTab={legalModalTab}
        onClose={() => setLegalModalOpen(false)}
        onResetCookieNotice={handleResetCookieNotice}
      />

      <DeleteAccountModal
        isOpen={deleteModalOpen}
        isCloudUser={Boolean(user)}
        onClose={() => setDeleteModalOpen(false)}
        onConfirmDelete={handleConfirmDeleteAccount}
      />

      <CookieConsentBanner
        visible={showCookieBanner && !legalModalOpen && !authModalOpen}
        onAccept={handleAcceptCookies}
        onOpenPolicy={() => openLegal('cookies')}
      />

      {/* Toast Feedback */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 text-xs font-medium rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-lg whitespace-nowrap animate-view-enter"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppShell />
    </ErrorBoundary>
  );
}
