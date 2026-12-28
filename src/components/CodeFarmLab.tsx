import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Database,
  Droplets,
  FastForward,
  Inbox,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  SkipForward,
  Sparkles,
  Terminal,
  Wand2,
  Zap,
} from 'lucide-react';
import {
  cloneTiles,
  createInitialStats,
  formatGoalProgress,
  simulateCode,
  type CropType,
  type LabDrone,
  type LabScenario,
  type LabStats,
  type LabTile,
  type SimulationResult,
} from '../utils/codeFarmEngine';
import { playFeedbackTone } from '../utils/languageProgress';

interface CodeFarmLabProps {
  scenario: LabScenario;
  muted?: boolean;
  onGoalComplete?: (xp: number) => void;
  /** Optional switcher when opened in standalone Lab mode */
  onSelectScenario?: (scenario: LabScenario) => void;
  allScenarios?: LabScenario[];
}

type SpeedOption = { label: string; ms: number };
const SPEEDS: SpeedOption[] = [
  { label: '1x', ms: 420 },
  { label: '2x', ms: 210 },
  { label: '4x', ms: 95 },
  { label: '⚡', ms: 25 },
];

function CropGraphic({ crop, growth }: { crop: CropType; growth: number }) {
  if (crop === 'none') return null;

  if (growth === 0) {
    return (
      <div className="flex gap-1 items-end">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-300/80" />
        <span className="w-1.5 h-1.5 rounded-full bg-amber-200/70" />
      </div>
    );
  }

  if (crop === 'wheat') {
    const ripe = growth >= 2;
    return (
      <svg viewBox="0 0 48 48" className={`w-10 h-10 sm:w-12 sm:h-12 drop-shadow-sm ${ripe ? 'scale-105' : 'scale-90 opacity-85'} transition-transform`}>
        {ripe ? (
          <>
            <path d="M16 40 C16 26, 15 18, 18 10" stroke="#D97706" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <ellipse cx="14" cy="18" rx="3.2" ry="5" transform="rotate(-20 14 18)" fill="#FBBF24" />
            <ellipse cx="20" cy="16" rx="3.2" ry="5" transform="rotate(20 20 16)" fill="#F59E0B" />
            <ellipse cx="18" cy="10" rx="3" ry="5" fill="#FDE68A" />
            <path d="M29 40 C29 28, 30 20, 28 11" stroke="#B45309" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <ellipse cx="25" cy="20" rx="3" ry="4.8" transform="rotate(-22 25 20)" fill="#F59E0B" />
            <ellipse cx="32" cy="18" rx="3" ry="4.8" transform="rotate(22 32 18)" fill="#FBBF24" />
            <ellipse cx="28" cy="12" rx="3" ry="4.8" fill="#FDE68A" />
          </>
        ) : (
          <>
            <path d="M24 39 L24 22" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
            <path d="M24 30 Q14 26 14 20 Q22 20 24 30 Z" fill="#34D399" />
            <path d="M24 28 Q34 24 34 18 Q26 18 24 28 Z" fill="#10B981" />
          </>
        )}
      </svg>
    );
  }

  if (crop === 'carrot') {
    const ripe = growth >= 2;
    return (
      <svg viewBox="0 0 48 48" className={`w-10 h-10 sm:w-12 sm:h-12 drop-shadow-sm ${ripe ? 'scale-105' : 'scale-90 opacity-85'} transition-transform`}>
        {/* Leafy crown */}
        <path d="M24 20 Q16 10 18 8 Q24 12 24 20 Z" fill="#10B981" />
        <path d="M24 20 Q24 6 26 6 Q28 12 24 20 Z" fill="#34D399" />
        <path d="M24 20 Q32 10 30 8 Q25 12 24 20 Z" fill="#059669" />
        {ripe ? (
          <>
            <path d="M16 21 Q24 17 32 21 L26 40 Q24 44 22 40 Z" fill="#F97316" />
            <path d="M19 25 Q24 24 27 25" stroke="#FB923C" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M21 31 Q24 30 26 31" stroke="#EA580C" strokeWidth="2" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <ellipse cx="24" cy="24" rx="5" ry="3.5" fill="#FB923C" />
        )}
      </svg>
    );
  }

  // Pumpkin
  const ripe = growth >= 2;
  return (
    <svg viewBox="0 0 48 48" className={`w-10 h-10 sm:w-12 sm:h-12 drop-shadow-sm ${ripe ? 'scale-105' : 'scale-85 opacity-85'} transition-transform`}>
      <path d="M24 16 Q26 10 29 10" stroke="#16A34A" strokeWidth="3" fill="none" strokeLinecap="round" />
      {ripe ? (
        <>
          <ellipse cx="18" cy="29" rx="9" ry="10" fill="#EA580C" />
          <ellipse cx="30" cy="29" rx="9" ry="10" fill="#EA580C" />
          <ellipse cx="24" cy="29" rx="8.5" ry="11" fill="#F97316" />
          <ellipse cx="21" cy="26" rx="2.2" ry="5" fill="#FDBA74" opacity="0.45" />
        </>
      ) : (
        <>
          <circle cx="24" cy="28" r="7" fill="#65A30D" />
          <path d="M24 21 L24 35" stroke="#4D7C0F" strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
}

function SystemsTileContent({ tile }: { tile: LabTile }) {
  if (tile.kind === 'in') {
    const qLen = tile.packets?.length ?? 0;
    return (
      <div className="flex flex-col items-center justify-center gap-1 text-center">
        <div className="flex items-center gap-1 text-[10px] font-bold tracking-wider text-sky-300">
          <Inbox className="w-3.5 h-3.5" /> IN
        </div>
        <div className="text-xs font-mono font-extrabold text-white tabular-nums">
          {qLen} {qLen === 1 ? 'pedido' : 'pedidos'}
        </div>
        {qLen > 0 && (
          <div className="flex gap-1">
            {tile.packets!.slice(0, 4).map((p) => (
              <span
                key={p.id}
                title={p.label}
                className={`w-2 h-2 rounded-full ${p.valid ? 'bg-[#10E589]' : 'bg-rose-400'}`}
              />
            ))}
          </div>
        )}
      </div>
    );
  }
  if (tile.kind === 'val') {
    return (
      <div className="flex flex-col items-center justify-center gap-1 text-amber-300">
        <ShieldCheck className="w-6 h-6" />
        <span className="text-[10px] font-bold tracking-wider">VAL</span>
        <span className="text-[9px] text-amber-200/70">Validar</span>
      </div>
    );
  }
  if (tile.kind === 'db') {
    return (
      <div className="flex flex-col items-center justify-center gap-0.5 text-indigo-300">
        <Database className="w-6 h-6" />
        <span className="text-[10px] font-bold tracking-wider">DB</span>
        <span className="text-[10px] font-mono text-white/90 tabular-nums">
          {tile.storedCount ?? 0} salvo{(tile.storedCount ?? 0) === 1 ? '' : 's'}
        </span>
      </div>
    );
  }
  if (tile.kind === 'ok') {
    return (
      <div className="flex flex-col items-center justify-center gap-0.5 text-[#10E589]">
        <CheckCircle2 className="w-6 h-6" />
        <span className="text-[10px] font-bold tracking-wider">200 OK</span>
        <span className="text-[10px] font-mono text-white/90 tabular-nums">
          {tile.storedCount ?? 0}
        </span>
      </div>
    );
  }
  if (tile.kind === 'err') {
    return (
      <div className="flex flex-col items-center justify-center gap-0.5 text-rose-400">
        <ShieldAlert className="w-6 h-6" />
        <span className="text-[10px] font-bold tracking-wider">ERR 400</span>
        <span className="text-[10px] font-mono text-white/90 tabular-nums">
          {tile.storedCount ?? 0}
        </span>
      </div>
    );
  }
  return <span className="w-1.5 h-1.5 rounded-full bg-zinc-700/70" />;
}

export function CodeFarmLab({
  scenario,
  muted = false,
  onGoalComplete,
  onSelectScenario,
  allScenarios,
}: CodeFarmLabProps) {
  const [code, setCode] = useState(scenario.starterCode);
  const [speedIdx, setSpeedIdx] = useState(1); // 2x default
  const [isPlaying, setIsPlaying] = useState(false);
  const [trace, setTrace] = useState<SimulationResult | null>(null);
  const [frameIdx, setFrameIdx] = useState(-1); // -1 = initial state
  const [showHintIdx, setShowHintIdx] = useState(0);
  const [goalCelebrated, setGoalCelebrated] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const timerRef = useRef<number | null>(null);

  const stopTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  // Reset cleanly whenever scenario changes
  useEffect(() => {
    stopTimer();
    setCode(scenario.starterCode);
    setIsPlaying(false);
    setTrace(null);
    setFrameIdx(-1);
    setShowHintIdx(0);
    setGoalCelebrated(false);
  }, [scenario.id]);

  // Playback tick loop
  useEffect(() => {
    if (!isPlaying || !trace) return undefined;
    if (frameIdx >= trace.frames.length - 1) {
      setIsPlaying(false);
      if (trace.goalMet && !goalCelebrated) {
        setGoalCelebrated(true);
        playFeedbackTone('complete', muted);
        onGoalComplete?.(scenario.xpReward);
      } else if (trace.runtimeError) {
        playFeedbackTone('wrong', muted);
      }
      return undefined;
    }

    timerRef.current = window.setTimeout(() => {
      setFrameIdx((idx) => idx + 1);
    }, SPEEDS[speedIdx].ms);

    return () => stopTimer();
  }, [isPlaying, frameIdx, trace, speedIdx, goalCelebrated, muted, onGoalComplete, scenario.xpReward]);

  const currentFrame = trace && frameIdx >= 0 ? trace.frames[Math.min(frameIdx, trace.frames.length - 1)] : null;
  const viewTiles: LabTile[] = currentFrame ? currentFrame.tiles : cloneTiles(scenario.tiles);
  const viewDrone: LabDrone = currentFrame
    ? currentFrame.drone
    : { x: scenario.startDrone.x, y: scenario.startDrone.y, dir: scenario.startDrone.dir ?? 'East', carrying: null };
  const viewStats: LabStats = currentFrame ? currentFrame.stats : createInitialStats();
  const viewLogs = currentFrame ? currentFrame.logs : [];
  const activeLine = currentFrame ? currentFrame.line : trace?.syntaxError?.line ?? -1;

  const goalItems = useMemo(
    () => formatGoalProgress(scenario.goal, viewStats),
    [scenario.goal, viewStats],
  );
  const goalCompleteNow = goalItems.length > 0 && goalItems.every((g) => g.done);

  const handleRun = () => {
    stopTimer();
    const res = simulateCode(code, scenario);
    setTrace(res);
    if (res.syntaxError || res.frames.length === 0) {
      setFrameIdx(-1);
      setIsPlaying(false);
      if (res.syntaxError || res.runtimeError) {
        playFeedbackTone('wrong', muted);
      }
      return;
    }
    setFrameIdx(0);
    setIsPlaying(true);
  };

  const handleStep = () => {
    stopTimer();
    setIsPlaying(false);
    let current = trace;
    if (!current || frameIdx >= current.frames.length - 1) {
      current = simulateCode(code, scenario);
      setTrace(current);
      if (current.syntaxError || current.frames.length === 0) {
        setFrameIdx(-1);
        return;
      }
      setFrameIdx(0);
      return;
    }
    const next = frameIdx + 1;
    setFrameIdx(next);
    if (next >= current.frames.length - 1 && current.goalMet && !goalCelebrated) {
      setGoalCelebrated(true);
      playFeedbackTone('complete', muted);
      onGoalComplete?.(scenario.xpReward);
    }
  };

  const handleReset = () => {
    stopTimer();
    setIsPlaying(false);
    setTrace(null);
    setFrameIdx(-1);
    setGoalCelebrated(false);
  };

  const handleInsertCommand = (text: string) => {
    const el = textareaRef.current;
    if (!el) {
      setCode((c) => (c.endsWith('\n') || !c ? c + text : `${c}\n${text}`));
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const next = code.slice(0, start) + text + code.slice(end);
    setCode(next);
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + text.length, start + text.length);
    });
  };

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      handleInsertCommand('    ');
    }
  };

  const codeLines = code.split('\n');
  const isFarm = scenario.mode === 'farm';

  // Grid cell geometry helpers for smooth drone gliding
  const droneWidthPct = 100 / scenario.width;
  const droneHeightPct = 100 / scenario.height;

  return (
    <div className="space-y-4">
      {/* Optional scenario switcher (for standalone Laboratório ao Vivo) */}
      {allScenarios && onSelectScenario && (
        <div className="flex flex-wrap gap-2">
          {allScenarios.map((sc) => {
            const active = sc.id === scenario.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => onSelectScenario(sc)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                  active
                    ? isFarm
                      ? 'bg-[#10E589]/15 border-[#10E589] text-white'
                      : 'bg-[#00A3FF]/15 border-[#00A3FF] text-white'
                    : 'bg-[#121216] border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                }`}
              >
                {sc.level} · {sc.title}
              </button>
            );
          })}
        </div>
      )}

      {/* Mission Banner */}
      <div className="rounded-2xl bg-[#121216] border border-zinc-800 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
            <span className={isFarm ? 'text-[#10E589]' : 'text-[#38BDF8]'}>
              {isFarm ? 'Fazenda de Código' : 'Laboratório de Sistemas'} · {scenario.level}
            </span>
            <span className="text-zinc-600">·</span>
            <span className="text-amber-300">+{scenario.xpReward} XP</span>
          </div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-white">{scenario.title}</h3>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl">{scenario.missionText}</p>
        </div>

        {/* Live Goal Counters */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {goalItems.map((g) => (
            <div
              key={g.label}
              className={`px-3 py-2 rounded-xl border text-xs font-semibold tabular-nums flex items-center gap-1.5 ${
                g.done
                  ? 'bg-[#10E589]/15 border-[#10E589]/50 text-[#6EE7B7]'
                  : 'bg-[#0B0B0D] border-zinc-800 text-zinc-300'
              }`}
            >
              {g.done && <CheckCircle2 className="w-3.5 h-3.5 text-[#10E589]" />}
              <span>{g.label}:</span>
              <span className="font-mono font-bold text-white">
                {g.current}/{g.target}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Split View: Live Game World + Interactive Code Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* LEFT: Live Simulation Grid */}
        <div className="lg:col-span-6 rounded-3xl bg-[#121216] border border-zinc-800 p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-200">
              <Sparkles className={`w-3.5 h-3.5 ${isFarm ? 'text-[#10E589]' : 'text-[#38BDF8]'}`} />
              {isFarm ? 'Mundo ao vivo (clique Executar)' : 'Simulador de Back-end'}
            </span>
            <span className="font-mono tabular-nums text-zinc-500">
              {currentFrame
                ? `Passo ${frameIdx + 1}/${trace!.frames.length}`
                : 'Pronto para rodar'}
            </span>
          </div>

          {/* Grid Stage */}
          <div
            className={`relative rounded-2xl p-2 sm:p-3 border overflow-hidden ${
              isFarm
                ? 'bg-gradient-to-br from-[#1f3b22] via-[#1b311e] to-[#152417] border-emerald-900/60'
                : 'bg-[#080B10] border-zinc-800'
            }`}
          >
            <div
              className="relative grid"
              style={{
                gridTemplateColumns: `repeat(${scenario.width}, minmax(0, 1fr))`,
                aspectRatio: `${scenario.width} / ${Math.max(1.25, scenario.height)}`,
              }}
            >
              {viewTiles.map((tile) => {
                const isMoist = tile.water >= 50;
                let bgCls = '';
                if (isFarm) {
                  bgCls = isMoist
                    ? 'bg-[#3f2a1d] border-[#5f402c] shadow-inner'
                    : 'bg-[#5c3e2a] border-[#785239]';
                } else {
                  if (tile.kind === 'in') bgCls = 'bg-sky-950/70 border-sky-500/40';
                  else if (tile.kind === 'val') bgCls = 'bg-amber-950/50 border-amber-500/40';
                  else if (tile.kind === 'db') bgCls = 'bg-indigo-950/60 border-indigo-500/40';
                  else if (tile.kind === 'ok') bgCls = 'bg-emerald-950/60 border-[#10E589]/50';
                  else if (tile.kind === 'err') bgCls = 'bg-rose-950/60 border-rose-500/50';
                  else bgCls = 'bg-zinc-900/60 border-zinc-800/80';
                }

                const flashRing =
                  tile.flash === 'harvest' || tile.flash === 'ok'
                    ? 'ring-2 ring-[#10E589] scale-[1.03]'
                    : tile.flash === 'water'
                      ? 'ring-2 ring-sky-400 scale-[1.03]'
                      : tile.flash === 'plant' || tile.flash === 'val'
                        ? 'ring-2 ring-amber-300 scale-[1.03]'
                        : tile.flash === 'db' || tile.flash === 'fetch'
                          ? 'ring-2 ring-[#00A3FF] scale-[1.03]'
                          : tile.flash === 'err'
                            ? 'ring-2 ring-rose-500 scale-[1.03]'
                            : '';

                return (
                  <div key={`${tile.x}-${tile.y}`} className="p-1">
                    <div
                      className={`relative w-full h-full rounded-xl border-2 flex items-center justify-center transition-all duration-200 ${bgCls} ${flashRing}`}
                    >
                      {isFarm ? (
                        <>
                          {tile.water >= 50 && (
                            <Droplets className="absolute top-1.5 right-1.5 w-3 h-3 text-sky-400/80" />
                          )}
                          <CropGraphic crop={tile.crop} growth={tile.growth} />
                          {tile.crop !== 'none' && tile.growth >= 2 && (
                            <span className="absolute bottom-1 left-1.5 text-[9px] font-bold text-amber-200/90 drop-shadow">
                              pronto
                            </span>
                          )}
                        </>
                      ) : (
                        <SystemsTileContent tile={tile} />
                      )}
                      <span className="absolute top-1 left-1.5 text-[9px] font-mono text-white/25">
                        {tile.x},{tile.y}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Animated Hovering Drone / Server Bot */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 flex flex-col items-center justify-center transition-transform duration-200 ease-out z-10"
                style={{
                  width: `${droneWidthPct}%`,
                  height: `${droneHeightPct}%`,
                  transform: `translate(${viewDrone.x * 100}%, ${viewDrone.y * 100}%)`,
                }}
              >
                {viewDrone.carrying && (
                  <div
                    className={`mb-0.5 px-1.5 py-0.5 rounded-md text-[9px] font-mono font-bold border shadow-md whitespace-nowrap ${
                      viewDrone.carrying.valid
                        ? 'bg-emerald-950/95 border-[#10E589] text-[#6EE7B7]'
                        : 'bg-rose-950/95 border-rose-500 text-rose-200'
                    }`}
                  >
                    {viewDrone.carrying.label}
                  </div>
                )}
                <div
                  className={`relative w-9 h-9 sm:w-11 sm:h-11 rounded-2xl border-2 flex items-center justify-center shadow-[0_6px_18px_rgba(0,0,0,0.45)] transition-transform ${
                    isFarm
                      ? 'bg-slate-900/90 border-[#10E589] text-[#10E589]'
                      : 'bg-slate-950/95 border-[#00A3FF] text-[#38BDF8]'
                  }`}
                >
                  <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span
                    className={`absolute -bottom-1 w-5 h-1 rounded-full ${
                      isFarm ? 'bg-[#10E589]/70' : 'bg-[#00A3FF]/70'
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Live Action Status Strip */}
          <div className="rounded-xl bg-[#0B0B0D] border border-zinc-800 px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs">
            <span className="text-zinc-300 truncate">
              {currentFrame
                ? `Linha ${currentFrame.line}: ${currentFrame.actionLabel}`
                : 'Toque em Executar (ou Passo) para ver o robô obedecer seu código!'}
            </span>
            {isFarm ? (
              <span className="font-mono text-[11px] text-amber-300 shrink-0 tabular-nums">
                🌾{viewStats.harvestedWheat} 🥕{viewStats.harvestedCarrot} 🎃{viewStats.harvestedPumpkin}
              </span>
            ) : (
              <span className="font-mono text-[11px] text-[#6EE7B7] shrink-0 tabular-nums">
                OK:{viewStats.servedOk} DB:{viewStats.savedDb} ERR:{viewStats.rejectedErr}
              </span>
            )}
          </div>

          {/* Goal Achieved Celebration */}
          {goalCompleteNow && (
            <div className="rounded-2xl bg-[#091c14] border border-[#10E589] p-4 flex items-center gap-3 text-sm text-[#6EE7B7]">
              <CheckCircle2 className="w-6 h-6 text-[#10E589] shrink-0" />
              <div>
                <div className="font-bold text-white">Missão cumprida! +{scenario.xpReward} XP</div>
                <div className="text-xs text-[#6EE7B7]/90">
                  Seu código funcionou ao vivo! Experimente mudar valores ou clique em Continuar.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT: Code Editor + Controls + Console */}
        <div className="lg:col-span-6 rounded-3xl bg-[#0E0E12] border border-zinc-800 overflow-hidden flex flex-col">
          {/* Toolbar */}
          <div className="px-4 py-2.5 border-b border-zinc-800 bg-[#121216] flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-zinc-300">
              <Terminal className="w-4 h-4 text-[#00A3FF]" />
              {isFarm ? 'drone_fazenda.py' : 'servidor_api.py'}
            </div>

            <div className="flex items-center gap-1.5">
              {SPEEDS.map((sp, idx) => (
                <button
                  key={sp.label}
                  type="button"
                  onClick={() => setSpeedIdx(idx)}
                  title={`Velocidade ${sp.label}`}
                  className={`px-2 py-1 rounded-md text-[11px] font-mono font-bold transition-colors ${
                    speedIdx === idx
                      ? 'bg-[#00A3FF] text-[#0B0B0D]'
                      : 'bg-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                >
                  {sp.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Clickable Command Palette (kid-friendly!) */}
          <div className="px-3 py-2 border-b border-zinc-800/80 bg-[#0B0B0D] flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] uppercase tracking-wider font-bold text-zinc-500 mr-1">
              Atalhos:
            </span>
            {scenario.quickCommands.map((cmd) => (
              <button
                key={cmd.label}
                type="button"
                title={cmd.desc}
                onClick={() => handleInsertCommand(cmd.insert)}
                className="px-2 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 text-[11px] font-mono text-[#7DD3FC] transition-colors"
              >
                + {cmd.label}
              </button>
            ))}
          </div>

          {/* Synchronized Code Editor */}
          <div className="relative flex-1 min-h-[210px] max-h-[300px] overflow-auto bg-[#070709] font-mono text-xs sm:text-sm leading-6">
            <div className="flex min-w-full">
              {/* Line numbers */}
              <div
                aria-hidden="true"
                className="select-none py-3 px-2.5 text-right text-zinc-600 bg-[#0B0B0D] border-r border-zinc-800/70 shrink-0"
              >
                {codeLines.map((_, idx) => {
                  const ln = idx + 1;
                  const isActive = ln === activeLine;
                  return (
                    <div
                      key={ln}
                      className={`px-1 rounded ${
                        isActive ? 'bg-[#10E589]/25 text-[#6EE7B7] font-bold' : ''
                      }`}
                    >
                      {ln}
                    </div>
                  );
                })}
              </div>

              {/* Editor + active line highlight */}
              <div className="relative flex-1 min-w-0">
                {activeLine > 0 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 right-0 h-6 bg-[#10E589]/12 border-y border-[#10E589]/30 transition-all duration-150"
                    style={{ top: `${12 + (activeLine - 1) * 24}px` }}
                  />
                )}
                <textarea
                  ref={textareaRef}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  onKeyDown={handleEditorKeyDown}
                  spellCheck={false}
                  autoCapitalize="off"
                  autoCorrect="off"
                  aria-label="Editor de código"
                  className="relative z-10 w-full h-full min-h-[210px] py-3 px-3 bg-transparent text-zinc-100 resize-none focus:outline-none leading-6 whitespace-pre"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons Bar */}
          <div className="px-3 py-3 border-t border-zinc-800 bg-[#121216] flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {!isPlaying ? (
                <button
                  type="button"
                  onClick={handleRun}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#10E589] hover:bg-[#34f09d] text-[#0B0B0D] text-xs font-extrabold uppercase tracking-wide transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Executar
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    stopTimer();
                    setIsPlaying(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0B0B0D] text-xs font-extrabold uppercase tracking-wide"
                >
                  <Pause className="w-3.5 h-3.5 fill-current" />
                  Pausar
                </button>
              )}

              <button
                type="button"
                onClick={handleStep}
                title="Executa um comando por vez"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold"
              >
                <SkipForward className="w-3.5 h-3.5" />
                Passo
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Resetar
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowHintIdx((n) => (n >= scenario.hints.length ? 0 : n + 1))}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-amber-400/35 text-amber-200 hover:bg-amber-500/10 text-xs font-semibold"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                Dica
              </button>
              <button
                type="button"
                onClick={() => {
                  setCode(scenario.solutionCode);
                  handleReset();
                }}
                title="Carrega uma solução pronta para testar e estudar"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-700 text-zinc-300 hover:text-white hover:border-zinc-500 text-xs font-semibold"
              >
                <Wand2 className="w-3.5 h-3.5" />
                Exemplo pronto
              </button>
            </div>
          </div>

          {/* Hints, Syntax/Runtime Errors & Console */}
          {(showHintIdx > 0 || trace?.syntaxError || trace?.runtimeError || viewLogs.length > 0) && (
            <div className="border-t border-zinc-800 bg-[#08080A] px-4 py-3 space-y-2 text-xs font-mono max-h-36 overflow-y-auto">
              {showHintIdx > 0 && (
                <div className="text-amber-200 font-sans flex items-start gap-2">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>{scenario.hints[Math.min(showHintIdx - 1, scenario.hints.length - 1)]}</span>
                </div>
              )}
              {trace?.syntaxError && (
                <div className="text-rose-300">
                  ✕ Erro na linha {trace.syntaxError.line}: {trace.syntaxError.message}
                </div>
              )}
              {trace?.runtimeError && (
                <div className="text-amber-300">
                  ⚠ Linha {trace.runtimeError.line}: {trace.runtimeError.message}
                </div>
              )}
              {viewLogs.map((log, i) => (
                <div key={i} className="text-[#6EE7B7]">
                  &gt; {log}
                </div>
              ))}
              {!isPlaying && trace && !trace.syntaxError && !trace.runtimeError && !trace.goalMet && frameIdx >= trace.frames.length - 1 && (
                <div className="text-zinc-400 font-sans flex items-center gap-1.5">
                  <FastForward className="w-3.5 h-3.5 text-[#38BDF8]" />
                  Fim da execução. Ajuste o código e clique em Executar para atingir a meta!
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
