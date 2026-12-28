import { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface DeleteAccountModalProps {
  isOpen: boolean;
  isCloudUser: boolean;
  onClose: () => void;
  onConfirmDelete: () => Promise<void>;
}

export function DeleteAccountModal({
  isOpen,
  isCloudUser,
  onClose,
  onConfirmDelete,
}: DeleteAccountModalProps) {
  const [confirmText, setConfirmText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const canConfirm = confirmText.trim().toUpperCase() === 'EXCLUIR';

  const handleConfirm = async () => {
    if (!canConfirm || loading) return;
    setLoading(true);
    setError('');
    try {
      await onConfirmDelete();
      setConfirmText('');
      onClose();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Não foi possível excluir seus dados agora. Tente novamente.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-slate-950/65 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-account-title"
    >
      <div className="animate-modal-enter w-full max-w-md bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900/70 rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
            <h2
              id="delete-account-title"
              className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-50"
            >
              {isCloudUser ? 'Excluir conta e todos os dados' : 'Apagar todos os dados locais'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmText('');
              setError('');
              onClose();
            }}
            aria-label="Cancelar exclusão"
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Conforme seu direito de eliminação previsto na <strong>LGPD (Art. 18, VI)</strong>, esta ação é permanente e vai remover:
          </p>
          <ul className="text-xs text-slate-600 dark:text-slate-400 list-disc pl-5 space-y-1">
            <li>Seu perfil de estudante e preferências;</li>
            <li>Todo o progresso de capítulos e atos marcados;</li>
            <li>Suas anotações pessoais e conteúdos personalizados arquivados;</li>
            {isCloudUser && <li>Seu login no serviço de autenticação (Firebase Auth).</li>}
          </ul>

          <div className="space-y-1.5">
            <label
              htmlFor="delete-confirm-input"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Digite <span className="font-mono font-semibold text-red-600 dark:text-red-400">EXCLUIR</span> para confirmar:
            </label>
            <input
              id="delete-confirm-input"
              type="text"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder="EXCLUIR"
              autoComplete="off"
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>

          {error && (
            <div className="text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-lg px-3.5 py-2.5 leading-relaxed">
              {error}
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                setConfirmText('');
                setError('');
                onClose();
              }}
              className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Cancelar
            </button>
            <button
              type="button"
              disabled={!canConfirm || loading}
              onClick={handleConfirm}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 transition-colors"
            >
              {loading ? 'Excluindo...' : 'Confirmar exclusão'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
