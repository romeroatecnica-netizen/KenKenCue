import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Printer,
  Shuffle,
  Swords,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AdSlot } from './components/AdSlot';
import { AffiliateGear } from './components/AffiliateGear';
import { ChallengePanel } from './components/ChallengePanel';
import { Header } from './components/Header';
import { KenKenBoard } from './components/KenKenBoard';
import { KenKenCueSvg } from './components/KenKenCueSvg';
import { NumberPad } from './components/NumberPad';
import { SeoEditorial } from './components/SeoEditorial';
import { StatsAndBackup } from './components/StatsAndBackup';
import {
  CANONICAL_ORIGIN,
  detectInitialLang,
  syncHeadSeo,
  type LangCode,
} from './config/seo';
import { decodeChallengeHash, type ChallengePayload } from './engine/challenge';
import {
  cellKey,
  computeScore,
  createRandomSeed,
  evaluateBoard,
  formatDuration,
  generatePuzzle,
  getCatalogSeeds,
  getDailySeed,
  type CellCoord,
  type GridSize,
} from './engine/kenken';
import { playTone } from './engine/sound';
import {
  createDefaultStore,
  getLocalDayKey,
  getPreviousDayKey,
  loadStore,
  parseAndValidateBackup,
  saveStore,
  type KenKenCueStore,
} from './engine/storage';
import { interpolate, TRANSLATIONS } from './i18n';

interface HistoryEntry {
  board: number[][];
  notes: number[][][];
}

function createEmptyBoard(size: GridSize): number[][] {
  return Array.from({ length: size }, () => Array(size).fill(0));
}

function createEmptyNotes(size: GridSize): number[][][] {
  return Array.from({ length: size }, () =>
    Array.from({ length: size }, () => [] as number[]),
  );
}

function cloneBoard(board: number[][]): number[][] {
  return board.map((row) => [...row]);
}

function cloneNotes(notes: number[][][]): number[][][] {
  return notes.map((row) => row.map((cell) => [...cell]));
}

