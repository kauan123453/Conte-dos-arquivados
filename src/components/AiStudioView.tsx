import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Maximize2,
  Minimize2,
  Network,
  Play,
  Presentation,
  Printer,
  RotateCcw,
  Sparkles,
  Square,
  Youtube,
} from 'lucide-react';
import { getGradeById, GRADES, SUBJECTS } from '../data/structure';
import type { StudentProfile, Topic } from '../types/curriculum';
import {
  getBranchPalette,
  renderMindMapToDataUrl,
  type MindMapData,
} from '../utils/mindMapExport';
import { SafeMarkdown } from '../utils/safeMarkdown';
import {
  downloadSlideDeckHtml,
  type SlideDeckData,
  type SlideThemeKey,
} from '../utils/slidesExport';
import { consumeSseStream } from '../utils/sseClient';

export type StudioMode = 'explain' | 'slides' | 'mindmap' | 'videos';

interface AiStudioViewProps {
  topics: Topic[];
  studentProfile: StudentProfile | null;
  initialTopic?: Topic | null;
  onOpenAiNotice?: () => void;
  onOpenTutorWithTopic?: (topic?: Topic) => void;
}

interface YouTubeResultItem {
  title: string;
  url: string;
  videoId: string | null;
}

interface VideosResponse {
  guideMarkdown: string;
  youtubeVideos: YouTubeResultItem[];
  webSources: Array<{ title: string; url: string }>;
  searchQueries: Array<{ label: string; url: string }>;
  searchLimited?: boolean;
}

const SLIDE_THEME_STYLES: Record<
  SlideThemeKey,
  { label: string; bar: string; heading: string; accentBg: string; accentText: string; dot: string }
> = {
  indigo: {
    label: 'Índigo ENEM',
    bar: 'from-blue-900 to-indigo-600',
    heading: 'text-blue-950 dark:text-indigo-200',
    accentBg: 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-800',
    accentText: 'text-indigo-800 dark:text-indigo-200',
    dot: 'bg-indigo-600',
  },
  emerald: {
    label: 'Esmeralda Ciência',
    bar: 'from-emerald-900 to-teal-500',
    heading: 'text-emerald-950 dark:text-emerald-200',
    accentBg: 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800',
    accentText: 'text-emerald-800 dark:text-emerald-200',
    dot: 'bg-emerald-600',
  },
  amber: {
    label: 'Âmbar História',
    bar: 'from-amber-900 to-orange-500',
    heading: 'text-amber-950 dark:text-amber-200',
    accentBg: 'bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800',
    accentText: 'text-amber-800 dark:text-amber-200',
    dot: 'bg-amber-600',
  },
  rose: {
    label: 'Rubi Linguagens',
    bar: 'from-rose-900 to-pink-500',
    heading: 'text-rose-950 dark:text-rose-200',
    accentBg: 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800',
    accentText: 'text-rose-800 dark:text-rose-200',
    dot: 'bg-rose-600',
  },
};

const SUGGESTED_TOPICS = [
  'Ditadura Civil-Militar e Constituição de 1988',
  'Revolução Francesa',
  'Equação do 2º Grau e Bhaskara',
  'Biomas Brasileiros',
  'Redação ENEM: Proposta de Intervenção',
  'Leis de Newton',
];

