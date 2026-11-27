import { AMAZON_ES_SEARCH_PATHS, buildAmazonEsAffiliateUrl } from '../config/affiliate';
import type { TranslationBundle } from './types';

export const fr: TranslationBundle = {
  seo: {
    title: 'KenKenCue — Jeu de KenKen / Calcudoku en ligne et défi WhatsApp',
    description:
      'Jouez gratuitement au KenKen / Calcudoku 4×4, 5×5 et 6×6 en ligne avec +, -, ×, ÷, mode Notes, Indices et défis partageables sur WhatsApp.',
    howToName: 'Comment jouer au KenKen / Calcudoku et envoyer un défi WhatsApp',
    howToSteps: [
      {
        name: 'Choisir la taille de la grille',
        text: 'Sélectionnez 4×4 Classe (Facile), 5×5 Standard (Moyen) ou 6×6 Défi (Difficile), ou ouvrez un lien de défi reçu.',
      },
      {
        name: 'Remplir lignes et colonnes sans doublon',
        text: 'Placez les chiffres de 1 à N afin que chaque ligne et chaque colonne contienne chaque chiffre une seule fois.',
      },
      {
        name: 'Valider chaque cage arithmétique',
        text: 'Utilisez l’addition (+), la soustraction (-), la multiplication (×) et la division (÷) pour atteindre la cible de chaque cage.',
      },
      {
        name: 'Défier vos amis sur WhatsApp',
        text: 'Copiez votre lien #c= ou cliquez sur Défier sur WhatsApp pour résoudre exactement la même grille et comparer vos temps.',
      },
    ],
  },
  nav: {
    play: 'Jouer',
    howToPlay: 'Règles',
    stats: 'Statistiques',
    faq: 'FAQ',
    languageLabel: 'Langue',
  },
  hero: {
    h1: 'Grille Logique KenKen & Calcudoku + Défi WhatsApp',
    subtitle:
      'Exercez le calcul mental et la déduction sur des grilles 4×4, 5×5 et 6×6 avec les quatre opérations (+, -, ×, ÷), puis envoyez le lien exact sur WhatsApp.',
    operationsSummary: '4 Opérations (+, -, ×, ÷) · Notes & Indices · Duels URL sans serveur',
  },
  controls: {
    sizeLabels: {
      4: '4×4 Classe / Facile',
      5: '5×5 Standard / Moyen',
      6: '6×6 Défi / Difficile',
    },
    sizeShort: {
      4: '4×4 Facile',
      5: '5×5 Moyen',
      6: '6×6 Difficile',
    },
    dailyButton: 'Grille du jour',
    newPuzzle: 'Nouvelle graine',
    catalogLabel: 'Catalogue',
    seedLabel: 'Graine',
    notesOn: 'Notes : Activées',
    notesOff: 'Notes : Désactivées',
    erase: 'Effacer',
    undo: 'Annuler',
    check: 'Vérifier',
    hint: 'Indice',
    hintCost: '-120 pts',
    reset: 'Vider la grille',
    soundOn: 'Son activé',
    soundOff: 'Muet',
    print: 'Imprimer',
  },
  metrics: {
    time: 'Temps',
    secondsUnit: 's',
    errors: 'Erreurs / Vérif.',
    hints: 'Indices',
    cells: 'Cases',
    score: 'Score',
    pointsUnit: 'pts',
  },
  feedback: {
    rowColConflict: 'Chiffre en double dans la ligne ou la colonne',
    cageConflict: 'Le calcul de la cage ne correspond pas à la cible',
    checkAllClear: 'Toutes les cases remplies correspondent à la solution.',
    checkMistakesFound: '{count} case(s) incorrecte(s) signalée(s) (-90 pts).',
    hintUsed: 'Indice révélé (-120 pts).',
    solvedTitle: 'Grille résolue !',
    solvedSubtitle: 'Toutes les lignes, colonnes et cages arithmétiques sont validées.',
    playNext: 'Grille suivante',
  },
  svg: {
    diagramTitle: 'KenKenCueSvg — Schéma des cages et du duel',
    cageMapTitle: 'Carte de vérification des cages',
    duelTitle: 'Comparatif du duel',
    valid: 'Validée',
    partial: 'En cours',
    conflict: 'Conflit',
    empty: 'Vide',
    you: 'Vous',
    challenger: 'Adversaire',
    opsLabel: 'Opérations des cages',
  },
  challenge: {
    sectionTitle: 'Défi par lien et WhatsApp',
    playerNameLabel: 'Votre nom ou initiales (Optionnel)',
    playerNamePlaceholder: 'Ex. Camille ou 6e B',
    incomingTitle: 'Défi reçu',
    incomingDesc: 'Résolvez exactement cette grille {size}×{size} ({seed}) pour comparer votre score à celui de {name}.',
    openChallengeNote: 'Défi ouvert chargé — établissez le temps de référence !',
    benchmarkAttached: 'Votre référence ({time}s · {errors} erreurs · {hints} indices · {score} pts) est incluse dans le lien.',
    solveFirstNote: 'Le partage actuel envoie un défi ouvert. Résolvez la grille d’abord pour inclure votre temps et votre score.',
    whatsappBtn: 'Défier sur WhatsApp',
    copyLinkBtn: 'Copier le lien du défi',
    copied: 'Lien copié',
    rematchWhatsappBtn: 'Envoyer une revanche WhatsApp',
    rematchCopyBtn: 'Copier le lien de revanche',
    winLabel: 'VICTOIRE — Vous avez battu le challenger !',
    lossLabel: 'CHALLENGER VAINQUEUR — Envoyez une revanche !',
    tieLabel: 'ÉGALITÉ PARFAITE — Même temps et score !',
    duelComparisonTitle: 'Résultat face à face',
    metricCol: 'Critère',
    youCol: 'Vous',
    challengerCol: 'Challenger',
    whatsappShareSolved:
      'Défi KenKenCue {size}×{size} ({seed}) : résolu en {time}s avec {errors} erreurs et {hints} indices ({score} pts). Peux-tu faire mieux ? {url}',
    whatsappShareOpen:
      'Essaie ce KenKen / Calcudoku {size}×{size} ({seed}) sur KenKenCue ! Même grille pour nous deux : {url}',
    whatsappRematch:
      'Revanche KenKenCue ! Nouvelle grille {size}×{size} ({seed}). Bats mes {time}s ({score} pts) : {url}',
  },
  stats: {
    title: 'Progression, historique des duels et sauvegarde JSON',
    totalSolved: 'Grilles résolues',
    currentStreak: 'Série actuelle',
    bestStreak: 'Meilleure série',
    duelRecord: 'Bilan duels (V-D-N)',
    bestMarksTitle: 'Records par taille',
    bestTime: 'Meilleur temps',
    bestScore: 'Meilleur score',
    noRecordYet: 'Pas encore de record',
    recentDuelsTitle: 'Duels récents',
    noDuelsYet: 'Terminez un lien de défi #c= reçu pour enregistrer votre premier duel.',
    exportJson: 'Exporter JSON',
    importJson: 'Importer JSON',
    importSuccess: 'Sauvegarde JSON importée avec succès.',
    importError: 'Fichier de sauvegarde JSON invalide.',
    clearConfirmBtn: 'Réinitialiser',
    printSheetNote: 'Imprimé depuis KenKenCue (kenkencue.bastelar.com) — Grille arithmétique déterministe',
  },
  ads: {
    sponsoredLabel: 'Publicité',
    slotMidTitle: 'Emplacement publicitaire réactif Media.net (Milieu)',
    slotBottomTitle: 'Emplacement publicitaire réactif Media.net (Pied de page)',
  },
  affiliate: {
    title: 'Cahiers de logique, jeux éducatifs et outils recommandés',
    subtitle: 'Sélection pratique de recueils Calcudoku, kits scolaires, porte-mines et minuteurs.',
    disclosure: 'Liens affiliés Amazon.es (sponsored · nofollow)',
    legalDisclosure:
      'Mention légale d’affiliation : En tant que Partenaire Amazon Espagne (amazon.es, tag bastelar-21), KenKenCue réalise un bénéfice sur les achats remplissant les conditions requises, sans surcoût pour vous.',
    contextualNote: 'Vous préférez résoudre sur papier en classe ou hors ligne ?',
    contextualCta: 'Voir les cahiers KenKen & Calcudoku sur Amazon.es',
    items: [
      {
        title: 'Livres de grilles KenKen & Calcudoku',
        category: 'Livres',
        description: 'Recueils progressifs du 4×4 au 9×9 pour l’entraînement cérébral quotidien et les ateliers.',
        ctaLabel: 'Voir sur Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.books),
      },
      {
        title: 'Jeux de logique mathématique pour la classe',
        category: 'Éducation',
        description: 'Supports tactiles et ardoises effaçables pour pratiquer +, -, × et ÷ en groupe.',
        ctaLabel: 'Voir sur Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.classroom),
      },
      {
        title: 'Porte-mines de précision 0,5 mm',
        category: 'Papeterie',
        description: 'Porte-mines équilibrés pour noter proprement vos candidats sur papier.',
        ctaLabel: 'Voir sur Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.pencils),
      },
      {
        title: 'Minuteur de bureau silencieux',
        category: 'Chronométrage',
        description: 'Chronomètre LCD silencieux idéal pour les épreuves chronométrées et la classe.',
        ctaLabel: 'Voir sur Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.timer),
      },
    ],
  },
  editorial: {
    howToTitle: 'Comment jouer au KenKen / Calcudoku en ligne',
    howToIntro:
      'Le KenKen (aussi appelé Calcudoku ou Mathdoku) associe la règle du carré latin du Sudoku aux quatre opérations arithmétiques de base : addition (+), soustraction (-), multiplication (×) et division (÷).',
    rules: [
      {
        title: '1. Règle du carré latin (1 à N)',
        body: 'Sur une grille 4×4, chaque ligne et chaque colonne contient 1, 2, 3 et 4 une seule fois. En 5×5 utilisez 1 à 5, et en 6×6 utilisez 1 à 6.',
      },
      {
        title: '2. Cages en gras et opérations cibles',
        body: 'Chaque bloc délimité par un bord épais affiche un nombre cible et un opérateur (+, -, ×, ÷). Une cage d’une seule case vaut directement le chiffre indiqué.',
      },
      {
        title: '3. Soustraction et division sans ordre fixe',
        body: 'Dans les cages à 2 cases marquées - ou ÷, l’ordre ne compte pas : 2÷ accepte (1, 2), (2, 4) ou (3, 6) car 6 ÷ 3 = 2.',
      },
    ],
    strategiesTitle: 'Stratégies efficaces de résolution',
    strategies: [
      {
        title: 'Factorisez les cages de multiplication',
        body: 'En 6×6, une cage de 2 cases 20× ne peut contenir que {4, 5}. Une cage droite de 3 cases 6× vaut obligatoirement {1, 2, 3}.',
      },
      {
        title: 'Exploitez le mode Notes / Candidats',
        body: 'Activez les Notes (touche N) pour inscrire les candidats. Si deux cases d’une ligne forment la paire {2, 5}, ces chiffres sont exclus du reste de la ligne.',
      },
      {
        title: 'Somme totale des lignes et colonnes',
        body: 'Chaque ligne totalise 10 en 4×4, 15 en 5×5 et 21 en 6×6, ce qui permet de déduire instantanément une case isolée.',
      },
    ],
    educationTitle: 'Intérêt pédagogique en classe et gymnastique mentale adulte',
    educationBody:
      'Contrairement aux exercices mécaniques, le Calcudoku relie calcul mental et déduction logique. Les élèves renforcent tables et diviseurs sur 4×4, tandis que les adultes entretiennent mémoire de travail et vivacité sur 5×5 et 6×6, avec impression papier intégrée.',
    whatsappGuideTitle: 'Défis par lien et WhatsApp sans serveur',
    whatsappGuideBody:
      'Chaque grille est générée de façon déterministe à partir d’une graine. Le fragment #c= encode la taille, la graine, la langue, le temps, les erreurs, les indices et le score pour rejouer exactement la même grille et lancer une revanche sans inscription.',
    faqTitle: 'Questions fréquentes',
    faqs: [
      {
        q: 'Quelle est la différence entre KenKen et Calcudoku ?',
        a: 'Les règles sont identiques : remplir un carré latin 1–N tout en satisfaisant des cages avec +, -, × et ÷. Calcudoku est le nom générique le plus répandu.',
      },
      {
        q: 'Faut-il créer un compte pour les défis WhatsApp ?',
        a: 'Non. Toutes les données du défi voyagent dans l’URL #c=, sans base de données ni serveur.',
      },
      {
        q: 'Comment sont calculés le score et le coût des indices ?',
        a: 'Le score démarre à 1 000 pts (4×4), 1 600 pts (5×5) ou 2 400 pts (6×6), diminue avec le temps et retire 90 pts par erreur vérifiée et 120 pts par indice.',
      },
      {
        q: 'Un chiffre peut-il se répéter dans une cage en L ?',
        a: 'Oui, si les deux cases ne sont ni sur la même ligne ni dans la même colonne.',
      },
      {
        q: 'Puis-je imprimer les grilles et exporter mes statistiques ?',
        a: 'Oui, via le bouton Imprimer et les boutons Exporter JSON / Importer JSON.',
      },
    ],
    transparentNotice:
      'Jeu de puzzle logique KenKen / Calcudoku 100 % côté client avec défis WhatsApp partageables. Les défis sont encodés dans l’URL sans serveur, et toutes les grilles résolues, séries et notes restent locales dans votre navigateur sans appel d’API d’IA.',
  },
  footer: {
    tagline: 'KenKenCue — Grilles KenKen / Calcudoku 4×4, 5×5 & 6×6 déterministes et duels URL',
    canonicalLabel: 'Canonique',
  },
};

