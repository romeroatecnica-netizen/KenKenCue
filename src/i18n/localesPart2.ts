import { AMAZON_ES_SEARCH_PATHS, buildAmazonEsAffiliateUrl } from '../config/affiliate';
import type { TranslationBundle } from './types';

export const hi: TranslationBundle = {
  seo: {
    title: 'KenKenCue — KenKen / Calcudoku गणित पहेली और WhatsApp चैलेंज',
    description:
      'मुफ़्त में 4×4, 5×5 और 6×6 KenKen / Calcudoku ऑनलाइन खेलें — चारों संक्रियाएँ (+, -, ×, ÷), नोट्स, हिंट और WhatsApp चैलेंज लिंक के साथ।',
    howToName: 'KenKen / Calcudoku कैसे खेलें और WhatsApp चैलेंज भेजें',
    howToSteps: [
      {
        name: 'ग्रिड का आकार चुनें',
        text: '4×4 क्लासरूम (आसान), 5×5 मानक (मध्यम) या 6×6 चैलेंज (कठिन) चुनें या प्राप्त चैलेंज लिंक खोलें।',
      },
      {
        name: 'बिना दोहराए पंक्ति और स्तंभ भरें',
        text: '1 से N तक के अंक इस तरह भरें कि हर पंक्ति और स्तंभ में हर अंक केवल एक बार आए।',
      },
      {
        name: 'हर अंकगणितीय केज पूरा करें',
        text: 'जोड़ (+), घटाव (-), गुणा (×) और भाग (÷) से प्रत्येक केज का लक्ष्य मान प्राप्त करें।',
      },
      {
        name: 'WhatsApp पर दोस्तों को चुनौती दें',
        text: '#c= लिंक कॉपी करें या WhatsApp पर भेजें ताकि मित्र वही पहेली हल करें और समय की तुलना हो सके।',
      },
    ],
  },
  nav: {
    play: 'खेलें',
    howToPlay: 'नियम',
    stats: 'आँकड़े',
    faq: 'प्रश्न',
    languageLabel: 'भाषा',
  },
  hero: {
    h1: 'KenKen और Calcudoku गणित तर्क पहेली + WhatsApp चैलेंज',
    subtitle:
      '4×4, 5×5 और 6×6 ग्रिड पर चारों मूल संक्रियाओं (+, -, ×, ÷) के साथ मानसिक गणित और तर्क शक्ति बढ़ाएँ, और WhatsApp पर वही पहेली भेजकर समय की होड़ लगाएँ।',
    operationsSummary: '4 संक्रियाएँ (+, -, ×, ÷) · नोट्स व हिंट · बिना सर्वर URL मुकाबले',
  },
  controls: {
    sizeLabels: {
      4: '4×4 कक्षा / आसान',
      5: '5×5 मानक / मध्यम',
      6: '6×6 चैलेंज / कठिन',
    },
    sizeShort: {
      4: '4×4 आसान',
      5: '5×5 मध्यम',
      6: '6×6 कठिन',
    },
    dailyButton: 'दैनिक पहेली',
    newPuzzle: 'नया सीड',
    catalogLabel: 'सूची',
    seedLabel: 'सीड',
    notesOn: 'नोट्स: चालू',
    notesOff: 'नोट्स: बंद',
    erase: 'मिटाएँ',
    undo: 'पूर्ववत',
    check: 'जाँचें',
    hint: 'संकेत',
    hintCost: '-120 अंक',
    reset: 'बोर्ड साफ़ करें',
    soundOn: 'ध्वनि चालू',
    soundOff: 'मूक',
    print: 'प्रिंट करें',
  },
  metrics: {
    time: 'समय',
    secondsUnit: 'से',
    errors: 'त्रुटियाँ / जाँच',
    hints: 'संकेत',
    cells: 'खानें',
    score: 'अंक',
    pointsUnit: 'अंक',
  },
  feedback: {
    rowColConflict: 'पंक्ति या स्तंभ में अंक दोहराया गया है',
    cageConflict: 'केज की गणना लक्ष्य से मेल नहीं खाती',
    checkAllClear: 'भरे गए सभी खानें सही समाधान से मेल खाते हैं।',
    checkMistakesFound: '{count} गलत खानों को चिह्नित किया गया (-90 अंक)।',
    hintUsed: 'संकेत दिखाया गया (-120 अंक)।',
    solvedTitle: 'पहेली हल हो गई!',
    solvedSubtitle: 'सभी पंक्तियाँ, स्तंभ और केज सत्यापित हो चुके हैं।',
    playNext: 'अगली पहेली',
  },
  svg: {
    diagramTitle: 'KenKenCueSvg — केज प्रगति और मुकाबला आरेख',
    cageMapTitle: 'केज सत्यापन मानचित्र',
    duelTitle: 'मुकाबला तुलना',
    valid: 'सही',
    partial: 'जारी',
    conflict: 'त्रुटि',
    empty: 'खाली',
    you: 'आप',
    challenger: 'चुनौतीकर्ता',
    opsLabel: 'केज संक्रियाएँ',
  },
  challenge: {
    sectionTitle: 'लिंक और WhatsApp चैलेंज',
    playerNameLabel: 'आपका नाम / संक्षिप्त नाम (वैकल्पिक)',
    playerNamePlaceholder: 'जैसे: आरव या कक्षा 7',
    incomingTitle: 'चुनौती प्राप्त हुई',
    incomingDesc: '{name} से परिणाम की तुलना करने के लिए ठीक यही {size}×{size} पहेली ({seed}) हल करें।',
    openChallengeNote: 'खुला चैलेंज लिंक लोड हुआ — पहला मानक समय दर्ज करें!',
    benchmarkAttached: 'आपका रिकॉर्ड ({time}से · {errors} त्रुटियाँ · {hints} संकेत · {score} अंक) लिंक में जुड़ा है।',
    solveFirstNote: 'अभी साझा करने पर खुला चैलेंज जाएगा। अपना समय और स्कोर जोड़ने के लिए पहले हल करें।',
    whatsappBtn: 'WhatsApp पर चुनौती दें',
    copyLinkBtn: 'चैलेंज लिंक कॉपी करें',
    copied: 'लिंक कॉपी हुआ',
    rematchWhatsappBtn: 'WhatsApp पर रीमैच भेजें',
    rematchCopyBtn: 'रीमैच लिंक कॉपी करें',
    winLabel: 'जीत — आपने चुनौतीकर्ता को हराया!',
    lossLabel: 'चुनौतीकर्ता जीता — रीमैच भेजें!',
    tieLabel: 'बराबरी — बिल्कुल समान स्कोर व समय!',
    duelComparisonTitle: 'आमने-सामने परिणाम',
    metricCol: 'मापदंड',
    youCol: 'आप',
    challengerCol: 'चुनौतीकर्ता',
    whatsappShareSolved:
      'KenKenCue {size}×{size} चैलेंज ({seed}): मैंने {time}से में {errors} त्रुटि व {hints} संकेत के साथ ({score} अंक) हल किया। क्या आप मेरा समय तोड़ सकते हैं? {url}',
    whatsappShareOpen:
      'KenKenCue पर यह {size}×{size} KenKen / Calcudoku ({seed}) आज़माएँ! दोनों के लिए वही ग्रिड: {url}',
    whatsappRematch:
      'KenKenCue रीमैच! नया {size}×{size} ग्रिड ({seed})। मेरे {time}से ({score} अंक) को पछाड़ें: {url}',
  },
  stats: {
    title: 'प्रगति, मुकाबला इतिहास और JSON बैकअप',
    totalSolved: 'हल पहेलियाँ',
    currentStreak: 'वर्तमान स्ट्रीक',
    bestStreak: 'सर्वश्रेष्ठ स्ट्रीक',
    duelRecord: 'मुकाबले (जी-हा-ब)',
    bestMarksTitle: 'आकार के अनुसार सर्वश्रेष्ठ रिकॉर्ड',
    bestTime: 'सर्वश्रेष्ठ समय',
    bestScore: 'शीर्ष अंक',
    noRecordYet: 'अभी कोई रिकॉर्ड नहीं',
    recentDuelsTitle: 'हाल के मुकाबले',
    noDuelsYet: 'पहला मुकाबला दर्ज करने के लिए मिला हुआ #c= चैलेंज पूरा करें।',
    exportJson: 'JSON निर्यात',
    importJson: 'JSON आयात',
    importSuccess: 'JSON बैकअप सफलतापूर्वक आयात हुआ।',
    importError: 'अमान्य JSON बैकअप फ़ाइल।',
    clearConfirmBtn: 'डेटा रीसेट',
    printSheetNote: 'KenKenCue (kenkencue.bastelar.com) से मुद्रित — नियतात्मक गणित पहेली',
  },
  ads: {
    sponsoredLabel: 'विज्ञापन',
    slotMidTitle: 'Media.net रिस्पॉन्सिव विज्ञापन स्थान (मध्य)',
    slotBottomTitle: 'Media.net रिस्पॉन्सिव विज्ञापन स्थान (नीचे)',
  },
  affiliate: {
    title: 'अनुशंसित गणित पहेली पुस्तकें, कक्षा किट और डेस्क उपकरण',
    subtitle: 'ऑफ़लाइन अभ्यास के लिए चुनी हुई पहेली पुस्तकें, पेंसिल और साइलेंट टाइमर।',
    disclosure: 'Amazon.es सहयोगी लिंक (sponsored · nofollow)',
    legalDisclosure:
      'सहयोगी प्रकटीकरण: Amazon स्पेन एसोसिएट (amazon.es, ID bastelar-21) के रूप में, KenKenCue बिना किसी अतिरिक्त शुल्क के योग्य खरीदारी से आय अर्जित करता है।',
    contextualNote: 'कक्षा में या ऑफ़लाइन कागज़ पर हल करना पसंद करते हैं?',
    contextualCta: 'Amazon.es पर KenKen व Calcudoku पुस्तकें देखें',
    items: [
      {
        title: 'KenKen और Calcudoku अभ्यास पुस्तकें',
        category: 'पुस्तकें',
        description: 'दैनिक मस्तिष्क व्यायाम और गणित क्लब के लिए 4×4 से 9×9 तक क्रमिक संग्रह।',
        ctaLabel: 'Amazon.es पर देखें',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.books),
      },
      {
        title: 'कक्षा गणित तर्क बोर्ड गेम्स',
        category: 'शिक्षा',
        description: 'कक्षा में +, -, × और ÷ के अभ्यास हेतु पुन: उपयोग योग्य कार्ड और टाइल्स।',
        ctaLabel: 'Amazon.es पर देखें',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.classroom),
      },
      {
        title: 'सटीक मैकेनिकल पेंसिल (0.5 मिमी)',
        category: 'स्टेशनरी',
        description: 'कागज पर स्पष्ट नोट्स लिखने के लिए संतुलित ड्राफ्टिंग पेंसिल।',
        ctaLabel: 'Amazon.es पर देखें',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.pencils),
      },
      {
        title: 'साइलेंट डिजिटल स्टडी टाइमर',
        category: 'समय मापन',
        description: 'समयबद्ध पहेली अभ्यास और कक्षा के लिए स्पष्ट LCD टाइमर।',
        ctaLabel: 'Amazon.es पर देखें',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.timer),
      },
    ],
  },
  editorial: {
    howToTitle: 'KenKen / Calcudoku ऑनलाइन कैसे खेलें',
    howToIntro:
      'KenKen (जिसे Calcudoku या Mathdoku भी कहते हैं) सुडोकू की लैटिन-स्क्वायर पंक्ति/स्तंभ विशिष्टता को चारों मूल संक्रियाओं — जोड़ (+), घटाव (-), गुणा (×) और भाग (÷) — से जोड़ता है।',
    rules: [
      {
        title: '1. पंक्ति व स्तंभ नियम (1 से N)',
        body: '4×4 में 1–4, 5×5 में 1–5 और 6×6 में 1–6 के अंक हर पंक्ति व स्तंभ में बिना दोहराए रखें।',
      },
      {
        title: '2. मोटे बॉर्डर वाले केज और लक्ष्य',
        body: 'हर केज के कोने में लक्ष्य संख्या और संक्रिया (+, -, ×, ÷) लिखी होती है। एक सेल वाले केज में सीधे वही अंक आता है।',
      },
      {
        title: '3. घटाव व भाग में क्रम बंधन नहीं',
        body: '2-सेल के - या ÷ केज में क्रम मायने नहीं रखता: 2÷ में (1, 2), (2, 4) या (3, 6) हो सकता है।',
      },
    ],
    strategiesTitle: 'तेज़ हल करने की व्यावहारिक रणनीतियाँ',
    strategies: [
      {
        title: 'गुणा केज के गुणनखंड निकालें',
        body: '6×6 ग्रिड में 2-सेल 20× केवल {4, 5} हो सकता है और सीधी 3-सेल 6× हमेशा {1, 2, 3} होती है।',
      },
      {
        title: 'नोट्स मोड का उपयोग करें',
        body: 'संभावित अंक लिखने के लिए Notes (N कुंजी) चालू करें और पंक्तियों से जोड़े घटाएँ।',
      },
      {
        title: 'पंक्ति के कुल योग की जाँच',
        body: 'हर पंक्ति का योग 4×4 में 10, 5×5 में 15 और 6×6 में 21 होता है, जिससे बची हुई एक सेल तुरंत मिल जाती है।',
      },
    ],
    educationTitle: 'कक्षा शिक्षा और वयस्क मानसिक स्वास्थ्य में उपयोग',
    educationBody:
      'यांत्रिक अभ्यास के बजाय Calcudoku छात्रों में गुणनखंड और विभाज्यता की समझ विकसित करता है और वयस्कों की कार्यशील स्मृति को चुस्त रखता है, साथ ही प्रिंट विकल्प भी देता है।',
    whatsappGuideTitle: 'बिना सर्वर WhatsApp और URL चैलेंज',
    whatsappGuideBody:
      '#c= लिंक में आकार, सीड, भाषा, समय, त्रुटियाँ, संकेत और अंक सीधे एन्कोड होते हैं, ताकि दूसरा खिलाड़ी बिना लॉगिन वही बोर्ड हल कर सके और रीमैच भेज सके।',
    faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
    faqs: [
      {
        q: 'KenKen और Calcudoku में क्या अंतर है?',
        a: 'दोनों के नियम समान हैं: 1–N लैटिन स्क्वायर और +, -, ×, ÷ वाले केज।',
      },
      {
        q: 'क्या WhatsApp चैलेंज के लिए खाता बनाना ज़रूरी है?',
        a: 'नहीं। सब कुछ सीधे #c= URL हैश में सुरक्षित रहता है।',
      },
      {
        q: 'स्कोर और हिंट की कटौती कैसे तय होती है?',
        a: 'आधार स्कोर 1000 (4×4), 1600 (5×5) और 2400 (6×6) होता है, जिसमें से समय, प्रति त्रुटि 90 अंक और प्रति संकेत 120 अंक घटते हैं।',
      },
      {
        q: 'क्या L-आकार के केज में एक अंक दो बार आ सकता है?',
        a: 'हाँ, यदि दोनों सेल अलग पंक्ति और अलग स्तंभ में हों।',
      },
      {
        q: 'क्या मैं पहेलियाँ प्रिंट और बैकअप कर सकता हूँ?',
        a: 'हाँ, प्रिंट बटन और JSON निर्यात/आयात दोनों उपलब्ध हैं।',
      },
    ],
    transparentNotice:
      '100% क्लाइंट-साइड KenKen / Calcudoku पहेली गेम और साझा करने योग्य WhatsApp चैलेंज। चुनौतियाँ बिना बैकएंड के URL में एन्कोड होती हैं और सभी पहेलियाँ, स्ट्रीक व नोट्स बिना किसी AI API कॉल के स्थानीय रूप से ब्राउज़र में चलते हैं।',
  },
  footer: {
    tagline: 'KenKenCue — 4×4, 5×5 व 6×6 नियतात्मक KenKen / Calcudoku और URL मुकाबले',
    canonicalLabel: 'कैनोनिकल',
  },
};