export function AiStudioView({
  topics,
  studentProfile,
  initialTopic,
  onOpenAiNotice,
  onOpenTutorWithTopic,
}: AiStudioViewProps) {
  const [mode, setMode] = useState<StudioMode>('explain');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(initialTopic?.id || '');
  const [customTopic, setCustomTopic] = useState<string>(initialTopic?.title || '');

  // Explicações
  const [explainLevel, setExplainLevel] = useState<'simples' | 'prova' | 'enem'>('prova');
  const [explainText, setExplainText] = useState('');
  const [explainLoading, setExplainLoading] = useState(false);
  const [explainElapsed, setExplainElapsed] = useState(0);
  const [explainError, setExplainError] = useState('');
  const [copiedExplain, setCopiedExplain] = useState(false);
  const explainAbortRef = useRef<AbortController | null>(null);

  // Slides
  const [slideCount, setSlideCount] = useState<number>(7);
  const [slideStyle, setSlideStyle] = useState<'escolar' | 'enem' | 'resumo'>('escolar');
  const [slideTheme, setSlideTheme] = useState<SlideThemeKey>('indigo');
  const [slideDeck, setSlideDeck] = useState<SlideDeckData | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [showSpeakerNotes, setShowSpeakerNotes] = useState(true);
  const [slideFullscreen, setSlideFullscreen] = useState(false);
  const [slidesLoading, setSlidesLoading] = useState(false);
  const [slidesError, setSlidesError] = useState('');

  // Mapa mental em imagem PNG
  const [mindMap, setMindMap] = useState<MindMapData | null>(null);
  const [mindMapImageUrl, setMindMapImageUrl] = useState<string>('');
  const [mindMapLoading, setMindMapLoading] = useState(false);
  const [mindMapError, setMindMapError] = useState('');

  // Vídeos do YouTube
  const [videosData, setVideosData] = useState<VideosResponse | null>(null);
  const [videosLoading, setVideosLoading] = useState(false);
  const [videosError, setVideosError] = useState('');

  useEffect(() => {
    if (initialTopic) {
      setSelectedTopicId(initialTopic.id);
      setCustomTopic(initialTopic.title);
    }
  }, [initialTopic]);

  useEffect(() => {
    if (!explainLoading) {
      setExplainElapsed(0);
      return;
    }
    const timer = window.setInterval(() => setExplainElapsed((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [explainLoading]);

  useEffect(() => {
    return () => {
      explainAbortRef.current?.abort();
    };
  }, []);

  // Atalhos de teclado na apresentação de slides
  useEffect(() => {
    if (!slideDeck || mode !== 'slides') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) {
        return;
      }
      if (e.key === 'ArrowRight') {
        setSlideIdx((i) => Math.min(slideDeck.slides.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setSlideIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'Escape' && slideFullscreen) {
        setSlideFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [slideDeck, mode, slideFullscreen]);

  const selectedTopic = useMemo(
    () => topics.find((t) => t.id === selectedTopicId) || null,
    [topics, selectedTopicId],
  );

  const activeTopicTitle = customTopic.trim() || selectedTopic?.title || '';
  const activeGrade = selectedTopic ? getGradeById(selectedTopic.gradeId) : null;
  const activeSubject = selectedTopic ? SUBJECTS[selectedTopic.subjectId] : null;
  const profileGrade = studentProfile?.preferredGradeId
    ? getGradeById(studentProfile.preferredGradeId)
    : null;

  const groupedTopics = useMemo(() => {
    return GRADES.map((grade) => ({
      grade,
      items: topics.filter((t) => t.gradeId === grade.id),
    })).filter((g) => g.items.length > 0);
  }, [topics]);

  const buildTopicContextPayload = () => {
    if (!selectedTopic) return undefined;
    if (customTopic.trim() && customTopic.trim().toLowerCase() !== selectedTopic.title.toLowerCase()) {
      return undefined;
    }
    return {
      title: selectedTopic.title,
      gradeLabel: activeGrade?.label,
      subjectName: activeSubject?.name,
      bnccCodes: selectedTopic.bnccCodes,
      summary: selectedTopic.summary,
      actsSummary: selectedTopic.acts
        .map((a) => `${a.label}: ${a.title} — ${a.keyPoint}`)
        .join('\n'),
    };
  };

  // --- Handlers ---
  const handleGenerateExplain = async () => {
    if (!activeTopicTitle || explainLoading) return;
    explainAbortRef.current?.abort();
    const controller = new AbortController();
    explainAbortRef.current = controller;
    const timeoutId = window.setTimeout(() => controller.abort('timeout'), 60_000);

    setExplainLoading(true);
    setExplainError('');
    setExplainText('');
    setCopiedExplain(false);

    let accumulated = '';
    try {
      await consumeSseStream({
        url: '/api/studio/explain',
        body: {
          topic: activeTopicTitle,
          gradeLabel: activeGrade?.label || profileGrade?.label,
          subjectName: activeSubject?.name,
          level: explainLevel,
          topicContext: buildTopicContextPayload(),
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
          setExplainText(accumulated);
        },
      });
    } catch (err) {
      if (controller.signal.aborted) {
        if (controller.signal.reason === 'timeout') {
          setExplainError('A geração excedeu 60s. Tente novamente com um tema mais específico.');
        }
      } else {
        setExplainError(
          err instanceof Error ? err.message : 'Erro ao gerar explicação.',
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      if (explainAbortRef.current === controller) {
        explainAbortRef.current = null;
      }
      setExplainLoading(false);
    }
  };

  const handleGenerateSlides = async () => {
    if (!activeTopicTitle || slidesLoading) return;
    setSlidesLoading(true);
    setSlidesError('');
    try {
      const response = await fetch('/api/studio/slides', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: activeTopicTitle,
          gradeLabel: activeGrade?.label || profileGrade?.label,
          subjectName: activeSubject?.name,
          slideCount,
          style: slideStyle,
          topicContext: buildTopicContextPayload(),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Não foi possível gerar os slides.');
      }
      setSlideDeck(data as SlideDeckData);
      setSlideIdx(0);
    } catch (err) {
      setSlidesError(err instanceof Error ? err.message : 'Erro ao criar slides.');
    } finally {
      setSlidesLoading(false);
    }
  };

  const handleGenerateMindMap = async () => {
    if (!activeTopicTitle || mindMapLoading) return;
    setMindMapLoading(true);
    setMindMapError('');
    try {
      const response = await fetch('/api/studio/mindmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: activeTopicTitle,
          gradeLabel: activeGrade?.label || profileGrade?.label,
          subjectName: activeSubject?.name,
          topicContext: buildTopicContextPayload(),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Não foi possível gerar o mapa mental.');
      }
      const mapData = data as MindMapData;
      setMindMap(mapData);
      const dataUrl = renderMindMapToDataUrl(mapData);
      setMindMapImageUrl(dataUrl);
    } catch (err) {
      setMindMapError(err instanceof Error ? err.message : 'Erro ao gerar mapa mental.');
    } finally {
      setMindMapLoading(false);
    }
  };

  const handleDownloadMindMapPng = () => {
    if (!mindMapImageUrl || !mindMap) return;
    const a = document.createElement('a');
    const slug = mindMap.centralTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 48);
    a.href = mindMapImageUrl;
    a.download = `mapa-mental-${slug || 'acervo-bncc'}.png`;
    a.click();
  };

  const handleFindVideos = async () => {
    if (!activeTopicTitle || videosLoading) return;
    setVideosLoading(true);
    setVideosError('');
    try {
      const response = await fetch('/api/studio/videos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: activeTopicTitle,
          gradeLabel: activeGrade?.label || profileGrade?.label,
          subjectName: activeSubject?.name,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Não foi possível buscar vídeos.');
      }
      setVideosData(data as VideosResponse);
    } catch (err) {
      setVideosError(err instanceof Error ? err.message : 'Erro ao buscar videoaulas.');
    } finally {
      setVideosLoading(false);
    }
  };

  const handleCopyExplain = async () => {
    if (!explainText) return;
    try {
      await navigator.clipboard.writeText(explainText);
      setCopiedExplain(true);
      window.setTimeout(() => setCopiedExplain(false), 2000);
    } catch {
      // ignora erro de permissão
    }
  };

  const modeButtons: Array<{
    id: StudioMode;
    label: string;
    desc: string;
    icon: typeof BookOpen;
    color: string;
  }> = [
    {
      id: 'explain',
      label: 'Explicações',
      desc: 'Aula completa ao vivo',
      icon: BookOpen,
      color: 'from-blue-600 to-indigo-600',
    },
    {
      id: 'slides',
      label: 'Slides',
      desc: 'Apresentação pronta',
      icon: Presentation,
      color: 'from-indigo-600 to-violet-600',
    },
    {
      id: 'mindmap',
      label: 'Mapa Mental',
      desc: 'Imagem PNG nítida',
      icon: Network,
      color: 'from-emerald-600 to-teal-600',
    },
    {
      id: 'videos',
      label: 'YouTube',
      desc: 'Videoaulas reais',
      icon: Youtube,
      color: 'from-rose-600 to-red-600',
    },
  ];

  const currentSlide = slideDeck ? slideDeck.slides[slideIdx] : null;
  const activeSlideStyle = SLIDE_THEME_STYLES[slideTheme];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-view-enter">
      {/* Cabeçalho */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white p-6 sm:p-8 shadow-md">
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase text-blue-200">
              <Sparkles className="w-4 h-4" />
              Estúdio IA · Acervo BNCC
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Sua central inteligente de estudos
            </h1>
            <p className="text-sm text-blue-100/90 leading-relaxed">
              Crie explicações aprofundadas ao vivo, apresentações de slides prontas para projetar, mapas mentais em imagem PNG e encontre videoaulas reais no YouTube.
            </p>
          </div>
          {onOpenTutorWithTopic && (
            <button
              type="button"
              onClick={() => onOpenTutorWithTopic(selectedTopic || undefined)}
              className="self-start md:self-auto px-4 py-2.5 text-xs font-semibold rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 transition-colors whitespace-nowrap shrink-0"
            >
              Abrir chat rápido do Tutor
            </button>
          )}
        </div>
      </div>

      {/* Seletor de Tema */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="studio-topic-input"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Tema para estudar ou gerar material
            </label>
            <input
              id="studio-topic-input"
              type="text"
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              placeholder="Ex.: Revolução Francesa, Fotossíntese, Bhaskara..."
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="studio-topic-select"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Ou escolha um capítulo do Acervo BNCC
            </label>
            <select
              id="studio-topic-select"
              value={selectedTopicId}
              onChange={(e) => {
                const id = e.target.value;
                setSelectedTopicId(id);
                const found = topics.find((t) => t.id === id);
                if (found) setCustomTopic(found.title);
              }}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="">— Selecionar capítulo BNCC (opcional) —</option>
              {groupedTopics.map(({ grade, items }) => (
                <optgroup key={grade.id} label={grade.label}>
                  {items.map((item) => (
                    <option key={item.id} value={item.id}>
                      {SUBJECTS[item.subjectId].name} · {item.title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Temas rápidos:
          </span>
          {SUGGESTED_TOPICS.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => {
                setCustomTopic(suggestion);
                setSelectedTopicId('');
              }}
              className="px-2.5 py-1 text-[11px] font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 hover:border-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </section>

      {/* Seletor das 4 Ferramentas */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {modeButtons.map((btn) => {
          const Icon = btn.icon;
          const active = mode === btn.id;
          return (
            <button
              key={btn.id}
              type="button"
              onClick={() => setMode(btn.id)}
              className={`text-left p-4 rounded-2xl border transition-all flex items-start gap-3 ${
                active
                  ? 'border-transparent bg-gradient-to-br text-white shadow-md ' + btn.color
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  active ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">{btn.label}</p>
                <p
                  className={`text-[11px] truncate ${
                    active ? 'text-white/85' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {btn.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* ================== MODO 1: EXPLICAÇÕES ================== */}
      {mode === 'explain' && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'simples', label: 'Bem simples' },
                  { id: 'prova', label: 'Completo para prova' },
                  { id: 'enem', label: 'Nível ENEM' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setExplainLevel(opt.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors ${
                    explainLevel === opt.id
                      ? 'bg-blue-700 text-white border-blue-700'
                      : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-blue-400'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {explainLoading ? (
                <button
                  type="button"
                  onClick={() => explainAbortRef.current?.abort()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-xl bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                  Parar ({explainElapsed}s)
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!activeTopicTitle}
                  onClick={handleGenerateExplain}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-xl bg-gradient-to-r from-blue-700 to-indigo-600 text-white hover:from-blue-800 hover:to-indigo-700 disabled:opacity-50 shadow-sm transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  Gerar explicação ao vivo
                </button>
              )}
            </div>
          </div>

          {explainError && (
            <div className="p-3.5 text-xs rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 flex items-center justify-between gap-3">
              <span>{explainError}</span>
              <button
                type="button"
                onClick={handleGenerateExplain}
                className="inline-flex items-center gap-1 font-semibold underline shrink-0"
              >
                <RotateCcw className="w-3 h-3" />
                Tentar de novo
              </button>
            </div>
          )}

          {explainText ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Aula gerada: <span className="text-slate-900 dark:text-slate-50">{activeTopicTitle}</span>
                </p>
                <div className="flex items-center gap-2 print:hidden">
                  <button
                    type="button"
                    onClick={handleCopyExplain}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    {copiedExplain ? 'Copiado!' : 'Copiar'}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Imprimir / PDF
                  </button>
                </div>
              </div>
              <article className="text-sm sm:text-[15px] text-slate-800 dark:text-slate-100 leading-relaxed max-w-none">
                <SafeMarkdown content={explainText} />
              </article>
            </div>
          ) : explainLoading ? (
            <div className="py-12 text-center space-y-2 text-slate-500 dark:text-slate-400">
              <p className="text-sm font-medium">Escrevendo aula ao vivo... ({explainElapsed}s)</p>
              <p className="text-xs">O texto começa a aparecer em instantes.</p>
            </div>
          ) : (
            <div className="py-10 text-center space-y-2 text-slate-500 dark:text-slate-400">
              <BookOpen className="w-8 h-8 mx-auto opacity-40" />
              <p className="text-sm font-medium">Escolha um tema acima e clique em "Gerar explicação ao vivo".</p>
              <p className="text-xs">Inclui analogia inicial, passo a passo, pontos de prova, pegadinhas e 3 questões com gabarito.</p>
            </div>
          )}
        </section>
      )}

      {/* ================== MODO 2: SLIDES ================== */}
      {mode === 'slides' && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={slideCount}
                onChange={(e) => setSlideCount(Number(e.target.value))}
                aria-label="Quantidade de slides"
                className="px-3 py-2 text-xs font-medium rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
              >
                <option value={5}>5 slides</option>
                <option value={7}>7 slides</option>
                <option value={9}>9 slides</option>
                <option value={10}>10 slides</option>
              </select>

              <select
                value={slideStyle}
                onChange={(e) => setSlideStyle(e.target.value as 'escolar' | 'enem' | 'resumo')}
                aria-label="Estilo dos slides"
                className="px-3 py-2 text-xs font-medium rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
              >
                <option value="escolar">Estilo escolar</option>
                <option value="enem">Revisão ENEM</option>
                <option value="resumo">Resumo visual</option>
              </select>

              <div className="flex items-center gap-1.5">
                {(Object.keys(SLIDE_THEME_STYLES) as SlideThemeKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    title={SLIDE_THEME_STYLES[key].label}
                    aria-label={SLIDE_THEME_STYLES[key].label}
                    onClick={() => setSlideTheme(key)}
                    className={`w-6 h-6 rounded-full transition-transform ${SLIDE_THEME_STYLES[key].dot} ${
                      slideTheme === key ? 'ring-2 ring-offset-2 ring-slate-900 dark:ring-white scale-110' : 'opacity-70 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              disabled={!activeTopicTitle || slidesLoading}
              onClick={handleGenerateSlides}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:from-indigo-700 hover:to-violet-700 disabled:opacity-50 shadow-sm transition-all"
            >
              <Presentation className="w-4 h-4" />
              {slidesLoading ? 'Montando slides...' : 'Gerar apresentação'}
            </button>
          </div>

          {slidesError && (
            <div className="p-3.5 text-xs rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300">
              {slidesError}
            </div>
          )}

          {slideDeck && currentSlide ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
                    {slideDeck.deckTitle}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{slideDeck.subtitle}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowSpeakerNotes((v) => !v)}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    {showSpeakerNotes ? 'Ocultar roteiro' : 'Ver roteiro'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideFullscreen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    Apresentar
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadSlideDeckHtml(slideDeck, slideTheme)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:opacity-90"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Baixar HTML / PDF
                  </button>
                </div>
              </div>

              {/* Card do slide atual (16:9) */}
              <div
                className={
                  slideFullscreen
                    ? 'fixed inset-0 z-50 bg-slate-950/95 p-4 sm:p-8 flex flex-col justify-center items-center'
                    : ''
                }
              >
                <div
                  className={`relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg flex flex-col justify-between ${
                    slideFullscreen
                      ? 'w-full max-w-5xl min-h-[70vh] p-8 sm:p-12'
                      : 'aspect-auto md:aspect-[16/9] p-6 sm:p-10'
                  }`}
                >
                  <div className={`absolute top-0 inset-x-0 h-2 bg-gradient-to-r ${activeSlideStyle.bar}`} />

                  {slideFullscreen && (
                    <button
                      type="button"
                      onClick={() => setSlideFullscreen(false)}
                      aria-label="Sair da tela cheia"
                      className="absolute top-5 right-5 p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:opacity-80"
                    >
                      <Minimize2 className="w-4 h-4" />
                    </button>
                  )}

                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 pr-10">
                      <span>{currentSlide.tag}</span>
                      <span>
                        Slide {slideIdx + 1} / {slideDeck.slides.length}
                      </span>
                    </div>
                    <h3
                      className={`font-display font-bold leading-tight ${activeSlideStyle.heading} ${
                        slideFullscreen ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'
                      }`}
                    >
                      {currentSlide.title}
                    </h3>
                    <ul
                      className={`list-disc pl-6 space-y-2.5 text-slate-700 dark:text-slate-200 ${
                        slideFullscreen ? 'text-lg sm:text-xl' : 'text-sm sm:text-base'
                      }`}
                    >
                      {currentSlide.bullets.map((b, i) => (
                        <li key={i} className="leading-relaxed">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3 mt-6">
                    {currentSlide.highlight && (
                      <div className={`rounded-xl border px-4 py-3 text-xs sm:text-sm font-medium ${activeSlideStyle.accentBg} ${activeSlideStyle.accentText}`}>
                        {currentSlide.highlight}
                      </div>
                    )}
                    {showSpeakerNotes && currentSlide.speakerNotes && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 pt-2.5">
                        <strong className="text-slate-700 dark:text-slate-300">Roteiro de fala:</strong>{' '}
                        {currentSlide.speakerNotes}
                      </p>
                    )}
                  </div>
                </div>

                {/* Controles */}
                <div className={`flex items-center justify-between gap-4 mt-4 ${slideFullscreen ? 'w-full max-w-5xl' : ''}`}>
                  <button
                    type="button"
                    disabled={slideIdx === 0}
                    onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 disabled:opacity-40"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Anterior
                  </button>
                  <div className="flex items-center gap-1.5 overflow-x-auto py-1">
                    {slideDeck.slides.map((s, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSlideIdx(idx)}
                        aria-label={`Ir para slide ${idx + 1}: ${s.title}`}
                        className={`h-2.5 rounded-full transition-all ${
                          idx === slideIdx
                            ? 'w-7 ' + activeSlideStyle.dot
                            : 'w-2.5 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    disabled={slideIdx >= slideDeck.slides.length - 1}
                    onClick={() => setSlideIdx((i) => Math.min(slideDeck.slides.length - 1, i + 1))}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 disabled:opacity-40"
                  >
                    Próximo
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ) : slidesLoading ? (
            <div className="py-12 text-center space-y-2 text-slate-500 dark:text-slate-400">
              <p className="text-sm font-medium">Organizando apresentação e roteiro de fala...</p>
              <p className="text-xs">Costuma levar poucos segundos.</p>
            </div>
          ) : (
            <div className="py-10 text-center space-y-2 text-slate-500 dark:text-slate-400">
              <Presentation className="w-8 h-8 mx-auto opacity-40" />
              <p className="text-sm font-medium">Gere uma apresentação completa em segundos.</p>
              <p className="text-xs">Você pode apresentar em tela cheia com as setas do teclado ou baixar para imprimir em PDF.</p>
            </div>
          )}
        </section>
      )}

      {/* ================== MODO 3: MAPA MENTAL (IMAGEM PNG) ================== */}
      {mode === 'mindmap' && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Gerador de Mapa Mental em Imagem (PNG)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Gera um esquema visual em alta resolução (1600×1040) com texto 100% nítido em português, pronto para baixar no celular ou PC.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!activeTopicTitle || mindMapLoading}
                onClick={handleGenerateMindMap}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700 disabled:opacity-50 shadow-sm transition-all shrink-0"
              >
                <Network className="w-4 h-4" />
                {mindMapLoading ? 'Desenhando mapa...' : 'Gerar mapa em imagem'}
              </button>
            </div>
          </div>

          {mindMapError && (
            <div className="p-3.5 text-xs rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300">
              {mindMapError}
            </div>
          )}

          {mindMap && mindMapImageUrl ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Prévia da imagem pronta para download ({mindMap.branches.length} ramos principais)
                </p>
                <button
                  type="button"
                  onClick={handleDownloadMindMapPng}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-emerald-700 text-white hover:bg-emerald-800 shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  Baixar imagem PNG
                </button>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-950">
                <img
                  src={mindMapImageUrl}
                  alt={`Mapa mental: ${mindMap.centralTitle}`}
                  className="w-full h-auto block"
                />
              </div>

              {/* Versão clicável em texto para leitura no celular */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {mindMap.branches.map((branch, idx) => {
                  const pal = getBranchPalette(branch.color, idx);
                  return (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-2"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="w-3 h-3 rounded-full shrink-0"
                          style={{ backgroundColor: pal.main }}
                        />
                        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {branch.title}
                        </h3>
                      </div>
                      {branch.summary && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {branch.summary}
                        </p>
                      )}
                      <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200 list-disc pl-4">
                        {branch.items.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : mindMapLoading ? (
            <div className="py-12 text-center space-y-2 text-slate-500 dark:text-slate-400">
              <p className="text-sm font-medium">Estruturando conexões e gerando imagem PNG...</p>
              <p className="text-xs">Aguarde alguns segundos.</p>
            </div>
          ) : (
            <div className="py-10 text-center space-y-2 text-slate-500 dark:text-slate-400">
              <Network className="w-8 h-8 mx-auto opacity-40" />
              <p className="text-sm font-medium">Crie um mapa mental colorido em alta definição.</p>
              <p className="text-xs">Baixe como imagem PNG para salvar na galeria, imprimir ou compartilhar com colegas.</p>
            </div>
          )}
        </section>
      )}

      {/* ================== MODO 4: VÍDEOS DO YOUTUBE ================== */}
      {mode === 'videos' && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Videoaulas e explicações no YouTube
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Busca real na web para indicar aulas gratuitas em português, canais confiáveis e links diretos.
              </p>
            </div>
            <button
              type="button"
              disabled={!activeTopicTitle || videosLoading}
              onClick={handleFindVideos}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-xl bg-gradient-to-r from-rose-600 to-red-600 text-white hover:from-rose-700 hover:to-red-700 disabled:opacity-50 shadow-sm transition-all shrink-0"
            >
              <Youtube className="w-4 h-4" />
              {videosLoading ? 'Buscando vídeos...' : 'Buscar videoaulas'}
            </button>
          </div>

          {videosError && (
            <div className="p-3.5 text-xs rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300">
              {videosError}
            </div>
          )}

          {videosData ? (
            <div className="space-y-6">
              {videosData.searchLimited && (
                <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/80 dark:bg-amber-950/30 px-4 py-3 text-xs text-amber-900 dark:text-amber-200">
                  A busca automática de links individuais está temporariamente limitada nesta cota. Use os botões de pesquisa direta no YouTube e o roteiro de canais recomendados abaixo.
                </div>
              )}
              {videosData.youtubeVideos.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Vídeos encontrados no YouTube
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {videosData.youtubeVideos.map((vid, idx) => (
                      <a
                        key={`${vid.url}-${idx}`}
                        href={vid.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-rose-400 dark:hover:border-rose-600 transition-all flex flex-col"
                      >
                        {vid.videoId ? (
                          <div className="relative aspect-video bg-slate-900 overflow-hidden">
                            <img
                              src={`https://i.ytimg.com/vi/${vid.videoId}/hqdefault.jpg`}
                              alt={vid.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                              loading="lazy"
                            />
                            <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                              <span className="w-11 h-11 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg">
                                <Play className="w-5 h-5 fill-current ml-0.5" />
                              </span>
                            </div>
                          </div>
                        ) : (
                          <div className="aspect-video bg-gradient-to-br from-rose-600 to-red-700 text-white flex items-center justify-center">
                            <Youtube className="w-10 h-10 opacity-90" />
                          </div>
                        )}
                        <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
                          <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 line-clamp-2 group-hover:text-rose-700 dark:group-hover:text-rose-300">
                            {vid.title}
                          </p>
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-rose-600 dark:text-rose-400">
                            Assistir no YouTube
                            <ExternalLink className="w-3 h-3" />
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Atalhos diretos de busca no YouTube */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Pesquisas diretas recomendadas no YouTube
                </h3>
                <div className="flex flex-wrap gap-2">
                  {videosData.searchQueries.map((sq) => (
                    <a
                      key={sq.url}
                      href={sq.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/30 text-rose-800 dark:text-rose-200 hover:bg-rose-100 dark:hover:bg-rose-950/60 transition-colors"
                    >
                      <Youtube className="w-3.5 h-3.5" />
                      {sq.label}
                      <ExternalLink className="w-3 h-3 opacity-70" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Guia pedagógico */}
              {videosData.guideMarkdown && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 sm:p-5 text-sm text-slate-800 dark:text-slate-100">
                  <SafeMarkdown content={videosData.guideMarkdown} />
                </div>
              )}

              {/* Fontes extras da web */}
              {videosData.webSources.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Leituras complementares encontradas
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {videosData.webSources.map((src, idx) => (
                      <a
                        key={`${src.url}-${idx}`}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-400 hover:bg-blue-50/40 dark:hover:bg-blue-950/20 transition-colors"
                      >
                        <span className="truncate text-slate-800 dark:text-slate-200">{src.title}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : videosLoading ? (
            <div className="py-12 text-center space-y-2 text-slate-500 dark:text-slate-400">
              <p className="text-sm font-medium">Pesquisando videoaulas e canais confiáveis...</p>
              <p className="text-xs">Verificando links reais no YouTube e fontes educacionais.</p>
            </div>
          ) : (
            <div className="py-10 text-center space-y-2 text-slate-500 dark:text-slate-400">
              <Youtube className="w-8 h-8 mx-auto opacity-40" />
              <p className="text-sm font-medium">Encontre as melhores videoaulas para qualquer tema.</p>
              <p className="text-xs">A busca real retorna links verificados do YouTube e artigos complementares em português.</p>
            </div>
          )}
        </section>
      )}

      {/* Aviso de transparência IA */}
      <p className="text-[11px] text-center text-slate-500 dark:text-slate-400">
        Materiais gerados por IA podem conter imprecisões e complementam (não substituem) professores, livros e fontes oficiais.{' '}
        {onOpenAiNotice && (
          <button
            type="button"
            onClick={onOpenAiNotice}
            className="underline hover:text-slate-800 dark:hover:text-slate-200"
          >
            Saiba mais no Aviso de IA
          </button>
        )}
      </p>
    </div>
  );
}
