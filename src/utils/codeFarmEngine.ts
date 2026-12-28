export type LabMode = 'farm' | 'systems';

export type CropType = 'none' | 'wheat' | 'carrot' | 'pumpkin';

export type TileKind = 'soil' | 'in' | 'val' | 'db' | 'ok' | 'err' | 'floor';

export interface PacketItem {
  id: number;
  label: string;
  valid: boolean;
  validated: boolean;
  urgent?: boolean;
}

export interface LabTile {
  x: number;
  y: number;
  kind: TileKind;
  crop: CropType;
  /** 0 = planted seed, 1 = sprouting, 2 = mature / ready to harvest */
  growth: number;
  /** 0..100 soil moisture */
  water: number;
  /** Optional packet queue for systems IN station */
  packets?: PacketItem[];
  /** Count of items stored/served on this tile (for DB, OK, ERR) */
  storedCount?: number;
  /** Visual pulse key on last action */
  flash?: 'harvest' | 'plant' | 'water' | 'db' | 'ok' | 'err' | 'val' | 'fetch' | null;
}

export interface LabDrone {
  x: number;
  y: number;
  dir: 'North' | 'South' | 'East' | 'West';
  carrying: PacketItem | null;
}

export interface LabStats {
  harvestedWheat: number;
  harvestedCarrot: number;
  harvestedPumpkin: number;
  planted: number;
  watered: number;
  fetched: number;
  validated: number;
  savedDb: number;
  servedOk: number;
  rejectedErr: number;
}

export interface LabGoal {
  harvestTotal?: number;
  harvestWheat?: number;
  harvestCarrot?: number;
  harvestPumpkin?: number;
  planted?: number;
  watered?: number;
  validated?: number;
  savedDb?: number;
  servedOk?: number;
  rejectedErr?: number;
  /** Custom label summarizing the win condition */
  summary: string;
}

export interface LabScenario {
  id: string;
  courseId: 'programacao-multilinguagem' | 'desenvolvimento-sistemas';
  mode: LabMode;
  level: 'Nível 0' | 'Iniciante' | 'Intermediário' | 'Pro';
  title: string;
  subtitle: string;
  missionText: string;
  width: number;
  height: number;
  startDrone: { x: number; y: number; dir?: LabDrone['dir'] };
  tiles: LabTile[];
  goal: LabGoal;
  starterCode: string;
  solutionCode: string;
  hints: string[];
  quickCommands: Array<{ label: string; insert: string; desc: string }>;
  xpReward: number;
}

export interface TraceFrame {
  line: number;
  drone: LabDrone;
  tiles: LabTile[];
  stats: LabStats;
  logs: string[];
  actionLabel: string;
  error?: string;
}

export interface SimulationResult {
  frames: TraceFrame[];
  syntaxError?: { line: number; message: string };
  runtimeError?: { line: number; message: string };
  goalMet: boolean;
  finalStats: LabStats;
  finalTiles: LabTile[];
  finalDrone: LabDrone;
  hitLimit: boolean;
}

export function createInitialStats(): LabStats {
  return {
    harvestedWheat: 0,
    harvestedCarrot: 0,
    harvestedPumpkin: 0,
    planted: 0,
    watered: 0,
    fetched: 0,
    validated: 0,
    savedDb: 0,
    servedOk: 0,
    rejectedErr: 0,
  };
}

export function cloneTiles(tiles: LabTile[]): LabTile[] {
  return tiles.map((t) => ({
    ...t,
    packets: t.packets ? t.packets.map((p) => ({ ...p })) : undefined,
    flash: null,
  }));
}

export function checkGoalMet(goal: LabGoal, stats: LabStats): boolean {
  const totalHarvest = stats.harvestedWheat + stats.harvestedCarrot + stats.harvestedPumpkin;
  if (goal.harvestTotal !== undefined && totalHarvest < goal.harvestTotal) return false;
  if (goal.harvestWheat !== undefined && stats.harvestedWheat < goal.harvestWheat) return false;
  if (goal.harvestCarrot !== undefined && stats.harvestedCarrot < goal.harvestCarrot) return false;
  if (goal.harvestPumpkin !== undefined && stats.harvestedPumpkin < goal.harvestPumpkin) return false;
  if (goal.planted !== undefined && stats.planted < goal.planted) return false;
  if (goal.watered !== undefined && stats.watered < goal.watered) return false;
  if (goal.validated !== undefined && stats.validated < goal.validated) return false;
  if (goal.savedDb !== undefined && stats.savedDb < goal.savedDb) return false;
  if (goal.servedOk !== undefined && stats.servedOk < goal.servedOk) return false;
  if (goal.rejectedErr !== undefined && stats.rejectedErr < goal.rejectedErr) return false;
  return true;
}

