import { AMAZON_ES_SEARCH_PATHS, buildAmazonEsAffiliateUrl } from '../config/affiliate';
import type { TranslationBundle } from './types';

export const en: TranslationBundle = {
  seo: {
    title: 'KenKenCue — KenKen / Calcudoku Math Logic Puzzle & WhatsApp Challenge',
    description:
      'Play free 4x4, 5x5, and 6x6 KenKen / Calcudoku math logic puzzles online with +, -, ×, ÷ cages, Notes, Hints, and shareable WhatsApp duel challenges.',
    howToName: 'How to Play KenKen / Calcudoku and Send a WhatsApp Challenge',
    howToSteps: [
      {
        name: 'Choose a grid size',
        text: 'Select 4x4 Classroom (Easy), 5x5 Standard (Medium), or 6x6 Challenge (Hard) or open a friend’s challenge link.',
      },
      {
        name: 'Fill rows and columns without repeats',
        text: 'Enter digits 1 to N so every row and column contains each digit exactly once.',
      },
      {
        name: 'Satisfy every arithmetic cage',
        text: 'Use addition (+), subtraction (-), multiplication (×), and division (÷) so the digits inside each bold cage reach the target.',
      },
      {
        name: 'Challenge friends on WhatsApp',
        text: 'Copy your #c= challenge link or tap Challenge on WhatsApp so friends solve the exact same puzzle and compare times.',
      },
    ],
  },
  nav: {
    play: 'Play Puzzle',
    howToPlay: 'How to Play',
    stats: 'Stats & Backup',
    faq: 'FAQ',
    languageLabel: 'Language',
  },
  hero: {
    h1: 'KenKen & Calcudoku Math Logic Grid + WhatsApp Challenge',
    subtitle:
      'Sharpen arithmetic and deductive reasoning across 4×4, 5×5, and 6×6 grids using all four operations (+, −, ×, ÷), then send the exact puzzle link on WhatsApp to race times.',
    operationsSummary: '4 Operations (+, −, ×, ÷) · Notes & Hints · Zero-Backend URL Duels',
  },
  controls: {
    sizeLabels: {
      4: '4×4 Classroom / Easy',
      5: '5×5 Standard / Medium',
      6: '6×6 Challenge / Hard',
    },
    sizeShort: {
      4: '4×4 Easy',
      5: '5×5 Medium',
      6: '6×6 Hard',
    },
    dailyButton: 'Daily Puzzle',
    newPuzzle: 'New Seed',
    catalogLabel: 'Catalog',
    seedLabel: 'Seed',
    notesOn: 'Notes: On',
    notesOff: 'Notes: Off',
    erase: 'Erase',
    undo: 'Undo',
    check: 'Check',
    hint: 'Hint',
    hintCost: '-120 pts',
    reset: 'Clear Board',
    soundOn: 'Sound On',
    soundOff: 'Muted',
    print: 'Print Sheet',
  },
  metrics: {
    time: 'Time',
    secondsUnit: 's',
    errors: 'Checks / Errors',
    hints: 'Hints',
    cells: 'Cells',
    score: 'Score',
    pointsUnit: 'pts',
  },
  feedback: {
    rowColConflict: 'Duplicate digit in row or column',
    cageConflict: 'Cage arithmetic does not match target',
    checkAllClear: 'All filled cells match the verified solution.',
    checkMistakesFound: '{count} incorrect cell(s) highlighted (-90 pts penalty).',
    hintUsed: 'Hint revealed (-120 pts).',
    solvedTitle: 'Puzzle Solved!',
    solvedSubtitle: 'Every row, column, and arithmetic cage is verified.',
    playNext: 'Next Puzzle',
  },
  svg: {
    diagramTitle: 'KenKenCueSvg — Live Cage & Duel Schematic',
    cageMapTitle: 'Cage Verification Map',
    duelTitle: 'Duel Comparison',
    valid: 'Solved',
    partial: 'In Progress',
    conflict: 'Conflict',
    empty: 'Empty',
    you: 'You',
    challenger: 'Challenger',
    opsLabel: 'Cage Operations',
  },
  challenge: {
    sectionTitle: 'WhatsApp & Link Challenge',
    playerNameLabel: 'Your Name / Initials (Optional)',
    playerNamePlaceholder: 'e.g. Alex or Class 6B',
    incomingTitle: 'Incoming Challenge Received',
    incomingDesc: 'Solve this exact {size}×{size} puzzle ({seed}) to compare your result against {name}.',
    openChallengeNote: 'Open challenge link loaded — set the benchmark time!',
    benchmarkAttached: 'Your benchmark ({time}s · {errors} errors · {hints} hints · {score} pts) is encoded in the link.',
    solveFirstNote: 'Sharing now sends an open challenge. Solve first to lock your time and score into the link.',
    whatsappBtn: 'Challenge on WhatsApp',
    copyLinkBtn: 'Copy Challenge Link',
    copied: 'Link Copied',
    rematchWhatsappBtn: 'Send Rematch on WhatsApp',
    rematchCopyBtn: 'Copy Rematch Link',
    winLabel: 'VICTORY — You beat the challenger!',
    lossLabel: 'CHALLENGER WON — Send a rematch!',
    tieLabel: 'EXACT TIE — Dead heat!',
    duelComparisonTitle: 'Head-to-Head Result',
    metricCol: 'Metric',
    youCol: 'You',
    challengerCol: 'Challenger',
    whatsappShareSolved:
      'KenKenCue {size}×{size} Challenge ({seed}): I solved it in {time}s with {errors} errors, {hints} hints ({score} pts). Can you beat my time? {url}',
    whatsappShareOpen:
      'Try this {size}×{size} KenKen / Calcudoku math puzzle ({seed}) on KenKenCue! Same grid for both of us: {url}',
    whatsappRematch:
      'KenKenCue Rematch! Fresh {size}×{size} grid ({seed}). Beat my {time}s ({score} pts): {url}',
  },
  stats: {
    title: 'Progress, Duel History & JSON Backup',
    totalSolved: 'Solved Puzzles',
    currentStreak: 'Current Streak',
    bestStreak: 'Best Streak',
    duelRecord: 'Duel Record (W-L-T)',
    bestMarksTitle: 'Best Marks by Grid Size',
    bestTime: 'Best Time',
    bestScore: 'Top Score',
    noRecordYet: 'No solve yet',
    recentDuelsTitle: 'Recent Duel Results',
    noDuelsYet: 'Complete an incoming #c= challenge link to record your first head-to-head duel.',
    exportJson: 'Export JSON',
    importJson: 'Import JSON',
    importSuccess: 'Backup imported and merged cleanly.',
    importError: 'Invalid JSON backup file.',
    clearConfirmBtn: 'Reset Stats',
    printSheetNote: 'Printed from KenKenCue (kenkencue.bastelar.com) — Deterministic Latin-Square Arithmetic Puzzle',
  },
  ads: {
    sponsoredLabel: 'Advertisement',
    slotMidTitle: 'Media.net Responsive Display Slot (Mid-Page)',
    slotBottomTitle: 'Media.net Responsive Display Slot (Footer)',
  },
  affiliate: {
    title: 'Recommended Math Puzzles, Classroom Kits & Desk Tools',
    subtitle: 'Curated analog workbooks, timers, and writing instruments for focused offline practice.',
    disclosure: 'Amazon.es Affiliate Links (sponsored · nofollow)',
    legalDisclosure:
      'Affiliate disclosure: As an Amazon Associate (amazon.es, ID bastelar-21), KenKenCue earns from qualifying purchases at no extra cost to you.',
    contextualNote: 'Prefer solving on paper in class or offline?',
    contextualCta: 'Browse KenKen & Calcudoku books on Amazon.es',
    items: [
      {
        title: 'KenKen & Calcudoku Logic Puzzle Workbooks',
        category: 'Books & Print',
        description: 'Graded 4×4 to 9×9 paperback collections for daily adult brain training and math clubs.',
        ctaLabel: 'View on Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.books),
      },
      {
        title: 'Classroom Number Logic Board Games',
        category: 'Education',
        description: 'Tactile arithmetic tiles and dry-erase logic sets built for elementary and middle-school math.',
        ctaLabel: 'View on Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.classroom),
      },
      {
        title: 'Precision Mechanical Pencils (0.5mm)',
        category: 'Stationery',
        description: 'Balanced metal-grip drafting pencils with fine erasers for clean candidate notes on paper.',
        ctaLabel: 'View on Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.pencils),
      },
      {
        title: 'Silent Desktop Puzzle & Study Timer',
        category: 'Timing',
        description: 'High-contrast LCD countdown and count-up clock for timed Calcudoku sprints and classrooms.',
        ctaLabel: 'View on Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.timer),
      },
    ],
  },
  editorial: {
    howToTitle: 'How to Play KenKen / Calcudoku Online',
    howToIntro:
      'KenKen (also known as Calcudoku or Mathdoku) blends Sudoku-style row and column uniqueness with real mental arithmetic across all four basic operations: addition (+), subtraction (−), multiplication (×), and division (÷).',
    rules: [
      {
        title: '1. Latin Square Rule (1 to N)',
        body: 'In a 4×4 puzzle, every row and every column must contain the digits 1, 2, 3, and 4 once. In 5×5 use 1–5, and in 6×6 use 1–6. Never repeat a digit in the same row or column.',
      },
      {
        title: '2. Bold Cages & Target Operations',
        body: 'Each heavily outlined group of cells (a cage) displays a target number and an operator in the corner. Single-cell cages simply equal their printed number.',
      },
      {
        title: '3. Order-Independent Subtraction & Division',
        body: 'In 2-cell cages marked − or ÷, order does not matter: 2÷ can be (1, 2), (2, 4), or (3, 6) because 6 ÷ 3 = 2. Always start with singletons and restrictive ÷ or × cages.',
      },
    ],
    strategiesTitle: 'Practical Solving Strategies (Factorization, Notes & Parity)',
    strategies: [
      {
        title: 'Factorize Multiplication Cages Early',
        body: 'In a 6×6 grid, a 2-cell 20× cage can only be {4, 5}. A 3-cell 6× cage in a straight line must be {1, 2, 3}. Factoring immediately locks digits out of the rest of that row or column.',
      },
      {
        title: 'Use Candidate Notes Like a Pro',
        body: 'Toggle Notes mode (or press N) to jot small candidate digits inside uncertain cells. When two cells in the same row share the exact pair {2, 5}, no other cell in that row can contain 2 or 5.',
      },
      {
        title: 'Row & Column Sum Elimination',
        body: 'Every row in 4×4 sums to 10, in 5×5 sums to 15, and in 6×6 sums to 21. Adding up full cages inside a row quickly reveals the exact value of any remaining single protruding cell.',
      },
    ],
    educationTitle: 'Why Teachers & Adults Use KenKen / Calcudoku Daily',
    educationBody:
      'Unlike rote arithmetic drills, Calcudoku turns addition, subtraction, multiplication, and division into purposeful deduction. Students build number sense, factor fluency, and error-checking habits on 4×4 Classroom boards, while adults exercise working memory and mental agility on 5×5 and 6×6 grids—or print crisp worksheets directly from the browser.',
    whatsappGuideTitle: 'Zero-Backend WhatsApp & Link Challenges',
    whatsappGuideBody:
      'Every puzzle in KenKenCue is generated deterministically from a compact seed. When you click Challenge on WhatsApp or Copy Challenge Link, your puzzle size, seed, language, solve time in seconds, error count, hints used, and final score are encoded directly into the #c= URL fragment. Your friend or student opens the exact same board without creating an account, solves it, compares head-to-head metrics, and sends a fresh rematch with one tap.',
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      {
        q: 'What is the difference between KenKen and Calcudoku?',
        a: 'They share the same core logic rules: fill an N×N Latin square with digits 1–N while matching arithmetic cage targets using +, −, ×, and ÷. Calcudoku is the widely used generic name for this puzzle family.',
      },
      {
        q: 'Do WhatsApp challenges require accounts or a server?',
        a: 'No. Everything is encoded inside the #c= URL hash. The recipient’s browser deterministically rebuilds the exact same puzzle locally and compares their time, errors, hints, and points against yours.',
      },
      {
        q: 'How are scores and hint penalties calculated?',
        a: 'Each board starts with a size-based score (1,000 pts for 4×4, 1,600 pts for 5×5, 2,400 pts for 6×6), deducts a steady per-second time factor, subtracts 90 pts per Check mistake, and deducts 120 pts per Hint.',
      },
      {
        q: 'Can digits repeat inside an L-shaped cage?',
        a: 'Yes, if the cells are not in the same row or column. Digits can never repeat in the same row or column, which means straight-line cages never contain duplicate digits, whereas bent 3- or 4-cell cages can.',
      },
      {
        q: 'Can I print puzzles for classroom use and back up my progress?',
        a: 'Yes. Tap Print Sheet for an ink-friendly worksheet without ads or menus, and use Export JSON / Import JSON to save or restore your solved puzzles, streaks, and duel history across devices.',
      },
    ],
    transparentNotice:
      '100% client-side KenKen / Calcudoku math logic puzzle game with shareable WhatsApp challenges. Challenges are encoded in the URL without a backend, and all completed puzzles, streaks, and notes run locally in your browser without AI API calls.',
  },
  footer: {
    tagline: 'KenKenCue — Deterministic 4×4, 5×5 & 6×6 KenKen / Calcudoku Puzzles & URL Duels',
    canonicalLabel: 'Canonical',
  },
};