export const de: TranslationBundle = {
  seo: {
    title: 'KenKenCue — KenKen / Calcudoku Online-Rätsel & WhatsApp-Duell',
    description:
      'Spiele kostenlos 4×4, 5×5 und 6×6 KenKen / Calcudoku online mit +, -, ×, ÷, Notizen, Hinweisen und teilbaren WhatsApp-Challenges.',
    howToName: 'So spielst du KenKen / Calcudoku und sendest eine WhatsApp-Challenge',
    howToSteps: [
      {
        name: 'Gittergröße wählen',
        text: 'Wähle 4×4 Schule (Leicht), 5×5 Standard (Mittel) oder 6×6 Profi (Schwer) oder öffne einen erhaltenen Challenge-Link.',
      },
      {
        name: 'Zeilen und Spalten ohne Wiederholung füllen',
        text: 'Trage die Ziffern 1 bis N so ein, dass jede Zahl pro Zeile und Spalte genau einmal vorkommt.',
      },
      {
        name: 'Rechenkäfige lösen',
        text: 'Nutze Addition (+), Subtraktion (-), Multiplikation (×) und Division (÷), um den Zielwert jedes Käfigs zu erreichen.',
      },
      {
        name: 'Freunde per WhatsApp herausfordern',
        text: 'Teile den #c=-Link per WhatsApp, damit ihr exakt dasselbe Rätsel löst und Zeiten vergleicht.',
      },
    ],
  },
  nav: {
    play: 'Spielen',
    howToPlay: 'Anleitung',
    stats: 'Statistik',
    faq: 'FAQ',
    languageLabel: 'Sprache',
  },
  hero: {
    h1: 'KenKen & Calcudoku Mathe-Logikrätsel + WhatsApp-Challenge',
    subtitle:
      'Trainiere Kopfrechnen und Logik auf 4×4-, 5×5- und 6×6-Gittern mit allen vier Grundrechenarten (+, -, ×, ÷) und fordere Freunde per WhatsApp-Link heraus.',
    operationsSummary: '4 Rechenarten (+, -, ×, ÷) · Notizen & Hinweise · URL-Duelle ohne Server',
  },
  controls: {
    sizeLabels: {
      4: '4×4 Schule / Leicht',
      5: '5×5 Standard / Mittel',
      6: '6×6 Herausforderung / Schwer',
    },
    sizeShort: {
      4: '4×4 Leicht',
      5: '5×5 Mittel',
      6: '6×6 Schwer',
    },
    dailyButton: 'Tagesrätsel',
    newPuzzle: 'Neuer Seed',
    catalogLabel: 'Katalog',
    seedLabel: 'Seed',
    notesOn: 'Notizen: Ein',
    notesOff: 'Notizen: Aus',
    erase: 'Löschen',
    undo: 'Rückgängig',
    check: 'Prüfen',
    hint: 'Hinweis',
    hintCost: '-120 Pkt',
    reset: 'Feld leeren',
    soundOn: 'Ton ein',
    soundOff: 'Stumm',
    print: 'Drucken',
  },
  metrics: {
    time: 'Zeit',
    secondsUnit: 's',
    errors: 'Fehler / Prüf.',
    hints: 'Hinweise',
    cells: 'Felder',
    score: 'Punkte',
    pointsUnit: 'Pkt',
  },
  feedback: {
    rowColConflict: 'Doppelte Ziffer in Zeile oder Spalte',
    cageConflict: 'Käfigrechnung stimmt nicht mit dem Ziel überein',
    checkAllClear: 'Alle ausgefüllten Felder stimmen mit der Lösung überein.',
    checkMistakesFound: '{count} falsche(s) Feld(er) markiert (-90 Pkt).',
    hintUsed: 'Hinweis aufgedeckt (-120 Pkt).',
    solvedTitle: 'Rätsel gelöst!',
    solvedSubtitle: 'Alle Zeilen, Spalten und Rechenkäfige sind korrekt.',
    playNext: 'Nächstes Rätsel',
  },
  svg: {
    diagramTitle: 'KenKenCueSvg — Käfig- & Duell-Schema',
    cageMapTitle: 'Käfig-Prüfungsübersicht',
    duelTitle: 'Duell-Vergleich',
    valid: 'Gelöst',
    partial: 'Offen',
    conflict: 'Konflikt',
    empty: 'Leer',
    you: 'Du',
    challenger: 'Gegner',
    opsLabel: 'Käfig-Operationen',
  },
  challenge: {
    sectionTitle: 'Link- & WhatsApp-Challenge',
    playerNameLabel: 'Dein Name / Kürzel (Optional)',
    playerNamePlaceholder: 'z. B. Lukas oder Klasse 6a',
    incomingTitle: 'Challenge erhalten',
    incomingDesc: 'Löse exakt dieses {size}×{size}-Rätsel ({seed}) und vergleiche dein Ergebnis mit {name}.',
    openChallengeNote: 'Offene Challenge geladen — setze die erste Bestzeit!',
    benchmarkAttached: 'Deine Bestmarke ({time}s · {errors} Fehler · {hints} Hinweise · {score} Pkt) ist im Link codiert.',
    solveFirstNote: 'Jetzt wird eine offene Challenge geteilt. Löse zuerst, um Zeit und Punkte anzuhängen.',
    whatsappBtn: 'Per WhatsApp herausfordern',
    copyLinkBtn: 'Challenge-Link kopieren',
    copied: 'Link kopiert',
    rematchWhatsappBtn: 'Revanche per WhatsApp',
    rematchCopyBtn: 'Revanche-Link kopieren',
    winLabel: 'SIEG — Du warst besser als der Herausforderer!',
    lossLabel: 'NIEDERLAGE — Sende eine Revanche!',
    tieLabel: 'GLEICHSTAND — Exakt punktgleich!',
    duelComparisonTitle: 'Direktvergleich',
    metricCol: 'Wert',
    youCol: 'Du',
    challengerCol: 'Gegner',
    whatsappShareSolved:
      'KenKenCue {size}×{size} Challenge ({seed}): Gelöst in {time}s mit {errors} Fehlern & {hints} Hinweisen ({score} Pkt). Schaffst du mehr? {url}',
    whatsappShareOpen:
      'Teste dieses {size}×{size} KenKen / Calcudoku ({seed}) auf KenKenCue! Exakt dasselbe Gitter für uns beide: {url}',
    whatsappRematch:
      'KenKenCue Revanche! Neues {size}×{size}-Gitter ({seed}). Schlag meine {time}s ({score} Pkt): {url}',
  },
  stats: {
    title: 'Fortschritt, Duell-Historie & JSON-Backup',
    totalSolved: 'Gelöste Rätsel',
    currentStreak: 'Aktuelle Serie',
    bestStreak: 'Beste Serie',
    duelRecord: 'Duell-Bilanz (S-N-U)',
    bestMarksTitle: 'Bestwerte nach Größe',
    bestTime: 'Bestzeit',
    bestScore: 'Höchstpunktzahl',
    noRecordYet: 'Noch kein Eintrag',
    recentDuelsTitle: 'Letzte Duelle',
    noDuelsYet: 'Löse einen erhaltenen #c=-Link, um dein erstes Duell zu speichern.',
    exportJson: 'JSON exportieren',
    importJson: 'JSON importieren',
    importSuccess: 'JSON-Backup erfolgreich importiert.',
    importError: 'Ungültige JSON-Backup-Datei.',
    clearConfirmBtn: 'Daten zurücksetzen',
    printSheetNote: 'Gedruckt von KenKenCue (kenkencue.bastelar.com) — Deterministisches Mathe-Logikrätsel',
  },
  ads: {
    sponsoredLabel: 'Anzeige',
    slotMidTitle: 'Responsiver Media.net-Anzeigenplatz (Mitte)',
    slotBottomTitle: 'Responsiver Media.net-Anzeigenplatz (Unten)',
  },
  affiliate: {
    title: 'Empfohlene Rätselbücher, Schulsets & Schreibtisch-Tools',
    subtitle: 'Ausgewählte Calcudoku-Bücher, Unterrichtsmaterialien, Druckbleistifte und Timer.',
    disclosure: 'Amazon.es-Partnerlinks (sponsored · nofollow)',
    legalDisclosure:
      'Affiliate-Hinweis: Als Amazon-Partner (amazon.es, Tag bastelar-21) verdient KenKenCue an qualifizierten Verkäufen ohne Mehrkosten für dich.',
    contextualNote: 'Lieber auf Papier im Unterricht oder offline knobeln?',
    contextualCta: 'KenKen- & Calcudoku-Bücher auf Amazon.es ansehen',
    items: [
      {
        title: 'KenKen & Calcudoku Rätselbücher',
        category: 'Bücher',
        description: 'Gestaffelte Hefte von 4×4 bis 9×9 für tägliches Gehirntraining und Mathe-AGs.',
        ctaLabel: 'Auf Amazon.es ansehen',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.books),
      },
      {
        title: 'Mathe-Logikspiele für den Unterricht',
        category: 'Bildung',
        description: 'Haptische Rechenplättchen und abwischbare Logiktafeln für die Grund- und Mittelstufe.',
        ctaLabel: 'Auf Amazon.es ansehen',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.classroom),
      },
      {
        title: 'Präzisions-Druckbleistifte (0,5 mm)',
        category: 'Schreibwaren',
        description: 'Ausbalancierte Zeichenstifte für saubere Kandidatennotizen auf Papier.',
        ctaLabel: 'Auf Amazon.es ansehen',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.pencils),
      },
      {
        title: 'Leiser digitaler Tischtimer',
        category: 'Zeitmessung',
        description: 'Kontrastreicher LCD-Timer ohne Ticken für Zeitduelle und Klassenarbeiten.',
        ctaLabel: 'Auf Amazon.es ansehen',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.timer),
      },
    ],
  },
  editorial: {
    howToTitle: 'So funktioniert KenKen / Calcudoku online',
    howToIntro:
      'KenKen (auch Calcudoku oder Mathdoku) verbindet das lateinische Quadrat aus Sudoku mit den vier Grundrechenarten Addition (+), Subtraktion (-), Multiplikation (×) und Division (÷).',
    rules: [
      {
        title: '1. Zeilen- und Spaltenregel (1 bis N)',
        body: 'Jede Zeile und Spalte enthält in 4×4 die Ziffern 1–4, in 5×5 die Ziffern 1–5 und in 6×6 die Ziffern 1–6 genau einmal.',
      },
      {
        title: '2. Stark umrandete Käfige',
        body: 'Jeder Käfig zeigt Zielzahl und Operator (+, -, ×, ÷). Einzelfelder entsprechen direkt ihrer Zielzahl.',
      },
      {
        title: '3. Reihenfolge bei - und ÷ frei',
        body: 'In 2er-Käfigen spielt die Reihenfolge keine Rolle: 2÷ kann (1, 2), (2, 4) oder (3, 6) sein.',
      },
    ],
    strategiesTitle: 'Bewährte Lösungsstrategien',
    strategies: [
      {
        title: 'Multiplikationskäfige faktorisieren',
        body: 'Im 6×6-Gitter lässt 20× in zwei Feldern nur {4, 5} zu. Ein gerader 3er-Käfig mit 6× ist immer {1, 2, 3}.',
      },
      {
        title: 'Notizen-Modus gezielt einsetzen',
        body: 'Schalte Notizen (Taste N) ein, um Kandidaten festzuhalten und Paare in Zeilen auszuschließen.',
      },
      {
        title: 'Zeilen- und Spaltensummen nutzen',
        body: 'Jede Zeile ergibt 10 (4×4), 15 (5×5) bzw. 21 (6×6) — ideal zum Bestimmen einzelner Restfelder.',
      },
    ],
    educationTitle: 'Pädagogischer Nutzen in Schule und Erwachsenenbildung',
    educationBody:
      'Calcudoku verknüpft Kopfrechnen mit systematischer Logik. Schüler festigen Einmaleins und Teilbarkeit auf 4×4-Gittern, während Erwachsene Arbeitsgedächtnis und Rechenroutine auf 5×5 und 6×6 trainieren oder Arbeitsblätter ausdrucken.',
    whatsappGuideTitle: 'Serverlose WhatsApp- & Link-Challenges',
    whatsappGuideBody:
      'Über den URL-Hash #c= werden Größe, Seed, Sprache, Zeit, Fehler, Hinweise und Punktzahl direkt codiert. Ohne Login löst dein Gegenüber exakt dasselbe Rätsel und startet per Klick die Revanche.',
    faqTitle: 'Häufig gestellte Fragen',
    faqs: [
      {
        q: 'Worin unterscheiden sich KenKen und Calcudoku?',
        a: 'Beide nutzen dieselben Regeln: lateinisches Quadrat 1–N und Rechenkäfige mit +, -, × und ÷.',
      },
      {
        q: 'Benötigt die WhatsApp-Challenge ein Konto?',
        a: 'Nein, alle Daten liegen vollständig im #c=-Link ohne Backend.',
      },
      {
        q: 'Wie berechnet sich die Punktzahl?',
        a: 'Basiswerte sind 1.000 (4×4), 1.600 (5×5) und 2.400 (6×6) abzüglich Zeitfaktor, 90 Pkt pro Prüffehler und 120 Pkt pro Hinweis.',
      },
      {
        q: 'Dürfen Ziffern in einem L-Käfig doppelt vorkommen?',
        a: 'Ja, solange sie nicht in derselben Zeile oder Spalte stehen.',
      },
      {
        q: 'Kann ich Rätsel drucken und Daten sichern?',
        a: 'Ja, über Drucken sowie JSON exportieren / importieren.',
      },
    ],
    transparentNotice:
      '100 % clientseitiges KenKen-/Calcudoku-Logikrätsel mit teilbaren WhatsApp-Challenges. Alle Duelle werden ohne Server in der URL codiert; Spielstände, Serien und Notizen bleiben lokal im Browser ohne KI-API-Aufrufe.',
  },
  footer: {
    tagline: 'KenKenCue — Deterministische 4×4, 5×5 & 6×6 KenKen / Calcudoku Rätsel & URL-Duelle',
    canonicalLabel: 'Kanonisch',
  },
};