export function formatGoalProgress(goal: LabGoal, stats: LabStats): Array<{ label: string; current: number; target: number; done: boolean }> {
  const items: Array<{ label: string; current: number; target: number; done: boolean }> = [];
  const totalHarvest = stats.harvestedWheat + stats.harvestedCarrot + stats.harvestedPumpkin;

  if (goal.harvestTotal !== undefined) {
    items.push({ label: 'Colhidos', current: totalHarvest, target: goal.harvestTotal, done: totalHarvest >= goal.harvestTotal });
  }
  if (goal.harvestWheat !== undefined) {
    items.push({ label: 'Trigo', current: stats.harvestedWheat, target: goal.harvestWheat, done: stats.harvestedWheat >= goal.harvestWheat });
  }
  if (goal.harvestCarrot !== undefined) {
    items.push({ label: 'Cenoura', current: stats.harvestedCarrot, target: goal.harvestCarrot, done: stats.harvestedCarrot >= goal.harvestCarrot });
  }
  if (goal.harvestPumpkin !== undefined) {
    items.push({ label: 'Abóbora', current: stats.harvestedPumpkin, target: goal.harvestPumpkin, done: stats.harvestedPumpkin >= goal.harvestPumpkin });
  }
  if (goal.planted !== undefined) {
    items.push({ label: 'Plantados', current: stats.planted, target: goal.planted, done: stats.planted >= goal.planted });
  }
  if (goal.watered !== undefined) {
    items.push({ label: 'Regados', current: stats.watered, target: goal.watered, done: stats.watered >= goal.watered });
  }
  if (goal.validated !== undefined) {
    items.push({ label: 'Validados', current: stats.validated, target: goal.validated, done: stats.validated >= goal.validated });
  }
  if (goal.savedDb !== undefined) {
    items.push({ label: 'No Banco (DB)', current: stats.savedDb, target: goal.savedDb, done: stats.savedDb >= goal.savedDb });
  }
  if (goal.servedOk !== undefined) {
    items.push({ label: '200 OK', current: stats.servedOk, target: goal.servedOk, done: stats.servedOk >= goal.servedOk });
  }
  if (goal.rejectedErr !== undefined) {
    items.push({ label: 'Bloqueados', current: stats.rejectedErr, target: goal.rejectedErr, done: stats.rejectedErr >= goal.rejectedErr });
  }
  return items;
}

// =====================================================================
// SAFE PYTHON-LIKE PARSER & STEP-TRACE INTERPRETER (NO eval / Function)
// =====================================================================

type Value = number | string | boolean | null;

interface StmtBase {
  line: number;
}

interface AssignStmt extends StmtBase {
  kind: 'assign';
  name: string;
  op: '=' | '+=' | '-=';
  expr: string;
}

interface ExprStmt extends StmtBase {
  kind: 'expr';
  expr: string;
}

interface ForStmt extends StmtBase {
  kind: 'for';
  varName: string;
  countExpr: string;
  body: Stmt[];
}

interface WhileStmt extends StmtBase {
  kind: 'while';
  cond: string;
  body: Stmt[];
}

interface IfBranch {
  cond: string | null; // null for else
  line: number;
  body: Stmt[];
}

interface IfStmt extends StmtBase {
  kind: 'if';
  branches: IfBranch[];
}

interface DefStmt extends StmtBase {
  kind: 'def';
  name: string;
  params: string[];
  body: Stmt[];
}

interface FlowStmt extends StmtBase {
  kind: 'break' | 'continue';
}

type Stmt = AssignStmt | ExprStmt | ForStmt | WhileStmt | IfStmt | DefStmt | FlowStmt;

interface RawLine {
  line: number;
  indent: number;
  text: string;
}

function stripInlineComment(line: string): string {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle) inDouble = !inDouble;
    else if (ch === '#' && !inSingle && !inDouble) return line.slice(0, i);
  }
  return line;
}

function tokenizeLines(source: string): RawLine[] {
  const result: RawLine[] = [];
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  lines.forEach((raw, idx) => {
    const expanded = raw.replace(/\t/g, '    ');
    const withoutComment = stripInlineComment(expanded);
    const trimmed = withoutComment.trim();
    if (!trimmed) return;
    const indent = withoutComment.length - withoutComment.trimStart().length;
    result.push({ line: idx + 1, indent, text: trimmed });
  });
  return result;
}

class ParseErr extends Error {
  line: number;
  constructor(line: number, message: string) {
    super(message);
    this.line = line;
  }
}

