import { useEffect, useMemo, useState } from 'react';
import {
  AlignLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet,
  FileText,
  Filter,
  Layers,
  ListTree,
  Play,
  Presentation,
  RotateCcw,
  Sparkles,
  Type,
} from 'lucide-react';
import { playFeedbackTone } from '../utils/languageProgress';

export type OfficeLabMode = 'excel-formulas' | 'excel-dashboard' | 'word-styles' | 'ppt-slides';

interface OfficeVisualLabProps {
  mode: OfficeLabMode;
  muted?: boolean;
  onGoalComplete?: (xp: number) => void;
  onSelectMode?: (mode: OfficeLabMode) => void;
  showModeTabs?: boolean;
}

const MODE_META: Record<
  OfficeLabMode,
  { label: string; level: string; title: string; xp: number; icon: typeof FileSpreadsheet }
> = {
  'excel-formulas': {
    label: 'Excel · Fórmulas',
    level: 'Nível 0',
    title: 'Veja a fórmula mudar a planilha e o gráfico na hora',
    xp: 35,
    icon: FileSpreadsheet,
  },
  'excel-dashboard': {
    label: 'Excel · PROCX & Filtros',
    level: 'Iniciante',
    title: 'Veja o PROCX cruzar tabelas e filtrar o dashboard',
    xp: 45,
    icon: BarChart3,
  },
  'word-styles': {
    label: 'Word · Estilos & Sumário',
    level: 'Intermediário',
    title: 'Transforme texto bagunçado em relatório profissional',
    xp: 45,
    icon: FileText,
  },
  'ppt-slides': {
    label: 'PowerPoint · Slides & Transições',
    level: 'Pro',
    title: 'Antes vs Depois + Transições animadas ao vivo',
    xp: 55,
    icon: Presentation,
  },
};

// =====================================================================
// 1) EXCEL FORMULAS LIVE LAB
// =====================================================================
const DEFAULT_EXCEL_ROWS = [
  { produto: 'Caderno', valor: 120 },
  { produto: 'Mochila', valor: 240 },
  { produto: 'Estojo', valor: 85 },
];

type ExcelFormulaKey = 'soma' | 'media' | 'max' | 'se';

const EXCEL_FORMULA_PRESETS: Array<{
  key: ExcelFormulaKey;
  formula: string;
  desc: string;
  highlightRange: string;
}> = [
  { key: 'soma', formula: '=SOMA(B2:B4)', desc: 'Soma todas as vendas', highlightRange: 'B2:B4' },
  { key: 'media', formula: '=MÉDIA(B2:B4)', desc: 'Calcula o valor médio', highlightRange: 'B2:B4' },
  { key: 'max', formula: '=MÁXIMO(B2:B4)', desc: 'Acha o maior valor', highlightRange: 'B2:B4' },
  {
    key: 'se',
    formula: '=SE(B5>=400;"Meta batida";"Abaixo")',
    desc: 'Decide automaticamente se bateu a meta',
    highlightRange: 'B5',
  },
];