export const pt: TranslationBundle = {
  seo: {
    title: 'KenKenCue — Jogo KenKen / Calcudoku Online e Desafio WhatsApp',
    description:
      'Jogue KenKen / Calcudoku grátis em 4×4, 5×5 e 6×6 com +, -, ×, ÷, modo Notas, Dicas e desafios compartilháveis no WhatsApp.',
    howToName: 'Como jogar KenKen / Calcudoku e enviar desafio no WhatsApp',
    howToSteps: [
      {
        name: 'Escolha o tamanho da grade',
        text: 'Selecione 4×4 Sala de Aula (Fácil), 5×5 Padrão (Médio) ou 6×6 Desafio (Difícil), ou abra um link recebido.',
      },
      {
        name: 'Preencha linhas e colunas sem repetir',
        text: 'Use os dígitos de 1 a N para que cada linha e coluna tenha cada número exatamente uma vez.',
      },
      {
        name: 'Resolva todas as gaiolas aritméticas',
        text: 'Use adição (+), subtração (-), multiplicação (×) e divisão (÷) para atingir o alvo de cada gaiola.',
      },
      {
        name: 'Desafie amigos no WhatsApp',
        text: 'Compartilhe o link #c= no WhatsApp para que resolvam exatamente o mesmo quebra-cabeça e comparem tempos.',
      },
    ],
  },
  nav: {
    play: 'Jogar',
    howToPlay: 'Como jogar',
    stats: 'Estatísticas',
    faq: 'FAQ',
    languageLabel: 'Idioma',
  },
  hero: {
    h1: 'Quebra-cabeça KenKen / Calcudoku Online e Desafio WhatsApp',
    subtitle:
      'Exercite cálculo mental e raciocínio lógico em grades 4×4, 5×5 e 6×6 com as quatro operações (+, -, ×, ÷) e envie o mesmo tabuleiro pelo WhatsApp.',
    operationsSummary: '4 Operações (+, -, ×, ÷) · Notas e Dicas · Duelos por URL sem servidor',
  },
  controls: {
    sizeLabels: {
      4: '4×4 Aula / Fácil',
      5: '5×5 Padrão / Médio',
      6: '6×6 Desafio / Difícil',
    },
    sizeShort: {
      4: '4×4 Fácil',
      5: '5×5 Médio',
      6: '6×6 Difícil',
    },
    dailyButton: 'Desafio do Dia',
    newPuzzle: 'Nova Semente',
    catalogLabel: 'Catálogo',
    seedLabel: 'Semente',
    notesOn: 'Notas: Ativas',
    notesOff: 'Notas: Inativas',
    erase: 'Apagar',
    undo: 'Desfazer',
    check: 'Verificar',
    hint: 'Dica',
    hintCost: '-120 pts',
    reset: 'Limpar grade',
    soundOn: 'Som ativo',
    soundOff: 'Mudo',
    print: 'Imprimir',
  },
  metrics: {
    time: 'Tempo',
    secondsUnit: 's',
    errors: 'Erros / Verif.',
    hints: 'Dicas',
    cells: 'Células',
    score: 'Pontos',
    pointsUnit: 'pts',
  },
  feedback: {
    rowColConflict: 'Dígito repetido na linha ou coluna',
    cageConflict: 'A operação da gaiola não atinge o alvo',
    checkAllClear: 'Todas as células preenchidas conferem com a solução.',
    checkMistakesFound: '{count} célula(s) incorreta(s) destacada(s) (-90 pts).',
    hintUsed: 'Dica revelada (-120 pts).',
    solvedTitle: 'Quebra-cabeça resolvido!',
    solvedSubtitle: 'Todas as linhas, colunas e gaiolas aritméticas foram verificadas.',
    playNext: 'Próximo desafio',
  },
  svg: {
    diagramTitle: 'KenKenCueSvg — Esquema de Gaiolas e Duelo',
    cageMapTitle: 'Mapa de Verificação das Gaiolas',
    duelTitle: 'Comparativo do Duelo',
    valid: 'Correta',
    partial: 'Em curso',
    conflict: 'Conflito',
    empty: 'Vazia',
    you: 'Você',
    challenger: 'Desafiante',
    opsLabel: 'Operações das gaiolas',
  },
  challenge: {
    sectionTitle: 'Desafio por Link e WhatsApp',
    playerNameLabel: 'Seu nome ou iniciais (Opcional)',
    playerNamePlaceholder: 'Ex. Marina ou Turma 7A',
    incomingTitle: 'Desafio recebido',
    incomingDesc: 'Resolva exatamente esta grade {size}×{size} ({seed}) para comparar com {name}.',
    openChallengeNote: 'Desafio aberto carregado — defina o tempo de referência!',
    benchmarkAttached: 'Sua marca ({time}s · {errors} erros · {hints} dicas · {score} pts) está codificada no link.',
    solveFirstNote: 'Compartilhar agora envia um desafio aberto. Resolva primeiro para anexar seu tempo e pontuação.',
    whatsappBtn: 'Desafiar no WhatsApp',
    copyLinkBtn: 'Copiar link do desafio',
    copied: 'Link copiado',
    rematchWhatsappBtn: 'Enviar revanche no WhatsApp',
    rematchCopyBtn: 'Copiar link de revanche',
    winLabel: 'VITÓRIA — Você superou o desafiante!',
    lossLabel: 'DESAFIANTE VENCEU — Envie uma revanche!',
    tieLabel: 'EMPATE EXATO — Mesma pontuação e tempo!',
    duelComparisonTitle: 'Resultado frente a frente',
    metricCol: 'Métrica',
    youCol: 'Você',
    challengerCol: 'Desafiante',
    whatsappShareSolved:
      'Desafio KenKenCue {size}×{size} ({seed}): resolvi em {time}s com {errors} erros e {hints} dicas ({score} pts). Consegue bater meu tempo? {url}',
    whatsappShareOpen:
      'Experimente este KenKen / Calcudoku {size}×{size} ({seed}) no KenKenCue! Mesma grade para nós dois: {url}',
    whatsappRematch:
      'Revanche no KenKenCue! Nova grade {size}×{size} ({seed}). Bata meus {time}s ({score} pts): {url}',
  },
  stats: {
    title: 'Progresso, Histórico de Duelos e Backup JSON',
    totalSolved: 'Resolvidos',
    currentStreak: 'Sequência atual',
    bestStreak: 'Melhor sequência',
    duelRecord: 'Duelos (V-D-E)',
    bestMarksTitle: 'Melhores marcas por tamanho',
    bestTime: 'Melhor tempo',
    bestScore: 'Maior pontuação',
    noRecordYet: 'Nenhum registro ainda',
    recentDuelsTitle: 'Duelos recentes',
    noDuelsYet: 'Conclua um link de desafio #c= recebido para registrar seu primeiro duelo.',
    exportJson: 'Exportar JSON',
    importJson: 'Importar JSON',
    importSuccess: 'Backup JSON importado com sucesso.',
    importError: 'Arquivo JSON de backup inválido.',
    clearConfirmBtn: 'Limpar dados',
    printSheetNote: 'Impresso de KenKenCue (kenkencue.bastelar.com) — Quebra-cabeça aritmético determinístico',
  },
  ads: {
    sponsoredLabel: 'Publicidade',
    slotMidTitle: 'Espaço publicitário responsivo Media.net (Central)',
    slotBottomTitle: 'Espaço publicitário responsivo Media.net (Rodapé)',
  },
  affiliate: {
    title: 'Livros de Lógica, Recursos Escolares e Ferramentas',
    subtitle: 'Seleção prática de cadernos de Calcudoku, jogos educativos, lapiseiras e cronômetros.',
    disclosure: 'Links de afiliado Amazon.es (sponsored · nofollow)',
    legalDisclosure:
      'Aviso legal de afiliação: Como Associado da Amazon Espanha (amazon.es, tag bastelar-21), KenKenCue recebe comissões por compras qualificadas sem custo extra para você.',
    contextualNote: 'Prefere resolver no papel em sala de aula ou offline?',
    contextualCta: 'Ver livros de KenKen e Calcudoku na Amazon.es',
    items: [
      {
        title: 'Livros de KenKen e Calcudoku',
        category: 'Livros',
        description: 'Coleções graduadas de 4×4 a 9×9 para treino diário de adultos e clubes de matemática.',
        ctaLabel: 'Ver na Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.books),
      },
      {
        title: 'Jogos de Lógica Numérica para Aula',
        category: 'Educação',
        description: 'Kits manipulativos e quadros apagáveis para praticar +, -, × e ÷ em sala de aula.',
        ctaLabel: 'Ver na Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.classroom),
      },
      {
        title: 'Lapiseira Técnica de Precisão 0,5 mm',
        category: 'Papelaria',
        description: 'Escrita firme e borracha fina para anotar candidatos com nitidez no papel.',
        ctaLabel: 'Ver na Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.pencils),
      },
      {
        title: 'Timer Digital Silencioso de Mesa',
        category: 'Tempo',
        description: 'Cronômetro LCD de alto contraste sem ruído para desafios e provas.',
        ctaLabel: 'Ver na Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.timer),
      },
    ],
  },
  editorial: {
    howToTitle: 'Como jogar KenKen / Calcudoku online',
    howToIntro:
      'KenKen (também conhecido como Calcudoku ou Mathdoku) une a regra do quadrado latino do Sudoku às quatro operações aritméticas básicas: adição (+), subtração (-), multiplicação (×) e divisão (÷).',
    rules: [
      {
        title: '1. Regra de linha e coluna (1 a N)',
        body: 'Em 4×4 use dígitos de 1 a 4 sem repetir na mesma linha ou coluna. Em 5×5 use 1–5 e em 6×6 use 1–6.',
      },
      {
        title: '2. Gaiolas com alvo e operador',
        body: 'Cada região com borda grossa exibe o alvo e um operador (+, -, ×, ÷). Gaiolas de 1 célula recebem diretamente o número mostrado.',
      },
      {
        title: '3. Subtração e divisão sem ordem fixa',
        body: 'Em gaiolas de 2 células com - ou ÷, a ordem não importa: 2÷ pode ser (1, 2), (2, 4) ou (3, 6).',
      },
    ],
    strategiesTitle: 'Estratégias práticas de resolução',
    strategies: [
      {
        title: 'Fatore gaiolas de multiplicação',
        body: 'Em 6×6, uma gaiola de 2 células com 20× só pode ser {4, 5}. Uma linha de 3 células com 6× é obrigatoriamente {1, 2, 3}.',
      },
      {
        title: 'Use o modo Notas / Candidatos',
        body: 'Ative Notas (tecla N) para marcar candidatos e eliminar pares idênticos da mesma linha ou coluna.',
      },
      {
        title: 'Soma da linha inteira',
        body: 'Cada linha soma 10 em 4×4, 15 em 5×5 e 21 em 6×6, revelando rapidamente células isoladas.',
      },
    ],
    educationTitle: 'Valor educacional e treino cognitivo para adultos',
    educationBody:
      'Ao unir cálculo mental e dedução lógica, o Calcudoku ajuda estudantes a dominar tabuada e divisores em 4×4 e mantém a agilidade mental de adultos em 5×5 e 6×6, com impressão limpa para sala de aula.',
    whatsappGuideTitle: 'Desafios por link e WhatsApp sem servidor',
    whatsappGuideBody:
      'O fragmento #c= da URL codifica tamanho, semente, idioma, tempo, erros, dicas e pontos. Qualquer pessoa abre exatamente a mesma grade sem cadastro, compara resultados e envia revanche com um clique.',
    faqTitle: 'Perguntas frequentes',
    faqs: [
      {
        q: 'Qual a diferença entre KenKen e Calcudoku?',
        a: 'As regras são as mesmas: quadrado latino 1–N e gaiolas com +, -, × e ÷.',
      },
      {
        q: 'Preciso de conta para desafiar no WhatsApp?',
        a: 'Não. Tudo vai codificado no link #c= diretamente no navegador.',
      },
      {
        q: 'Como funciona a pontuação e o custo das dicas?',
        a: 'Base de 1.000 pts (4×4), 1.600 (5×5) ou 2.400 (6×6), descontando segundos, 90 pts por erro e 120 pts por dica.',
      },
      {
        q: 'Dígitos podem repetir em gaiolas em L?',
        a: 'Sim, desde que não fiquem na mesma linha nem na mesma coluna.',
      },
      {
        q: 'Posso imprimir e exportar meus dados?',
        a: 'Sim, use Imprimir e Exportar / Importar JSON.',
      },
    ],
    transparentNotice:
      'Jogo lógico-matemático KenKen / Calcudoku 100% no navegador com desafios via WhatsApp. Os desafios são codificados na URL sem servidor e todo o progresso fica salvo localmente sem chamadas a APIs de IA.',
  },
  footer: {
    tagline: 'KenKenCue — Quebra-cabeças KenKen / Calcudoku 4×4, 5×5 e 6×6 determinísticos e duelos por URL',
    canonicalLabel: 'Canônica',
  },
};