function parseBlock(
  lines: RawLine[],
  startIdx: number,
  expectedIndent: number,
): { stmts: Stmt[]; nextIdx: number } {
  const stmts: Stmt[] = [];
  let i = startIdx;

  while (i < lines.length) {
    const curr = lines[i];
    if (curr.indent < expectedIndent) break;
    if (curr.indent > expectedIndent) {
      throw new ParseErr(
        curr.line,
        `Indentação inesperada na linha ${curr.line}. Alinhe os espaços com as linhas acima.`,
      );
    }

    const t = curr.text;

    if (t === 'pass') {
      i++;
      continue;
    }

    if (t === 'break' || t === 'continue') {
      stmts.push({ kind: t, line: curr.line });
      i++;
      continue;
    }

    // def name(params):
    if (t.startsWith('def ')) {
      const m = /^def\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)\s*:$/.exec(t);
      if (!m) {
        throw new ParseErr(
          curr.line,
          `Formato inválido na linha ${curr.line}. Use: def nome_da_funcao(): (com dois-pontos no final).`,
        );
      }
      const params = m[2]
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean);
      const next = lines[i + 1];
      if (!next || next.indent <= expectedIndent) {
        throw new ParseErr(
          curr.line,
          `A função na linha ${curr.line} precisa de comandos recuados (com espaços) logo abaixo.`,
        );
      }
      const bodyRes = parseBlock(lines, i + 1, next.indent);
      stmts.push({ kind: 'def', name: m[1], params, body: bodyRes.stmts, line: curr.line });
      i = bodyRes.nextIdx;
      continue;
    }

    // for var in range(n):
    if (t.startsWith('for ')) {
      const m = /^for\s+([a-zA-Z_]\w*)\s+in\s+range\((.+)\)\s*:$/.exec(t);
      if (!m) {
        if (!t.endsWith(':')) {
          throw new ParseErr(curr.line, `Faltou os dois-pontos ":" no final da linha ${curr.line}.`);
        }
        throw new ParseErr(
          curr.line,
          `Na linha ${curr.line}, use o formato: for i in range(4):`,
        );
      }
      const next = lines[i + 1];
      if (!next || next.indent <= expectedIndent) {
        throw new ParseErr(
          curr.line,
          `O laço "for" na linha ${curr.line} precisa ter comandos recuados (4 espaços) abaixo.`,
        );
      }
      const bodyRes = parseBlock(lines, i + 1, next.indent);
      stmts.push({
        kind: 'for',
        varName: m[1],
        countExpr: m[2].trim(),
        body: bodyRes.stmts,
        line: curr.line,
      });
      i = bodyRes.nextIdx;
      continue;
    }

    // while cond:
    if (t.startsWith('while ')) {
      if (!t.endsWith(':')) {
        throw new ParseErr(curr.line, `Faltou os dois-pontos ":" no final da linha ${curr.line}.`);
      }
      const cond = t.slice(6, -1).trim();
      const next = lines[i + 1];
      if (!next || next.indent <= expectedIndent) {
        throw new ParseErr(
          curr.line,
          `O laço "while" na linha ${curr.line} precisa ter comandos recuados abaixo.`,
        );
      }
      const bodyRes = parseBlock(lines, i + 1, next.indent);
      stmts.push({ kind: 'while', cond, body: bodyRes.stmts, line: curr.line });
      i = bodyRes.nextIdx;
      continue;
    }

    // if / elif / else
    if (t.startsWith('if ') || t.startsWith('if(')) {
      if (!t.endsWith(':')) {
        throw new ParseErr(curr.line, `Faltou os dois-pontos ":" no final da linha ${curr.line}.`);
      }
      const cond = t.slice(2, -1).trim();
      const next = lines[i + 1];
      if (!next || next.indent <= expectedIndent) {
        throw new ParseErr(
          curr.line,
          `O "if" na linha ${curr.line} precisa ter comandos recuados abaixo.`,
        );
      }
      const firstBody = parseBlock(lines, i + 1, next.indent);
      const branches: IfBranch[] = [{ cond, line: curr.line, body: firstBody.stmts }];
      i = firstBody.nextIdx;

      while (i < lines.length && lines[i].indent === expectedIndent) {
        const bt = lines[i].text;
        if (bt.startsWith('elif ')) {
          if (!bt.endsWith(':')) {
            throw new ParseErr(lines[i].line, `Faltou ":" no final da linha ${lines[i].line}.`);
          }
          const econd = bt.slice(5, -1).trim();
          const enext = lines[i + 1];
          if (!enext || enext.indent <= expectedIndent) {
            throw new ParseErr(
              lines[i].line,
              `O "elif" na linha ${lines[i].line} precisa de comandos recuados abaixo.`,
            );
          }
          const eb = parseBlock(lines, i + 1, enext.indent);
          branches.push({ cond: econd, line: lines[i].line, body: eb.stmts });
          i = eb.nextIdx;
        } else if (bt === 'else:') {
          const enext = lines[i + 1];
          if (!enext || enext.indent <= expectedIndent) {
            throw new ParseErr(
              lines[i].line,
              `O "else:" na linha ${lines[i].line} precisa de comandos recuados abaixo.`,
            );
          }
          const eb = parseBlock(lines, i + 1, enext.indent);
          branches.push({ cond: null, line: lines[i].line, body: eb.stmts });
          i = eb.nextIdx;
          break;
        } else {
          break;
        }
      }

      stmts.push({ kind: 'if', branches, line: curr.line });
      continue;
    }

    // elif/else stray
    if (t.startsWith('elif ') || t === 'else:' || t === 'else') {
      throw new ParseErr(
        curr.line,
        `"${t}" na linha ${curr.line} precisa vir logo depois de um "if" no mesmo alinhamento.`,
      );
    }

    // assignment: name = expr, +=, -= (avoid ==, !=, <=, >=)
    const assignMatch = /^([a-zA-Z_]\w*)\s*(\+=|-=|=(?!=))\s*(.+)$/.exec(t);
    if (assignMatch) {
      stmts.push({
        kind: 'assign',
        name: assignMatch[1],
        op: assignMatch[2] as '=' | '+=' | '-=',
        expr: assignMatch[3].trim(),
        line: curr.line,
      });
      i++;
      continue;
    }

    stmts.push({ kind: 'expr', expr: t, line: curr.line });
    i++;
  }

  return { stmts, nextIdx: i };
}