export default function App() {
  const initialHashChallenge = useMemo(
    () =>
      typeof window !== 'undefined' ? decodeChallengeHash(window.location.hash) : null,
    [],
  );

  const [store, setStore] = useState<KenKenCueStore>(() => loadStore());

  const [lang, setLang] = useState<LangCode>(() => {
    if (typeof window !== 'undefined') {
      const hasQueryLang = new URLSearchParams(window.location.search).has('lang');
      if (!hasQueryLang && initialHashChallenge?.lg) {
        return initialHashChallenge.lg;
      }
    }
    return detectInitialLang();
  });

  const [incomingChallenge, setIncomingChallenge] = useState<ChallengePayload | null>(
    initialHashChallenge,
  );

  const [size, setSize] = useState<GridSize>(() => {
    if (initialHashChallenge) return initialHashChallenge.sz;
    if (store.activeGame) return store.activeGame.size;
    return 4;
  });

  const [seed, setSeed] = useState<string>(() => {
    if (initialHashChallenge) return initialHashChallenge.sd;
    if (store.activeGame) return store.activeGame.seed;
    return getDailySeed(4);
  });

  const puzzle = useMemo(() => generatePuzzle(size, seed), [size, seed]);

  const [board, setBoard] = useState<number[][]>(() => {
    if (
      !initialHashChallenge &&
      store.activeGame &&
      store.activeGame.size === size &&
      store.activeGame.seed === seed &&
      store.activeGame.board.length === size
    ) {
      return cloneBoard(store.activeGame.board);
    }
    return createEmptyBoard(size);
  });

  const [notes, setNotes] = useState<number[][][]>(() => {
    if (
      !initialHashChallenge &&
      store.activeGame &&
      store.activeGame.size === size &&
      store.activeGame.seed === seed &&
      store.activeGame.notes.length === size
    ) {
      return cloneNotes(store.activeGame.notes);
    }
    return createEmptyNotes(size);
  });

  const [hintedCells, setHintedCells] = useState<Set<string>>(() => {
    if (
      !initialHashChallenge &&
      store.activeGame &&
      store.activeGame.size === size &&
      store.activeGame.seed === seed
    ) {
      return new Set(store.activeGame.hintedCells);
    }
    return new Set();
  });

  const [elapsedSec, setElapsedSec] = useState<number>(() => {
    if (
      !initialHashChallenge &&
      store.activeGame &&
      store.activeGame.size === size &&
      store.activeGame.seed === seed
    ) {
      return store.activeGame.elapsedSec;
    }
    return 0;
  });

  const [errors, setErrors] = useState<number>(() => {
    if (
      !initialHashChallenge &&
      store.activeGame &&
      store.activeGame.size === size &&
      store.activeGame.seed === seed
    ) {
      return store.activeGame.errors;
    }
    return 0;
  });

  const [hints, setHints] = useState<number>(() => {
    if (
      !initialHashChallenge &&
      store.activeGame &&
      store.activeGame.size === size &&
      store.activeGame.seed === seed
    ) {
      return store.activeGame.hints;
    }
    return 0;
  });

  const [selectedCell, setSelectedCell] = useState<CellCoord | null>({ r: 0, c: 0 });
  const [notesMode, setNotesMode] = useState<boolean>(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [checkedMistakes, setCheckedMistakes] = useState<Set<string>>(new Set());
  const [statusBanner, setStatusBanner] = useState<{
    tone: 'info' | 'warn' | 'ok';
    text: string;
  } | null>(null);
  const [rematchSeed, setRematchSeed] = useState<string>(() => createRandomSeed(size));

  const solvedRecordedRef = useRef<string | null>(
    !initialHashChallenge && store.activeGame?.completed
      ? `${store.activeGame.size}:${store.activeGame.seed}`
      : null,
  );

  const t = TRANSLATIONS[lang];
  const evaluation = useMemo(() => evaluateBoard(puzzle, board), [puzzle, board]);
  const isSolved = evaluation.isSolved;
  const liveScore = useMemo(
    () => computeScore(size, elapsedSec, errors, hints),
    [size, elapsedSec, errors, hints],
  );

  // Sync SEO tags, dir="rtl" for Arabic, and dynamic JSON-LD
  useEffect(() => {
    syncHeadSeo({
      lang,
      title: t.seo.title,
      description: t.seo.description,
      howToName: t.seo.howToName,
      howToSteps: t.seo.howToSteps,
      faqs: t.editorial.faqs,
    });
    try {
      localStorage.setItem('kenkencue_lang', lang);
    } catch {
      // Ignore storage restrictions
    }
  }, [lang, t]);

  const handleLanguageChange = useCallback((nextLang: LangCode) => {
    setLang(nextLang);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (nextLang === 'en') {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', nextLang);
      }
      window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
    }
  }, []);

  // Load puzzle cleanly when switching size or seed
  const startPuzzle = useCallback(
    (nextSize: GridSize, nextSeed: string, incoming: ChallengePayload | null = null) => {
      setSize(nextSize);
      setSeed(nextSeed);
      setBoard(createEmptyBoard(nextSize));
      setNotes(createEmptyNotes(nextSize));
      setHintedCells(new Set());
      setCheckedMistakes(new Set());
      setHistory([]);
      setElapsedSec(0);
      setErrors(0);
      setHints(0);
      setSelectedCell({ r: 0, c: 0 });
      setStatusBanner(null);
      setIncomingChallenge(incoming);
      setRematchSeed(createRandomSeed(nextSize));
      solvedRecordedRef.current = null;
    },
    [],
  );

  // Listen for URL #c= hash changes
  useEffect(() => {
    const onHashChange = () => {
      const decoded = decodeChallengeHash(window.location.hash);
      if (decoded) {
        startPuzzle(decoded.sz, decoded.sd, decoded);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [startPuzzle]);

  // Persist active board & store to localStorage
  useEffect(() => {
    const nextStore: KenKenCueStore = {
      ...store,
      preferredLang: lang,
      activeGame: {
        size,
        seed,
        board,
        notes,
        hintedCells: Array.from(hintedCells),
        elapsedSec,
        errors,
        hints,
        completed: isSolved,
      },
    };
    saveStore(nextStore);
  }, [store, lang, size, seed, board, notes, hintedCells, elapsedSec, errors, hints, isSolved]);

  // Live 1s timer while puzzle is active
  useEffect(() => {
    if (isSolved) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setElapsedSec((prev) => prev + 1);
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isSolved]);

  // Record completion, streaks, best marks, and duel result once per solve
  useEffect(() => {
    if (!isSolved) return;
    const solveSignature = `${size}:${seed}`;
    if (solvedRecordedRef.current === solveSignature) return;
    solvedRecordedRef.current = solveSignature;

    playTone('solve', store.soundEnabled);
    const nextRematch = createRandomSeed(size);
    setRematchSeed(nextRematch);

    setStore((prev) => {
      const today = getLocalDayKey();
      const yesterday = getPreviousDayKey(today);
      let nextStreak = prev.currentStreak;
      if (prev.lastSolvedDay === today) {
        nextStreak = Math.max(1, prev.currentStreak);
      } else if (prev.lastSolvedDay === yesterday) {
        nextStreak = prev.currentStreak + 1;
      } else {
        nextStreak = 1;
      }

      const prevBest = prev.bestBySize[size];
      const nextBest = {
        bestTimeSec: prevBest ? Math.min(prevBest.bestTimeSec, elapsedSec) : elapsedSec,
        bestScore: prevBest ? Math.max(prevBest.bestScore, liveScore) : liveScore,
        solvedCount: (prevBest?.solvedCount || 0) + 1,
      };

      const nextSolvedLog = [
        {
          id: `${Date.now()}-${seed}`,
          size,
          seed,
          timeSec: elapsedSec,
          errors,
          hints,
          score: liveScore,
          dateISO: new Date().toISOString(),
        },
        ...prev.solvedLog,
      ].slice(0, 60);

      let nextDuelHistory = prev.duelHistory;
      if (incomingChallenge && incomingChallenge.sd === seed && incomingChallenge.sz === size) {
        let outcome: 'win' | 'loss' | 'tie' = 'win';
        if (incomingChallenge.p !== null && incomingChallenge.t !== null) {
          if (liveScore > incomingChallenge.p) outcome = 'win';
          else if (liveScore < incomingChallenge.p) outcome = 'loss';
          else if (elapsedSec < incomingChallenge.t) outcome = 'win';
          else if (elapsedSec > incomingChallenge.t) outcome = 'loss';
          else outcome = 'tie';
        }
        nextDuelHistory = [
          {
            id: `${Date.now()}-${seed}`,
            size,
            seed,
            challengerName: incomingChallenge.nm || t.challenge.challengerCol,
            challengerTime: incomingChallenge.t,
            challengerErrors: incomingChallenge.e,
            challengerHints: incomingChallenge.h,
            challengerScore: incomingChallenge.p,
            myTime: elapsedSec,
            myErrors: errors,
            myHints: hints,
            myScore: liveScore,
            outcome,
            dateISO: new Date().toISOString(),
          },
          ...prev.duelHistory,
        ].slice(0, 60);
      }

      return {
        ...prev,
        totalSolved: prev.totalSolved + 1,
        currentStreak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        lastSolvedDay: today,
        bestBySize: {
          ...prev.bestBySize,
          [size]: nextBest,
        },
        solvedLog: nextSolvedLog,
        duelHistory: nextDuelHistory,
      };
    });
  }, [
    isSolved,
    size,
    seed,
    elapsedSec,
    errors,
    hints,
    liveScore,
    incomingChallenge,
    store.soundEnabled,
    t.challenge.challengerCol,
  ]);

  const handleDigitInput = useCallback(
    (digit: number) => {
      if (isSolved || !selectedCell || digit < 1 || digit > size) return;
      const { r, c } = selectedCell;
      const key = cellKey(r, c);

      setHistory((prev) => [...prev.slice(-39), { board: cloneBoard(board), notes: cloneNotes(notes) }]);
      setCheckedMistakes((prev) => {
        if (!prev.has(key)) return prev;
        const next = new Set(prev);
        next.delete(key);
        return next;
      });
      setStatusBanner(null);

      if (notesMode) {
        if (board[r][c] !== 0) return;
        setNotes((prev) => {
          const next = cloneNotes(prev);
          const list = next[r][c];
          if (list.includes(digit)) {
            next[r][c] = list.filter((n) => n !== digit);
          } else {
            next[r][c] = [...list, digit].sort((a, b) => a - b);
          }
          return next;
        });
        playTone('note', store.soundEnabled);
      } else {
        setBoard((prev) => {
          const next = cloneBoard(prev);
          next[r][c] = next[r][c] === digit ? 0 : digit;
          return next;
        });
        setNotes((prev) => {
          const next = cloneNotes(prev);
          next[r][c] = [];
          return next;
        });
        playTone('digit', store.soundEnabled);
      }
    },
    [isSolved, selectedCell, size, board, notes, notesMode, store.soundEnabled],
  );

  const handleErase = useCallback(() => {
    if (isSolved || !selectedCell) return;
    const { r, c } = selectedCell;
    if (board[r][c] === 0 && notes[r][c].length === 0) return;
    setHistory((prev) => [...prev.slice(-39), { board: cloneBoard(board), notes: cloneNotes(notes) }]);
    setBoard((prev) => {
      const next = cloneBoard(prev);
      next[r][c] = 0;
      return next;
    });
    setNotes((prev) => {
      const next = cloneNotes(prev);
      next[r][c] = [];
      return next;
    });
    setCheckedMistakes((prev) => {
      const next = new Set(prev);
      next.delete(cellKey(r, c));
      return next;
    });
    setStatusBanner(null);
  }, [isSolved, selectedCell, board, notes]);

  const handleUndo = useCallback(() => {
    if (isSolved || history.length === 0) return;
    const last = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setBoard(last.board);
    setNotes(last.notes);
    setCheckedMistakes(new Set());
    setStatusBanner(null);
  }, [isSolved, history]);

  const handleCheck = useCallback(() => {
    if (isSolved) return;
    const mistakes = new Set<string>();
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const v = board[r][c];
        if (v !== 0 && v !== puzzle.solution[r][c]) {
          mistakes.add(cellKey(r, c));
        }
      }
    }
    setCheckedMistakes(mistakes);
    if (mistakes.size > 0) {
      setErrors((prev) => prev + mistakes.size);
      setStatusBanner({
        tone: 'warn',
        text: interpolate(t.feedback.checkMistakesFound, { count: mistakes.size }),
      });
      playTone('error', store.soundEnabled);
    } else {
      setStatusBanner({ tone: 'ok', text: t.feedback.checkAllClear });
      playTone('digit', store.soundEnabled);
    }
  }, [isSolved, size, board, puzzle.solution, t, store.soundEnabled]);

  const handleHint = useCallback(() => {
    if (isSolved) return;

    // Prefer selected cell if empty/wrong; otherwise find first empty or wrong cell
    const targets: CellCoord[] = [];
    if (selectedCell && board[selectedCell.r][selectedCell.c] !== puzzle.solution[selectedCell.r][selectedCell.c]) {
      targets.push(selectedCell);
    } else {
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (board[r][c] !== puzzle.solution[r][c]) {
            targets.push({ r, c });
          }
        }
      }
    }

    if (targets.length === 0) return;
    const pick = targets[0];
    const key = cellKey(pick.r, pick.c);

    setHistory((prev) => [...prev.slice(-39), { board: cloneBoard(board), notes: cloneNotes(notes) }]);
    setBoard((prev) => {
      const next = cloneBoard(prev);
      next[pick.r][pick.c] = puzzle.solution[pick.r][pick.c];
      return next;
    });
    setNotes((prev) => {
      const next = cloneNotes(prev);
      next[pick.r][pick.c] = [];
      return next;
    });
    setHintedCells((prev) => {
      const next = new Set(prev);
      next.add(key);
      return next;
    });
    setCheckedMistakes((prev) => {
      const next = new Set(prev);
      next.delete(key);
      return next;
    });
    setHints((prev) => prev + 1);
    setSelectedCell(pick);
    setStatusBanner({ tone: 'info', text: t.feedback.hintUsed });
    playTone('hint', store.soundEnabled);
  }, [isSolved, selectedCell, board, notes, size, puzzle.solution, t.feedback.hintUsed, store.soundEnabled]);

  const handleResetBoard = useCallback(() => {
    startPuzzle(size, seed, incomingChallenge);
  }, [startPuzzle, size, seed, incomingChallenge]);

  // Keyboard navigation & shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const activeTag = (document.activeElement as HTMLElement | null)?.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') {
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        handleUndo();
        return;
      }

      if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        setNotesMode((prev) => !prev);
        return;
      }

      if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') {
        e.preventDefault();
        handleErase();
        return;
      }

      const num = Number(e.key);
      if (Number.isInteger(num) && num >= 1 && num <= size) {
        e.preventDefault();
        handleDigitInput(num);
        return;
      }

      if (!selectedCell) return;
      let { r, c } = selectedCell;
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        r = (r - 1 + size) % size;
        setSelectedCell({ r, c });
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        r = (r + 1) % size;
        setSelectedCell({ r, c });
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        c = (c - 1 + size) % size;
        setSelectedCell({ r, c });
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        c = (c + 1) % size;
        setSelectedCell({ r, c });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [size, selectedCell, handleDigitInput, handleErase, handleUndo]);

  const catalogSeeds = useMemo(() => getCatalogSeeds(size), [size]);

  const handleExportJson = () => {
    const payload = JSON.stringify(store, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kenkencue-backup-${getLocalDayKey()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (raw: string): boolean => {
    const parsed = parseAndValidateBackup(raw);
    if (!parsed) return false;
    setStore(parsed);
    return true;
  };

  const handleResetStats = () => {
    const fresh = createDefaultStore();
    fresh.preferredLang = lang;
    setStore(fresh);
  };

  const handlePrint = () => {
    window.print();
  };

  const hasLiveConflict =
    evaluation.rowColConflicts.size > 0 || evaluation.cageConflicts.size > 0;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      <Header lang={lang} onChangeLang={handleLanguageChange} t={t} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 space-y-8">
        {/* Print-Only Sheet Header */}
        <div className="hidden print-only border-b-2 border-black pb-3 mb-4">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-2xl font-bold">
              KenKenCue · {t.controls.sizeLabels[size]}
            </h2>
            <span className="text-sm tabular-nums">
              {t.controls.seedLabel}: {seed} · {getLocalDayKey()}
            </span>
          </div>
          <p className="text-xs mt-1">{t.stats.printSheetNote}</p>
        </div>

        {/* Hero Heading */}
        <section id="play" className="no-print space-y-2">
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] text-balance">
            {t.hero.h1}
          </h1>
          <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-[#475569]">
            {t.hero.subtitle}
          </p>
          <p className="text-xs font-medium text-[#64748B]">
            {t.hero.operationsSummary}
          </p>
        </section>

        {/* Incoming Challenge Banner */}
        {incomingChallenge && (
          <section
            aria-label={t.challenge.incomingTitle}
            className="no-print rounded-xl border border-[#FCD34D] bg-[#FFFBEB] px-4 py-3.5 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <Swords className="h-5 w-5 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-0.5">
                <div className="font-display text-sm font-bold text-[#0F172A]">
                  {t.challenge.incomingTitle}
                </div>
                <p className="text-xs text-[#475569]">
                  {interpolate(t.challenge.incomingDesc, {
                    size: incomingChallenge.sz,
                    seed: incomingChallenge.sd,
                    name: incomingChallenge.nm || t.challenge.challengerCol,
                  })}
                </p>
              </div>
            </div>
            <div className="text-xs font-semibold text-[#92400E] tabular-nums">
              {incomingChallenge.t !== null && incomingChallenge.p !== null
                ? `${incomingChallenge.t}s · ${incomingChallenge.e} err · ${incomingChallenge.h} hint · ${incomingChallenge.p} ${t.metrics.pointsUnit}`
                : t.challenge.openChallengeNote}
            </div>
          </section>
        )}

        {/* Puzzle Workspace Toolbar */}
        <section className="no-print rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 flex flex-wrap items-center justify-between gap-3">
          {/* Grid Size Segmented Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#F8FAFC] p-1 rounded-lg border border-[#E2E8F0]">
            {([4, 5, 6] as GridSize[]).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => startPuzzle(sz, getDailySeed(sz), null)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  size === sz
                    ? 'bg-[#1E40AF] text-white'
                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#FFFFFF]'
                }`}
              >
                {t.controls.sizeLabels[sz]}
              </button>
            ))}
          </div>

          {/* Seed & Utility Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => startPuzzle(size, getDailySeed(size), null)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC] whitespace-nowrap shrink-0"
            >
              <Calendar className="h-3.5 w-3.5 text-[#1E40AF]" aria-hidden="true" />
              <span>{t.controls.dailyButton}</span>
            </button>

            <button
              type="button"
              onClick={() => startPuzzle(size, createRandomSeed(size), null)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC] whitespace-nowrap shrink-0"
            >
              <Shuffle className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
              <span>{t.controls.newPuzzle}</span>
            </button>

            <label htmlFor="kenkencue-catalog-select" className="sr-only">
              {t.controls.catalogLabel}
            </label>
            <select
              id="kenkencue-catalog-select"
              value={catalogSeeds.includes(seed) ? seed : ''}
              onChange={(e) => {
                if (e.target.value) startPuzzle(size, e.target.value, null);
              }}
              className="min-h-[38px] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-medium text-[#0F172A] tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
            >
              <option value="">
                {t.controls.catalogLabel} ({seed})
              </option>
              {catalogSeeds.map((itemSeed) => (
                <option key={itemSeed} value={itemSeed}>
                  {itemSeed}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() =>
                setStore((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
              }
              aria-label={store.soundEnabled ? t.controls.soundOn : t.controls.soundOff}
              title={store.soundEnabled ? t.controls.soundOn : t.controls.soundOff}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-1.5 text-xs font-medium text-[#475569] hover:bg-[#F8FAFC] whitespace-nowrap shrink-0"
            >
              {store.soundEnabled ? (
                <Volume2 className="h-4 w-4 text-[#1E40AF]" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              aria-label={t.controls.print}
              title={t.controls.print}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-1.5 text-xs font-medium text-[#475569] hover:bg-[#F8FAFC] whitespace-nowrap shrink-0"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Main 2-Column Game Stage */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Live Metrics + Interactive Board + NumberPad */}
          <div className="lg:col-span-7 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 sm:p-6 space-y-4">
            {/* Live HUD Bar */}
            <div className="no-print grid grid-cols-5 gap-2 border-b border-[#E2E8F0] pb-3 text-center">
              <div>
                <div className="text-[11px] text-[#64748B] truncate">{t.metrics.time}</div>
                <div className="font-display text-sm sm:text-base font-bold text-[#0F172A] tabular-nums">
                  {formatDuration(elapsedSec)} ({elapsedSec}{t.metrics.secondsUnit})
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#64748B] truncate">{t.metrics.errors}</div>
                <div className="font-display text-sm sm:text-base font-bold text-[#0F172A] tabular-nums">
                  {errors}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#64748B] truncate">{t.metrics.hints}</div>
                <div className="font-display text-sm sm:text-base font-bold text-[#D97706] tabular-nums">
                  {hints}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#64748B] truncate">{t.metrics.cells}</div>
                <div className="font-display text-sm sm:text-base font-bold text-[#1E40AF] tabular-nums">
                  {evaluation.filledCount}/{evaluation.totalCells}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#64748B] truncate">{t.metrics.score}</div>
                <div className="font-display text-sm sm:text-base font-bold text-[#059669] tabular-nums">
                  {liveScore}
                </div>
              </div>
            </div>

            {/* Solved Victory Banner */}
            {isSolved && (
              <div
                role="status"
                className="no-print rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] p-3.5 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-display text-sm font-bold text-[#065F46]">
                      {t.feedback.solvedTitle}
                    </div>
                    <p className="text-xs text-[#047857]">{t.feedback.solvedSubtitle}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => startPuzzle(size, createRandomSeed(size), null)}
                  className="rounded-lg bg-[#059669] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#047857] whitespace-nowrap"
                >
                  {t.feedback.playNext}
                </button>
              </div>
            )}

            {/* Conflict or Action Status Feedback */}
            {!isSolved && (hasLiveConflict || statusBanner) && (
              <div
                role="status"
                className={`no-print rounded-lg border px-3 py-2 flex items-center gap-2 text-xs font-medium ${
                  hasLiveConflict || statusBanner?.tone === 'warn'
                    ? 'border-[#FECACA] bg-[#FEF2F2] text-[#DC2626]'
                    : statusBanner?.tone === 'ok'
                      ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#059669]'
                      : 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]'
                }`}
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {evaluation.rowColConflicts.size > 0
                    ? t.feedback.rowColConflict
                    : evaluation.cageConflicts.size > 0
                      ? t.feedback.cageConflict
                      : statusBanner?.text}
                </span>
              </div>
            )}

            {/* The KenKen / Calcudoku Grid */}
            <KenKenBoard
              puzzle={puzzle}
              board={board}
              notes={notes}
              selectedCell={selectedCell}
              hintedCells={hintedCells}
              checkedMistakes={checkedMistakes}
              evaluation={evaluation}
              isSolved={isSolved}
              onSelectCell={setSelectedCell}
            />

            {/* Keypad & Controls */}
            <NumberPad
              size={size}
              notesMode={notesMode}
              canUndo={history.length > 0}
              isSolved={isSolved}
              onDigit={handleDigitInput}
              onErase={handleErase}
              onToggleNotes={() => setNotesMode((prev) => !prev)}
              onUndo={handleUndo}
              onCheck={handleCheck}
              onHint={handleHint}
              onReset={handleResetBoard}
              t={t}
            />
          </div>

          {/* Right Column: KenKenCueSvg Schematic + WhatsApp Challenge Panel */}
          <div className="lg:col-span-5 space-y-5">
            <KenKenCueSvg
              puzzle={puzzle}
              evaluation={evaluation}
              elapsedSec={elapsedSec}
              errors={errors}
              hints={hints}
              liveScore={liveScore}
              incomingChallenge={incomingChallenge}
              t={t}
            />

            <ChallengePanel
              size={size}
              seed={seed}
              lang={lang}
              playerName={store.playerName}
              onChangePlayerName={(name) =>
                setStore((prev) => ({ ...prev, playerName: name }))
              }
              elapsedSec={elapsedSec}
              errors={errors}
              hints={hints}
              finalScore={liveScore}
              isSolved={isSolved}
              incomingChallenge={incomingChallenge}
              rematchSeed={rematchSeed}
              onPlayRematchSeed={(nextSeed) => startPuzzle(size, nextSeed, null)}
              t={t}
            />
          </div>
        </section>

        {/* Stats, Duel History & JSON Backup */}
        <StatsAndBackup
          store={store}
          onExportJson={handleExportJson}
          onImportJson={handleImportJson}
          onResetStats={handleResetStats}
          onPrint={handlePrint}
          t={t}
        />

        {/* Mid-Page Media.net Ad Slot */}
        <AdSlot placement="mid" t={t} />

        {/* Contextual Educational & Puzzle Gear Affiliate Block */}
        <AffiliateGear t={t} />

        {/* Editorial SEO Guide & FAQ */}
        <SeoEditorial t={t} />

        {/* Bottom Media.net Ad Slot */}
        <AdSlot placement="bottom" t={t} />
      </main>

      <footer className="no-print border-t border-[#E2E8F0] bg-[#FFFFFF] mt-8">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#64748B]">
          <span>{t.footer.tagline}</span>
          <span>
            {t.footer.canonicalLabel}:{' '}
            <a
              href={`${CANONICAL_ORIGIN}/`}
              className="font-medium text-[#1E40AF] hover:underline"
            >
              {CANONICAL_ORIGIN}
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
