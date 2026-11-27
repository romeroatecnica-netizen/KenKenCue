import type { GridSize } from './kenken';
import { CANONICAL_ORIGIN, SUPPORTED_LANGS, type LangCode } from '../config/seo';

export interface ChallengePayload {
  v: 1;
  sz: GridSize;
  sd: string;
  lg: LangCode;
  nm?: string;
  t: number | null;
  e: number;
  h: number;
  p: number | null;
}

function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64url: string): string {
  const padLen = (4 - (b64url.length % 4)) % 4;
  const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat(padLen);
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeChallengeHash(payload: ChallengePayload): string {
  const sanitized: ChallengePayload = {
    v: 1,
    sz: payload.sz,
    sd: payload.sd.slice(0, 32),
    lg: payload.lg,
    t: payload.t !== null ? Math.max(0, Math.round(payload.t)) : null,
    e: Math.max(0, Math.round(payload.e)),
    h: Math.max(0, Math.round(payload.h)),
    p: payload.p !== null ? Math.max(0, Math.round(payload.p)) : null,
  };
  if (payload.nm && payload.nm.trim()) {
    sanitized.nm = payload.nm.trim().slice(0, 24);
  }
  return `#c=${toBase64Url(JSON.stringify(sanitized))}`;
}

export function decodeChallengeHash(hash: string): ChallengePayload | null {
  try {
    const clean = hash.startsWith('#') ? hash.slice(1) : hash;
    if (!clean) return null;
    const params = new URLSearchParams(clean);
    const raw = params.get('c');
    if (!raw) return null;

    const jsonStr = fromBase64Url(raw);
    const parsed = JSON.parse(jsonStr) as Partial<ChallengePayload>;
    if (!parsed || parsed.v !== 1) return null;
    if (parsed.sz !== 4 && parsed.sz !== 5 && parsed.sz !== 6) return null;
    if (typeof parsed.sd !== 'string' || !parsed.sd.trim() || parsed.sd.length > 40) return null;

    const validLang = SUPPORTED_LANGS.includes(parsed.lg as LangCode)
      ? (parsed.lg as LangCode)
      : 'en';

    const t =
      typeof parsed.t === 'number' && Number.isFinite(parsed.t) && parsed.t >= 0
        ? Math.round(parsed.t)
        : null;
    const p =
      typeof parsed.p === 'number' && Number.isFinite(parsed.p) && parsed.p >= 0
        ? Math.round(parsed.p)
        : null;
    const e =
      typeof parsed.e === 'number' && Number.isFinite(parsed.e) && parsed.e >= 0
        ? Math.round(parsed.e)
        : 0;
    const h =
      typeof parsed.h === 'number' && Number.isFinite(parsed.h) && parsed.h >= 0
        ? Math.round(parsed.h)
        : 0;
    const nm =
      typeof parsed.nm === 'string' && parsed.nm.trim()
        ? parsed.nm.trim().slice(0, 24)
        : undefined;

    return {
      v: 1,
      sz: parsed.sz,
      sd: parsed.sd.trim(),
      lg: validLang,
      nm,
      t,
      e,
      h,
      p,
    };
  } catch {
    return null;
  }
}

export function buildChallengeShareUrl(payload: ChallengePayload): string {
  const hash = encodeChallengeHash(payload);
  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : CANONICAL_ORIGIN;
  const pathname =
    typeof window !== 'undefined' && window.location.pathname
      ? window.location.pathname
      : '/';
  const langQuery = payload.lg !== 'en' ? `?lang=${payload.lg}` : '';
  return `${origin}${pathname}${langQuery}${hash}`;
}

export function buildWhatsAppHref(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
