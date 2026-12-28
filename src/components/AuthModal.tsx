import { useState } from 'react';
import { Lock, Mail, User, X } from 'lucide-react';
import { GRADES } from '../data/structure';
import {
  mapFirebaseAuthError,
  resetPasswordEmail,
  signInWithEmail,
  signInWithGoogle,
  signUpWithEmail,
} from '../lib/firebase';
import { VALIDATION_LIMITS } from '../lib/validation';
import { CURRENT_TERMS_VERSION, type LegalTabId } from './LegalCenterModal';
import type { GradeId, StudentProfile } from '../types/curriculum';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthenticated: (profileDraft?: Partial<StudentProfile>) => void;
  onOpenLegal: (tab: LegalTabId) => void;
}

export function AuthModal({
  isOpen,
  onClose,
  onAuthenticated,
  onOpenLegal,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup' | 'reset'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gradeId, setGradeId] = useState<GradeId>('ef-9');
  const [schoolName, setSchoolName] = useState('');
  const [studyGoal, setStudyGoal] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [guardianConsent, setGuardianConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  if (!isOpen) return null;

  const parsedAgeNumber = age.trim() ? Number(age) : undefined;
  const isMinor =
    parsedAgeNumber !== undefined &&
    Number.isFinite(parsedAgeNumber) &&
    parsedAgeNumber < 18;
  const isChildUnder12 =
    parsedAgeNumber !== undefined &&
    Number.isFinite(parsedAgeNumber) &&
    parsedAgeNumber < 12;

  const resetMessages = () => {
    setError('');
    setNotice('');
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    setLoading(true);
    try {
      if (mode === 'reset') {
        await resetPasswordEmail(email);
        setNotice(
          'Enviamos um link de redefinição para o seu e-mail. Confira a caixa de entrada e spam.',
        );
        return;
      }

      if (mode === 'login') {
        await signInWithEmail(email, password);
        onAuthenticated();
        onClose();
        return;
      }

      const trimmedName = name.trim();
      if (trimmedName.length < 2) {
        setError('Informe seu nome completo (mínimo de 2 letras).');
        return;
      }
      const parsedAge = age.trim() ? Number(age) : undefined;
      if (
        parsedAge !== undefined &&
        (!Number.isFinite(parsedAge) ||
          parsedAge < VALIDATION_LIMITS.AGE_MIN ||
          parsedAge > VALIDATION_LIMITS.AGE_MAX)
      ) {
        setError('Informe uma idade válida entre 5 e 120 anos.');
        return;
      }

      if (!acceptedTerms) {
        setError('Para criar sua conta, é necessário aceitar os Termos de Uso e a Política de Privacidade.');
        return;
      }
      if (parsedAge !== undefined && parsedAge < 18 && !guardianConsent) {
        setError(
          parsedAge < 12
            ? 'Para menores de 12 anos, a LGPD exige consentimento específico de pai, mãe ou responsável legal.'
            : 'Para menores de 18 anos, confirme a ciência e autorização do seu responsável legal.',
        );
        return;
      }

      await signUpWithEmail(email, password, trimmedName);
      onAuthenticated({
        displayName: trimmedName,
        age: parsedAge ?? null,
        preferredGradeId: gradeId,
        schoolName: schoolName.trim(),
        studyGoal: studyGoal.trim(),
        termsVersion: CURRENT_TERMS_VERSION,
        termsAcceptedAt: new Date().toISOString(),
        guardianConsent: parsedAge !== undefined && parsedAge < 18 ? guardianConsent : false,
      });
      onClose();
    } catch (err) {
      setError(mapFirebaseAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    resetMessages();
    setLoading(true);
    try {
      await signInWithGoogle();
      onAuthenticated();
      onClose();
    } catch (err) {
      setError(mapFirebaseAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="animate-modal-enter w-full max-w-md max-h-[92vh] overflow-y-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-t-2xl sm:rounded-2xl shadow-2xl">
        {/* Vibrant subtle top band */}
        <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-500" />

        <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <div>
            <h2
              id="auth-modal-title"
              className="text-xl font-semibold text-slate-900 dark:text-slate-50"
            >
              {mode === 'login' && 'Entrar no seu perfil'}
              {mode === 'signup' && 'Criar conta de estudante'}
              {mode === 'reset' && 'Recuperar senha'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Seu progresso e anotações sincronizados em todos os dispositivos.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de login"
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {mode !== 'reset' && (
            <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  resetMessages();
                }}
                className={`py-2 text-xs font-medium rounded-md transition-all ${
                  mode === 'login'
                    ? 'bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                Entrar
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  resetMessages();
                }}
                className={`py-2 text-xs font-medium rounded-md transition-all ${
                  mode === 'signup'
                    ? 'bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                Criar conta
              </button>
            </div>
          )}

          {error && (
            <div className="text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-lg px-3.5 py-2.5 leading-relaxed">
              {error}
            </div>
          )}

          {notice && (
            <div className="text-xs text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 rounded-lg px-3.5 py-2.5 leading-relaxed">
              {notice}
            </div>
          )}

          <form onSubmit={handleEmailSubmit} className="space-y-4">
            {mode === 'signup' && (
              <>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Nome completo
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      maxLength={VALIDATION_LIMITS.DISPLAY_NAME_MAX}
                      placeholder="Ex.: Jamile Oliveira"
                      required
                      className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Idade
                    </label>
                    <input
                      type="number"
                      min={VALIDATION_LIMITS.AGE_MIN}
                      max={VALIDATION_LIMITS.AGE_MAX}
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="Ex.: 15"
                      className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600 tabular-nums"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                      Ano / Série atual
                    </label>
                    <select
                      value={gradeId}
                      onChange={(e) => setGradeId(e.target.value as GradeId)}
                      className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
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
                    Escola (opcional)
                  </label>
                  <input
                    type="text"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    maxLength={VALIDATION_LIMITS.SCHOOL_NAME_MAX}
                    placeholder="Nome da sua escola"
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Objetivo de estudo (opcional)
                  </label>
                  <input
                    type="text"
                    value={studyGoal}
                    onChange={(e) => setStudyGoal(e.target.value)}
                    maxLength={VALIDATION_LIMITS.STUDY_GOAL_MAX}
                    placeholder="Ex.: Passar no ENEM, revisar história..."
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                E-mail
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@exemplo.com"
                  required
                  className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            {mode !== 'reset' && (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Senha
                  </label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => {
                        setMode('reset');
                        resetMessages();
                      }}
                      className="text-xs text-blue-700 dark:text-blue-400 hover:underline"
                    >
                      Esqueci a senha
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mínimo de 6 caracteres"
                    minLength={6}
                    required
                    className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>
            )}

            {mode === 'signup' && (
              <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                  />
                  <span>
                    Li e concordo com os{' '}
                    <button
                      type="button"
                      onClick={() => onOpenLegal('termos')}
                      className="font-medium text-blue-700 dark:text-blue-400 hover:underline"
                    >
                      Termos de Uso
                    </button>{' '}
                    e a{' '}
                    <button
                      type="button"
                      onClick={() => onOpenLegal('privacidade')}
                      className="font-medium text-blue-700 dark:text-blue-400 hover:underline"
                    >
                      Política de Privacidade (LGPD)
                    </button>
                    .
                  </span>
                </label>

                {isMinor && (
                  <label className="flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-900/70 rounded-lg p-3 leading-relaxed cursor-pointer">
                    <input
                      type="checkbox"
                      checked={guardianConsent}
                      onChange={(e) => setGuardianConsent(e.target.checked)}
                      className="mt-0.5 rounded border-amber-400 text-amber-700 focus:ring-amber-600"
                    />
                    <span>
                      {isChildUnder12 ? (
                        <>
                          <strong>Autorização obrigatória (LGPD, Art. 14):</strong> confirmo que sou pai, mãe ou responsável legal e autorizo o cadastro e o uso educacional para menor de 12 anos, conforme as regras de{' '}
                        </>
                      ) : (
                        <>
                          Confirmo ciência e autorização de pai, mãe ou responsável legal para o uso da plataforma (menor de 18 anos), conforme{' '}
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('menores')}
                        className="font-semibold underline"
                      >
                        Proteção de Crianças e Adolescentes
                      </button>
                      .
                    </span>
                  </label>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 text-sm font-medium rounded-lg bg-gradient-to-r from-blue-700 to-indigo-600 text-white hover:from-blue-800 hover:to-indigo-700 disabled:opacity-60 transition-all shadow-sm"
            >
              {loading
                ? 'Aguarde...'
                : mode === 'login'
                  ? 'Entrar com e-mail'
                  : mode === 'signup'
                    ? 'Criar meu perfil'
                    : 'Enviar link de recuperação'}
            </button>
          </form>

          {mode === 'reset' ? (
            <button
              type="button"
              onClick={() => {
                setMode('login');
                resetMessages();
              }}
              className="w-full py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
            >
              Voltar para o login
            </button>
          ) : (
            <>
              <div className="relative flex items-center py-1">
                <div className="flex-1 border-t border-slate-200 dark:border-slate-800" />
                <span className="px-3 text-xs text-slate-400">ou</span>
                <div className="flex-1 border-t border-slate-200 dark:border-slate-800" />
              </div>

              <button
                type="button"
                onClick={handleGoogle}
                disabled={loading}
                className="w-full py-2.5 px-4 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Continuar com conta Google
              </button>

              <p className="text-[11px] text-center text-slate-500 dark:text-slate-400 leading-relaxed">
                Ao continuar, você concorda com nossos{' '}
                <button
                  type="button"
                  onClick={() => onOpenLegal('termos')}
                  className="underline hover:text-slate-800 dark:hover:text-slate-200"
                >
                  Termos de Uso
                </button>{' '}
                e{' '}
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacidade')}
                  className="underline hover:text-slate-800 dark:hover:text-slate-200"
                >
                  Política de Privacidade
                </button>
                . Menores de 12 anos exigem autorização de responsável.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
