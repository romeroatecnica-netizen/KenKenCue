export const AMAZON_AFFILIATE_ORIGIN = 'https://www.amazon.es';
export const AMAZON_AFFILIATE_TAG = 'bastelar-21';

/**
 * Forces every Amazon product or search link onto https://www.amazon.es
 * and appends tag=bastelar-21 cleanly.
 */
export function buildAmazonEsAffiliateUrl(input: string): string {
  const trimmed = input.trim();

  // If caller passed a plain search query rather than a URL/path
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://') && !trimmed.startsWith('/')) {
    const url = new URL('/s', AMAZON_AFFILIATE_ORIGIN);
    url.searchParams.set('k', trimmed);
    url.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
    return url.toString();
  }

  try {
    const parsed = trimmed.startsWith('/')
      ? new URL(trimmed, AMAZON_AFFILIATE_ORIGIN)
      : new URL(trimmed);

    const forced = new URL(parsed.pathname + parsed.search, AMAZON_AFFILIATE_ORIGIN);
    forced.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
    return forced.toString();
  } catch {
    const fallback = new URL('/s', AMAZON_AFFILIATE_ORIGIN);
    fallback.searchParams.set('k', 'kenken calcudoku libro');
    fallback.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
    return fallback.toString();
  }
}

export const AMAZON_ES_SEARCH_PATHS = {
  books: '/s?k=kenken+calcudoku+libro',
  classroom: '/s?k=juego+logica+matematica+educativo',
  pencils: '/s?k=portaminas+0.5+mm+precision',
  timer: '/s?k=temporizador+digital+silencioso+estudio',
} as const;
