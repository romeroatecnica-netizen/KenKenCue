export type GridSize = 4 | 5 | 6;
export type Op = '+' | '-' | '×' | '÷' | '';

export interface CellCoord {
  r: number;
  c: number;
}

export interface Cage {
  id: number;
  cells: CellCoord[];
  target: number;
  op: Op;
  anchor: CellCoord;
}

export interface PuzzleData {
  size: GridSize;
  seed: string;
  solution: number[][];
  cages: Cage[];
  cellToCage: number[][];
  opCounts: Record<'+' | '-' | '×' | '÷', number>;
}

export type CageStatus = 'empty' | 'partial' | 'valid' | 'conflict';

export interface BoardEvaluation {
  rowColConflicts: Set<string>;
  cageConflicts: Set<number>;
  cageStatuses: Record<number, CageStatus>;
  filledCount: number;
  totalCells: number;
  isSolved: boolean;
}

export const HINT_SCORE_COST = 120;
export const ERROR_SCORE_COST = 90;

export function cellKey(r: number, c: number): string {
  return `${r},${c}`;
}

function fnv1aHash(str: string): number {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function createRng(seedStr: string): () => number {
  let state = fnv1aHash(seedStr) || 1;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleInPlace<T>(arr: T[], rand: () => number): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function generateLatinSquare(size: GridSize, rand: () => number): number[][] {
  const rowOrder = shuffleInPlace(
    Array.from({ length: size }, (_, i) => i),
    rand,
  );
  const colOrder = shuffleInPlace(
    Array.from({ length: size }, (_, i) => i),
    rand,
  );
  const digits = shuffleInPlace(
    Array.from({ length: size }, (_, i) => i + 1),
    rand,
  );

  const grid: number[][] = Array.from({ length: size }, () => Array(size).fill(0));
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const baseVal = (rowOrder[r] + colOrder[c]) % size;
      grid[r][c] = digits[baseVal];
    }
  }

  if (rand() > 0.5) {
    const transposed: number[][] = Array.from({ length: size }, () => Array(size).fill(0));
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        transposed[r][c] = grid[c][r];
      }
    }
    return transposed;
  }

  return grid;
}

function getNeighbors(r: number, c: number, size: GridSize): CellCoord[] {
  const dirs: CellCoord[] = [];
  if (r > 0) dirs.push({ r: r - 1, c });
  if (r < size - 1) dirs.push({ r: r + 1, c });
  if (c > 0) dirs.push({ r, c: c - 1 });
  if (c < size - 1) dirs.push({ r, c: c + 1 });
  return dirs;
}

function partitionIntoCages(size: GridSize, rand: () => number): CellCoord[][] {
  const assigned: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));
  const cages: CellCoord[][] = [];
  let singletons = 0;
  const maxSingletons = size === 4 ? 1 : 2;

  const allCells: CellCoord[] = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      allCells.push({ r, c });
    }
  }
  shuffleInPlace(allCells, rand);

  for (const start of allCells) {
    if (assigned[start.r][start.c]) continue;

    // Choose target cage size based on grid size and randomness
    const roll = rand();
    let desiredSize = 2;
    if (size === 4) {
      if (roll < 0.08 && singletons < maxSingletons) desiredSize = 1;
      else if (roll < 0.65) desiredSize = 2;
      else desiredSize = 3;
    } else if (size === 5) {
      if (roll < 0.08 && singletons < maxSingletons) desiredSize = 1;
      else if (roll < 0.55) desiredSize = 2;
      else if (roll < 0.88) desiredSize = 3;
      else desiredSize = 4;
    } else {
      if (roll < 0.06 && singletons < maxSingletons) desiredSize = 1;
      else if (roll < 0.48) desiredSize = 2;
      else if (roll < 0.82) desiredSize = 3;
      else desiredSize = 4;
    }

    const current: CellCoord[] = [start];
    assigned[start.r][start.c] = true;

    while (current.length < desiredSize) {
      const frontier: CellCoord[] = [];
      const seen = new Set<string>();
      for (const cell of current) {
        for (const n of getNeighbors(cell.r, cell.c, size)) {
          const k = cellKey(n.r, n.c);
          if (!assigned[n.r][n.c] && !seen.has(k)) {
            seen.add(k);
            frontier.push(n);
          }
        }
      }
      if (frontier.length === 0) break;
      const next = frontier[Math.floor(rand() * frontier.length)];
      assigned[next.r][next.c] = true;
      current.push(next);
    }

    if (current.length === 1) {
      singletons++;
    }
    cages.push(current);
  }

  // Merge excessive singletons with an adjacent small cage (<= 3 cells) if needed
  if (singletons > maxSingletons) {
    for (let i = cages.length - 1; i >= 0 && singletons > maxSingletons; i--) {
      if (cages[i].length !== 1) continue;
      const lone = cages[i][0];
      const neighbors = getNeighbors(lone.r, lone.c, size);
      for (let j = 0; j < cages.length; j++) {
        if (i === j || cages[j].length >= 4) continue;
        const touches = cages[j].some((cell) =>
          neighbors.some((n) => n.r === cell.r && n.c === cell.c),
        );
        if (touches) {
          cages[j].push(lone);
          cages.splice(i, 1);
          singletons--;
          break;
        }
      }
    }
  }

  return cages;
}

