import type { GridSize } from './kenken';
import type { LangCode } from '../config/seo';

export const STORAGE_KEY = 'kenkencue_state_v1';

export interface SolvedRecord {
  id: string;
  size: GridSize;
  seed: string;
  timeSec: number;
  errors: number;
  hints: number;
  score: number;
  dateISO: string;
}

export interface DuelRecord {
  id: string;
  size: GridSize;
  seed: string;
  challengerName: string;
  challengerTime: number | null;
  challengerErrors: number;
  challengerHints: number;
  challengerScore: number | null;
  myTime: number;
  myErrors: number;
  myHints: number;
  myScore: number;
  outcome: 'win' | 'loss' | 'tie';
  dateISO: string;
}

export interface BestMark {
  bestTimeSec: number;
  bestScore: number;
  solvedCount: number;
}

export interface ActiveGameSnapshot {
  size: GridSize;
  seed: string;
  board: number[][];
  notes: number[][][];
  hintedCells: string[];
  elapsedSec: number;
  errors: number;
  hints: number;
  completed: boolean;
}

export interface KenKenCueStore {
  version: 1;
  playerName: string;
  soundEnabled: boolean;
  preferredLang?: LangCode;
  totalSolved: number;
  currentStreak: number;
  bestStreak: number;
  lastSolvedDay: string | null;
  bestBySize: Record<GridSize, BestMark | null>;
  solvedLog: SolvedRecord[];
  duelHistory: DuelRecord[];
  activeGame: ActiveGameSnapshot | null;
}

export function createDefaultStore(): KenKenCueStore {
  return {
    version: 1,
    playerName: '',
    soundEnabled: true,
    totalSolved: 0,
    currentStreak: 0,
    bestStreak: 0,
    lastSolvedDay: null,
    bestBySize: { 4: null, 5: null, 6: null },
    solvedLog: [],
    duelHistory: [],
    activeGame: null,
  };
}

export function loadStore(): KenKenCueStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultStore();
    const parsed = JSON.parse(raw) as Partial<KenKenCueStore>;
    if (!parsed || parsed.version !== 1) return createDefaultStore();
    return {
      ...createDefaultStore(),
      ...parsed,
      bestBySize: {
        4: parsed.bestBySize?.[4] ?? null,
        5: parsed.bestBySize?.[5] ?? null,
        6: parsed.bestBySize?.[6] ?? null,
      },
      solvedLog: Array.isArray(parsed.solvedLog) ? parsed.solvedLog.slice(0, 60) : [],
      duelHistory: Array.isArray(parsed.duelHistory) ? parsed.duelHistory.slice(0, 60) : [],
    };
  } catch {
    return createDefaultStore();
  }
}

export function saveStore(store: KenKenCueStore): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function getLocalDayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getPreviousDayKey(dayKey: string): string {
  const [y, m, d] = dayKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  return getLocalDayKey(dt);
}

export function parseAndValidateBackup(rawText: string): KenKenCueStore | null {
  try {
    const parsed = JSON.parse(rawText) as Partial<KenKenCueStore>;
    if (!parsed || parsed.version !== 1 || typeof parsed.totalSolved !== 'number') {
      return null;
    }
    const base = createDefaultStore();
    return {
      ...base,
      playerName: typeof parsed.playerName === 'string' ? parsed.playerName.slice(0, 24) : '',
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      preferredLang: parsed.preferredLang,
      totalSolved: Math.max(0, Math.round(parsed.totalSolved)),
      currentStreak: Math.max(0, Math.round(parsed.currentStreak || 0)),
      bestStreak: Math.max(0, Math.round(parsed.bestStreak || 0)),
      lastSolvedDay: typeof parsed.lastSolvedDay === 'string' ? parsed.lastSolvedDay : null,
      bestBySize: {
        4: parsed.bestBySize?.[4] ?? null,
        5: parsed.bestBySize?.[5] ?? null,
        6: parsed.bestBySize?.[6] ?? null,
      },
      solvedLog: Array.isArray(parsed.solvedLog) ? parsed.solvedLog.slice(0, 60) : [],
      duelHistory: Array.isArray(parsed.duelHistory) ? parsed.duelHistory.slice(0, 60) : [],
      activeGame: parsed.activeGame ?? null,
    };
  } catch {
    return null;
  }
}
