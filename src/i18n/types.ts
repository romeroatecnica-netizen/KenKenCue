import type { GridSize } from '../engine/kenken';

export interface GearItem {
  title: string;
  category: string;
  description: string;
  ctaLabel: string;
  href: string;
}

export interface TranslationBundle {
  seo: {
    title: string;
    description: string;
    howToName: string;
    howToSteps: Array<{ name: string; text: string }>;
  };
  nav: {
    play: string;
    howToPlay: string;
    stats: string;
    faq: string;
    languageLabel: string;
  };
  hero: {
    h1: string;
    subtitle: string;
    operationsSummary: string;
  };
  controls: {
    sizeLabels: Record<GridSize, string>;
    sizeShort: Record<GridSize, string>;
    dailyButton: string;
    newPuzzle: string;
    catalogLabel: string;
    seedLabel: string;
    notesOn: string;
    notesOff: string;
    erase: string;
    undo: string;
    check: string;
    hint: string;
    hintCost: string;
    reset: string;
    soundOn: string;
    soundOff: string;
    print: string;
  };
  metrics: {
    time: string;
    secondsUnit: string;
    errors: string;
    hints: string;
    cells: string;
    score: string;
    pointsUnit: string;
  };
  feedback: {
    rowColConflict: string;
    cageConflict: string;
    checkAllClear: string;
    checkMistakesFound: string;
    hintUsed: string;
    solvedTitle: string;
    solvedSubtitle: string;
    playNext: string;
  };
  svg: {
    diagramTitle: string;
    cageMapTitle: string;
    duelTitle: string;
    valid: string;
    partial: string;
    conflict: string;
    empty: string;
    you: string;
    challenger: string;
    opsLabel: string;
  };
  challenge: {
    sectionTitle: string;
    playerNameLabel: string;
    playerNamePlaceholder: string;
    incomingTitle: string;
    incomingDesc: string;
    openChallengeNote: string;
    benchmarkAttached: string;
    solveFirstNote: string;
    whatsappBtn: string;
    copyLinkBtn: string;
    copied: string;
    rematchWhatsappBtn: string;
    rematchCopyBtn: string;
    winLabel: string;
    lossLabel: string;
    tieLabel: string;
    duelComparisonTitle: string;
    metricCol: string;
    youCol: string;
    challengerCol: string;
    whatsappShareSolved: string;
    whatsappShareOpen: string;
    whatsappRematch: string;
  };
  stats: {
    title: string;
    totalSolved: string;
    currentStreak: string;
    bestStreak: string;
    duelRecord: string;
    bestMarksTitle: string;
    bestTime: string;
    bestScore: string;
    noRecordYet: string;
    recentDuelsTitle: string;
    noDuelsYet: string;
    exportJson: string;
    importJson: string;
    importSuccess: string;
    importError: string;
    clearConfirmBtn: string;
    printSheetNote: string;
  };
  ads: {
    sponsoredLabel: string;
    slotMidTitle: string;
    slotBottomTitle: string;
  };
  affiliate: {
    title: string;
    subtitle: string;
    disclosure: string;
    legalDisclosure: string;
    contextualNote: string;
    contextualCta: string;
    items: GearItem[];
  };
  editorial: {
    howToTitle: string;
    howToIntro: string;
    rules: Array<{ title: string; body: string }>;
    strategiesTitle: string;
    strategies: Array<{ title: string; body: string }>;
    educationTitle: string;
    educationBody: string;
    whatsappGuideTitle: string;
    whatsappGuideBody: string;
    faqTitle: string;
    faqs: Array<{ q: string; a: string }>;
    transparentNotice: string;
  };
  footer: {
    tagline: string;
    canonicalLabel: string;
  };
}