export const ru: TranslationBundle = {
  seo: {
    title: 'KenKenCue — КенКен / Калькудоку онлайн и вызов в WhatsApp',
    description:
      'Играйте бесплатно в КенКен / Калькудоку 4×4, 5×5 и 6×6 онлайн со всеми четырьмя действиями (+, -, ×, ÷), заметками, подсказками и дуэлями в WhatsApp.',
    howToName: 'Как играть в КенКен / Калькудоку и отправить вызов в WhatsApp',
    howToSteps: [
      {
        name: 'Выберите размер сетки',
        text: 'Выберите 4×4 Учебный (Лёгкий), 5×5 Стандарт (Средний) или 6×6 Вызов (Сложный) либо откройте полученную ссылку.',
      },
      {
        name: 'Заполните строки и столбцы без повторов',
        text: 'Расставьте цифры от 1 до N так, чтобы в каждой строке и столбце каждая цифра встречалась ровно один раз.',
      },
      {
        name: 'Выполните условия всех блоков',
        text: 'Используйте сложение (+), вычитание (-), умножение (×) и деление (÷), чтобы получить целевое число в каждом блоке.',
      },
      {
        name: 'Бросьте вызов друзьям в WhatsApp',
        text: 'Скопируйте ссылку #c= или нажмите кнопку WhatsApp, чтобы сыграть точно такую же сетку и сравнить время.',
      },
    ],
  },
  nav: {
    play: 'Играть',
    howToPlay: 'Правила',
    stats: 'Статистика',
    faq: 'Вопросы',
    languageLabel: 'Язык',
  },
  hero: {
    h1: 'Логическая головоломка КенКен / Калькудоку и вызов в WhatsApp',
    subtitle:
      'Развивайте устный счёт и дедукцию на полях 4×4, 5×5 и 6×6 со всеми четырьмя операциями (+, -, ×, ÷) и соревнуйтесь с друзьями по ссылке в WhatsApp.',
    operationsSummary: '4 операции (+, -, ×, ÷) · Заметки и подсказки · Дуэли по URL без сервера',
  },
  controls: {
    sizeLabels: {
      4: '4×4 Класс / Лёгкий',
      5: '5×5 Стандарт / Средний',
      6: '6×6 Вызов / Сложный',
    },
    sizeShort: {
      4: '4×4 Лёгкий',
      5: '5×5 Средний',
      6: '6×6 Сложный',
    },
    dailyButton: 'Головоломка дня',
    newPuzzle: 'Новый сид',
    catalogLabel: 'Каталог',
    seedLabel: 'Сид',
    notesOn: 'Заметки: Вкл',
    notesOff: 'Заметки: Выкл',
    erase: 'Стереть',
    undo: 'Отменить',
    check: 'Проверить',
    hint: 'Подсказка',
    hintCost: '-120 очк.',
    reset: 'Очистить',
    soundOn: 'Звук вкл',
    soundOff: 'Без звука',
    print: 'Печать',
  },
  metrics: {
    time: 'Время',
    secondsUnit: 'с',
    errors: 'Ошибки / Пров.',
    hints: 'Подсказки',
    cells: 'Клетки',
    score: 'Очки',
    pointsUnit: 'очк.',
  },
  feedback: {
    rowColConflict: 'Повтор цифры в строке или столбце',
    cageConflict: 'Арифметика блока не совпадает с целью',
    checkAllClear: 'Все заполненные клетки совпадают с решением.',
    checkMistakesFound: 'Отмечено неверных клеток: {count} (-90 очк.).',
    hintUsed: 'Подсказка открыта (-120 очк.).',
    solvedTitle: 'Головоломка решена!',
    solvedSubtitle: 'Все строки, столбцы и арифметические блоки верны.',
    playNext: 'Следующая',
  },
  svg: {
    diagramTitle: 'KenKenCueSvg — Схема блоков и дуэли',
    cageMapTitle: 'Карта проверки блоков',
    duelTitle: 'Сравнение дуэли',
    valid: 'Верно',
    partial: 'В процессе',
    conflict: 'Конфликт',
    empty: 'Пусто',
    you: 'Вы',
    challenger: 'Соперник',
    opsLabel: 'Операции блоков',
  },
  challenge: {
    sectionTitle: 'Вызов по ссылке и WhatsApp',
    playerNameLabel: 'Ваше имя или инициалы (Необязательно)',
    playerNamePlaceholder: 'Напр. Алексей или 6Б',
    incomingTitle: 'Получен вызов',
    incomingDesc: 'Решите точно такую же сетку {size}×{size} ({seed}), чтобы сравнить результат с {name}.',
    openChallengeNote: 'Открытый вызов загружен — установите первое время!',
    benchmarkAttached: 'Ваш результат ({time}с · {errors} ош. · {hints} подск. · {score} очк.) зашит в ссылку.',
    solveFirstNote: 'Сейчас отправится открытый вызов. Сначала решите, чтобы прикрепить время и очки.',
    whatsappBtn: 'Вызвать в WhatsApp',
    copyLinkBtn: 'Копировать ссылку',
    copied: 'Ссылка скопирована',
    rematchWhatsappBtn: 'Реванш в WhatsApp',
    rematchCopyBtn: 'Ссылка на реванш',
    winLabel: 'ПОБЕДА — Вы обошли соперника!',
    lossLabel: 'СОПЕРНИК ПОБЕДИЛ — Отправьте реванш!',
    tieLabel: 'ТОЧНАЯ НИЧЬЯ — Полное равенство!',
    duelComparisonTitle: 'Итоги дуэли',
    metricCol: 'Показатель',
    youCol: 'Вы',
    challengerCol: 'Соперник',
    whatsappShareSolved:
      'Вызов KenKenCue {size}×{size} ({seed}): решено за {time}с, ошибок: {errors}, подсказок: {hints} ({score} очк.). Обгонишь? {url}',
    whatsappShareOpen:
      'Попробуй этот КенКен / Калькудоку {size}×{size} ({seed}) на KenKenCue! Одна и та же сетка: {url}',
    whatsappRematch:
      'Реванш KenKenCue! Новая сетка {size}×{size} ({seed}). Побей мои {time}с ({score} очк.): {url}',
  },
  stats: {
    title: 'Прогресс, история дуэлей и резервная копия JSON',
    totalSolved: 'Решено',
    currentStreak: 'Текущая серия',
    bestStreak: 'Лучшая серия',
    duelRecord: 'Дуэли (П-Пр-Н)',
    bestMarksTitle: 'Рекорды по размерам',
    bestTime: 'Лучшее время',
    bestScore: 'Макс. очков',
    noRecordYet: 'Пока нет рекорда',
    recentDuelsTitle: 'Недавние дуэли',
    noDuelsYet: 'Завершите вызов по ссылке #c=, чтобы записать первую дуэль.',
    exportJson: 'Экспорт JSON',
    importJson: 'Импорт JSON',
    importSuccess: 'Резервная копия JSON успешно загружена.',
    importError: 'Некорректный JSON-файл резервной копии.',
    clearConfirmBtn: 'Сбросить данные',
    printSheetNote: 'Напечатано с KenKenCue (kenkencue.bastelar.com) — Детерминированный Калькудоку',
  },
  ads: {
    sponsoredLabel: 'Реклама',
    slotMidTitle: 'Адаптивный рекламный блок Media.net (Центр)',
    slotBottomTitle: 'Адаптивный рекламный блок Media.net (Подвал)',
  },
  affiliate: {
    title: 'Сборники задач, учебные наборы и настольные принадлежности',
    subtitle: 'Подборка книг по Калькудоку, материалов для класса, карандашей и бесшумных таймеров.',
    disclosure: 'Партнёрские ссылки Amazon.es (sponsored · nofollow)',
    legalDisclosure:
      'Раскрытие информации об аффилиации: как участник партнёрской программы Amazon Испания (amazon.es, тег bastelar-21), KenKenCue получает комиссию за квалифицированные покупки без дополнительных затрат для вас.',
    contextualNote: 'Предпочитаете решать на бумаге в классе или офлайн?',
    contextualCta: 'Смотреть книги KenKen и Calcudoku на Amazon.es',
    items: [
      {
        title: 'Книги с головоломками KenKen и Calcudoku',
        category: 'Книги',
        description: 'Сборники от 4×4 до 9×9 для ежедневной тренировки ума и математических кружков.',
        ctaLabel: 'Смотреть на Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.books),
      },
      {
        title: 'Настольные математические наборы для класса',
        category: 'Обучение',
        description: 'Карточки и поля для отработки +, -, × и ÷ на уроках математики.',
        ctaLabel: 'Смотреть на Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.classroom),
      },
      {
        title: 'Механические карандаши 0,5 мм',
        category: 'Канцелярия',
        description: 'Удобные чертёжные карандаши для аккуратных пометок кандидатов на бумаге.',
        ctaLabel: 'Смотреть на Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.pencils),
      },
      {
        title: 'Бесшумный настольный таймер',
        category: 'Хронометраж',
        description: 'Контрастный LCD-таймер без тиканья для скоростного решения и занятий.',
        ctaLabel: 'Смотреть на Amazon.es',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.timer),
      },
    ],
  },
  editorial: {
    howToTitle: 'Как играть в КенКен / Калькудоку онлайн',
    howToIntro:
      'КенКен (Калькудоку) объединяет правила латинского квадрата из судоку с четырьмя базовыми арифметическими действиями: сложением (+), вычитанием (-), умножением (×) и делением (÷).',
    rules: [
      {
        title: '1. Правило строк и столбцов (1 до N)',
        body: 'На поле 4×4 расставьте 1–4, на 5×5 — 1–5, на 6×6 — 1–6 без повторов в каждой строке и столбце.',
      },
      {
        title: '2. Блоки с целевым числом и операцией',
        body: 'В углу жирно обведённого блока указаны цель и знак (+, -, ×, ÷). Одиночная клетка равна указанному числу.',
      },
      {
        title: '3. Порядок для - и ÷ не важен',
        body: 'В двухклеточном блоке 2÷ подойдут пары (1, 2), (2, 4) или (3, 6).',
      },
    ],
    strategiesTitle: 'Практические приёмы решения',
    strategies: [
      {
        title: 'Раскладывайте произведения на множители',
        body: 'На поле 6×6 блок из двух клеток 20× — это только {4, 5}, а прямая тройка 6× — всегда {1, 2, 3}.',
      },
      {
        title: 'Ведите заметки кандидатов',
        body: 'Режим Заметок (клавиша N) помогает находить скрытые пары в строках и столбцах.',
      },
      {
        title: 'Используйте сумму строки',
        body: 'Сумма цифр строки равна 10 (4×4), 15 (5×5) и 21 (6×6) — это мгновенно открывает оставшуюся клетку.',
      },
    ],
    educationTitle: 'Польза для учёбы и тренировки памяти взрослых',
    educationBody:
      'В отличие от однообразных примеров, Калькудоку превращает арифметику в логическую задачу. Школьники закрепляют таблицу умножения и делители на 4×4, а взрослые тренируют рабочую память на 5×5 и 6×6 или печатают листы на бумаге.',
    whatsappGuideTitle: 'Вызовы по ссылке и WhatsApp без сервера',
    whatsappGuideBody:
      'Хэш #c= в ссылке хранит размер, сид, язык, время, ошибки, подсказки и очки. Друг открывает ту же головоломку без регистрации, сравнивает итог и отправляет реванш.',
    faqTitle: 'Часто задаваемые вопросы',
    faqs: [
      {
        q: 'Чем отличаются КенКен и Калькудоку?',
        a: 'Правила едины: латинский квадрат 1–N и арифметические блоки с +, -, × и ÷.',
      },
      {
        q: 'Нужен ли аккаунт для вызовов в WhatsApp?',
        a: 'Нет, все параметры передаются прямо в фрагменте URL #c= без сервера.',
      },
      {
        q: 'Как начисляются очки и штрафы за подсказки?',
        a: 'База: 1000 (4×4), 1600 (5×5), 2400 (6×6), минус время, 90 очков за ошибку при проверке и 120 за подсказку.',
      },
      {
        q: 'Могут ли цифры повторяться в Г-образном блоке?',
        a: 'Да, если клетки не лежат в одной строке или одном столбце.',
      },
      {
        q: 'Можно ли распечатать сетку и сохранить прогресс?',
        a: 'Да, доступны чистая печать и экспорт/импорт JSON.',
      },
    ],
    transparentNotice:
      '100% клиентская игра КенКен / Калькудоку с дуэлями через WhatsApp. Вызовы кодируются в URL без сервера, а история, серии и заметки хранятся локально в браузере без запросов к ИИ-API.',
  },
  footer: {
    tagline: 'KenKenCue — Детерминированные головоломки КенКен / Калькудоку 4×4, 5×5, 6×6 и дуэли по URL',
    canonicalLabel: 'Канонический',
  },
};

