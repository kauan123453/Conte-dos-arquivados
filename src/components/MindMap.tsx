import { useState } from 'react';
import { Check, GitFork, Network } from 'lucide-react';
import { SUBJECTS } from '../data/structure';
import type { Topic, TopicAct } from '../types/curriculum';

interface MindMapProps {
  topic: Topic;
  completedActs: string[];
  onJumpToAct: (actId: string) => void;
}

function truncateText(text: string, max: number): string {
  if (text.length <= max) return text;
  return text.slice(0, max - 1).trim() + '…';
}

export function MindMap({ topic, completedActs, onJumpToAct }: MindMapProps) {
  const [viewMode, setViewMode] = useState<'visual' | 'tree'>('visual');
  const [selectedAct, setSelectedAct] = useState<TopicAct | null>(
    topic.acts[0] || null,
  );

  const subject = SUBJECTS[topic.subjectId];
  const acts = topic.acts.slice(0, 8);

  if (acts.length === 0) return null;

  const branchColors = [
    '#2563eb',
    '#059669',
    '#d97706',
    '#e11d48',
    '#7c3aed',
    '#0891b2',
    '#ea580c',
    '#4f46e5',
  ];

  // Dynamic balanced left/right radial mind map SVG layout
  const svgWidth = 920;
  const leftActs = acts.filter((_, idx) => idx % 2 === 1);
  const rightActs = acts.filter((_, idx) => idx % 2 === 0);
  const maxSide = Math.max(leftActs.length, rightActs.length, 1);
  const rowGap = 112;
  const svgHeight = Math.max(300, maxSide * rowGap + 100);
  const centerX = svgWidth / 2;
  const centerY = svgHeight / 2;

  const computeNodePositions = (list: TopicAct[], side: 'left' | 'right') => {
    const totalHeight = (list.length - 1) * rowGap;
    const startY = centerY - totalHeight / 2;
    return list.map((act, idx) => ({
      act,
      x: side === 'right' ? centerX + 260 : centerX - 260,
      y: startY + idx * rowGap,
      side,
    }));
  };

  const placedNodes = [
    ...computeNodePositions(rightActs, 'right'),
    ...computeNodePositions(leftActs, 'left'),
  ];

  return (
    <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5 overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Mapa mental do capítulo
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Clique em qualquer ramo para destacar o resumo ou ir direto ao ato correspondente.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 self-start">
          <button
            type="button"
            onClick={() => setViewMode('visual')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'visual'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            Mapa visual
          </button>
          <button
            type="button"
            onClick={() => setViewMode('tree')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'tree'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <GitFork className="w-3.5 h-3.5" />
            Esquema em árvore
          </button>
        </div>
      </div>

      {viewMode === 'visual' ? (
        <div className="w-full overflow-x-auto rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 p-2">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full min-w-[680px] h-auto block"
            role="img"
            aria-label={`Mapa mental de ${topic.title}`}
          >
            {/* Curved connectors */}
            {placedNodes.map(({ act, x, y, side }, idx) => {
              const color = branchColors[idx % branchColors.length];
              const isSelected = selectedAct?.id === act.id;
              const startX = side === 'right' ? centerX + 95 : centerX - 95;
              const endX = side === 'right' ? x - 115 : x + 115;
              const ctrlX = (startX + endX) / 2;
              return (
                <path
                  key={`link-${act.id}`}
                  d={`M ${startX} ${centerY} C ${ctrlX} ${centerY}, ${ctrlX} ${y}, ${endX} ${y}`}
                  fill="none"
                  stroke={color}
                  strokeWidth={isSelected ? 3 : 2}
                  strokeOpacity={isSelected ? 0.95 : 0.45}
                  className="transition-all duration-200"
                />
              );
            })}

            {/* Center Node */}
            <g>
              <rect
                x={centerX - 102}
                y={centerY - 40}
                width={204}
                height={80}
                rx={16}
                fill={subject.color.hex}
                className="drop-shadow-sm"
              />
              <text
                x={centerX}
                y={centerY - 8}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize={13}
                fontWeight={700}
              >
                {truncateText(topic.title, 24)}
              </text>
              <text
                x={centerX}
                y={centerY + 14}
                textAnchor="middle"
                fill="rgba(255,255,255,0.88)"
                fontSize={11}
                fontFamily="IBM Plex Mono, monospace"
              >
                {topic.bnccCodes[0] || subject.shortName}
              </text>
            </g>

            {/* Branch Nodes */}
            {placedNodes.map(({ act, x, y }, idx) => {
              const color = branchColors[idx % branchColors.length];
              const isSelected = selectedAct?.id === act.id;
              const isDone = completedActs.includes(act.id);
              const boxW = 228;
              const boxH = 66;
              return (
                <g
                  key={act.id}
                  onClick={() => setSelectedAct(act)}
                  className="cursor-pointer"
                >
                  <rect
                    x={x - boxW / 2}
                    y={y - boxH / 2}
                    width={boxW}
                    height={boxH}
                    rx={12}
                    fill={isSelected ? color : '#FFFFFF'}
                    stroke={color}
                    strokeWidth={isSelected ? 2.5 : 1.5}
                    className="transition-all duration-200 dark:fill-slate-900"
                    style={isSelected ? { fill: color } : undefined}
                  />
                  <text
                    x={x - boxW / 2 + 14}
                    y={y - 10}
                    fill={isSelected ? 'rgba(255,255,255,0.9)' : color}
                    fontSize={10.5}
                    fontWeight={600}
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {act.label} {isDone ? '✓' : ''}
                  </text>
                  <text
                    x={x - boxW / 2 + 14}
                    y={y + 11}
                    fill={isSelected ? '#FFFFFF' : '#1E293B'}
                    fontSize={12}
                    fontWeight={600}
                    className={isSelected ? '' : 'dark:fill-slate-100'}
                  >
                    {truncateText(act.title, 26)}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      ) : (
        <div className="space-y-3">
          {acts.map((act, idx) => {
            const color = branchColors[idx % branchColors.length];
            const isDone = completedActs.includes(act.id);
            return (
              <div
                key={act.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 bg-slate-50/70 dark:bg-slate-950/60 flex flex-col gap-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onJumpToAct(act.id)}
                    className="text-left group"
                  >
                    <span
                      className="text-xs font-mono font-semibold"
                      style={{ color }}
                    >
                      {act.label} {act.period ? `· ${act.period}` : ''}
                    </span>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:underline">
                      {act.title}
                    </h3>
                  </button>
                  {isDone && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 shrink-0">
                      <Check className="w-3.5 h-3.5" />
                      Feito
                    </span>
                  )}
                </div>
                {act.keyFiguresOrConcepts && act.keyFiguresOrConcepts.length > 0 && (
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    ↳ {act.keyFiguresOrConcepts.join(' · ')}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Selected branch inspector */}
      {selectedAct && viewMode === 'visual' && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-view-enter">
          <div className="space-y-1 min-w-0">
            <p className={`text-xs font-mono font-semibold ${subject.color.textClass}`}>
              {selectedAct.label}
              {selectedAct.period ? ` · ${selectedAct.period}` : ''}
            </p>
            <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
              {selectedAct.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {selectedAct.keyPoint}
            </p>
            {selectedAct.keyFiguresOrConcepts &&
              selectedAct.keyFiguresOrConcepts.length > 0 && (
                <p className="text-xs text-slate-500 dark:text-slate-400 pt-0.5">
                  Conceitos ligados: {selectedAct.keyFiguresOrConcepts.join(' · ')}
                </p>
              )}
          </div>
          <button
            type="button"
            onClick={() => onJumpToAct(selectedAct.id)}
            className={`px-4 py-2 text-xs font-medium rounded-lg shrink-0 whitespace-nowrap transition-opacity hover:opacity-90 ${subject.color.bgClass}`}
          >
            Ir para este ato
          </button>
        </div>
      )}
    </section>
  );
}
