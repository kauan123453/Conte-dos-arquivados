import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Download,
  Moon,
  Plus,
  Search,
  ShieldCheck,
  Sun,
  Trash2,
  Upload,
  User,
} from 'lucide-react';
import { getGradeById, GRADES, SUBJECTS } from '../data/structure';
import { VALIDATION_LIMITS } from '../lib/validation';
import type { LegalTabId } from './LegalCenterModal';
import {
  STATUS_LABELS,
  type CustomTopicRecord,
  type GradeId,
  type StudentProfile,
  type StudyStatus,
  type SubjectId,
  type Topic,
  type TopicProgressRecord,
} from '../types/curriculum';

type SearchScope = 'title' | 'acts' | 'bncc' | 'glossary' | 'notes';

/* ===================== BUSCA AVANÇADA ===================== */
interface SearchViewProps {
  topics: Topic[];
  progressMap: Record<string, TopicProgressRecord>;
  onOpenTopic: (topic: Topic, actId?: string) => void;
}

const SCOPE_LABELS: Record<SearchScope, string> = {
  title: 'Títulos e resumos',
  acts: 'Atos e explicações',
  bncc: 'Códigos BNCC',
  glossary: 'Glossário',
  notes: 'Minhas anotações',
};

export function SearchView({
  topics,
  progressMap,
  onOpenTopic,
}: SearchViewProps) {
  const [queryText, setQueryText] = useState('');
  const [gradeFilter, setGradeFilter] = useState<GradeId | 'all'>('all');
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<StudyStatus | 'all'>('all');
  const [activeScopes, setActiveScopes] = useState<SearchScope[]>([
    'title',
    'acts',
    'bncc',
    'glossary',
    'notes',
  ]);

  const toggleScope = (scope: SearchScope) => {
    setActiveScopes((prev) => {
      if (prev.includes(scope)) {
        return prev.length === 1 ? prev : prev.filter((s) => s !== scope);
      }
      return [...prev, scope];
    });
  };

  const results = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return topics
      .map((topic) => {
        const record = progressMap[topic.id];
        const status: StudyStatus = record?.status ?? 'nao_iniciado';

        if (gradeFilter !== 'all' && topic.gradeId !== gradeFilter) return null;
        if (subjectFilter !== 'all' && topic.subjectId !== subjectFilter) return null;
        if (statusFilter !== 'all' && status !== statusFilter) return null;

        if (!q) {
          return { topic, matchedLabel: '', matchedActId: undefined as string | undefined };
        }

        const matchedReasons: string[] = [];
        let matchedActId: string | undefined;

        if (
          activeScopes.includes('title') &&
          (topic.title.toLowerCase().includes(q) ||
            topic.summary.toLowerCase().includes(q))
        ) {
          matchedReasons.push('título/resumo');
        }
        if (
          activeScopes.includes('bncc') &&
          topic.bnccCodes.some((c) => c.toLowerCase().includes(q))
        ) {
          matchedReasons.push('código BNCC');
        }
        if (activeScopes.includes('acts')) {
          const hitAct = topic.acts.find(
            (a) =>
              a.title.toLowerCase().includes(q) ||
              a.label.toLowerCase().includes(q) ||
              a.keyPoint.toLowerCase().includes(q) ||
              a.paragraphs.some((p) => p.toLowerCase().includes(q)),
          );
          if (hitAct) {
            matchedActId = hitAct.id;
            matchedReasons.push(`${hitAct.label}: ${hitAct.title}`);
          }
        }
        if (
          activeScopes.includes('glossary') &&
          topic.glossary.some(
            (g) =>
              g.term.toLowerCase().includes(q) ||
              g.definition.toLowerCase().includes(q),
          )
        ) {
          matchedReasons.push('glossário');
        }
        if (
          activeScopes.includes('notes') &&
          (record?.note || '').toLowerCase().includes(q)
        ) {
          matchedReasons.push('sua anotação');
        }

        if (matchedReasons.length === 0) return null;
        return {
          topic,
          matchedLabel: matchedReasons.join(' · '),
          matchedActId,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [topics, progressMap, queryText, gradeFilter, subjectFilter, statusFilter, activeScopes]);

  const hasFilters =
    queryText.trim().length > 0 ||
    gradeFilter !== 'all' ||
    subjectFilter !== 'all' ||
    statusFilter !== 'all';

  return (
    <div className="animate-view-enter max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Busca Avançada BNCC
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Pesquise por palavras-chave, temas específicos, atos, códigos da BNCC ou termos das suas anotações.
        </p>
      </header>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              placeholder="Ex.: Queda da Bastilha, EF09HI01, Pitágoras, Newton..."
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filtrar por ano escolar"
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value as GradeId | 'all')}
              className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
            >
              <option value="all">Todos os anos</option>
              {GRADES.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.shortLabel}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filtrar por matéria"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value as SubjectId | 'all')}
              className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
            >
              <option value="all">Matérias</option>
              {Object.values(SUBJECTS)
                .filter((sub) => sub.id !== 'educacao_fisica')
                .map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.name}
                  </option>
                ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filtrar por status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StudyStatus | 'all')}
              className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
            >
              <option value="all">Qualquer status</option>
              {(Object.keys(STATUS_LABELS) as StudyStatus[]).map((key) => (
                <option key={key} value={key}>
                  {STATUS_LABELS[key]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Scope Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-slate-500 dark:text-slate-400 mr-1">
              Pesquisar em:
            </span>
            {(Object.keys(SCOPE_LABELS) as SearchScope[]).map((scope) => {
              const active = activeScopes.includes(scope);
              return (
                <button
                  key={scope}
                  type="button"
                  onClick={() => toggleScope(scope)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-blue-700 border-blue-700 text-white'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-400'
                  }`}
                >
                  {SCOPE_LABELS[scope]}
                </button>
              );
            })}
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setQueryText('');
                setGradeFilter('all');
                setSubjectFilter('all');
                setStatusFilter('all');
              }}
              className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
            >
              Limpar filtros
            </button>
          )}
        </div>
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
        {results.length}{' '}
        {results.length === 1 ? 'resultado encontrado' : 'resultados encontrados'}
      </p>

      {results.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-2">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Nenhum conteúdo corresponde aos filtros
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Tente termos mais curtos ou ative mais campos de pesquisa acima.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          {results.map(({ topic, matchedLabel, matchedActId }) => {
            const grade = getGradeById(topic.gradeId);
            const subject = SUBJECTS[topic.subjectId];
            const status = progressMap[topic.id]?.status ?? 'nao_iniciado';
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => onOpenTopic(topic, matchedActId)}
                className="w-full p-5 sm:p-6 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className={`font-semibold ${subject.color.textClass}`}>
                      {subject.name}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{grade?.shortLabel}</span>
                    {topic.bnccCodes.length > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{topic.bnccCodes[0]}</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span>{STATUS_LABELS[status]}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                    {topic.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 max-w-[68ch]">
                    {topic.summary}
                  </p>
                  {matchedLabel && (
                    <p className="text-xs text-indigo-700 dark:text-indigo-400 font-medium">
                      Encontrado em: {matchedLabel}
                    </p>
                  )}
                </div>
                <span className={`text-xs font-medium inline-flex items-center gap-1 shrink-0 ${subject.color.textClass}`}>
                  {matchedActId ? 'Ir ao ato' : 'Abrir'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ===================== MEU ARQUIVO + PERFIL ===================== */
interface ArchiveViewProps {
  topics: Topic[];
  customTopics: CustomTopicRecord[];
  progressMap: Record<string, TopicProgressRecord>;
  studentProfile: StudentProfile | null;
  isCloudUser: boolean;
  darkMode: boolean;
  localPendingImportCount: number;
  onToggleDarkMode: () => void;
  onSaveProfile: (profile: StudentProfile) => Promise<void>;
  onCreateCustom: () => void;
  onOpenTopic: (topic: Topic) => void;
  onExportBackup: () => void;
  onImportLocalToCloud: () => Promise<void>;
  onOpenLegal: (tab: LegalTabId) => void;
  onRequestDeleteAccount: () => void;
}

export function ArchiveView({
  topics,
  customTopics,
  progressMap,
  studentProfile,
  isCloudUser,
  darkMode,
  localPendingImportCount,
  onToggleDarkMode,
  onSaveProfile,
  onCreateCustom,
  onOpenTopic,
  onExportBackup,
  onImportLocalToCloud,
  onOpenLegal,
  onRequestDeleteAccount,
}: ArchiveViewProps) {
  const [importing, setImporting] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [pName, setPName] = useState(studentProfile?.displayName || '');
  const [pAge, setPAge] = useState(
    studentProfile?.age ? String(studentProfile.age) : '',
  );
  const [pGrade, setPGrade] = useState<GradeId>(
    studentProfile?.preferredGradeId || 'ef-9',
  );
  const [pSchool, setPSchool] = useState(studentProfile?.schoolName || '');
  const [pGoal, setPGoal] = useState(studentProfile?.studyGoal || '');
  const [savingProfile, setSavingProfile] = useState(false);

  const topicsWithNotes = topics.filter(
    (t) => (progressMap[t.id]?.note || '').trim().length > 0,
  );

  const startEditProfile = () => {
    setPName(studentProfile?.displayName || '');
    setPAge(studentProfile?.age ? String(studentProfile.age) : '');
    setPGrade(studentProfile?.preferredGradeId || 'ef-9');
    setPSchool(studentProfile?.schoolName || '');
    setPGoal(studentProfile?.studyGoal || '');
    setEditingProfile(true);
  };

  const handleSaveProfileForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pName.trim()) return;
    setSavingProfile(true);
    try {
      const parsedAge = pAge.trim() ? Number(pAge) : null;
      await onSaveProfile({
        ...studentProfile,
        displayName: pName.trim().slice(0, VALIDATION_LIMITS.DISPLAY_NAME_MAX),
        age:
          parsedAge !== null &&
          Number.isFinite(parsedAge) &&
          parsedAge >= VALIDATION_LIMITS.AGE_MIN &&
          parsedAge <= VALIDATION_LIMITS.AGE_MAX
            ? Math.round(parsedAge)
            : null,
        preferredGradeId: pGrade,
        schoolName: pSchool.trim().slice(0, VALIDATION_LIMITS.SCHOOL_NAME_MAX),
        studyGoal: pGoal.trim().slice(0, VALIDATION_LIMITS.STUDY_GOAL_MAX),
      });
      setEditingProfile(false);
    } finally {
      setSavingProfile(false);
    }
  };

  const handleImport = async () => {
    setImporting(true);
    try {
      await onImportLocalToCloud();
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="animate-view-enter max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            Meu Arquivo e Perfil
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {isCloudUser
              ? 'Sincronizado na sua conta entre notebook, PC e Android.'
              : 'Modo local ativo. Entre com e-mail/senha ou Google no topo para sincronizar entre aparelhos.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            {darkMode ? 'Tema claro' : 'Tema escuro'}
          </button>

          <button
            type="button"
            onClick={onExportBackup}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            Exportar backup
          </button>

          <button
            type="button"
            onClick={onCreateCustom}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-gradient-to-r from-blue-700 to-indigo-600 text-white hover:from-blue-800 hover:to-indigo-700 transition-all whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            Novo conteúdo
          </button>
        </div>
      </header>

      {/* Student Profile Card */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shrink-0">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {studentProfile?.displayName || 'Perfil do Estudante'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {[
                  studentProfile?.age ? `${studentProfile.age} anos` : null,
                  studentProfile?.preferredGradeId
                    ? getGradeById(studentProfile.preferredGradeId)?.shortLabel
                    : null,
                  studentProfile?.schoolName || null,
                ]
                  .filter(Boolean)
                  .join(' · ') || 'Personalize seu nome, idade, série e objetivo de estudo.'}
              </p>
              {studentProfile?.studyGoal && (
                <p className="text-xs text-indigo-700 dark:text-indigo-400 mt-1">
                  Objetivo: {studentProfile.studyGoal}
                </p>
              )}
            </div>
          </div>

          {!editingProfile && (
            <button
              type="button"
              onClick={startEditProfile}
              className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors self-start"
            >
              Editar perfil
            </button>
          )}
        </div>

        {editingProfile && (
          <form
            onSubmit={handleSaveProfileForm}
            className="pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Nome
              </label>
              <input
                type="text"
                value={pName}
                onChange={(e) => setPName(e.target.value)}
                required
                maxLength={VALIDATION_LIMITS.DISPLAY_NAME_MAX}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Idade
                </label>
                <input
                  type="number"
                  min={VALIDATION_LIMITS.AGE_MIN}
                  max={VALIDATION_LIMITS.AGE_MAX}
                  value={pAge}
                  onChange={(e) => setPAge(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Ano / Série
                </label>
                <select
                  value={pGrade}
                  onChange={(e) => setPGrade(e.target.value as GradeId)}
                  className="w-full px-2.5 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
                >
                  {GRADES.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.shortLabel}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Escola
              </label>
              <input
                type="text"
                value={pSchool}
                onChange={(e) => setPSchool(e.target.value)}
                maxLength={VALIDATION_LIMITS.SCHOOL_NAME_MAX}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Objetivo de estudo
              </label>
              <input
                type="text"
                value={pGoal}
                onChange={(e) => setPGoal(e.target.value)}
                maxLength={VALIDATION_LIMITS.STUDY_GOAL_MAX}
                placeholder="Ex.: Passar no ENEM, dominar História..."
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
              />
            </div>

            <div className="sm:col-span-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingProfile(false)}
                className="px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-400"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={savingProfile}
                className="px-4 py-2 text-xs font-medium rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-60"
              >
                {savingProfile ? 'Salvando...' : 'Salvar perfil'}
              </button>
            </div>
          </form>
        )}
      </section>

      {isCloudUser && localPendingImportCount > 0 && (
        <div className="bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-blue-900 dark:text-blue-200">
              Há {localPendingImportCount} registro(s) salvos localmente neste aparelho
            </p>
            <p className="text-xs text-blue-800/80 dark:text-blue-300/80">
              Importe para a sua conta na nuvem para acessá-los também em outros dispositivos.
            </p>
          </div>
          <button
            type="button"
            onClick={handleImport}
            disabled={importing}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            <Upload className="w-3.5 h-3.5" />
            {importing ? 'Importando...' : 'Enviar para nuvem'}
          </button>
        </div>
      )}

      {/* Custom archived topics */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
            Conteúdos que você arquivou
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {customTopics.length} itens
          </span>
        </div>

        {customTopics.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center space-y-3">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Você ainda não adicionou conteúdos próprios fora do acervo padrão.
            </p>
            <button
              type="button"
              onClick={onCreateCustom}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Plus className="w-3.5 h-3.5" />
              Criar primeiro resumo por atos
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
            {customTopics.map((item) => {
              const matchedTopic = topics.find((t) => t.id === item.id);
              const grade = getGradeById(item.gradeId);
              const subject = SUBJECTS[item.subjectId];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => matchedTopic && onOpenTopic(matchedTopic)}
                  className="w-full p-5 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors flex items-center justify-between gap-4"
                >
                  <div className="space-y-1 min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {grade?.shortLabel} · {subject?.name} ·{' '}
                      <span className="tabular-nums">{item.acts.length} atos</span>
                    </p>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {item.title}
                    </h3>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Topics with personal notes */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
            Caderno de anotações pessoais
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {topicsWithNotes.length} capítulos anotados
          </span>
        </div>

        {topicsWithNotes.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Abra qualquer capítulo da BNCC e escreva suas observações no final da página — elas ficam reunidas aqui.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topicsWithNotes.map((topic) => {
              const grade = getGradeById(topic.gradeId);
              const subject = SUBJECTS[topic.subjectId];
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => onOpenTopic(topic)}
                  className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-500 rounded-xl p-5 space-y-2 transition-colors"
                >
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {grade?.shortLabel} · {subject?.name}
                  </p>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {topic.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3">
                    {progressMap[topic.id]?.note}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* LGPD Privacy & Account Data Controls */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Privacidade, LGPD e Dados da Conta
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Exerça seus direitos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018): acesse os documentos legais, baixe uma cópia completa dos seus registros ou solicite a exclusão definitiva da sua conta e dados.
            </p>
            {studentProfile?.termsVersion && (
              <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-0.5">
                Termos aceitos (versão {studentProfile.termsVersion})
                {studentProfile.termsAcceptedAt
                  ? ` em ${new Date(studentProfile.termsAcceptedAt).toLocaleDateString('pt-BR')}`
                  : ''}
                {studentProfile.guardianConsent ? ' · Com confirmação de responsável legal.' : '.'}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={onExportBackup}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Exportar meus dados (JSON)
          </button>

          <button
            type="button"
            onClick={() => onOpenLegal('privacidade')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Ver Termos e LGPD
          </button>

          <button
            type="button"
            onClick={onRequestDeleteAccount}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-red-200 dark:border-red-900/70 text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            {isCloudUser ? 'Excluir conta e dados' : 'Apagar dados locais'}
          </button>
        </div>
      </section>
    </div>
  );
}

/* ===================== PAINEL DE ACOMPANHAMENTO ===================== */
interface ReviewViewProps {
  topics: Topic[];
  progressMap: Record<string, TopicProgressRecord>;
  onOpenTopic: (topic: Topic, actId?: string) => void;
  onSelectGrade: (gradeId: GradeId) => void;
  onUpdateStatus: (topic: Topic, status: StudyStatus) => void;
  onToggleActCompleted: (topic: Topic, actId: string) => void;
}

export function ReviewView({
  topics,
  progressMap,
  onOpenTopic,
  onSelectGrade,
  onUpdateStatus,
  onToggleActCompleted,
}: ReviewViewProps) {
  const [checklistGrade, setChecklistGrade] = useState<GradeId | 'all'>('ef-9');
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({});

  const completedTopicsCount = topics.filter(
    (t) => progressMap[t.id]?.status === 'concluido',
  ).length;

  const totalActsCount = topics.reduce((sum, t) => sum + t.acts.length, 0);
  const completedActsCount = topics.reduce((sum, t) => {
    const done = progressMap[t.id]?.completedActs ?? [];
    return sum + t.acts.filter((a) => done.includes(a.id)).length;
  }, 0);

  const overallPct =
    topics.length > 0 ? Math.round((completedTopicsCount / topics.length) * 100) : 0;

  const favorites = topics.filter((t) => progressMap[t.id]?.isFavorite);
  const reviewing = topics.filter(
    (t) => progressMap[t.id]?.status === 'revisando',
  );

  const checklistTopics =
    checklistGrade === 'all'
      ? topics
      : topics.filter((t) => t.gradeId === checklistGrade);

  const subjectsWithStats = Object.values(SUBJECTS)
    .map((subject) => {
      const list = topics.filter((t) => t.subjectId === subject.id);
      const done = list.filter(
        (t) => progressMap[t.id]?.status === 'concluido',
      ).length;
      const pct = list.length > 0 ? Math.round((done / list.length) * 100) : 0;
      return { subject, total: list.length, done, pct };
    })
    .filter((s) => s.total > 0);

  return (
    <div className="animate-view-enter max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Painel de Acompanhamento
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Marque capítulos e tópicos detalhados como concluídos e acompanhe seu progresso por matéria e ano escolar.
        </p>
      </header>

      {/* KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-1">
          <p className="text-2xl sm:text-3xl font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
            {overallPct}%
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Progresso geral ({completedTopicsCount}/{topics.length})
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-1">
          <p className="text-2xl sm:text-3xl font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
            {completedActsCount}/{totalActsCount}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Atos e etapas concluídos
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-1">
          <p className="text-2xl sm:text-3xl font-semibold text-amber-700 dark:text-amber-400 tabular-nums">
            {reviewing.length}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Em revisão
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-1">
          <p className="text-2xl sm:text-3xl font-semibold text-rose-700 dark:text-rose-400 tabular-nums">
            {favorites.length}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Capítulos favoritos
          </p>
        </div>
      </section>

      {/* Progress by Year & by Subject */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Progresso por ano escolar
          </h2>
          <div className="space-y-4">
            {GRADES.map((grade) => {
              const list = topics.filter((t) => t.gradeId === grade.id);
              const done = list.filter(
                (t) => progressMap[t.id]?.status === 'concluido',
              ).length;
              const pct =
                list.length > 0 ? Math.round((done / list.length) * 100) : 0;
              return (
                <div key={grade.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => onSelectGrade(grade.id)}
                      className="font-semibold text-slate-800 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400"
                    >
                      {grade.shortLabel}
                    </button>
                    <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                      {done}/{list.length} · {pct}%
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 transition-transform origin-left duration-300"
                      style={{ transform: `scaleX(${pct / 100})` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Progresso por matéria
          </h2>
          <div className="space-y-3.5 max-h-[340px] overflow-y-auto pr-1">
            {subjectsWithStats.map(({ subject, total, done, pct }) => (
              <div key={subject.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className={`font-semibold ${subject.color.textClass}`}>
                    {subject.name}
                  </span>
                  <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    {done}/{total} · {pct}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full ${subject.color.barClass} transition-transform origin-left duration-300`}
                    style={{ transform: `scaleX(${pct / 100})` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Interactive Checklist of Topics & Detailed Acts */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
              Checklist de conteúdos e atos
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Marque capítulos inteiros ou expanda para marcar cada ato individualmente.
            </p>
          </div>

          <select
            aria-label="Filtrar checklist por ano"
            value={checklistGrade}
            onChange={(e) => setChecklistGrade(e.target.value as GradeId | 'all')}
            className="px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 self-start"
          >
            <option value="all">Todos os anos</option>
            {GRADES.map((g) => (
              <option key={g.id} value={g.id}>
                {g.shortLabel}
              </option>
            ))}
          </select>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
          {checklistTopics.map((topic) => {
            const subject = SUBJECTS[topic.subjectId];
            const grade = getGradeById(topic.gradeId);
            const record = progressMap[topic.id];
            const isDone = record?.status === 'concluido';
            const completedActs = record?.completedActs ?? [];
            const isExpanded = Boolean(expandedTopics[topic.id]);

            return (
              <div key={topic.id} className="p-4 sm:p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateStatus(
                          topic,
                          isDone ? 'em_estudo' : 'concluido',
                        )
                      }
                      aria-label={
                        isDone
                          ? `Desmarcar ${topic.title}`
                          : `Marcar ${topic.title} como concluído`
                      }
                      className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        isDone
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'border-slate-300 dark:border-slate-600 hover:border-blue-600'
                      }`}
                    >
                      {isDone && <Check className="w-3.5 h-3.5" />}
                    </button>

                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        <span className={`font-semibold ${subject.color.textClass}`}>
                          {subject.shortName}
                        </span>{' '}
                        · {grade?.shortLabel} ·{' '}
                        <span className="tabular-nums">
                          {completedActs.length}/{topic.acts.length} atos
                        </span>
                      </p>
                      <button
                        type="button"
                        onClick={() => onOpenTopic(topic)}
                        className={`text-left text-sm sm:text-base font-semibold transition-colors hover:text-blue-700 dark:hover:text-blue-400 ${
                          isDone
                            ? 'line-through text-slate-400 dark:text-slate-500'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {topic.title}
                      </button>
                    </div>
                  </div>

                  {topic.acts.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedTopics((prev) => ({
                          ...prev,
                          [topic.id]: !prev[topic.id],
                        }))
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
                    >
                      Atos
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  )}
                </div>

                {isExpanded && (
                  <div className="pl-8 space-y-2 pt-1">
                    {topic.acts.map((act) => {
                      const actDone = completedActs.includes(act.id);
                      return (
                        <div
                          key={act.id}
                          className="flex items-center justify-between gap-3 py-1.5 border-t border-slate-100 dark:border-slate-800 first:border-t-0"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <button
                              type="button"
                              onClick={() => onToggleActCompleted(topic, act.id)}
                              className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                                actDone
                                  ? 'bg-emerald-600 border-emerald-600 text-white'
                                  : 'border-slate-300 dark:border-slate-600'
                              }`}
                              aria-label={`Marcar ${act.label}`}
                            >
                              {actDone && <Check className="w-3 h-3" />}
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenTopic(topic, act.id)}
                              className={`text-left text-xs sm:text-sm truncate hover:underline ${
                                actDone
                                  ? 'line-through text-slate-400'
                                  : 'text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              <span className="font-mono text-xs mr-1.5">
                                {act.label}
                              </span>
                              {act.title}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Favoritos quick list */}
      {favorites.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Favoritos ({favorites.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {favorites.map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => onOpenTopic(topic)}
                className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-400 text-left flex items-center justify-between gap-3 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                    {topic.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {getGradeById(topic.gradeId)?.shortLabel} ·{' '}
                    {SUBJECTS[topic.subjectId].shortName}
                  </p>
                </div>
                <Bookmark className="w-4 h-4 text-amber-500 fill-current shrink-0" />
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