function buildCagesFromGroups(
  groups: CellCoord[][],
  solution: number[][],
  rand: () => number,
): Cage[] {
  const opCounts: Record<'+' | '-' | '×' | '÷', number> = {
    '+': 0,
    '-': 0,
    '×': 0,
    '÷': 0,
  };

  // Sort groups top-left to bottom-right for clean deterministic IDs
  const sortedGroups = groups.map((cells) =>
    [...cells].sort((a, b) => (a.r !== b.r ? a.r - b.r : a.c - b.c)),
  );
  sortedGroups.sort((a, b) =>
    a[0].r !== b[0].r ? a[0].r - b[0].r : a[0].c - b[0].c,
  );

  return sortedGroups.map((cells, id) => {
    const anchor = cells[0];
    const vals = cells.map((cell) => solution[cell.r][cell.c]);

    if (cells.length === 1) {
      return { id, cells, target: vals[0], op: '', anchor };
    }

    if (cells.length === 2) {
      const [a, b] = vals;
      const max = Math.max(a, b);
      const min = Math.min(a, b);
      const canDiv = max % min === 0;

      // Prioritize missing operations so all 4 basic ops (+, -, ×, ÷) appear naturally
      const candidates: Array<{ op: '+' | '-' | '×' | '÷'; target: number; weight: number }> = [
        { op: '-', target: max - min, weight: opCounts['-'] === 0 ? 5 : 2.2 },
        { op: '+', target: a + b, weight: opCounts['+'] === 0 ? 4 : 1.5 },
        { op: '×', target: a * b, weight: opCounts['×'] === 0 ? 4 : 1.8 },
      ];
      if (canDiv) {
        candidates.push({
          op: '÷',
          target: max / min,
          weight: opCounts['÷'] === 0 ? 8 : 2.8,
        });
      }

      const totalWeight = candidates.reduce((acc, c) => acc + c.weight, 0);
      let pick = rand() * totalWeight;
      let chosen = candidates[0];
      for (const item of candidates) {
        pick -= item.weight;
        if (pick <= 0) {
          chosen = item;
          break;
        }
      }
      opCounts[chosen.op]++;
      return { id, cells, target: chosen.target, op: chosen.op, anchor };
    }

    // 3+ cells: '+' or '×'
    const sum = vals.reduce((acc, v) => acc + v, 0);
    const prod = vals.reduce((acc, v) => acc * v, 1);

    const preferMul =
      prod <= 216 &&
      (opCounts['×'] === 0 || (opCounts['×'] < opCounts['+'] && rand() < 0.55) || rand() < 0.42);
    const op: '+' | '×' = preferMul ? '×' : '+';
    const target = op === '×' ? prod : sum;
    opCounts[op]++;

    return { id, cells, target, op, anchor };
  });
}

function isCageConsistentPartial(
  cage: Cage,
  board: number[][],
  size: GridSize,
): boolean {
  const vals: number[] = [];
  let emptyCount = 0;

  for (const cell of cage.cells) {
    const v = board[cell.r][cell.c];
    if (v === 0) emptyCount++;
    else vals.push(v);
  }

  if (vals.length === 0) return true;

  if (cage.op === '') {
    return vals[0] === cage.target;
  }

  if (cage.op === '+') {
    const currentSum = vals.reduce((a, b) => a + b, 0);
    if (emptyCount === 0) return currentSum === cage.target;
    return currentSum + emptyCount * 1 <= cage.target && currentSum + emptyCount * size >= cage.target;
  }

  if (cage.op === '×') {
    const currentProd = vals.reduce((a, b) => a * b, 1);
    if (cage.target % currentProd !== 0) return false;
    if (emptyCount === 0) return currentProd === cage.target;
    const rem = cage.target / currentProd;
    return rem <= Math.pow(size, emptyCount);
  }

  if (cage.op === '-') {
    if (emptyCount === 0) {
      return Math.abs(vals[0] - vals[1]) === cage.target;
    }
    const v = vals[0];
    return v + cage.target <= size || v - cage.target >= 1;
  }

  if (cage.op === '÷') {
    if (emptyCount === 0) {
      const mx = Math.max(vals[0], vals[1]);
      const mn = Math.min(vals[0], vals[1]);
      return mx % mn === 0 && mx / mn === cage.target;
    }
    const v = vals[0];
    return v * cage.target <= size || (v % cage.target === 0 && v / cage.target >= 1);
  }

  return true;
}

