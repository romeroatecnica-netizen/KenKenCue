import { Globe } from 'lucide-react';
import { LANG_META, SUPPORTED_LANGS, type LangCode } from '../config/seo';
import type { TranslationBundle } from '../i18n';

interface HeaderProps {
  lang: LangCode;
  onChangeLang: (lang: LangCode) => void;
  t: TranslationBundle;
}

export function Header({ lang, onChangeLang, t }: HeaderProps) {
  return (
    <header className="no-print border-b border-[#E2E8F0] bg-[#FFFFFF]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <a
          href="#play"
          className="font-display text-xl font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0"
        >
          KenKenCue
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#475569]"
        >
          <a
            href="#play"
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.play}
          </a>
          <a
            href="#how-to-play"
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.howToPlay}
          </a>
          <a
            href="#stats"
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.stats}
          </a>
          <a
            href="#faq"
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.faq}
          </a>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <label htmlFor="kenkencue-lang-select" className="sr-only">
            {t.nav.languageLabel}
          </label>
          <Globe className="h-4 w-4 text-[#475569] shrink-0" aria-hidden="true" />
          <select
            id="kenkencue-lang-select"
            value={lang}
            onChange={(e) => onChangeLang(e.target.value as LangCode)}
            className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-sm font-medium text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] whitespace-nowrap"
          >
            {SUPPORTED_LANGS.map((code) => (
              <option key={code} value={code}>
                {LANG_META[code].nativeName}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}
