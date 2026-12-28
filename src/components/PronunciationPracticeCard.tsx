import { useEffect, useRef, useState } from 'react';
import { Loader2, Mic, Square, Volume2, X } from 'lucide-react';
import {
  askVoiceCoach,
  playHumanizedPhrase,
  sharedTtsPlayer,
  VoiceRecorder,
  type VoiceCoachResult,
  type VoiceLang,
} from '../utils/voiceClient';

interface PronunciationPracticeButtonProps {
  phrase: string;
  lang: VoiceLang;
  contextLabel?: string;
}

export function PronunciationPracticePanel({
  phrase,
  lang,
  contextLabel,
  onClose,
}: PronunciationPracticeButtonProps & { onClose: () => void }) {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<VoiceCoachResult | null>(null);
  const [playingFix, setPlayingFix] = useState(false);
  const recorderRef = useRef<VoiceRecorder | null>(null);

  useEffect(() => {
    if (!recording) {
      setSeconds(0);
      return;
    }
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [recording]);

  useEffect(() => {
    return () => {
      recorderRef.current?.cancel();
      sharedTtsPlayer.stop();
    };
  }, []);

  const handleStart = async () => {
    setError('');
    setResult(null);
    try {
      const rec = new VoiceRecorder();
      recorderRef.current = rec;
      await rec.start(() => {
        void handleStopAndEvaluate();
      }, 20_000);
      setRecording(true);
    } catch (err) {
      recorderRef.current = null;
      setRecording(false);
      setError(
        err instanceof Error && (err.message.includes('Permission') || err.message.includes('denied'))
          ? 'Permita o microfone no navegador para treinar pronúncia.'
          : err instanceof Error
            ? err.message
            : 'Não foi possível abrir o microfone.',
      );
    }
  };

  const handleStopAndEvaluate = async () => {
    const rec = recorderRef.current;
    if (!rec) return;
    recorderRef.current = null;
    setRecording(false);
    setBusy(true);
    setError('');

    try {
      const recorded = await rec.stop();
      const data = await askVoiceCoach({
        audioBase64: recorded.base64,
        mimeType: recorded.mimeType,
        targetLang: lang,
        expectedPhrase: phrase,
        lessonContext: contextLabel,
      });
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao avaliar sua pronúncia.');
    } finally {
      setBusy(false);
    }
  };

  const handlePlayModel = (text: string) => {
    setPlayingFix(true);
    setError('');
    void playHumanizedPhrase(text, lang, {
      onStart: () => setPlayingFix(true),
      onEnd: () => setPlayingFix(false),
      onError: (msg) => {
        setPlayingFix(false);
        setError(msg);
      },
    });
  };

  return (
    <div className="mt-2.5 rounded-2xl border border-indigo-200 dark:border-indigo-800/80 bg-indigo-50/60 dark:bg-indigo-950/35 p-3.5 space-y-2.5 text-xs">
      <div className="flex items-center justify-between gap-2">
        <span className="font-bold text-indigo-900 dark:text-indigo-200">
          Treino de pronúncia com IA · diga: “{phrase}”
        </span>
        <button
          type="button"
          onClick={() => {
            recorderRef.current?.cancel();
            onClose();
          }}
          aria-label="Fechar treino de pronúncia"
          className="p-1 rounded-lg text-slate-500 hover:bg-slate-200/70 dark:hover:bg-slate-800"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        {recording ? (
          <button
            type="button"
            onClick={handleStopAndEvaluate}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-600 text-white font-semibold animate-pulse"
          >
            <Square className="w-3.5 h-3.5 fill-current" />
            Parar e avaliar ({seconds}s)
          </button>
        ) : (
          <button
            type="button"
            disabled={busy}
            onClick={handleStart}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold disabled:opacity-50"
          >
            {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Mic className="w-3.5 h-3.5" />}
            {busy ? 'Ouvindo sua pronúncia...' : result ? 'Tentar de novo' : 'Gravar minha voz'}
          </button>
        )}

        <button
          type="button"
          disabled={playingFix}
          onClick={() => handlePlayModel(phrase)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-indigo-300 dark:border-indigo-700 bg-white dark:bg-slate-900 text-indigo-800 dark:text-indigo-200 font-semibold hover:bg-indigo-50"
        >
          <Volume2 className="w-3.5 h-3.5" />
          {playingFix ? 'Tocando...' : 'Ouvir modelo (IA)'}
        </button>
      </div>

      {error && (
        <p className="text-rose-700 dark:text-rose-300 font-medium">{error}</p>
      )}

      {result && (
        <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-600 dark:text-slate-300">
              Você disse: <strong className="text-slate-900 dark:text-slate-100">“{result.transcript || 'não captado'}”</strong>
            </span>
            {typeof result.pronunciationScore === 'number' && (
              <span
                className={`px-2 py-0.5 rounded-md font-bold text-[11px] shrink-0 ${
                  result.pronunciationScore >= 85
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : result.pronunciationScore >= 65
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                }`}
              >
                {result.pronunciationScore}/100
              </span>
            )}
          </div>
          {result.pronunciationFeedback && (
            <p className="text-slate-700 dark:text-slate-200 leading-snug">
              {result.pronunciationFeedback}
            </p>
          )}
          {result.grammarTip && (
            <p className="text-amber-800 dark:text-amber-200">
              <strong>Dica:</strong> {result.grammarTip}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