function countSolutions(
  size: GridSize,
  cages: Cage[],
  cellToCage: number[][],
  maxSolutions = 2,
  maxSteps = 14000,
): { count: number; steps: number } {
  const board: number[][] = Array.from({ length: size }, () => Array(size).fill(0));
  const rowMask: number[] = Array(size).fill(0);
  const colMask: number[] = Array(size).fill(0);
  const allDigitsMask = (1 << size) - 1;

  // Pre-place single-cell cages
  for (const cage of cages) {
    if (cage.cells.length === 1) {
      const { r, c } = cage.cells[0];
      const bit = 1 << (cage.target - 1);
      if ((rowMask[r] & bit) || (colMask[c] & bit)) return { count: 0, steps: 0 };
      board[r][c] = cage.target;
      rowMask[r] |= bit;
      colMask[c] |= bit;
    }
  }

  let solutions = 0;
  let steps = 0;

  function backtrack(): void {
    if (solutions >= maxSolutions || steps >= maxSteps) return;
    steps++;

    // MRV: find unassigned cell with fewest valid candidates
    let bestR = -1;
    let bestC = -1;
    let bestCandidates: number[] = [];
    let bestCount = size + 1;

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (board[r][c] !== 0) continue;
        const used = rowMask[r] | colMask[c];
        const availMask = allDigitsMask & ~used;
        if (availMask === 0) return;

        const cage = cages[cellToCage[r][c]];
        const validDigits: number[] = [];
        for (let d = 1; d <= size; d++) {
          if ((availMask & (1 << (d - 1))) === 0) continue;
          board[r][c] = d;
          if (isCageConsistentPartial(cage, board, size)) {
            validDigits.push(d);
          }
          board[r][c] = 0;
        }

        if (validDigits.length === 0) return;
        if (validDigits.length < bestCount) {
          bestCount = validDigits.length;
          bestR = r;
          bestC = c;
          bestCandidates = validDigits;
          if (bestCount === 1) break;
        }
      }
      if (bestCount === 1) break;
    }

    if (bestR === -1) {
      solutions++;
      return;
    }

    for (const d of bestCandidates) {
      const bit = 1 << (d - 1);
      board[bestR][bestC] = d;
      rowMask[bestR] |= bit;
      colMask[bestC] |= bit;

      backtrack();

      board[bestR][bestC] = 0;
      rowMask[bestR] &= ~bit;
      colMask[bestC] &= ~bit;

      if (solutions >= maxSolutions || steps >= maxSteps) return;
    }
  }

  backtrack();
  return { count: solutions, steps };
}

function buildCellToCage(size: GridSize, cages: Cage[]): number[][] {
  const map: number[][] = Array.from({ length: size }, () => Array(size).fill(-1));
  for (const cage of cages) {
    for (const cell of cage.cells) {
      map[cell.r][cell.c] = cage.id;
    }
  }
  return map;
}

function computeOpCounts(cages: Cage[]): Record<'+' | '-' | '×' | '÷', number> {
  const counts: Record<'+' | '-' | '×' | '÷', number> = {
    '+': 0,
    '-': 0,
    '×': 0,
    '÷': 0,
  };
  for (const cage of cages) {
    if (cage.op !== '') counts[cage.op]++;
  }
  return counts;
}