export const ar: TranslationBundle = {
  seo: {
    title: 'KenKenCue — لعبة ألغاز KenKen / Calcudoku وتحدي واتساب',
    description:
      'العب ألغاز المنطق الرياضي KenKen / Calcudoku مجانًا بمقاسات 4×4 و5×5 و6×6 مع العمليات الأربع (+, -, ×, ÷) والملاحظات وتحديات واتساب.',
    howToName: 'كيفية لعب KenKen / Calcudoku وإرسال تحدي عبر واتساب',
    howToSteps: [
      {
        name: 'اختر حجم الشبكة',
        text: 'اختر 4×4 تعليمي (سهل)، 5×5 قياسي (متوسط)، أو 6×6 تحدي (صعب)، أو افتح رابط تحدٍ مرسل إليك.',
      },
      {
        name: 'املأ الصفوف والأعمدة دون تكرار',
        text: 'أدخل الأرقام من 1 إلى N بحيث يظهر كل رقم مرة واحدة فقط في كل صف وعمود.',
      },
      {
        name: 'حقق هدف كل قفص حسابي',
        text: 'استخدم الجمع (+) والطرح (-) والضرب (×) والقسمة (÷) للوصول إلى الرقم المستهدف داخل كل قفص.',
      },
      {
        name: 'تحدَّ أصدقاءك على واتساب',
        text: 'انسخ رابط #c= أو اضغط تحدي عبر واتساب ليحل أصدقاؤك اللغز نفسه وتقارنوا النتائج.',
      },
    ],
  },
  nav: {
    play: 'العب الآن',
    howToPlay: 'طريقة اللعب',
    stats: 'الإحصائيات',
    faq: 'الأسئلة',
    languageLabel: 'اللغة',
  },
  hero: {
    h1: 'ألغاز المنطق الرياضي KenKen وCalcudoku + تحدي واتساب',
    subtitle:
      'طوّر مهارات الحساب الذهني والاستنتاج المنطقي عبر شبكات 4×4 و5×5 و6×6 بالعمليات الأربع (+, -, ×, ÷) وأرسل اللغز نفسه عبر واتساب.',
    operationsSummary: 'العمليات الأربع (+, -, ×, ÷) · ملاحظات وتلميحات · تحديات رابط بدون خادم',
  },
  controls: {
    sizeLabels: {
      4: '4×4 تعليمي / سهل',
      5: '5×5 قياسي / متوسط',
      6: '6×6 تحدي / صعب',
    },
    sizeShort: {
      4: '4×4 سهل',
      5: '5×5 متوسط',
      6: '6×6 صعب',
    },
    dailyButton: 'لغز اليوم',
    newPuzzle: 'بذرة جديدة',
    catalogLabel: 'الفهرس',
    seedLabel: 'البذرة',
    notesOn: 'الملاحظات: مفعّلة',
    notesOff: 'الملاحظات: متوقفة',
    erase: 'مسح',
    undo: 'تراجع',
    check: 'تحقق',
    hint: 'تلميح',
    hintCost: '-120 نقطة',
    reset: 'إفراغ الشبكة',
    soundOn: 'الصوت مفعّل',
    soundOff: 'صامت',
    print: 'طباعة',
  },
  metrics: {
    time: 'الوقت',
    secondsUnit: 'ث',
    errors: 'الأخطاء / الفحص',
    hints: 'التلميحات',
    cells: 'الخلايا',
    score: 'النقاط',
    pointsUnit: 'نقطة',
  },
  feedback: {
    rowColConflict: 'رقم مكرر في الصف أو العمود',
    cageConflict: 'نتيجة القفص لا تطابق الهدف الحسابي',
    checkAllClear: 'جميع الخلايا المعبأة مطابقة للحل الصحيح.',
    checkMistakesFound: 'تم تمييز {count} خلية غير صحيحة (-90 نقطة).',
    hintUsed: 'تم كشف تلميح (-120 نقطة).',
    solvedTitle: 'تم حل اللغز بنجاح!',
    solvedSubtitle: 'تم التحقق من جميع الصفوف والأعمدة والأقفاص الحسابية.',
    playNext: 'اللغز التالي',
  },
  svg: {
    diagramTitle: 'KenKenCueSvg — مخطط الأقفاص والمبارزة',
    cageMapTitle: 'خريطة التحقق من الأقفاص',
    duelTitle: 'مقارنة التحدي',
    valid: 'مكتمل',
    partial: 'قيد الحل',
    conflict: 'تعارض',
    empty: 'فارغ',
    you: 'أنت',
    challenger: 'المنافس',
    opsLabel: 'عمليات الأقفاص',
  },
  challenge: {
    sectionTitle: 'التحدي عبر الرابط وواتساب',
    playerNameLabel: 'اسمك أو أحرفك الأولى (اختياري)',
    playerNamePlaceholder: 'مثال: عمر أو الصف السادس',
    incomingTitle: 'وصلك تحدٍ جديد',
    incomingDesc: 'حل نفس لغز {size}×{size} ({seed}) لمقارنة نتيجتك مع {name}.',
    openChallengeNote: 'تم تحميل تحدٍ مفتوح — سجّل أول رقم قياسي!',
    benchmarkAttached: 'تم تضمين نتيجتك ({time}ث · {errors} أخطاء · {hints} تلميحات · {score} نقطة) في الرابط.',
    solveFirstNote: 'المشاركة الآن ترسل تحديًا مفتوحًا. حل اللغز أولًا لإرفاق وقتك ونقاطك.',
    whatsappBtn: 'تحدَّ عبر واتساب',
    copyLinkBtn: 'نسخ رابط التحدي',
    copied: 'تم نسخ الرابط',
    rematchWhatsappBtn: 'إرسال جولة إعادة عبر واتساب',
    rematchCopyBtn: 'نسخ رابط الإعادة',
    winLabel: 'فوز — لقد تفوقت على المنافس!',
    lossLabel: 'فاز المنافس — أرسل تحدي إعادة!',
    tieLabel: 'تعادل تام — نفس النتيجة والوقت!',
    duelComparisonTitle: 'المقارنة المباشرة',
    metricCol: 'المعيار',
    youCol: 'أنت',
    challengerCol: 'المنافس',
    whatsappShareSolved:
      'تحدي KenKenCue {size}×{size} ({seed}): حللته في {time}ث مع {errors} أخطاء و{hints} تلميحات ({score} نقطة). هل تتجاوز رقمي؟ {url}',
    whatsappShareOpen:
      'جرّب لغز KenKen / Calcudoku {size}×{size} ({seed}) على KenKenCue! نفس الشبكة لكلينا: {url}',
    whatsappRematch:
      'مباراة إعادة في KenKenCue! شبكة جديدة {size}×{size} ({seed}). حطّم {time}ث ({score} نقطة): {url}',
  },
  stats: {
    title: 'التقدم وسجل المبارزات والنسخ الاحتياطي JSON',
    totalSolved: 'الألغاز المحلولة',
    currentStreak: 'السلسلة الحالية',
    bestStreak: 'أفضل سلسلة',
    duelRecord: 'سجل التحديات (ف-خ-ت)',
    bestMarksTitle: 'أفضل النتائج حسب الحجم',
    bestTime: 'أفضل وقت',
    bestScore: 'أعلى نقاط',
    noRecordYet: 'لا يوجد سجل بعد',
    recentDuelsTitle: 'أحدث التحديات',
    noDuelsYet: 'أكمل رابط تحدٍ #c= مستلمًا لتسجيل أول مواجهة لك.',
    exportJson: 'تصدير JSON',
    importJson: 'استيراد JSON',
    importSuccess: 'تم استيراد النسخة الاحتياطية بنجاح.',
    importError: 'ملف النسخ الاحتياطي غير صالح.',
    clearConfirmBtn: 'إعادة ضبط البيانات',
    printSheetNote: 'مطبوع من KenKenCue (kenkencue.bastelar.com) — لغز حسابي حتمي',
  },
  ads: {
    sponsoredLabel: 'إعلان',
    slotMidTitle: 'مساحة إعلانية متجاوبة Media.net (الوسط)',
    slotBottomTitle: 'مساحة إعلانية متجاوبة Media.net (الأسفل)',
  },
  affiliate: {
    title: 'كتب ألغاز ومستلزمات تعليمية وأدوات مكتب موصى بها',
    subtitle: 'اختيارات عملية لكتب Calcudoku وألعاب الفصول الدراسية وأقلام الرصاص والمؤقتات.',
    disclosure: 'روابط تسويق بالعمولة Amazon.es (sponsored · nofollow)',
    legalDisclosure:
      'إفصاح قانوني: بصفته مشاركًا في برنامج شركاء أمازون إسبانيا (amazon.es، المعرّف bastelar-21)، يكسب KenKenCue عمولة من المشتريات المؤهلة دون أي تكلفة إضافية عليك.',
    contextualNote: 'هل تفضل الحل على الورق في الفصل أو دون إنترنت؟',
    contextualCta: 'تصفح كتب KenKen وCalcudoku على Amazon.es',
    items: [
      {
        title: 'كتب ألغاز KenKen وCalcudoku',
        category: 'كتب ومطبوعات',
        description: 'مجموعات متدرجة من 4×4 إلى 9×9 لتنشيط الذهن اليومي وأندية الرياضيات.',
        ctaLabel: 'عرض على Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.books),
      },
      {
        title: 'ألعاب منطق رقمي للفصول الدراسية',
        category: 'تعليم',
        description: 'أدوات تفاعلية وألواح قابلة للمسح للتدرب على العمليات الأربع (+, -, ×, ÷).',
        ctaLabel: 'عرض على Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.classroom),
      },
      {
        title: 'أقلام رصاص ميكانيكية دقيقة 0.5 مم',
        category: 'قرطاسية',
        description: 'أقلام هندسية متوازنة لتدوين الأرقام المرشحة بوضوح على الورق.',
        ctaLabel: 'عرض على Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.pencils),
      },
      {
        title: 'مؤقت مكتب رقمي صامت',
        category: 'التوقيت',
        description: 'ساعة عد تنازلي وتصاعدي عالية التباين لجلسات الحل السريع والدراسة.',
        ctaLabel: 'عرض على Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.timer),
      },
    ],
  },
  editorial: {
    howToTitle: 'كيفية لعب KenKen / Calcudoku عبر الإنترنت',
    howToIntro:
      'يجمع KenKen (المعروف أيضًا باسم Calcudoku أو Mathdoku) بين قاعدة المربع اللاتيني في سودوكو والعمليات الحسابية الأربع الأساسية: الجمع (+) والطرح (-) والضرب (×) والقسمة (÷).',
    rules: [
      {
        title: '1. قاعدة الصف والعمود (1 إلى N)',
        body: 'في شبكة 4×4 ضع الأرقام 1–4 دون تكرار في أي صف أو عمود، وفي 5×5 استخدم 1–5، وفي 6×6 استخدم 1–6.',
      },
      {
        title: '2. الأقفاص ذات الحدود السميكة',
        body: 'يعرض كل قفص الرقم المستهدف والعملية الحسابية (+, -, ×, ÷). الخلية المنفردة تساوي الرقم المكتوب مباشرة.',
      },
      {
        title: '3. الطرح والقسمة بدون ترتيب محدد',
        body: 'في أقفاص الخليتين بعلامة - أو ÷ لا يهم الترتيب: 2÷ تقبل (1، 2) أو (2، 4) أو (3، 6).',
      },
    ],
    strategiesTitle: 'استراتيجيات عملية للحل',
    strategies: [
      {
        title: 'تحليل أقفاص الضرب إلى عوامل',
        body: 'في شبكة 6×6، قفص خليتين برقم 20× لا يقبل سوى {4، 5}. وقفص مستقيم من 3 خلايا برقم 6× يعني حتمًا {1، 2، 3}.',
      },
      {
        title: 'استخدم وضع الملاحظات',
        body: 'فعّل الملاحظات (مفتاح N) لتدوين الاحتمالات واستبعاد الأزواج المكررة في الصفوف.',
      },
      {
        title: 'مجموع الصف والعمود',
        body: 'مجموع كل صف هو 10 في 4×4 و15 في 5×5 و21 في 6×6، مما يكشف الخلية المتبقية بسرعة.',
      },
    ],
    educationTitle: 'القيمة التعليمية للطلاب وتدريب الذهن للبالغين',
    educationBody:
      'يربط Calcudoku الحساب الذهني بالاستنتاج المنطقي. يرسخ الطلاب جداول الضرب والقواسم على شبكات 4×4، بينما ينشط البالغون الذاكرة العاملة والمرونة الذهنية على شبكات 5×5 و6×6 مع إمكانية الطباعة النظيفة.',
    whatsappGuideTitle: 'تحديات واتساب والروابط بدون خادم',
    whatsappGuideBody:
      'يُشفّر رابط #c= حجم الشبكة والبذرة واللغة والوقت والأخطاء والتلميحات والنقاط محليًا، ليفتح الصديق الشبكة نفسها تمامًا ويقارن النتيجة ويرسل جولة إعادة بنقرة واحدة.',
    faqTitle: 'الأسئلة الشائعة',
    faqs: [
      {
        q: 'ما الفرق بين KenKen وCalcudoku؟',
        a: 'كلاهما يعتمد نفس القواعد: مربع لاتيني 1–N وأقفاص بالعمليات الأربع (+, -, ×, ÷).',
      },
      {
        q: 'هل تتطلب تحديات واتساب تسجيل حساب؟',
        a: 'لا، كل بيانات التحدي محفوظة داخل رابط #c= بدون خادم.',
      },
      {
        q: 'كيف تُحسب النقاط وخصم التلميحات؟',
        a: 'تبدأ النقاط من 1000 (4×4) و1600 (5×5) و2400 (6×6) مع خصم للزمن، و90 نقطة لكل خطأ و120 نقطة لكل تلميح.',
      },
      {
        q: 'هل يمكن تكرار رقم داخل قفص على شكل L؟',
        a: 'نعم إذا لم تكن الخليتان في نفس الصف أو العمود.',
      },
      {
        q: 'هل يمكنني طباعة الألغاز وحفظ تقدمي؟',
        a: 'نعم عبر زر الطباعة وأزرار تصدير واستيراد JSON.',
      },
    ],
    transparentNotice:
      'لعبة ألغاز KenKen / Calcudoku تعمل 100% على جهاز العميل مع تحديات واتساب قابلة للمشاركة. تُشفر التحديات في الرابط بدون خادم، وتُحفظ الألغاز والسلاسل والملاحظات محليًا في متصفحك دون استدعاء واجهات ذكاء اصطناعي.',
  },
  footer: {
    tagline: 'KenKenCue — ألغاز KenKen / Calcudoku حتمية 4×4 و5×5 و6×6 ومبارزات عبر الرابط',
    canonicalLabel: 'الرابط الأساسي',
  },
};
