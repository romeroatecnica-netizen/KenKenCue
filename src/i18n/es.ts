import { AMAZON_ES_SEARCH_PATHS, buildAmazonEsAffiliateUrl } from '../config/affiliate';
import type { TranslationBundle } from './types';

export const es: TranslationBundle = {
  seo: {
    title: 'KenKenCue — Juego KenKen / Calcudoku Online y Reto por WhatsApp',
    description:
      'Juega gratis a KenKen / Calcudoku online en 4×4, 5×5 y 6×6 con suma, resta, multiplicación y división (+, -, ×, ÷), modo Notas, Pistas y retos por WhatsApp.',
    howToName: 'Cómo jugar a KenKen / Calcudoku y enviar un reto por WhatsApp',
    howToSteps: [
      {
        name: 'Elige el tamaño de cuadrícula',
        text: 'Selecciona 4×4 Aula (Fácil), 5×5 Estándar (Medio) o 6×6 Desafío (Difícil), o abre un enlace de reto recibido.',
      },
      {
        name: 'Completa filas y columnas sin repetir',
        text: 'Coloca los números del 1 al N de modo que ninguna fila ni columna repita un dígito.',
      },
      {
        name: 'Resuelve cada jaula aritmética',
        text: 'Combina suma (+), resta (-), multiplicación (×) y división (÷) para alcanzar el objetivo indicado en cada jaula.',
      },
      {
        name: 'Reta a amigos por WhatsApp',
        text: 'Copia tu enlace #c= o pulsa Retar por WhatsApp para que resuelvan exactamente el mismo puzle y comparar marcas.',
      },
    ],
  },
  nav: {
    play: 'Jugar',
    howToPlay: 'Cómo jugar',
    stats: 'Estadísticas',
    faq: 'Preguntas',
    languageLabel: 'Idioma',
  },
  hero: {
    h1: 'Puzle Lógico KenKen / Calcudoku Online y Reto por WhatsApp',
    subtitle:
      'Entrena el cálculo mental y la lógica deductiva en tableros de 4×4, 5×5 y 6×6 con las cuatro operaciones (+, −, ×, ÷) y envía el enlace exacto por WhatsApp para batir tiempos.',
    operationsSummary: '4 Operaciones (+, −, ×, ÷) · Notas y Pistas · Duelos URL sin servidor',
  },
  controls: {
    sizeLabels: {
      4: '4×4 Aula / Fácil',
      5: '5×5 Estándar / Medio',
      6: '6×6 Desafío / Difícil',
    },
    sizeShort: {
      4: '4×4 Fácil',
      5: '5×5 Medio',
      6: '6×6 Difícil',
    },
    dailyButton: 'Puzle del Día',
    newPuzzle: 'Nueva Semilla',
    catalogLabel: 'Catálogo',
    seedLabel: 'Semilla',
    notesOn: 'Notas: Activas',
    notesOff: 'Notas: Inactivas',
    erase: 'Borrar',
    undo: 'Deshacer',
    check: 'Comprobar',
    hint: 'Pista',
    hintCost: '-120 pts',
    reset: 'Limpiar tablero',
    soundOn: 'Sonido activo',
    soundOff: 'Silencio',
    print: 'Imprimir',
  },
  metrics: {
    time: 'Tiempo',
    secondsUnit: 's',
    errors: 'Errores / Comp.',
    hints: 'Pistas',
    cells: 'Celdas',
    score: 'Puntos',
    pointsUnit: 'pts',
  },
  feedback: {
    rowColConflict: 'Dígito repetido en fila o columna',
    cageConflict: 'La jaula no coincide con el objetivo aritmético',
    checkAllClear: 'Todas las celdas rellenas coinciden con la solución.',
    checkMistakesFound: '{count} celda(s) incorrecta(s) marcada(s) (-90 pts).',
    hintUsed: 'Pista revelada (-120 pts).',
    solvedTitle: '¡Puzle resuelto!',
    solvedSubtitle: 'Todas las filas, columnas y jaulas aritméticas están verificadas.',
    playNext: 'Siguiente puzle',
  },
  svg: {
    diagramTitle: 'KenKenCueSvg — Esquema de Jaulas y Duelo',
    cageMapTitle: 'Mapa de Verificación de Jaulas',
    duelTitle: 'Comparativa del Duelo',
    valid: 'Correcta',
    partial: 'En curso',
    conflict: 'Conflicto',
    empty: 'Vacía',
    you: 'Tú',
    challenger: 'Retador',
    opsLabel: 'Operaciones de jaula',
  },
  challenge: {
    sectionTitle: 'Reto por Enlace y WhatsApp',
    playerNameLabel: 'Tu nombre o iniciales (Opcional)',
    playerNamePlaceholder: 'Ej. Lucía o 1º ESO',
    incomingTitle: 'Reto recibido',
    incomingDesc: 'Resuelve exactamente este puzle {size}×{size} ({seed}) para comparar tu marca con {name}.',
    openChallengeNote: 'Enlace de reto abierto cargado: ¡marca el primer tiempo de referencia!',
    benchmarkAttached: 'Tu marca ({time}s · {errors} errores · {hints} pistas · {score} pts) va codificada en el enlace.',
    solveFirstNote: 'Si compartes ahora enviarás un reto abierto. Resuélvelo antes para adjuntar tu tiempo y puntos.',
    whatsappBtn: 'Retar por WhatsApp',
    copyLinkBtn: 'Copiar enlace de reto',
    copied: 'Enlace copiado',
    rematchWhatsappBtn: 'Enviar revancha por WhatsApp',
    rematchCopyBtn: 'Copiar enlace de revancha',
    winLabel: 'VICTORIA — ¡Has superado al retador!',
    lossLabel: 'GANÓ EL RETADOR — ¡Envía la revancha!',
    tieLabel: 'EMPATE EXACTO — ¡Misma puntuación y tiempo!',
    duelComparisonTitle: 'Resultado frente a frente',
    metricCol: 'Métrica',
    youCol: 'Tú',
    challengerCol: 'Retador',
    whatsappShareSolved:
      'Reto KenKenCue {size}×{size} ({seed}): lo resolví en {time}s con {errors} errores y {hints} pistas ({score} pts). ¿Superas mi tiempo? {url}',
    whatsappShareOpen:
      'Prueba este KenKen / Calcudoku {size}×{size} ({seed}) en KenKenCue. ¡Es exactamente el mismo tablero! {url}',
    whatsappRematch:
      '¡Revancha en KenKenCue! Nuevo tablero {size}×{size} ({seed}). Supera mis {time}s ({score} pts): {url}',
  },
  stats: {
    title: 'Progreso, Historial de Duelos y Copia JSON',
    totalSolved: 'Puzles resueltos',
    currentStreak: 'Racha actual',
    bestStreak: 'Mejor racha',
    duelRecord: 'Duelos (G-P-E)',
    bestMarksTitle: 'Mejores marcas por tamaño',
    bestTime: 'Mejor tiempo',
    bestScore: 'Mejor puntuación',
    noRecordYet: 'Sin completar aún',
    recentDuelsTitle: 'Últimos duelos',
    noDuelsYet: 'Completa un enlace de reto #c= recibido para registrar tu primer duelo.',
    exportJson: 'Exportar JSON',
    importJson: 'Importar JSON',
    importSuccess: 'Copia JSON importada correctamente.',
    importError: 'Archivo JSON de respaldo no válido.',
    clearConfirmBtn: 'Reiniciar datos',
    printSheetNote: 'Impreso desde KenKenCue (kenkencue.bastelar.com) — Puzle aritmético determinista',
  },
  ads: {
    sponsoredLabel: 'Publicidad',
    slotMidTitle: 'Espacio publicitario adaptable Media.net (Central)',
    slotBottomTitle: 'Espacio publicitario adaptable Media.net (Pie)',
  },
  affiliate: {
    title: 'Cuadernos, Juegos Educativos y Material Recomendado',
    subtitle: 'Selección práctica de libros de Calcudoku, kits para aula, portaminas y cronómetros.',
    disclosure: 'Enlaces de afiliado de Amazon.es (sponsored · nofollow)',
    legalDisclosure:
      'Aviso legal de afiliación: En calidad de Afiliado de Amazon España (amazon.es, tag bastelar-21), KenKenCue obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables, sin coste adicional para ti.',
    contextualNote: '¿Prefieres resolver en papel en clase o sin pantalla?',
    contextualCta: 'Ver libros de KenKen y Calcudoku en Amazon.es',
    items: [
      {
        title: 'Libros de Puzles KenKen y Calcudoku',
        category: 'Libros y papel',
        description: 'Colecciones graduales de 4×4 a 9×9 ideales para gimnasia mental diaria y talleres.',
        ctaLabel: 'Ver en Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.books),
      },
      {
        title: 'Juegos de Lógica Numérica para Aula',
        category: 'Educación',
        description: 'Material manipulativo y tableros reutilizables para reforzar las cuatro operaciones en clase.',
        ctaLabel: 'Ver en Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.classroom),
      },
      {
        title: 'Portaminas de Precisión (0,5 mm)',
        category: 'Papelería',
        description: 'Portaminas equilibrados con goma fina para anotar candidatos con claridad en papel.',
        ctaLabel: 'Ver en Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.pencils),
      },
      {
        title: 'Cronómetro Silencioso de Sobremesa',
        category: 'Medición',
        description: 'Temporizador LCD de alto contraste sin ruido para sprints de Calcudoku y exámenes.',
        ctaLabel: 'Ver en Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.timer),
      },
    ],
  },
  editorial: {
    howToTitle: 'Cómo jugar a KenKen / Calcudoku online',
    howToIntro:
      'KenKen (también llamado Calcudoku o Mathdoku) combina la regla del cuadrado latino de Sudoku con las cuatro operaciones aritméticas básicas: suma (+), resta (−), multiplicación (×) y división (÷).',
    rules: [
      {
        title: '1. Regla de fila y columna (1 a N)',
        body: 'En un tablero 4×4 coloca los dígitos del 1 al 4 sin repetir en ninguna fila ni columna. En 5×5 usa del 1 al 5 y en 6×6 del 1 al 6.',
      },
      {
        title: '2. Jaulas con objetivo y operador',
        body: 'Cada región delimitada por bordes gruesos muestra un número objetivo y un operador (+, −, ×, ÷). Las jaulas de una sola celda toman directamente su valor.',
      },
      {
        title: '3. Resta y división sin orden fijo',
        body: 'En jaulas de 2 celdas con − o ÷, el orden no importa: 2÷ puede formarse con (1, 2), (2, 4) o (3, 6) porque 6 ÷ 3 = 2.',
      },
    ],
    strategiesTitle: 'Estrategias prácticas de resolución',
    strategies: [
      {
        title: 'Factoriza las jaulas de multiplicación',
        body: 'En 6×6, una jaula de 2 celdas con 20× solo puede ser {4, 5}. Una jaula lineal de 3 celdas con 6× es obligatoriamente {1, 2, 3}, descartando esos números del resto de la fila.',
      },
      {
        title: 'Usa el modo Notas / Candidatos',
        body: 'Activa Notas (tecla N) para apuntar posibles dígitos. Si dos celdas de una fila comparten el par {2, 5}, ninguna otra celda de esa fila podrá llevar 2 ni 5.',
      },
      {
        title: 'Suma total de fila y columna',
        body: 'Cada fila suma 10 en 4×4, 15 en 5×5 y 21 en 6×6. Sumar las jaulas completas contenidas en una fila revela al instante el valor de la celda restante.',
      },
    ],
    educationTitle: 'Valor educativo en clase y entrenamiento mental adulto',
    educationBody:
      'Frente a las fichas mecánicas repetitivas, Calcudoku integra cálculo mental con razonamiento lógico. En el ámbito educativo consolida tablas de multiplicar, divisores y comprobación de hipótesis en tableros 4×4; en adultos fortalece la memoria de trabajo y la agilidad numérica en 5×5 y 6×6, con opción de imprimir en papel.',
    whatsappGuideTitle: 'Retos por enlace y WhatsApp sin registro',
    whatsappGuideBody:
      'Cada tablero nace de una semilla determinista. Al pulsar Retar por WhatsApp o Copiar enlace, la URL #c= guarda tamaño, semilla, idioma, tiempo en segundos, errores, pistas y puntuación. Tu amigo o alumno abre exactamente el mismo puzle sin cuentas ni servidores, compara marcas al terminar y puede devolver la revancha.',
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿En qué se diferencian KenKen y Calcudoku?',
        a: 'Comparten exactamente las mismas reglas de cuadrado latino y jaulas aritméticas con +, −, × y ÷. Calcudoku es la denominación genérica más extendida para este tipo de puzles.',
      },
      {
        q: '¿Hace falta registrarse para enviar retos por WhatsApp?',
        a: 'No. Toda la información del puzle y tu marca viajan codificadas en el fragmento #c= del enlace, funcionando 100 % en el navegador sin servidor.',
      },
      {
        q: '¿Cómo se calculan la puntuación y el coste de las pistas?',
        a: 'Cada partida parte de una base según el tamaño (1.000 pts en 4×4, 1.600 en 5×5 y 2.400 en 6×6), resta puntos por segundo, 90 pts por cada comprobación con error y 120 pts por pista.',
      },
      {
        q: '¿Se puede repetir un número dentro de una jaula en L?',
        a: 'Sí, siempre que las celdas repetidas no estén en la misma fila ni columna. En jaulas rectas nunca puede repetirse un dígito; en jaulas dobladas de 3 o 4 celdas sí es posible.',
      },
      {
        q: '¿Puedo imprimir tableros para el aula o guardar una copia?',
        a: 'Sí. Pulsa Imprimir para obtener una hoja limpia sin anuncios ni menús, y usa Exportar / Importar JSON para respaldar tu historial y rachas.',
      },
    ],
    transparentNotice:
      'Juego de puzles lógico-matemáticos KenKen / Calcudoku 100 % en el cliente con retos compartibles por WhatsApp. Los retos se codifican en la URL sin servidor y todos los tableros, rachas y notas se ejecutan localmente en tu navegador sin llamadas a APIs de IA.',
  },
  footer: {
    tagline: 'KenKenCue — Puzles KenKen / Calcudoku 4×4, 5×5 y 6×6 deterministas y duelos por URL',
    canonicalLabel: 'Canónica',
  },
};