export function generatePuzzle(size: GridSize, seed: string): PuzzleData {
  const cleanSeed = seed.trim() || `K${size}-DEFAULT`;
  let fallback: PuzzleData | null = null;
  let bestUnique: PuzzleData | null = null;

  for (let attempt = 0; attempt < 40; attempt++) {
    const rand = createRng(`${cleanSeed}#${size}#${attempt}`);
    const solution = generateLatinSquare(size, rand);
    const groups = partitionIntoCages(size, rand);
    const cages = buildCagesFromGroups(groups, solution, rand);
    const cellToCage = buildCellToCage(size, cages);
    const opCounts = computeOpCounts(cages);

    const candidate: PuzzleData = {
      size,
      seed: cleanSeed,
      solution,
      cages,
      cellToCage,
      opCounts,
    };

    if (!fallback) fallback = candidate;

    const { count } = countSolutions(size, cages, cellToCage, 2, 12000);
    const hasAllFourOps =
      opCounts['+'] > 0 && opCounts['-'] > 0 && opCounts['×'] > 0 && opCounts['÷'] > 0;

    if (count === 1) {
      if (hasAllFourOps) {
        return candidate;
      }
      if (!bestUnique) bestUnique = candidate;
    }
  }

  return bestUnique || fallback!;
}

export function evaluateBoard(puzzle: PuzzleData, board: number[][]): BoardEvaluation {
  const { size, cages } = puzzle;
  const rowColConflicts = new Set<string>();
  const cageConflicts = new Set<number>();
  const cageStatuses: Record<number, CageStatus> = {};

  let filledCount = 0;

  // Check rows for duplicates
  for (let r = 0; r < size; r++) {
    const seen = new Map<number, number[]>();
    for (let c = 0; c < size; c++) {
      const v = board[r]?.[c] || 0;
      if (v > 0) {
        filledCount++;
        const cols = seen.get(v) || [];
        cols.push(c);
        seen.set(v, cols);
      }
    }
    for (const cols of seen.values()) {
      if (cols.length > 1) {
        for (const c of cols) rowColConflicts.add(cellKey(r, c));
      }
    }
  }

  // Check columns for duplicates
  for (let c = 0; c < size; c++) {
    const seen = new Map<number, number[]>();
    for (let r = 0; r < size; r++) {
      const v = board[r]?.[c] || 0;
      if (v > 0) {
        const rows = seen.get(v) || [];
        rows.push(r);
        seen.set(v, rows);
      }
    }
    for (const rows of seen.values()) {
      if (rows.length > 1) {
        for (const r of rows) rowColConflicts.add(cellKey(r, c));
      }
    }
  }

  // Check each cage
  let allCagesValid = true;
  for (const cage of cages) {
    let filledInCage = 0;
    for (const cell of cage.cells) {
      if ((board[cell.r]?.[cell.c] || 0) > 0) filledInCage++;
    }

    if (filledInCage === 0) {
      cageStatuses[cage.id] = 'empty';
      allCagesValid = false;
    } else if (filledInCage < cage.cells.length) {
      const consistent = isCageConsistentPartial(cage, board, size);
      if (consistent) {
        cageStatuses[cage.id] = 'partial';
      } else {
        cageStatuses[cage.id] = 'conflict';
        cageConflicts.add(cage.id);
      }
      allCagesValid = false;
    } else {
      const valid = isCageConsistentPartial(cage, board, size);
      if (valid) {
        cageStatuses[cage.id] = 'valid';
      } else {
        cageStatuses[cage.id] = 'conflict';
        cageConflicts.add(cage.id);
        allCagesValid = false;
      }
    }
  }

  const totalCells = size * size;
  const isSolved =
    filledCount === totalCells &&
    rowColConflicts.size === 0 &&
    cageConflicts.size === 0 &&
    allCagesValid;

  return {
    rowColConflicts,
    cageConflicts,
    cageStatuses,
    filledCount,
    totalCells,
    isSolved,
  };
}

export function computeScore(
  size: GridSize,
  elapsedSec: number,
  errors: number,
  hints: number,
): number {
  const base = size === 4 ? 1000 : size === 5 ? 1600 : 2400;
  const timeRate = size === 4 ? 3 : size === 5 ? 2.5 : 2;
  const raw = Math.round(
    base - elapsedSec * timeRate - errors * ERROR_SCORE_COST - hints * HINT_SCORE_COST,
  );
  return Math.max(100, raw);
}

export function getCatalogSeeds(size: GridSize): string[] {
  const prefix = `K${size}`;
  return Array.from({ length: 12 }, (_, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    return `${prefix}-${num}`;
  });
}

export function getDailySeed(size: GridSize): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `DAILY-${y}${m}${d}-${size}X${size}`;
}

export function createRandomSeed(size: GridSize): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let token = '';
  for (let i = 0; i < 5; i++) {
    token += chars[Math.floor(Math.random() * chars.length)];
  }
  return `K${size}-${token}`;
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
