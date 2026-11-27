import type { LangCode } from '../config/seo';
import type { TranslationBundle } from './types';
import { en } from './en';
import { es } from './es';
import { fr, de, pt, ar } from './localesPart1';
import { hi, ru, zh, ja } from './localesPart2';

export const TRANSLATIONS: Record<LangCode, TranslationBundle> = {
  en,
  es,
  fr,
  de,
  pt,
  ar,
  hi,
  ru,
  zh,
  ja,
};

export function interpolate(
  template: string,
  vars: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    vars[key] !== undefined ? String(vars[key]) : `{${key}}`,
  );
}

export type { TranslationBundle };