function ExcelFormulasLab({
  muted = false,
  onGoalComplete,
}: {
  muted?: boolean;
  onGoalComplete?: (xp: number) => void;
}) {
  const [rows, setRows] = useState(DEFAULT_EXCEL_ROWS);
  const [formulaText, setFormulaText] = useState('=SOMA(B2:B4)');
  const [triedKeys, setTriedKeys] = useState<ExcelFormulaKey[]>(['soma']);
  const [celebrated, setCelebrated] = useState(false);

  const values = rows.map((r) => Math.max(0, Number(r.valor) || 0));
  const sum = values.reduce((a, b) => a + b, 0);
  const avg = values.length > 0 ? sum / values.length : 0;
  const maxVal = Math.max(1, ...values);

  const normalized = formulaText.toUpperCase().replace(/\s+/g, '');
  let activeKey: ExcelFormulaKey | 'custom' = 'custom';
  let resultDisplay = '';
  let resultCaption = '';
  let highlightRows: number[] = [];
  let highlightTotal = false;

  if (normalized.includes('SOMA') || normalized.includes('SUM')) {
    activeKey = 'soma';
    resultDisplay = `R$ ${sum.toFixed(0)}`;
    resultCaption = `Somou B2 (${values[0]}) + B3 (${values[1]}) + B4 (${values[2]})`;
    highlightRows = [0, 1, 2];
  } else if (normalized.includes('MÉDIA') || normalized.includes('MEDIA') || normalized.includes('AVERAGE')) {
    activeKey = 'media';
    resultDisplay = `R$ ${avg.toFixed(1).replace('.', ',')}`;
    resultCaption = `Dividiu a soma (${sum}) por 3 itens`;
    highlightRows = [0, 1, 2];
  } else if (normalized.includes('MÁX') || normalized.includes('MAX')) {
    activeKey = 'max';
    const realMax = Math.max(...values);
    const maxIdx = values.indexOf(realMax);
    resultDisplay = `R$ ${realMax.toFixed(0)}`;
    resultCaption = `Maior venda encontrada: ${rows[maxIdx]?.produto ?? ''}`;
    highlightRows = [maxIdx];
  } else if (normalized.includes('SE(') || normalized.includes('IF(')) {
    activeKey = 'se';
    const hit = sum >= 400;
    resultDisplay = hit ? 'Meta batida!' : 'Abaixo da meta';
    resultCaption = hit
      ? `Total R$ ${sum} é >= R$ 400 → verdadeiro`
      : `Total R$ ${sum} é < R$ 400 → falso`;
    highlightTotal = true;
  } else {
    resultDisplay = '—';
    resultCaption = 'Clique em uma fórmula acima ou digite =SOMA(B2:B4), =MÉDIA(B2:B4) ou =SE(...)';
  }

  const pickPreset = (key: ExcelFormulaKey, formula: string) => {
    setFormulaText(formula);
    setTriedKeys((prev) => {
      const next = prev.includes(key) ? prev : [...prev, key];
      if (next.length >= 3 && !celebrated) {
        setCelebrated(true);
        playFeedbackTone('complete', muted);
        onGoalComplete?.(MODE_META['excel-formulas'].xp);
      } else {
        playFeedbackTone('correct', muted);
      }
      return next;
    });
  };

  return (
    <div className="space-y-4">
      {/* Formula Presets */}
      <div className="flex flex-wrap gap-2">
        {EXCEL_FORMULA_PRESETS.map((preset) => {
          const active = activeKey === preset.key;
          const seen = triedKeys.includes(preset.key);
          return (
            <button
              key={preset.key}
              type="button"
              onClick={() => pickPreset(preset.key, preset.formula)}
              className={`px-3 py-2 rounded-xl border text-left transition-all ${
                active
                  ? 'bg-[#10E589]/15 border-[#10E589] text-white'
                  : 'bg-[#0B0B0D] border-zinc-800 text-zinc-300 hover:border-[#00A3FF]/60'
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold">
                {seen && <CheckCircle2 className="w-3.5 h-3.5 text-[#10E589]" />}
                <span>{preset.formula}</span>
              </div>
              <div className="text-[11px] text-zinc-400">{preset.desc}</div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Interactive Spreadsheet Grid */}
        <div className="lg:col-span-7 rounded-2xl bg-[#0B0B0D] border border-zinc-800 overflow-hidden">
          {/* fx Formula Bar */}
          <div className="px-3 py-2.5 bg-[#161920] border-b border-zinc-800 flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-zinc-800 text-[#10E589] font-mono text-xs font-bold">
              fx
            </span>
            <input
              type="text"
              value={formulaText}
              onChange={(e) => setFormulaText(e.target.value)}
              aria-label="Barra de fórmula do Excel"
              className="flex-1 bg-[#0B0B0D] border border-zinc-700 focus:border-[#10E589] rounded-lg px-3 py-1.5 font-mono text-xs sm:text-sm text-white focus:outline-none"
            />
          </div>

          {/* Grid Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border-collapse font-mono">
              <thead>
                <tr className="bg-zinc-900/90 text-zinc-400 text-[11px]">
                  <th className="w-9 border border-zinc-800 py-1.5" />
                  <th className="border border-zinc-800 py-1.5 px-3 text-left">A</th>
                  <th className="border border-zinc-800 py-1.5 px-3 text-left">B</th>
                  <th className="border border-zinc-800 py-1.5 px-3 text-left">C</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-zinc-900/50 text-zinc-300 font-bold">
                  <td className="border border-zinc-800 text-center text-zinc-500 text-[11px]">1</td>
                  <td className="border border-zinc-800 px-3 py-2">Produto</td>
                  <td className="border border-zinc-800 px-3 py-2">Vendas (R$)</td>
                  <td className="border border-zinc-800 px-3 py-2">Status</td>
                </tr>
                {rows.map((row, idx) => {
                  const lit = highlightRows.includes(idx);
                  const rowOk = values[idx] >= 100;
                  return (
                    <tr key={row.produto}>
                      <td className="border border-zinc-800 text-center text-zinc-500 text-[11px]">
                        {idx + 2}
                      </td>
                      <td className="border border-zinc-800 px-3 py-2 text-zinc-200 font-sans font-medium">
                        {row.produto}
                      </td>
                      <td
                        className={`border px-2 py-1.5 transition-all duration-300 ${
                          lit
                            ? 'bg-[#00A3FF]/18 border-[#00A3FF] ring-1 ring-inset ring-[#00A3FF]/60'
                            : 'border-zinc-800'
                        }`}
                      >
                        <input
                          type="number"
                          min={0}
                          max={9999}
                          value={row.valor}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setRows((prev) =>
                              prev.map((item, i) => (i === idx ? { ...item, valor: val } : item)),
                            );
                          }}
                          aria-label={`Valor de ${row.produto}`}
                          className="w-24 bg-transparent text-white font-mono font-bold tabular-nums focus:outline-none focus:bg-zinc-900 rounded px-1 py-0.5"
                        />
                      </td>
                      <td className="border border-zinc-800 px-3 py-2 text-xs font-sans">
                        <span
                          className={`font-semibold transition-colors ${
                            rowOk ? 'text-[#10E589]' : 'text-amber-300'
                          }`}
                        >
                          {rowOk ? 'Alto' : 'Médio'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
                <tr className="bg-zinc-900/70">
                  <td className="border border-zinc-800 text-center text-zinc-500 text-[11px]">5</td>
                  <td className="border border-zinc-800 px-3 py-2.5 font-sans font-bold text-zinc-300">
                    Total (B5)
                  </td>
                  <td
                    className={`border px-3 py-2.5 font-bold tabular-nums transition-all duration-300 ${
                      highlightTotal
                        ? 'bg-amber-500/20 border-amber-400 text-amber-200 ring-1 ring-inset ring-amber-400'
                        : 'border-zinc-800 text-white'
                    }`}
                  >
                    R$ {sum}
                  </td>
                  <td className="border border-zinc-800 px-3 py-2.5 text-xs font-sans font-bold">
                    <span className={sum >= 400 ? 'text-[#10E589]' : 'text-amber-300'}>
                      {sum >= 400 ? 'Meta batida' : 'Faltam R$ ' + (400 - sum)}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="px-3 py-2 bg-[#121216] border-t border-zinc-800 text-[11px] text-zinc-400">
            Dica: clique nos números da coluna B e mude os valores — veja a fórmula e o gráfico se
            moverem sozinhos!
          </div>
        </div>

        {/* Live Result & Animated Chart */}
        <div className="lg:col-span-5 rounded-2xl bg-[#0B0B0D] border border-zinc-800 p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#38BDF8]">
              Resultado da fórmula
            </div>
            <div
              className={`text-3xl font-display font-extrabold tabular-nums transition-all duration-300 ${
                activeKey === 'se' && sum < 400 ? 'text-amber-300' : 'text-[#10E589]'
              }`}
            >
              {resultDisplay}
            </div>
            <p className="text-xs text-zinc-400">{resultCaption}</p>
          </div>

          {/* Animated Bars */}
          <div className="space-y-2.5 pt-2 border-t border-zinc-800">
            <div className="text-[11px] font-semibold text-zinc-400 flex items-center justify-between">
              <span>Gráfico em tempo real</span>
              <span className="font-mono text-zinc-500">Meta: R$ 400</span>
            </div>
            <div className="h-32 flex items-end gap-3 px-2 pt-2 bg-zinc-950/60 rounded-xl border border-zinc-800/80">
              {rows.map((r, idx) => {
                const v = values[idx];
                const hPct = Math.max(8, Math.round((v / maxVal) * 95));
                const lit = highlightRows.includes(idx);
                return (
                  <div key={r.produto} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <span className="text-[10px] font-mono text-zinc-300 tabular-nums">
                      {v}
                    </span>
                    <div
                      className={`w-full rounded-t-lg transition-all duration-500 ease-out ${
                        lit
                          ? 'bg-gradient-to-t from-[#00A3FF] to-[#10E589] shadow-[0_0_16px_rgba(16,229,137,0.35)]'
                          : 'bg-zinc-700'
                      }`}
                      style={{ height: `${hPct}%` }}
                    />
                    <span className="text-[10px] text-zinc-400 pb-1 truncate max-w-full">
                      {r.produto}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-zinc-500 tabular-nums">
            <span>Fórmulas testadas: {triedKeys.length}/3 para concluir</span>
            {celebrated && (
              <span className="font-bold text-[#10E589] inline-flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Concluído!
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// =====================================================================
// 2) EXCEL DASHBOARD + PROCX VISUAL LAB
// =====================================================================
const CATALOG = [
  { code: 'P01', name: 'Mouse Sem Fio', cat: 'Periféricos', price: 95 },
  { code: 'P02', name: 'Teclado Mecânico', cat: 'Periféricos', price: 240 },
  { code: 'P03', name: 'Monitor 24"', cat: 'Eletrônicos', price: 890 },
  { code: 'P04', name: 'Cadeira Ergo', cat: 'Escritório', price: 760 },
];

const SALES = [
  { id: 1, code: 'P02', qty: 2 },
  { id: 2, code: 'P01', qty: 4 },
  { id: 3, code: 'P03', qty: 1 },
  { id: 4, code: 'P04', qty: 2 },
];

function ExcelDashboardLab({
  muted = false,
  onGoalComplete,
}: {
  muted?: boolean;
  onGoalComplete?: (xp: number) => void;
}) {
  const [selectedCode, setSelectedCode] = useState<string>('P02');
  const [categoryFilter, setCategoryFilter] = useState<'Todos' | 'Periféricos' | 'Eletrônicos' | 'Escritório'>('Todos');
  const [procxActive, setProcxActive] = useState(true);
  const [celebrated, setCelebrated] = useState(false);

  const enrichedSales = useMemo(
    () =>
      SALES.map((s) => {
        const prod = CATALOG.find((c) => c.code === s.code)!;
        return { ...s, ...prod, total: prod.price * s.qty };
      }).filter((row) => categoryFilter === 'Todos' || row.cat === categoryFilter),
    [categoryFilter],
  );

  const totalRev = enrichedSales.reduce((a, b) => a + b.total, 0);
  const totalQty = enrichedSales.reduce((a, b) => a + b.qty, 0);
  const maxRev = Math.max(1, ...enrichedSales.map((x) => x.total));

  const markFilter = (cat: typeof categoryFilter) => {
    setCategoryFilter(cat);
    if (cat !== 'Todos' && !celebrated) {
      setCelebrated(true);
      playFeedbackTone('complete', muted);
      onGoalComplete?.(MODE_META['excel-dashboard'].xp);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-400 mr-1">
            <Filter className="w-3.5 h-3.5 text-[#38BDF8]" /> Segmentação (Slicer):
          </span>
          {(['Todos', 'Periféricos', 'Eletrônicos', 'Escritório'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => markFilter(cat)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
                categoryFilter === cat
                  ? 'bg-[#00A3FF] border-[#00A3FF] text-[#0B0B0D]'
                  : 'bg-[#0B0B0D] border-zinc-800 text-zinc-300 hover:border-zinc-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setProcxActive((v) => !v)}
          className={`px-3 py-1.5 rounded-lg border text-xs font-mono font-bold transition-all ${
            procxActive
              ? 'bg-[#10E589]/15 border-[#10E589] text-[#6EE7B7]'
              : 'bg-zinc-900 border-zinc-700 text-zinc-400'
          }`}
        >
          {procxActive ? 'PROCX ATIVO ✓' : 'Ligar PROCX'}
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl bg-[#0B0B0D] border border-zinc-800 p-3.5">
          <div className="text-[11px] text-zinc-400">Receita filtrada</div>
          <div className="text-xl sm:text-2xl font-display font-extrabold text-[#10E589] tabular-nums transition-all">
            R$ {totalRev.toLocaleString('pt-BR')}
          </div>
        </div>
        <div className="rounded-xl bg-[#0B0B0D] border border-zinc-800 p-3.5">
          <div className="text-[11px] text-zinc-400">Unidades vendidas</div>
          <div className="text-xl sm:text-2xl font-display font-extrabold text-white tabular-nums">
            {totalQty}
          </div>
        </div>
        <div className="rounded-xl bg-[#0B0B0D] border border-zinc-800 p-3.5">
          <div className="text-[11px] text-zinc-400">Status do filtro</div>
          <div className="text-sm sm:text-base font-bold text-[#38BDF8] truncate">
            {categoryFilter}
          </div>
        </div>
      </div>

      {/* Visual PROCX Bridge: Sales ↔ Catalog */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-5 rounded-2xl bg-[#0B0B0D] border border-zinc-800 p-4 space-y-2.5">
          <div className="text-xs font-bold text-[#38BDF8]">Tabela 1 · Produtos (Catálogo)</div>
          <div className="space-y-1.5 font-mono text-xs">
            {CATALOG.map((p) => {
              const matched = p.code === selectedCode;
              return (
                <button
                  key={p.code}
                  type="button"
                  onClick={() => setSelectedCode(p.code)}
                  className={`w-full px-3 py-2 rounded-lg border flex items-center justify-between gap-2 transition-all duration-200 ${
                    matched
                      ? 'bg-[#00A3FF]/18 border-[#00A3FF] text-white scale-[1.01]'
                      : 'bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  <span className="font-bold text-[#7DD3FC]">{p.code}</span>
                  <span className="font-sans flex-1 text-left truncate">{p.name}</span>
                  <span className="tabular-nums">R$ {p.price}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="hidden lg:flex lg:col-span-1 flex-col items-center justify-center pt-16 text-[#10E589]">
          <ArrowRight className={`w-6 h-6 transition-transform ${procxActive ? 'scale-110' : 'opacity-25'}`} />
          <span className="text-[9px] font-mono mt-1 text-zinc-500">PROCX</span>
        </div>

        <div className="lg:col-span-6 rounded-2xl bg-[#0B0B0D] border border-zinc-800 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#10E589]">Tabela 2 · Vendas (Dashboard)</span>
            <code className="text-[10px] font-mono text-zinc-400 hidden sm:inline">
              =PROCX(&quot;{selectedCode}&quot;; Prod!A:A; Prod!B:B)
            </code>
          </div>
          <div className="space-y-2">
            {enrichedSales.map((row) => {
              const matched = row.code === selectedCode;
              const pct = Math.max(12, Math.round((row.total / maxRev) * 100));
              return (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => setSelectedCode(row.code)}
                  className={`w-full text-left rounded-xl border p-2.5 space-y-1.5 transition-all duration-300 ${
                    matched
                      ? 'bg-[#10E589]/12 border-[#10E589]'
                      : 'bg-zinc-900/40 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-bold text-[#7DD3FC]">{row.code}</span>
                    <span className="flex-1 text-white font-medium truncate">
                      {procxActive ? row.name : '### (sem PROCX)'}
                    </span>
                    <span className="text-zinc-400 tabular-nums">{row.qty}x</span>
                    <span className="font-mono font-bold text-[#6EE7B7] tabular-nums">
                      {procxActive ? `R$ ${row.total}` : '—'}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-zinc-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ease-out ${
                        matched ? 'bg-[#10E589]' : 'bg-[#00A3FF]/70'
                      }`}
                      style={{ width: procxActive ? `${pct}%` : '4%' }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
          {celebrated && (
            <div className="text-[11px] font-bold text-[#10E589] flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Você testou os filtros dinâmicos do dashboard!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// =====================================================================
// 3) WORD STYLES & AUTOMATIC TOC VISUAL LAB
// =====================================================================
function WordStylesLab({
  muted = false,
  onGoalComplete,
}: {
  muted?: boolean;
  onGoalComplete?: (xp: number) => void;
}) {
  const [headingsApplied, setHeadingsApplied] = useState(false);
  const [spacingApplied, setSpacingApplied] = useState(false);
  const [tocVisible, setTocVisible] = useState(false);
  const [pageBreak, setPageBreak] = useState(false);
  const [celebrated, setCelebrated] = useState(false);

  const countApplied = [headingsApplied, spacingApplied, tocVisible, pageBreak].filter(Boolean).length;

  useEffect(() => {
    if (countApplied >= 3 && !celebrated) {
      setCelebrated(true);
      playFeedbackTone('complete', muted);
      onGoalComplete?.(MODE_META['word-styles'].xp);
    }
  }, [countApplied, celebrated, muted, onGoalComplete]);

  const toggle = (setter: React.Dispatch<React.SetStateAction<boolean>>) => {
    setter((v) => !v);
    playFeedbackTone('correct', muted);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      {/* Controls */}
      <div className="lg:col-span-4 rounded-2xl bg-[#0B0B0D] border border-zinc-800 p-4 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
          Ferramentas do Word
        </div>
        <p className="text-xs text-zinc-400">
          Clique nas opções abaixo e veja a folha A4 se organizar automaticamente à direita:
        </p>

        <div className="space-y-2">
          <button
            type="button"
            onClick={() => toggle(setHeadingsApplied)}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all ${
              headingsApplied
                ? 'bg-[#10E589]/15 border-[#10E589] text-white'
                : 'bg-zinc-900/60 border-zinc-800 text-zinc-300 hover:border-[#00A3FF]/60'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <Type className="w-4 h-4 text-[#38BDF8]" />
              1. Aplicar Título 1 e Título 2
            </span>
            {headingsApplied && <CheckCircle2 className="w-4 h-4 text-[#10E589]" />}
          </button>

          <button
            type="button"
            onClick={() => toggle(setSpacingApplied)}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all ${
              spacingApplied
                ? 'bg-[#10E589]/15 border-[#10E589] text-white'
                : 'bg-zinc-900/60 border-zinc-800 text-zinc-300 hover:border-[#00A3FF]/60'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <AlignLeft className="w-4 h-4 text-[#38BDF8]" />
              2. Espaçamento 1,5 e margens
            </span>
            {spacingApplied && <CheckCircle2 className="w-4 h-4 text-[#10E589]" />}
          </button>

          <button
            type="button"
            onClick={() => toggle(setTocVisible)}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all ${
              tocVisible
                ? 'bg-[#10E589]/15 border-[#10E589] text-white'
                : 'bg-zinc-900/60 border-zinc-800 text-zinc-300 hover:border-[#00A3FF]/60'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <ListTree className="w-4 h-4 text-[#38BDF8]" />
              3. Inserir Sumário Automático
            </span>
            {tocVisible && <CheckCircle2 className="w-4 h-4 text-[#10E589]" />}
          </button>

          <button
            type="button"
            onClick={() => toggle(setPageBreak)}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all ${
              pageBreak
                ? 'bg-[#10E589]/15 border-[#10E589] text-white'
                : 'bg-zinc-900/60 border-zinc-800 text-zinc-300 hover:border-[#00A3FF]/60'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#38BDF8]" />
              4. Quebra de Página (Ctrl+Enter)
            </span>
            {pageBreak && <CheckCircle2 className="w-4 h-4 text-[#10E589]" />}
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setHeadingsApplied(false);
            setSpacingApplied(false);
            setTocVisible(false);
            setPageBreak(false);
          }}
          className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white pt-1"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Resetar para texto bruto
        </button>

        <div className="pt-2 border-t border-zinc-800 text-[11px] text-zinc-400">
          {celebrated ? (
            <span className="font-bold text-[#10E589] inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Relatório pronto no padrão profissional!
            </span>
          ) : (
            <span>Ative pelo menos 3 formatações ({countApplied}/3)</span>
          )}
        </div>
      </div>

      {/* Live White A4 Document Preview */}
      <div className="lg:col-span-8 space-y-3">
        <div
          className={`rounded-xl bg-white text-slate-800 shadow-xl transition-all duration-500 ${
            spacingApplied ? 'p-6 sm:p-8 leading-7' : 'p-4 sm:p-5 leading-tight'
          }`}
        >
          {/* Auto TOC block */}
          <div
            className={`overflow-hidden transition-all duration-500 ${
              tocVisible ? 'max-h-48 opacity-100 mb-5 pb-4 border-b border-slate-200' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-2">
              Sumário Automático
            </div>
            {headingsApplied ? (
              <div className="space-y-1 text-xs font-mono text-slate-600">
                <div className="flex justify-between">
                  <span className="font-bold text-slate-800 font-sans">1. Introdução</span>
                  <span>.................................. 1</span>
                </div>
                <div className="flex justify-between pl-4">
                  <span className="font-sans">1.1 Objetivo do Projeto</span>
                  <span>......................... 1</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-slate-800 font-sans">2. Resultados Esperados</span>
                  <span>......................... {pageBreak ? 2 : 1}</span>
                </div>
              </div>
            ) : (
              <div className="text-xs text-rose-600 font-medium">
                ⚠ Nenhum estilo &quot;Título 1 / Título 2&quot; encontrado! Ative o passo 1 acima para
                o sumário se preencher sozinho.
              </div>
            )}
          </div>

          {/* Section 1 */}
          <div className={spacingApplied ? 'space-y-2.5' : 'space-y-0.5'}>
            <h4
              className={`transition-all duration-500 ${
                headingsApplied
                  ? 'text-xl font-bold text-indigo-800 tracking-tight border-b border-indigo-100 pb-1'
                  : 'text-sm font-normal text-slate-800'
              }`}
            >
              {headingsApplied ? '1. Introdução' : 'introducao'}
            </h4>
            <p className={spacingApplied ? 'text-sm text-slate-600' : 'text-xs text-slate-700'}>
              Este relatório apresenta a evolução das entregas da equipe durante o último trimestre,
              reunindo métricas de atendimento e organização dos processos internos.
            </p>
            <h5
              className={`transition-all duration-500 ${
                headingsApplied
                  ? 'text-base font-semibold text-indigo-600 pt-1'
                  : 'text-sm font-normal text-slate-800'
              }`}
            >
              {headingsApplied ? '1.1 Objetivo do Projeto' : 'objetivo do projeto'}
            </h5>
            <p className={spacingApplied ? 'text-sm text-slate-600' : 'text-xs text-slate-700'}>
              Padronizar documentos oficiais para economizar tempo e garantir leitura clara em
              qualquer computador ou impressão.
            </p>
          </div>

          {/* Page Break Divider */}
          <div
            className={`overflow-hidden transition-all duration-500 ${
              pageBreak ? 'max-h-12 opacity-100 my-5' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-indigo-500">
              <div className="flex-1 border-t-2 border-dashed border-indigo-300" />
              <span>QUEBRA DE PÁGINA · PÁGINA 2</span>
              <div className="flex-1 border-t-2 border-dashed border-indigo-300" />
            </div>
          </div>

          {/* Section 2 */}
          <div className={spacingApplied ? 'space-y-2 mt-3' : 'space-y-0.5 mt-1'}>
            <h4
              className={`transition-all duration-500 ${
                headingsApplied
                  ? 'text-xl font-bold text-indigo-800 tracking-tight border-b border-indigo-100 pb-1'
                  : 'text-sm font-normal text-slate-800'
              }`}
            >
              {headingsApplied ? '2. Resultados Esperados' : 'resultados esperados'}
            </h4>
            <p className={spacingApplied ? 'text-sm text-slate-600' : 'text-xs text-slate-700'}>
              Redução de 60% no tempo de formatação e sumário sempre sincronizado com um clique.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// =====================================================================
// 4) POWERPOINT BEFORE/AFTER & TRANSITIONS LAB
// =====================================================================
type TransitionType = 'fade' | 'slide' | 'zoom';

const DEMO_SLIDES = [
  {
    kicker: 'RESUMO EXECUTIVO · Q1',
    title: 'Vendas cresceram 34% após o novo catálogo',
    kpi: '+34%',
    kpiLabel: 'Crescimento no trimestre',
    bars: [38, 52, 68, 92],
  },
  {
    kicker: 'ATENDIMENTO',
    title: 'Tempo médio de resposta caiu pela metade',
    kpi: '2m',
    kpiLabel: 'Resposta no WhatsApp',
    bars: [90, 72, 48, 28],
  },
  {
    kicker: 'PRÓXIMO PASSO',
    title: 'Meta Q2: automatizar 80% das cotações',
    kpi: '80%',
    kpiLabel: 'Cotações automáticas',
    bars: [25, 45, 65, 80],
  },
];

function PowerPointLab({
  muted = false,
  onGoalComplete,
}: {
  muted?: boolean;
  onGoalComplete?: (xp: number) => void;
}) {
  const [proDesign, setProDesign] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [transition, setTransition] = useState<TransitionType>('fade');
  const [animKey, setAnimKey] = useState(0);
  const [celebrated, setCelebrated] = useState(false);

  const slide = DEMO_SLIDES[slideIdx];

  const goSlide = (nextIdx: number) => {
    setSlideIdx((nextIdx + DEMO_SLIDES.length) % DEMO_SLIDES.length);
    setAnimKey((k) => k + 1);
    playFeedbackTone('correct', muted);
    if (proDesign && !celebrated) {
      setCelebrated(true);
      onGoalComplete?.(MODE_META['ppt-slides'].xp);
    }
  };

  const transitionClass =
    transition === 'slide'
      ? 'animate-[slideIn_.45s_ease-out]'
      : transition === 'zoom'
        ? 'animate-[zoomIn_.4s_ease-out]'
        : 'animate-[fadeIn_.45s_ease-out]';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Before / After Design Switch */}
        <div className="inline-flex rounded-xl bg-[#0B0B0D] border border-zinc-800 p-1">
          <button
            type="button"
            onClick={() => setProDesign(false)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              !proDesign ? 'bg-rose-500/20 text-rose-200' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Slide Poluído (Antes)
          </button>
          <button
            type="button"
            onClick={() => {
              setProDesign(true);
              setAnimKey((k) => k + 1);
              playFeedbackTone('complete', muted);
              if (!celebrated) {
                setCelebrated(true);
                onGoalComplete?.(MODE_META['ppt-slides'].xp);
              }
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              proDesign ? 'bg-[#10E589] text-[#0B0B0D]' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Slide de Impacto (Depois)
          </button>
        </div>

        {/* Transition Picker */}
        <div className="flex items-center gap-1.5 text-xs">
          <span className="text-zinc-400 font-semibold">Transição:</span>
          {(['fade', 'slide', 'zoom'] as TransitionType[]).map((tr) => (
            <button
              key={tr}
              type="button"
              onClick={() => {
                setTransition(tr);
                setAnimKey((k) => k + 1);
              }}
              className={`px-2.5 py-1 rounded-lg border font-semibold capitalize transition-all ${
                transition === tr
                  ? 'bg-[#00A3FF]/15 border-[#00A3FF] text-[#7DD3FC]'
                  : 'bg-[#0B0B0D] border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              {tr === 'fade' ? 'Desvanecer' : tr === 'slide' ? 'Deslizar' : 'Zoom'}
            </button>
          ))}
        </div>
      </div>

      {/* 16:9 Live Slide Stage */}
      <div className="relative rounded-2xl overflow-hidden border border-zinc-700 shadow-2xl aspect-[16/9] max-h-[360px] w-full mx-auto">
        {!proDesign ? (
          <div
            key={`bad-${animKey}`}
            className={`w-full h-full bg-white text-slate-900 p-5 sm:p-7 flex flex-col justify-between transition-all duration-500 ${transitionClass}`}
          >
            <div>
              <div className="text-lg sm:text-xl font-bold text-red-700 underline">
                SLIDE {slideIdx + 1} - DADOS GERAIS DA EMPRESA 2025
              </div>
              <ul className="mt-3 text-[11px] sm:text-xs text-slate-800 list-disc pl-5 space-y-1.5 leading-snug">
                <li>Neste trimestre tivemos vários resultados importantes que vamos comentar agora com todos da equipe durante a apresentação.</li>
                <li>O setor comercial informou que as vendas subiram bastante depois que atualizamos o catálogo de produtos e colocamos fotos novas.</li>
                <li>Também precisamos lembrar de falar sobre o atendimento, prazos de entrega, metas para o próximo mês e orçamento geral.</li>
                <li>Obs: confirmar com o financeiro se os números finais batem com a planilha antiga antes de enviar por e-mail.</li>
              </ul>
            </div>
            <div className="text-[10px] text-red-500 font-semibold">
              ⚠ Difícil de ler em 3 segundos: texto longo, sem destaque visual e título vago.
            </div>
          </div>
        ) : (
          <div
            key={`pro-${slideIdx}-${animKey}`}
            className={`w-full h-full bg-gradient-to-br from-[#0F172A] via-[#0B1220] to-[#081A14] text-white p-6 sm:p-10 flex flex-col justify-between transition-all duration-500 ${transitionClass}`}
          >
            <div className="space-y-2 max-w-xl">
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#38BDF8]">
                {slide.kicker}
              </div>
              <h4 className="font-display text-xl sm:text-3xl font-bold leading-tight text-white">
                {slide.title}
              </h4>
            </div>

            <div className="flex items-end justify-between gap-6">
              <div>
                <div className="font-display text-4xl sm:text-6xl font-extrabold text-[#10E589] tabular-nums leading-none">
                  {slide.kpi}
                </div>
                <div className="text-xs sm:text-sm text-zinc-300 mt-1.5">{slide.kpiLabel}</div>
              </div>

              <div className="flex items-end gap-2.5 h-24 sm:h-28 w-40 sm:w-56">
                {slide.bars.map((h, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t-lg transition-all duration-700 ${
                      i === slide.bars.length - 1
                        ? 'bg-gradient-to-t from-[#00A3FF] to-[#10E589]'
                        : 'bg-white/20'
                    }`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Slide Controls */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => goSlide(slideIdx - 1)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B0B0D] border border-zinc-800 hover:border-zinc-600 text-xs font-semibold text-zinc-200"
        >
          <ChevronLeft className="w-4 h-4" /> Anterior
        </button>

        <div className="flex items-center gap-2">
          {DEMO_SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goSlide(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === slideIdx ? 'w-8 bg-[#10E589]' : 'w-2 bg-zinc-700 hover:bg-zinc-500'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => goSlide(slideIdx + 1)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#00A3FF] hover:bg-[#38BDF8] text-[#0B0B0D] text-xs font-extrabold"
        >
          <Play className="w-3 h-3 fill-current" /> Próximo slide <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function OfficeVisualLab({
  mode,
  muted = false,
  onGoalComplete,
  onSelectMode,
  showModeTabs = false,
}: OfficeVisualLabProps) {
  const meta = MODE_META[mode];
  const Icon = meta.icon;

  return (
    <div className="space-y-4">
      {showModeTabs && onSelectMode && (
        <div className="flex flex-wrap gap-2">
          {(Object.keys(MODE_META) as OfficeLabMode[]).map((k) => {
            const m = MODE_META[k];
            const TabIcon = m.icon;
            const active = k === mode;
            return (
              <button
                key={k}
                type="button"
                onClick={() => onSelectMode(k)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all ${
                  active
                    ? 'bg-[#10E589]/15 border-[#10E589] text-white'
                    : 'bg-[#121216] border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                }`}
              >
                <TabIcon className="w-3.5 h-3.5" />
                {m.label}
              </button>
            );
          })}
        </div>
      )}

      <div className="rounded-3xl bg-[#121216] border border-zinc-800 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#10E589]">
              <Sparkles className="w-3.5 h-3.5" />
              <Icon className="w-3.5 h-3.5" />
              {meta.label} · {meta.level}
            </div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">{meta.title}</h3>
          </div>
          <span className="text-xs font-bold text-amber-300 shrink-0">+{meta.xp} XP</span>
        </div>

        {mode === 'excel-formulas' && (
          <ExcelFormulasLab muted={muted} onGoalComplete={onGoalComplete} />
        )}
        {mode === 'excel-dashboard' && (
          <ExcelDashboardLab muted={muted} onGoalComplete={onGoalComplete} />
        )}
        {mode === 'word-styles' && (
          <WordStylesLab muted={muted} onGoalComplete={onGoalComplete} />
        )}
        {mode === 'ppt-slides' && (
          <PowerPointLab muted={muted} onGoalComplete={onGoalComplete} />
        )}
      </div>
    </div>
  );
}