export const zh: TranslationBundle = {
  seo: {
    title: 'KenKenCue — 肯肯谜题 / 聪明格在线益智与 WhatsApp 对战',
    description:
      '免费在线畅玩 4×4、5×5 和 6×6 肯肯谜题（Calcudoku），涵盖加减乘除 (+, -, ×, ÷)、候选笔记、提示与 WhatsApp 链接对战。',
    howToName: '如何游玩肯肯谜题（Calcudoku）并发起 WhatsApp 挑战',
    howToSteps: [
      {
        name: '选择棋盘尺寸',
        text: '选择 4×4 课堂（简单）、5×5 标准（中等）或 6×6 挑战（困难），或直接打开好友发来的挑战链接。',
      },
      {
        name: '行列数字不重复',
        text: '填入 1 至 N 的数字，使每一行和每一列都恰好包含每个数字一次。',
      },
      {
        name: '满足每个运算区目标',
        text: '利用加法 (+)、减法 (-)、乘法 (×) 与除法 (÷)，让粗线框内的数字算出左上角目标值。',
      },
      {
        name: '通过 WhatsApp 挑战好友',
        text: '复制 #c= 链接或点击 WhatsApp 挑战，让好友解同一盘棋并对比用时与得分。',
      },
    ],
  },
  nav: {
    play: '开始解题',
    howToPlay: '规则说明',
    stats: '战绩与备份',
    faq: '常见问题',
    languageLabel: '语言',
  },
  hero: {
    h1: 'KenKen 肯肯 / Calcudoku 聪明格数学谜题与 WhatsApp 对战',
    subtitle:
      '在 4×4、5×5 和 6×6 网格中综合运用加减乘除 (+, -, ×, ÷) 锻炼心算与逻辑推理，并把同一道题通过 WhatsApp 发给好友竞速。',
    operationsSummary: '四则运算 (+, -, ×, ÷) · 候选笔记与提示 · 无后端 URL 链接对战',
  },
  controls: {
    sizeLabels: {
      4: '4×4 课堂 / 简单',
      5: '5×5 标准 / 中等',
      6: '6×6 挑战 / 困难',
    },
    sizeShort: {
      4: '4×4 简单',
      5: '5×5 中等',
      6: '6×6 困难',
    },
    dailyButton: '每日一题',
    newPuzzle: '新种子',
    catalogLabel: '题库',
    seedLabel: '种子',
    notesOn: '笔记：开启',
    notesOff: '笔记：关闭',
    erase: '清除',
    undo: '撤销',
    check: '检查',
    hint: '提示',
    hintCost: '-120 分',
    reset: '清空棋盘',
    soundOn: '音效开',
    soundOff: '静音',
    print: '打印试卷',
  },
  metrics: {
    time: '用时',
    secondsUnit: '秒',
    errors: '错误 / 检查',
    hints: '提示',
    cells: '已填格',
    score: '得分',
    pointsUnit: '分',
  },
  feedback: {
    rowColConflict: '同一行或同一列存在重复数字',
    cageConflict: '运算区结果与目标不符',
    checkAllClear: '当前已填数字全部符合唯一解。',
    checkMistakesFound: '已标出 {count} 个错误单元格（-90 分）。',
    hintUsed: '已揭示一格提示（-120 分）。',
    solvedTitle: '解题成功！',
    solvedSubtitle: '所有行列及四则运算区均已验证无误。',
    playNext: '下一题',
  },
  svg: {
    diagramTitle: 'KenKenCueSvg — 运算区进度与对战图解',
    cageMapTitle: '运算区校验示意图',
    duelTitle: '双人对战对比',
    valid: '已完成',
    partial: '进行中',
    conflict: '冲突',
    empty: '未填',
    you: '你',
    challenger: '挑战者',
    opsLabel: '运算类型分布',
  },
  challenge: {
    sectionTitle: '链接与 WhatsApp 挑战',
    playerNameLabel: '你的昵称或缩写（选填）',
    playerNamePlaceholder: '例如：小陈 或 六年级2班',
    incomingTitle: '收到好友挑战',
    incomingDesc: '解出这道完全相同的 {size}×{size} 题目（{seed}），与 {name} 对比成绩。',
    openChallengeNote: '已加载开放挑战链接——快来创造首个基准成绩！',
    benchmarkAttached: '你的成绩（{time}秒 · {errors}错误 · {hints}提示 · {score}分）已编码至链接中。',
    solveFirstNote: '现在分享将发送开放挑战；先完成本题即可把用时与分数写入链接。',
    whatsappBtn: '在 WhatsApp 发起挑战',
    copyLinkBtn: '复制挑战链接',
    copied: '已复制链接',
    rematchWhatsappBtn: '通过 WhatsApp 发再战书',
    rematchCopyBtn: '复制再战链接',
    winLabel: '获胜 — 你超越了挑战者！',
    lossLabel: '挑战者胜出 — 发送一局再战！',
    tieLabel: '平局 — 用时与得分完全一致！',
    duelComparisonTitle: '成绩正面对比',
    metricCol: '项目',
    youCol: '你',
    challengerCol: '挑战者',
    whatsappShareSolved:
      'KenKenCue {size}×{size} 挑战（{seed}）：我用时 {time} 秒、{errors} 次错误、{hints} 次提示（{score} 分）解出！敢来破纪录吗？{url}',
    whatsappShareOpen:
      '来试试 KenKenCue 这道 {size}×{size} 肯肯 / 聪明格题（{seed}）！同一盘棋局： {url}',
    whatsappRematch:
      'KenKenCue 再战一局！全新 {size}×{size} 棋盘（{seed}），来挑战我的 {time} 秒（{score} 分）：{url}',
  },
  stats: {
    title: '个人统计、对战记录与 JSON 备份',
    totalSolved: '已解题数',
    currentStreak: '当前连胜',
    bestStreak: '最高连胜',
    duelRecord: '对战战绩（胜-负-平）',
    bestMarksTitle: '各尺寸最佳纪录',
    bestTime: '最快用时',
    bestScore: '最高得分',
    noRecordYet: '暂无记录',
    recentDuelsTitle: '最近对战',
    noDuelsYet: '完成收到的 #c= 挑战链接后，将在此记录对战结果。',
    exportJson: '导出 JSON',
    importJson: '导入 JSON',
    importSuccess: 'JSON 备份导入成功。',
    importError: '无效的 JSON 备份文件。',
    clearConfirmBtn: '重置数据',
    printSheetNote: '打印自 KenKenCue (kenkencue.bastelar.com) — 确定性拉丁方算术谜题',
  },
  ads: {
    sponsoredLabel: '广告',
    slotMidTitle: 'Media.net 自适应展示广告位（中部）',
    slotBottomTitle: 'Media.net 自适应展示广告位（底部）',
  },
  affiliate: {
    title: '精选数学谜题书籍、教学教具与桌面工具',
    subtitle: '适合离线练习与课堂教学的聪明格题集、自动铅笔与静音计时器。',
    disclosure: 'Amazon.es 联盟推广链接 (sponsored · nofollow)',
    legalDisclosure:
      '联盟披露声明：作为 Amazon 西班牙联盟伙伴（amazon.es，ID：bastelar-21），KenKenCue 会从符合条件的购买中获得佣金，但不会增加您的任何费用。',
    contextualNote: '更喜欢在课堂或离线用纸笔解题？',
    contextualCta: '在 Amazon.es 浏览 KenKen 与 Calcudoku 图书',
    items: [
      {
        title: '肯肯谜题 / 聪明格进阶题集',
        category: '图书练习',
        description: '涵盖 4×4 至 9×9 的分级纸质题库，适合成人日常脑力训练与数学社团。',
        ctaLabel: '前往 Amazon.es 查看',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.books),
      },
      {
        title: '课堂数理逻辑教具套装',
        category: '教育教具',
        description: '可擦写逻辑底板与数字块，辅助中小学强化加减乘除 (+, -, ×, ÷) 思维。',
        ctaLabel: '前往 Amazon.es 查看',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.classroom),
      },
      {
        title: '0.5mm 精密绘图自动铅笔',
        category: '文具',
        description: '重心平衡、配备精细橡皮，方便在纸上整洁记录候选数字。',
        ctaLabel: '前往 Amazon.es 查看',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.pencils),
      },
      {
        title: '桌面静音数字计时器',
        category: '计时工具',
        description: '高对比度无声液晶计时器，适合限时解题训练与课堂测验。',
        ctaLabel: '前往 Amazon.es 查看',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.timer),
      },
    ],
  },
  editorial: {
    howToTitle: 'KenKen 肯肯 / Calcudoku 聪明格玩法指南',
    howToIntro:
      'KenKen（又称 Calcudoku 或聪明格）将数独的拉丁方行列不重复规则与四种基础算术运算——加法 (+)、减法 (-)、乘法 (×) 与除法 (÷) 融为一体。',
    rules: [
      {
        title: '1. 行列拉丁方规则（1 至 N）',
        body: '4×4 填入 1–4，5×5 填入 1–5，6×6 填入 1–6，同行同列绝不重复。',
      },
      {
        title: '2. 粗框运算区与目标',
        body: '每个粗框左上角标有目标数字与运算符 (+, -, ×, ÷)。单格区直接等于所标数字。',
      },
      {
        title: '3. 减法与除法不限顺序',
        body: '两格 - 或 ÷ 区域中数字顺序随意，例如 2÷ 可由 (1, 2)、(2, 4) 或 (3, 6) 组成。',
      },
    ],
    strategiesTitle: '实用解题技巧（因数分解与笔记）',
    strategies: [
      {
        title: '优先分解乘法目标',
        body: '在 6×6 中，两格 20× 只能是 {4, 5}；直线三格 6× 必为 {1, 2, 3}。',
      },
      {
        title: '善用候选笔记模式',
        body: '开启笔记（快捷键 N）标记可能数字，利用隐性数对快速排除同行干扰项。',
      },
      {
        title: '利用行列总和反推',
        body: '4×4 每行和为 10，5×5 为 15，6×6 为 21，可迅速算出单个突出格的值。',
      },
    ],
    educationTitle: '课堂教学价值与成人脑力锻炼',
    educationBody:
      '不同于机械刷题，聪明格把四则心算变成主动推理。学生可在 4×4 课堂版中巩固乘除因数，成人则在 5×5 与 6×6 中锻炼工作记忆，并可一键打印无广告纸质练习卷。',
    whatsappGuideTitle: '无需服务器的 URL 与 WhatsApp 对战',
    whatsappGuideBody:
      '所有棋盘均由种子确定性生成，#c= 链接内置尺寸、种子、语言、用时、错误数、提示数与得分，好友免注册即可打开同一题比拼并回敬再战。',
    faqTitle: '常见问题解答',
    faqs: [
      {
        q: 'KenKen 和 Calcudoku 有什么区别？',
        a: '两者核心规则完全一致：1–N 行列不重复 + +, -, ×, ÷ 运算区。',
      },
      {
        q: '发起 WhatsApp 挑战需要注册或联网服务器吗？',
        a: '不需要，全部信息都编码在 #c= 网址片段中，纯本地运行。',
      },
      {
        q: '分数和提示扣分如何计算？',
        a: '基础分分别为 1,000（4×4）、1,600（5×5）、2,400（6×6），按秒扣分，每次检查错误扣 90 分，每次提示扣 120 分。',
      },
      {
        q: 'L 形运算区里允许出现相同数字吗？',
        a: '只要两个相同数字不在同一行也不在同一列，就可以出现。',
      },
      {
        q: '可以打印题目和备份记录吗？',
        a: '支持，点击“打印试卷”与“导出 / 导入 JSON”即可。',
      },
    ],
    transparentNotice:
      '100% 纯浏览器端 KenKen / Calcudoku 数学逻辑谜题与 WhatsApp 对战工具。挑战通过 URL 编码实现而无需后端，所有已解题目、连胜纪录与笔记均保存在本地浏览器中，不调用任何 AI 接口。',
  },
  footer: {
    tagline: 'KenKenCue — 4×4、5×5 与 6×6 确定性 KenKen / Calcudoku 谜题与 URL 对战',
    canonicalLabel: '规范网址',
  },
};