// Expression tokenizer & recursive-descent evaluator
type TokType = 'num' | 'str' | 'id' | 'op' | 'lp' | 'rp' | 'comma';
interface Tok {
  type: TokType;
  val: string;
}

function tokenizeExpr(expr: string, line: number): Tok[] {
  const tokens: Tok[] = [];
  let i = 0;
  while (i < expr.length) {
    const ch = expr[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (ch === '(') {
      tokens.push({ type: 'lp', val: ch });
      i++;
      continue;
    }
    if (ch === ')') {
      tokens.push({ type: 'rp', val: ch });
      i++;
      continue;
    }
    if (ch === ',') {
      tokens.push({ type: 'comma', val: ch });
      i++;
      continue;
    }
    if (ch === '"' || ch === "'") {
      const q = ch;
      let j = i + 1;
      let s = '';
      while (j < expr.length && expr[j] !== q) {
        s += expr[j];
        j++;
      }
      if (j >= expr.length) {
        throw new ParseErr(line, `Faltou fechar as aspas ${q} na linha ${line}.`);
      }
      tokens.push({ type: 'str', val: s });
      i = j + 1;
      continue;
    }
    const two = expr.slice(i, i + 2);
    if (two === '==' || two === '!=' || two === '<=' || two === '>=') {
      tokens.push({ type: 'op', val: two });
      i += 2;
      continue;
    }
    if ('+-*/%<>'.includes(ch)) {
      tokens.push({ type: 'op', val: ch });
      i++;
      continue;
    }
    if (/[0-9]/.test(ch)) {
      let j = i;
      while (j < expr.length && /[0-9.]/.test(expr[j])) j++;
      tokens.push({ type: 'num', val: expr.slice(i, j) });
      i = j;
      continue;
    }
    if (/[a-zA-Z_À-ÿ]/.test(ch)) {
      let j = i;
      while (j < expr.length && /[a-zA-Z0-9_À-ÿ]/.test(expr[j])) j++;
      tokens.push({ type: 'id', val: expr.slice(i, j) });
      i = j;
      continue;
    }
    throw new ParseErr(line, `Caractere inesperado "${ch}" na linha ${line}.`);
  }
  return tokens;
}

const MAX_TICKS = 220;
const DIRECTION_ALIASES: Record<string, LabDrone['dir']> = {
  north: 'North',
  norte: 'North',
  n: 'North',
  up: 'North',
  cima: 'North',
  south: 'South',
  sul: 'South',
  s: 'South',
  down: 'South',
  baixo: 'South',
  east: 'East',
  leste: 'East',
  e: 'East',
  right: 'East',
  direita: 'East',
  west: 'West',
  oeste: 'West',
  w: 'West',
  left: 'West',
  esquerda: 'West',
};

const CROP_ALIASES: Record<string, CropType> = {
  wheat: 'wheat',
  trigo: 'wheat',
  carrot: 'carrot',
  cenoura: 'carrot',
  pumpkin: 'pumpkin',
  abobora: 'pumpkin',
  abóbora: 'pumpkin',
};

class Signal {
  kind: 'break' | 'continue';
  constructor(kind: 'break' | 'continue') {
    this.kind = kind;
  }
}

class LimitErr extends Error {}

export function simulateCode(code: string, scenario: LabScenario): SimulationResult {
  const tiles = cloneTiles(scenario.tiles);
  const drone: LabDrone = {
    x: scenario.startDrone.x,
    y: scenario.startDrone.y,
    dir: scenario.startDrone.dir ?? 'East',
    carrying: null,
  };
  const stats = createInitialStats();
  const logs: string[] = [];
  const frames: TraceFrame[] = [];

  const getTile = (x: number, y: number): LabTile | undefined =>
    tiles.find((t) => t.x === x && t.y === y);

  let tickCount = 0;
  let hitLimit = false;

  const pushFrame = (line: number, actionLabel: string, err?: string) => {
    tickCount++;
    if (tickCount > MAX_TICKS) {
      hitLimit = true;
      throw new LimitErr('Limite de comandos atingido (evitando loop infinito).');
    }
    frames.push({
      line,
      drone: { ...drone, carrying: drone.carrying ? { ...drone.carrying } : null },
      tiles: tiles.map((t) => ({
        ...t,
        packets: t.packets ? t.packets.map((p) => ({ ...p })) : undefined,
      })),
      stats: { ...stats },
      logs: [...logs],
      actionLabel,
      error: err,
    });
    // clear flashes after capturing frame
    tiles.forEach((t) => {
      t.flash = null;
    });
  };

  // Parse
  let ast: Stmt[] = [];
  try {
    const rawLines = tokenizeLines(code);
    if (rawLines.length > 0) {
      const baseIndent = rawLines[0].indent;
      ast = parseBlock(rawLines, 0, baseIndent).stmts;
    }
  } catch (err) {
    const pe = err instanceof ParseErr ? err : new ParseErr(1, 'Erro ao ler o código.');
    return {
      frames,
      syntaxError: { line: pe.line, message: pe.message },
      goalMet: false,
      finalStats: stats,
      finalTiles: tiles,
      finalDrone: drone,
      hitLimit: false,
    };
  }

  const vars: Record<string, Value> = {};
  const userFns: Record<string, DefStmt> = {};

  const callBuiltin = (name: string, args: Value[], line: number): Value => {
    const curTile = getTile(drone.x, drone.y);
    const lower = name.toLowerCase();

    // Movement
    if (lower === 'move' || lower === 'mover') {
      const rawDir = String(args[0] ?? '').toLowerCase();
      const d = DIRECTION_ALIASES[rawDir];
      if (!d) {
        throw new ParseErr(
          line,
          `Direção inválida "${args[0] ?? ''}". Use "North", "South", "East" ou "West" (ou "Norte", "Sul", "Leste", "Oeste").`,
        );
      }
      drone.dir = d;
      let nx = drone.x;
      let ny = drone.y;
      if (d === 'North') ny -= 1;
      if (d === 'South') ny += 1;
      if (d === 'East') nx += 1;
      if (d === 'West') nx -= 1;

      if (nx < 0 || ny < 0 || nx >= scenario.width || ny >= scenario.height) {
        pushFrame(line, `Bateu na borda tentando ir para ${d}`);
        return false;
      }
      drone.x = nx;
      drone.y = ny;
      pushFrame(line, `Moveu para ${d} (${nx}, ${ny})`);
      return true;
    }

    // Farm commands
    if (lower === 'plant' || lower === 'plantar') {
      const rawCrop = String(args[0] ?? 'wheat').toLowerCase();
      const crop = CROP_ALIASES[rawCrop];
      if (!crop) {
        throw new ParseErr(
          line,
          `Planta desconhecida "${args[0]}". Use "wheat" (trigo), "carrot" (cenoura) ou "pumpkin" (abóbora).`,
        );
      }
      if (!curTile || curTile.kind !== 'soil') {
        pushFrame(line, 'Aqui não é terra fértil!');
        return false;
      }
      curTile.crop = crop;
      curTile.growth = curTile.water >= 50 ? 2 : 1;
      curTile.flash = 'plant';
      stats.planted++;
      const pt = crop === 'wheat' ? 'trigo' : crop === 'carrot' ? 'cenoura' : 'abóbora';
      pushFrame(line, `Plantou ${pt} em (${drone.x}, ${drone.y})`);
      return true;
    }

    if (lower === 'water' || lower === 'regar') {
      if (!curTile || curTile.kind !== 'soil') return false;
      curTile.water = 100;
      if (curTile.crop !== 'none' && curTile.growth < 2) {
        curTile.growth = 2;
      }
      curTile.flash = 'water';
      stats.watered++;
      pushFrame(line, `Regou o canteiro (${drone.x}, ${drone.y}) — solo úmido!`);
      return true;
    }

    if (lower === 'harvest' || lower === 'colher') {
      if (!curTile || curTile.crop === 'none') {
        pushFrame(line, 'Nada para colher aqui.');
        return false;
      }
      if (curTile.growth < 2) {
        pushFrame(line, 'Ainda não está maduro! Regue antes com water().');
        return false;
      }
      const harvested = curTile.crop;
      if (harvested === 'wheat') stats.harvestedWheat++;
      if (harvested === 'carrot') stats.harvestedCarrot++;
      if (harvested === 'pumpkin') stats.harvestedPumpkin++;
      curTile.crop = 'none';
      curTile.growth = 0;
      curTile.water = Math.max(0, curTile.water - 35);
      curTile.flash = 'harvest';
      const pt = harvested === 'wheat' ? 'trigo' : harvested === 'carrot' ? 'cenoura' : 'abóbora';
      pushFrame(line, `Colheu ${pt}!`);
      return true;
    }

    if (lower === 'can_harvest' || lower === 'pode_colher') {
      return Boolean(curTile && curTile.crop !== 'none' && curTile.growth >= 2);
    }

    if (lower === 'needs_water' || lower === 'precisa_agua') {
      return Boolean(curTile && curTile.kind === 'soil' && curTile.water < 50);
    }

    if (lower === 'get_crop' || lower === 'ver_planta') {
      return curTile ? curTile.crop : 'none';
    }

    if (lower === 'get_pos_x') return drone.x;
    if (lower === 'get_pos_y') return drone.y;
    if (lower === 'get_world_size') return scenario.width;

    // Systems / API Pipeline commands
    if (lower === 'fetch' || lower === 'pegar_pedido') {
      if (!curTile || curTile.kind !== 'in') {
        pushFrame(line, 'Vá até uma estação IN para pegar um pedido.');
        return false;
      }
      if (drone.carrying) {
        pushFrame(line, `Já carregando ${drone.carrying.label}.`);
        return false;
      }
      const next = curTile.packets?.shift() ?? null;
      if (!next) {
        pushFrame(line, 'Fila IN vazia.');
        return false;
      }
      drone.carrying = next;
      curTile.flash = 'fetch';
      stats.fetched++;
      pushFrame(line, `Pegou pedido ${next.label} (${next.valid ? 'válido' : 'inválido'})`);
      return true;
    }

    if (lower === 'has_queue' || lower === 'tem_pedido') {
      return Boolean(curTile && curTile.kind === 'in' && curTile.packets && curTile.packets.length > 0);
    }

    if (lower === 'has_packet' || lower === 'tem_pacote') {
      return Boolean(drone.carrying);
    }

    if (lower === 'is_valid' || lower === 'eh_valido') {
      return Boolean(drone.carrying && drone.carrying.valid);
    }

    if (lower === 'is_urgent' || lower === 'eh_urgente') {
      return Boolean(drone.carrying && drone.carrying.urgent);
    }

    if (lower === 'validate' || lower === 'validar') {
      if (!curTile || curTile.kind !== 'val') {
        pushFrame(line, 'Vá até a estação VAL para validar o pedido.');
        return false;
      }
      if (!drone.carrying) {
        pushFrame(line, 'Nenhum pedido carregado para validar.');
        return false;
      }
      if (!drone.carrying.valid) {
        curTile.flash = 'err';
        pushFrame(line, `Validação falhou: ${drone.carrying.label} tem dados inválidos!`);
        return false;
      }
      drone.carrying.validated = true;
      curTile.flash = 'val';
      stats.validated++;
      pushFrame(line, `Validou ${drone.carrying.label} com sucesso!`);
      return true;
    }

    if (lower === 'save_db' || lower === 'salvar_db') {
      if (!curTile || curTile.kind !== 'db') {
        pushFrame(line, 'Vá até o Banco (DB) para gravar o pedido.');
        return false;
      }
      if (!drone.carrying) {
        pushFrame(line, 'Nenhum pedido carregado para gravar.');
        return false;
      }
      if (!drone.carrying.valid) {
        curTile.flash = 'err';
        pushFrame(line, `Alerta! Dados inválidos (${drone.carrying.label}) não devem ir ao DB.`);
        return false;
      }
      curTile.storedCount = (curTile.storedCount ?? 0) + 1;
      curTile.flash = 'db';
      stats.savedDb++;
      pushFrame(line, `Salvou ${drone.carrying.label} no Banco de Dados (DB)!`);
      return true;
    }

    if (lower === 'send_response' || lower === 'responder') {
      if (!curTile || curTile.kind !== 'ok') {
        pushFrame(line, 'Vá até a saída OK para enviar a resposta.');
        return false;
      }
      if (!drone.carrying) {
        pushFrame(line, 'Nenhum pedido carregado para responder.');
        return false;
      }
      if (!drone.carrying.valid) {
        curTile.flash = 'err';
        pushFrame(line, `Erro! Não envie 200 OK para pedido inválido (${drone.carrying.label}).`);
        return false;
      }
      const served = drone.carrying;
      drone.carrying = null;
      curTile.storedCount = (curTile.storedCount ?? 0) + 1;
      curTile.flash = 'ok';
      stats.servedOk++;
      pushFrame(line, `Respondeu 200 OK para ${served.label}!`);
      return true;
    }

    if (lower === 'reject' || lower === 'rejeitar') {
      if (!curTile || curTile.kind !== 'err') {
        pushFrame(line, 'Vá até a quarentena ERR para rejeitar o pedido.');
        return false;
      }
      if (!drone.carrying) {
        pushFrame(line, 'Nenhum pedido carregado para rejeitar.');
        return false;
      }
      const rej = drone.carrying;
      drone.carrying = null;
      curTile.storedCount = (curTile.storedCount ?? 0) + 1;
      curTile.flash = 'err';
      stats.rejectedErr++;
      pushFrame(line, `Bloqueou ${rej.label} (400 Bad Request) com segurança!`);
      return true;
    }

    if (lower === 'print') {
      const msg = args.map((a) => String(a ?? '')).join(' ');
      logs.push(msg);
      pushFrame(line, `Log: ${msg}`);
      return null;
    }

    if (lower === 'range') {
      return Number(args[0] ?? 0);
    }

    throw new ParseErr(line, `Comando desconhecido "${name}()" na linha ${line}.`);
  };

  const evalExpr = (expr: string, line: number): Value => {
    const toks = tokenizeExpr(expr, line);
    let pos = 0;

    const peek = () => toks[pos];
    const eat = () => toks[pos++];

    const parseOr = (): Value => {
      let left = parseAnd();
      while (peek()?.type === 'id' && peek()?.val === 'or') {
        eat();
        const right = parseAnd();
        left = Boolean(left) || Boolean(right);
      }
      return left;
    };

    const parseAnd = (): Value => {
      let left = parseNot();
      while (peek()?.type === 'id' && peek()?.val === 'and') {
        eat();
        const right = parseNot();
        left = Boolean(left) && Boolean(right);
      }
      return left;
    };

    const parseNot = (): Value => {
      if (peek()?.type === 'id' && peek()?.val === 'not') {
        eat();
        return !Boolean(parseNot());
      }
      return parseCmp();
    };

    const parseCmp = (): Value => {
      let left = parseAdd();
      const op = peek();
      if (op?.type === 'op' && ['==', '!=', '<', '<=', '>', '>='].includes(op.val)) {
        eat();
        const right = parseAdd();
        if (op.val === '==') return left === right;
        if (op.val === '!=') return left !== right;
        if (op.val === '<') return Number(left) < Number(right);
        if (op.val === '<=') return Number(left) <= Number(right);
        if (op.val === '>') return Number(left) > Number(right);
        if (op.val === '>=') return Number(left) >= Number(right);
      }
      return left;
    };

    const parseAdd = (): Value => {
      let left = parseMul();
      while (peek()?.type === 'op' && (peek()!.val === '+' || peek()!.val === '-')) {
        const op = eat().val;
        const right = parseMul();
        if (op === '+') {
          if (typeof left === 'string' || typeof right === 'string') {
            left = String(left ?? '') + String(right ?? '');
          } else {
            left = Number(left) + Number(right);
          }
        } else {
          left = Number(left) - Number(right);
        }
      }
      return left;
    };

    const parseMul = (): Value => {
      let left = parsePrimary();
      while (peek()?.type === 'op' && ['*', '/', '%'].includes(peek()!.val)) {
        const op = eat().val;
        const right = parsePrimary();
        if (op === '*') left = Number(left) * Number(right);
        else if (op === '/') left = Number(right) === 0 ? 0 : Number(left) / Number(right);
        else left = Number(right) === 0 ? 0 : Number(left) % Number(right);
      }
      return left;
    };

    const parsePrimary = (): Value => {
      const t = peek();
      if (!t) return null;
      if (t.type === 'op' && t.val === '-') {
        eat();
        return -Number(parsePrimary());
      }
      if (t.type === 'num') {
        eat();
        return Number(t.val);
      }
      if (t.type === 'str') {
        eat();
        return t.val;
      }
      if (t.type === 'lp') {
        eat();
        const v = parseOr();
        if (peek()?.type === 'rp') eat();
        return v;
      }
      if (t.type === 'id') {
        eat();
        // Function call
        if (peek()?.type === 'lp') {
          eat();
          const args: Value[] = [];
          while (peek() && peek()!.type !== 'rp') {
            args.push(parseOr());
            if (peek()?.type === 'comma') eat();
          }
          if (peek()?.type === 'rp') eat();

          // User-defined function
          const fn = userFns[t.val];
          if (fn) {
            const saved: Record<string, Value> = {};
            fn.params.forEach((p, idx) => {
              saved[p] = vars[p];
              vars[p] = args[idx] ?? null;
            });
            try {
              execBlock(fn.body);
            } catch (sig) {
              if (!(sig instanceof Signal)) throw sig;
            }
            fn.params.forEach((p) => {
              if (saved[p] === undefined) delete vars[p];
              else vars[p] = saved[p];
            });
            return null;
          }

          return callBuiltin(t.val, args, line);
        }

        // Literals & direction/crop shorthands without quotes
        if (t.val === 'True' || t.val === 'true') return true;
        if (t.val === 'False' || t.val === 'false') return false;
        if (t.val === 'None' || t.val === 'none') return null;
        if (t.val in vars) return vars[t.val];
        const lower = t.val.toLowerCase();
        if (lower in DIRECTION_ALIASES) return t.val;
        if (lower in CROP_ALIASES) return t.val;

        throw new ParseErr(line, `Variável ou palavra desconhecida "${t.val}" na linha ${line}.`);
      }

      throw new ParseErr(line, `Expressão inválida perto de "${t.val}" na linha ${line}.`);
    };

    return parseOr();
  };

  const execBlock = (stmts: Stmt[]) => {
    for (const s of stmts) {
      if (s.kind === 'def') {
        userFns[s.name] = s;
        continue;
      }
      if (s.kind === 'break' || s.kind === 'continue') {
        throw new Signal(s.kind);
      }
      if (s.kind === 'assign') {
        const val = evalExpr(s.expr, s.line);
        if (s.op === '=') vars[s.name] = val;
        else if (s.op === '+=') vars[s.name] = Number(vars[s.name] ?? 0) + Number(val ?? 0);
        else vars[s.name] = Number(vars[s.name] ?? 0) - Number(val ?? 0);
        continue;
      }
      if (s.kind === 'expr') {
        evalExpr(s.expr, s.line);
        continue;
      }
      if (s.kind === 'for') {
        const count = Math.max(0, Math.min(80, Math.floor(Number(evalExpr(s.countExpr, s.line) ?? 0))));
        for (let k = 0; k < count; k++) {
          vars[s.varName] = k;
          try {
            execBlock(s.body);
          } catch (sig) {
            if (sig instanceof Signal && sig.kind === 'continue') continue;
            if (sig instanceof Signal && sig.kind === 'break') break;
            throw sig;
          }
        }
        continue;
      }
      if (s.kind === 'while') {
        let guard = 0;
        while (Boolean(evalExpr(s.cond, s.line))) {
          guard++;
          if (guard > 120) {
            hitLimit = true;
            throw new LimitErr('Laço "while" rodou vezes demais! Verifique a condição.');
          }
          try {
            execBlock(s.body);
          } catch (sig) {
            if (sig instanceof Signal && sig.kind === 'continue') continue;
            if (sig instanceof Signal && sig.kind === 'break') break;
            throw sig;
          }
        }
        continue;
      }
      if (s.kind === 'if') {
        for (const br of s.branches) {
          if (br.cond === null || Boolean(evalExpr(br.cond, br.line))) {
            execBlock(br.body);
            break;
          }
        }
      }
    }
  };

  let runtimeError: { line: number; message: string } | undefined;
  try {
    execBlock(ast);
  } catch (err) {
    if (err instanceof ParseErr) {
      runtimeError = { line: err.line, message: err.message };
    } else if (err instanceof LimitErr) {
      runtimeError = { line: frames[frames.length - 1]?.line ?? 1, message: err.message };
    } else if (!(err instanceof Signal)) {
      runtimeError = { line: 1, message: 'Ocorreu um erro ao executar o código.' };
    }
  }

  return {
    frames,
    runtimeError,
    goalMet: checkGoalMet(scenario.goal, stats),
    finalStats: stats,
    finalTiles: tiles,
    finalDrone: drone,
    hitLimit,
  };
}
