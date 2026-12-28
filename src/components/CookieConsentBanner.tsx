import { ShieldCheck } from 'lucide-react';

interface CookieConsentBannerProps {
  visible: boolean;
  onAccept: () => void;
  onOpenPolicy: () => void;
}

export function CookieConsentBanner({
  visible,
  onAccept,
  onOpenPolicy,
}: CookieConsentBannerProps) {
  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Aviso de privacidade e armazenamento local"
      className="fixed bottom-16 md:bottom-4 left-3 right-3 md:left-6 md:right-auto md:max-w-md z-40 animate-view-enter print:hidden"
    >
      <div className="bg-white/98 dark:bg-slate-900/98 backdrop-blur-md border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl p-4 space-y-3">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Usamos apenas <strong>armazenamento local e cookies essenciais</strong> para salvar seu tema, sessão e progresso — sem anúncios ou rastreamento de terceiros.
          </p>
        </div>
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onOpenPolicy}
            className="px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 hover:underline"
          >
            Ver políticas
          </button>
          <button
            type="button"
            onClick={onAccept}
            className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
