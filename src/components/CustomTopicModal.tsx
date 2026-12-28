import { useEffect, useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { GRADES, SUBJECTS } from '../data/structure';
import { VALIDATION_LIMITS } from '../lib/validation';
import type {
  CustomActInput,
  CustomTopicRecord,
  GradeId,
  StudyStatus,
  SubjectId,
} from '../types/curriculum';

interface CustomTopicModalProps {
  isOpen: boolean;
  initialGradeId: GradeId;
  initialSubjectId: SubjectId;
  editingTopic: CustomTopicRecord | null;
  onClose: () => void;
  onSave: (payload: {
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
  }) => Promise<void>;
}

export function CustomTopicModal({
  isOpen,
  initialGradeId,
  initialSubjectId,
  editingTopic,
  onClose,
  onSave,
}: CustomTopicModalProps) {
  const [title, setTitle] = useState('');
  const [gradeId, setGradeId] = useState<GradeId>(initialGradeId);
  const [subjectId, setSubjectId] = useState<SubjectId>(initialSubjectId);
  const [bnccCode, setBnccCode] = useState('');
  const [summary, setSummary] = useState('');
  const [acts, setActs] = useState<CustomActInput[]>([]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (editingTopic) {
      setTitle(editingTopic.title);
      setGradeId(editingTopic.gradeId);
      setSubjectId(editingTopic.subjectId);
      setBnccCode(editingTopic.bnccCode);
      setSummary(editingTopic.summary);
      setActs(editingTopic.acts.length > 0 ? editingTopic.acts : []);
    } else {
      setTitle('');
      setGradeId(initialGradeId);
      setSubjectId(initialSubjectId);
      setBnccCode('');
      setSummary('');
      setActs([
        {
          id: 'ato-1',
          label: 'Ato 1',
          period: '',
          title: '',
          content: '',
          keyPoint: '',
        },
      ]);
    }
    setError('');
  }, [isOpen, editingTopic, initialGradeId, initialSubjectId]);

  if (!isOpen) return null;

  const selectedGrade = GRADES.find((g) => g.id === gradeId) || GRADES[0];

  const handleGradeChange = (nextGradeId: GradeId) => {
    setGradeId(nextGradeId);
    const nextGrade = GRADES.find((g) => g.id === nextGradeId);
    if (nextGrade && !nextGrade.subjects.includes(subjectId)) {
      setSubjectId(nextGrade.subjects[0]);
    }
  };

  const addAct = () => {
    if (acts.length >= VALIDATION_LIMITS.CUSTOM_ACTS_MAX) return;
    const nextNum = acts.length + 1;
    setActs((prev) => [
      ...prev,
      {
        id: `ato-${nextNum}-${Date.now().toString(36)}`,
        label: `Ato ${nextNum}`,
        period: '',
        title: '',
        content: '',
        keyPoint: '',
      },
    ]);
  };

  const updateAct = (index: number, patch: Partial<CustomActInput>) => {
    setActs((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, ...patch } : item)),
    );
  };

  const removeAct = (index: number) => {
    setActs((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedTitle = title.trim();
    if (cleanedTitle.length < VALIDATION_LIMITS.CUSTOM_TITLE_MIN) {
      setError('Digite um título com pelo menos 2 caracteres.');
      return;
    }

    const validActs = acts
      .filter((a) => a.title.trim().length > 0 || a.content.trim().length > 0)
      .slice(0, VALIDATION_LIMITS.CUSTOM_ACTS_MAX);

    setSaving(true);
    setError('');
    try {
      await onSave({
        id: editingTopic?.id,
        title: cleanedTitle,
        gradeId,
        subjectId,
        bnccCode: bnccCode.trim(),
        summary: summary.trim(),
        acts: validActs,
        status: editingTopic?.status ?? 'em_estudo',
        isFavorite: editingTopic?.isFavorite ?? false,
        note: editingTopic?.note ?? '',
      });
      onClose();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Não foi possível salvar este conteúdo.',
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-[2px] p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-topic-title"
    >
      <div className="w-full max-w-3xl max-h-[92vh] flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-t-2xl sm:rounded-2xl overflow-hidden shadow-xl">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <h2
            id="custom-topic-title"
            className="text-xl font-semibold text-slate-900 dark:text-slate-100"
          >
            {editingTopic ? 'Editar conteúdo arquivado' : 'Arquivar novo conteúdo'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto px-6 py-5 space-y-6">
          {error && (
            <div className="text-sm text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-lg px-4 py-3">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Título do conteúdo
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={VALIDATION_LIMITS.CUSTOM_TITLE_MAX}
                placeholder="Ex.: Revolução Industrial — 2ª Fase e Imperialismo"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Ano / Série
                </label>
                <select
                  value={gradeId}
                  onChange={(e) => handleGradeChange(e.target.value as GradeId)}
                  className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {GRADES.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.shortLabel}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Matéria
                </label>
                <select
                  value={subjectId}
                  onChange={(e) => setSubjectId(e.target.value as SubjectId)}
                  className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {selectedGrade.subjects.map((subId) => (
                    <option key={subId} value={subId}>
                      {SUBJECTS[subId].name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Código BNCC (opcional)
                </label>
                <input
                  type="text"
                  value={bnccCode}
                  onChange={(e) => setBnccCode(e.target.value)}
                  maxLength={VALIDATION_LIMITS.CUSTOM_BNCC_MAX}
                  placeholder="Ex.: EF09HI02"
                  className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Resumo geral
              </label>
              <textarea
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                maxLength={VALIDATION_LIMITS.CUSTOM_SUMMARY_MAX}
                placeholder="Visão geral do que você estudou neste tema..."
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Atos ou etapas do conteúdo
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Divida o assunto em partes destacadas para facilitar a revisão.
                </p>
              </div>
              <button
                type="button"
                onClick={addAct}
                disabled={acts.length >= VALIDATION_LIMITS.CUSTOM_ACTS_MAX}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap shrink-0 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                Adicionar ato
              </button>
            </div>

            <div className="space-y-4">
              {acts.map((act, index) => (
                <div
                  key={act.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <input
                        type="text"
                        value={act.label}
                        onChange={(e) => updateAct(index, { label: e.target.value })}
                        maxLength={VALIDATION_LIMITS.CUSTOM_ACT_LABEL_MAX}
                        placeholder="Ato 1"
                        className="w-24 px-2.5 py-1.5 text-xs font-medium rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                      />
                      <input
                        type="text"
                        value={act.period || ''}
                        onChange={(e) => updateAct(index, { period: e.target.value })}
                        maxLength={VALIDATION_LIMITS.CUSTOM_ACT_PERIOD_MAX}
                        placeholder="Período ou data (opcional)"
                        className="flex-1 min-w-0 px-2.5 py-1.5 text-xs rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeAct(index)}
                      aria-label="Remover ato"
                      className="p-1.5 text-slate-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <input
                    type="text"
                    value={act.title}
                    onChange={(e) => updateAct(index, { title: e.target.value })}
                    maxLength={VALIDATION_LIMITS.CUSTOM_ACT_TITLE_MAX}
                    placeholder="Título da etapa (ex.: Queda da Bastilha)"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  />

                  <textarea
                    rows={3}
                    value={act.content}
                    onChange={(e) => updateAct(index, { content: e.target.value })}
                    maxLength={VALIDATION_LIMITS.CUSTOM_ACT_CONTENT_MAX}
                    placeholder="Explicação detalhada desta etapa..."
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  />

                  <input
                    type="text"
                    value={act.keyPoint || ''}
                    onChange={(e) => updateAct(index, { keyPoint: e.target.value })}
                    maxLength={VALIDATION_LIMITS.CUSTOM_ACT_KEYPOINT_MAX}
                    placeholder="Ponto-chave para lembrar na prova (opcional)"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 text-sm font-medium rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-60 transition-colors"
            >
              {saving ? 'Salvando...' : 'Salvar no arquivo'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
