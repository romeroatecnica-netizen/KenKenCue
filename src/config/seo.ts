export const CANONICAL_ORIGIN = 'https://kenkencue.bastelar.com';

export const SUPPORTED_LANGS = [
  'en',
  'es',
  'fr',
  'de',
  'pt',
  'ar',
  'hi',
  'ru',
  'zh',
  'ja',
] as const;

export type LangCode = (typeof SUPPORTED_LANGS)[number];

export interface LangMeta {
  code: LangCode;
  nativeName: string;
  dir: 'ltr' | 'rtl';
  ogLocale: string;
}

export const LANG_META: Record<LangCode, LangMeta> = {
  en: { code: 'en', nativeName: 'English', dir: 'ltr', ogLocale: 'en_US' },
  es: { code: 'es', nativeName: 'Español', dir: 'ltr', ogLocale: 'es_ES' },
  fr: { code: 'fr', nativeName: 'Français', dir: 'ltr', ogLocale: 'fr_FR' },
  de: { code: 'de', nativeName: 'Deutsch', dir: 'ltr', ogLocale: 'de_DE' },
  pt: { code: 'pt', nativeName: 'Português', dir: 'ltr', ogLocale: 'pt_BR' },
  ar: { code: 'ar', nativeName: 'العربية', dir: 'rtl', ogLocale: 'ar_AR' },
  hi: { code: 'hi', nativeName: 'हिन्दी', dir: 'ltr', ogLocale: 'hi_IN' },
  ru: { code: 'ru', nativeName: 'Русский', dir: 'ltr', ogLocale: 'ru_RU' },
  zh: { code: 'zh', nativeName: '中文', dir: 'ltr', ogLocale: 'zh_CN' },
  ja: { code: 'ja', nativeName: '日本語', dir: 'ltr', ogLocale: 'ja_JP' },
};

export function getCanonicalUrl(lang: LangCode): string {
  if (lang === 'en') {
    return `${CANONICAL_ORIGIN}/`;
  }
  return `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

export function detectInitialLang(): LangCode {
  if (typeof window === 'undefined') return 'en';

  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang')?.toLowerCase();
  if (queryLang && (SUPPORTED_LANGS as readonly string[]).includes(queryLang)) {
    return queryLang as LangCode;
  }

  try {
    const stored = localStorage.getItem('kenkencue_lang');
    if (stored && (SUPPORTED_LANGS as readonly string[]).includes(stored)) {
      return stored as LangCode;
    }
  } catch {
    // Ignore storage read errors
  }

  const navLangs = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
  for (const raw of navLangs) {
    const base = raw.toLowerCase().split('-')[0];
    if ((SUPPORTED_LANGS as readonly string[]).includes(base)) {
      return base as LangCode;
    }
  }

  return 'en';
}

export interface SeoSyncInput {
  lang: LangCode;
  title: string;
  description: string;
  howToName: string;
  howToSteps: Array<{ name: string; text: string }>;
  faqs: Array<{ q: string; a: string }>;
}

export function syncHeadSeo(input: SeoSyncInput): void {
  if (typeof document === 'undefined') return;

  const meta = LANG_META[input.lang];
  const canonicalUrl = getCanonicalUrl(input.lang);

  document.documentElement.lang = input.lang;
  document.documentElement.dir = meta.dir;
  document.title = input.title;

  const setMeta = (selector: string, attrName: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', input.description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', input.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', input.description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMeta('meta[property="og:locale"]', 'property', 'og:locale', meta.ogLocale);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', input.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', input.description);

  let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  // Sync hreflang links strictly to CANONICAL_ORIGIN
  const existingAlternates = document.querySelectorAll('link[rel="alternate"][hreflang]');
  existingAlternates.forEach((node) => node.remove());

  const addAlternate = (hreflang: string, href: string) => {
    const link = document.createElement('link');
    link.setAttribute('rel', 'alternate');
    link.setAttribute('hreflang', hreflang);
    link.setAttribute('href', href);
    document.head.appendChild(link);
  };

  addAlternate('x-default', getCanonicalUrl('en'));
  for (const code of SUPPORTED_LANGS) {
    addAlternate(code, getCanonicalUrl(code));
  }

  // Dynamic JSON-LD (WebApplication + HowTo + FAQPage)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'KenKenCue',
        url: canonicalUrl,
        inLanguage: input.lang,
        applicationCategory: 'GameApplication',
        operatingSystem: 'All',
        description: input.description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'HowTo',
        name: input.howToName,
        inLanguage: input.lang,
        step: input.howToSteps.map((s, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: s.name,
          text: s.text,
        })),
      },
      {
        '@type': 'FAQPage',
        inLanguage: input.lang,
        mainEntity: input.faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  let scriptEl = document.getElementById('kenkencue-jsonld') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'kenkencue-jsonld';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(jsonLd);
}