export const ja: TranslationBundle = {
  seo: {
    title: 'KenKenCue — 賢くなるパズル KenKen / Calcudoku＆WhatsApp対戦',
    description:
      '四則演算 (+, -, ×, ÷) を使った 4×4・5×5・6×6 の KenKen / Calcudoku パズルを無料プレイ。メモ機能・ヒント・WhatsApp対戦リンク対応。',
    howToName: 'KenKen / Calcudoku の遊び方と WhatsApp チャレンジの送り方',
    howToSteps: [
      {
        name: '盤面サイズを選ぶ',
        text: '4×4 学習用（初級）、5×5 標準（中級）、6×6 挑戦（上級）を選ぶか、届いた対戦リンクを開きます。',
      },
      {
        name: 'タテ・ヨコに重複なく数字を入れる',
        text: 'すべての行と列に 1 から N までの数字が1回ずつ入るように配置します。',
      },
      {
        name: '各ブロックの計算目標を満たす',
        text: '加算 (+)、減算 (-)、乗算 (×)、除算 (÷) を使って太枠内の数字が目標値になるようにします。',
      },
      {
        name: 'WhatsApp で友達に挑戦する',
        text: '#c= リンクをコピーするか WhatsApp で共有して、同じ問題でタイムとスコアを競います。',
      },
    ],
  },
  nav: {
    play: 'プレイ',
    howToPlay: 'ルール',
    stats: '記録・保存',
    faq: 'FAQ',
    languageLabel: '言語',
  },
  hero: {
    h1: 'KenKen・Calcudoku 四則演算ロジックパズル＆WhatsApp対戦',
    subtitle:
      '4×4・5×5・6×6 の盤面で四則演算 (+, -, ×, ÷) と論理的思考を鍛え、同じ問題を WhatsApp リンクで共有してタイムを競えます。',
    operationsSummary: '四則演算 (+, -, ×, ÷) · メモ＆ヒント · サーバー不要URL対戦',
  },
  controls: {
    sizeLabels: {
      4: '4×4 授業 / 初級',
      5: '5×5 標準 / 中級',
      6: '6×6 挑戦 / 上級',
    },
    sizeShort: {
      4: '4×4 初級',
      5: '5×5 中級',
      6: '6×6 上級',
    },
    dailyButton: '今日のパズル',
    newPuzzle: '新しいシード',
    catalogLabel: 'カタログ',
    seedLabel: 'シード',
    notesOn: 'メモ：ON',
    notesOff: 'メモ：OFF',
    erase: '消去',
    undo: '戻す',
    check: 'チェック',
    hint: 'ヒント',
    hintCost: '-120点',
    reset: '盤面クリア',
    soundOn: '効果音ON',
    soundOff: '消音',
    print: '印刷する',
  },
  metrics: {
    time: 'タイム',
    secondsUnit: '秒',
    errors: 'ミス / 確認',
    hints: 'ヒント',
    cells: '入力数',
    score: 'スコア',
    pointsUnit: '点',
  },
  feedback: {
    rowColConflict: '行または列に同じ数字が重複しています',
    cageConflict: 'ブロックの計算が目標と一致しません',
    checkAllClear: '入力済みのマスはすべて正解と一致しています。',
    checkMistakesFound: '{count} 個の誤りを強調表示しました（-90点）。',
    hintUsed: 'ヒントを表示しました（-120点）。',
    solvedTitle: 'パズル完成！',
    solvedSubtitle: 'すべての行・列・計算ブロックが正しく揃いました。',
    playNext: '次の問題へ',
  },
  svg: {
    diagramTitle: 'KenKenCueSvg — ブロック進捗＆対戦図',
    cageMapTitle: 'ブロック検証マップ',
    duelTitle: '対戦スコア比較',
    valid: '正解',
    partial: '入力中',
    conflict: 'エラー',
    empty: '未入力',
    you: 'あなた',
    challenger: '相手',
    opsLabel: '演算ブロック内訳',
  },
  challenge: {
    sectionTitle: 'リンク＆WhatsApp 対戦',
    playerNameLabel: '名前またはイニシャル（任意）',
    playerNamePlaceholder: '例：ケンタ / 6年1組',
    incomingTitle: '対戦チャレンジが届きました',
    incomingDesc: '{name} さんと同じ {size}×{size} 問題（{seed}）を解いて記録を比べましょう。',
    openChallengeNote: 'オープン対戦リンクを読み込みました — 最初の記録を作ろう！',
    benchmarkAttached: 'あなたの記録（{time}秒 · {errors}ミス · {hints}ヒント · {score}点）がリンクに含まれています。',
    solveFirstNote: '今共有するとオープン対戦になります。先にクリアするとタイムとスコアがリンクに記録されます。',
    whatsappBtn: 'WhatsAppで挑戦する',
    copyLinkBtn: '対戦リンクをコピー',
    copied: 'コピー完了',
    rematchWhatsappBtn: 'WhatsAppで再戦を送る',
    rematchCopyBtn: '再戦リンクをコピー',
    winLabel: '勝利 — 挑戦者の記録を上回りました！',
    lossLabel: '相手の勝利 — 再戦を申し込みましょう！',
    tieLabel: '引き分け — 同タイム・同スコア！',
    duelComparisonTitle: '対戦結果比較',
    metricCol: '項目',
    youCol: 'あなた',
    challengerCol: '相手',
    whatsappShareSolved:
      'KenKenCue {size}×{size} チャレンジ（{seed}）を {time}秒・ミス{errors}・ヒント{hints}（{score}点）でクリア！記録に挑戦してみよう: {url}',
    whatsappShareOpen:
      'KenKenCue で {size}×{size} の KenKen / Calcudoku（{seed}）に挑戦しよう！同じ盤面で勝負: {url}',
    whatsappRematch:
      'KenKenCue 再戦！新しい {size}×{size} 盤面（{seed}）で {time}秒（{score}点）を超えられる？ {url}',
  },
  stats: {
    title: '学習記録・対戦履歴・JSONバックアップ',
    totalSolved: 'クリア数',
    currentStreak: '現在の連続記録',
    bestStreak: '最高連続記録',
    duelRecord: '対戦成績 (勝-敗-分)',
    bestMarksTitle: 'サイズ別ベスト記録',
    bestTime: '最速タイム',
    bestScore: '最高スコア',
    noRecordYet: '記録なし',
    recentDuelsTitle: '最近の対戦',
    noDuelsYet: '受信した #c= 対戦リンクをクリアするとここに対戦履歴が残ります。',
    exportJson: 'JSONエクスポート',
    importJson: 'JSONインポート',
    importSuccess: 'JSONバックアップを読み込みました。',
    importError: '無効なJSONバックアップファイルです。',
    clearConfirmBtn: '記録を初期化',
    printSheetNote: 'KenKenCue (kenkencue.bastelar.com) より印刷 — 決定論的四則演算ロジックパズル',
  },
  ads: {
    sponsoredLabel: '広告',
    slotMidTitle: 'Media.net レスポンシブ広告枠（ページ中段）',
    slotBottomTitle: 'Media.net レスポンシブ広告枠（ページ下部）',
  },
  affiliate: {
    title: 'おすすめの算数パズル本・教材・デスク用品',
    subtitle: '紙面での反復練習や授業に役立つ Calcudoku 書籍・シャープペンシル・静音タイマー。',
    disclosure: 'Amazon.es アフィリエイトリンク (sponsored · nofollow)',
    legalDisclosure:
      'アフィリエイト開示：Amazon スペイン アソシエイト（amazon.es、タグ bastelar-21）として、KenKenCue は適格販売により収入を得ています（お客様への追加費用はありません）。',
    contextualNote: '授業やオフラインで紙に書いて解きたいですか？',
    contextualCta: 'Amazon.es で KenKen・Calcudoku 問題集を見る',
    items: [
      {
        title: 'KenKen・Calcudoku パズル問題集',
        category: '書籍・問題集',
        description: '4×4 から 9×9 まで段階的に取り組める、大人の脳トレ・算数クラブ向け書籍。',
        ctaLabel: 'Amazon.es で見る',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.books),
      },
      {
        title: '教室向け算数ロジック教材セット',
        category: '教育教材',
        description: '四則演算 (+, -, ×, ÷) を楽しく定着させるカード＆ボード教材。',
        ctaLabel: 'Amazon.es で見る',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.classroom),
      },
      {
        title: '製図用 0.5mm シャープペンシル',
        category: '文房具',
        description: '候補のメモを紙に細かくきれいに書き込める低重心シャープペンシル。',
        ctaLabel: 'Amazon.es で見る',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.pencils),
      },
      {
        title: '静音デジタル学習タイマー',
        category: 'タイマー',
        description: '音が気にならず視認性の高い卓上タイマー。タイムアタックや授業に最適。',
        ctaLabel: 'Amazon.es で見る',
        href: buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.timer),
      },
    ],
  },
  editorial: {
    howToTitle: 'KenKen / Calcudoku の遊び方',
    howToIntro:
      'KenKen（別名 Calcudoku / 賢くなるパズル）は、数独のラテン方陣ルールと四則演算（足し算 +、引き算 -、掛け算 ×、割り算 ÷）を組み合わせた論理パズルです。',
    rules: [
      {
        title: '1. タテ・ヨコの重複禁止ルール (1〜N)',
        body: '4×4 なら 1〜4、5×5 なら 1〜5、6×6 なら 1〜6 の数字を各行・各列に1つずつ入れます。',
      },
      {
        title: '2. 太枠（ブロック）の目標値と演算子',
        body: '太枠の左上にある目標数字と演算子 (+, -, ×, ÷) を満たすように数字を選びます。1マスのブロックはその数字が入ります。',
      },
      {
        title: '3. 引き算と割り算は順序自由',
        body: '2マスの - や ÷ では大小の順序を問いません。2÷ なら (1, 2)・(2, 4)・(3, 6) が当てはまります。',
      },
    ],
    strategiesTitle: '素早く解くための実践テクニック',
    strategies: [
      {
        title: '掛け算ブロックの素因数分解',
        body: '6×6 の2マス「20×」は {4, 5} のみ、直線3マスの「6×」は {1, 2, 3} に即確定します。',
      },
      {
        title: 'メモ（候補数字）モードの活用',
        body: 'メモ機能（Nキー）で候補を書き込み、同じ行・列のペアから他のマスの候補を削ります。',
      },
      {
        title: '行・列の合計値を利用する',
        body: '1行の合計は 4×4 で 10、5×5 で 15、6×6 で 21 になるため、残る1マスを引き算で即座に特定できます。',
      },
    ],
    educationTitle: '教育現場での活用と大人の脳トレーニング',
    educationBody:
      '単なる計算ドリルと異なり、四則演算と論理的消去法を同時に鍛えられます。児童は 4×4 で約数や九九の感覚を養い、大人は 5×5・6×6 でワーキングメモリを鍛え、広告なしの印刷シートも活用できます。',
    whatsappGuideTitle: 'サーバー不要の WhatsApp・URL 対戦',
    whatsappGuideBody:
      '#c= ハッシュに盤面サイズ・シード・言語・秒数・ミス数・ヒント数・スコアを埋め込むため、登録不要で相手と全く同じ問題を解き、結果を比較して再戦を送れます。',
    faqTitle: 'よくある質問',
    faqs: [
      {
        q: 'KenKen と Calcudoku に違いはありますか？',
        a: '基本ルールは同じで、1〜N のラテン方陣と +, -, ×, ÷ ブロックを組み合わせたパズルです。',
      },
      {
        q: 'WhatsApp 対戦にアカウント登録は必要ですか？',
        a: '不要です。すべての対戦情報が URL の #c= に保存され、ブラウザのみで完結します。',
      },
      {
        q: 'スコアとヒントのペナルティはどのように計算されますか？',
        a: '基礎点は 4×4 が 1,000点、5×5 が 1,600点、6×6 が 2,400点で、経過秒数・チェック誤り（-90点）・ヒント（-120点）が減点されます。',
      },
      {
        q: 'L字型ブロックの中に同じ数字を入れてもよいですか？',
        a: '同じ行・同じ列に並ばない位置であれば重複して構いません。',
      },
      {
        q: '問題の印刷やデータのバックアップはできますか？',
        a: 'はい、「印刷する」ボタンと JSON エクスポート／インポート機能をご利用いただけます。',
      },
    ],
    transparentNotice:
      '100% クライアントサイドで動作する KenKen / Calcudoku 算数ロジックパズル＆WhatsApp 対戦アプリです。対戦データはサーバーを使わず URL にエンコードされ、クリア履歴・連続記録・メモはすべてお使いのブラウザ内にローカル保存され、AI API 呼び出しは一切行いません。',
  },
  footer: {
    tagline: 'KenKenCue — 決定論的 4×4・5×5・6×6 KenKen / Calcudoku パズル＆URL対戦',
    canonicalLabel: '正規URL',
  },
};
