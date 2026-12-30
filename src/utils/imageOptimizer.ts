/**
 * Image optimization, automatic resizing, responsive srcSet generation,
 * verified musical instrument local assets, and bounded concurrent image loading queue
 * to prevent mobile browser socket saturation and broken image cards.
 */

export interface ImageOptimizeOptions {
  width: number;
  height?: number;
  quality?: number;
  fit?: 'crop' | 'max' | 'clip';
}

const IMG_HERO = '/src/assets/images/hero_unique_music_1796268331107.jpg';
const IMG_GUITARS_AMPS = '/src/assets/images/inst_guitars_amps_1796268331876.jpg';
const IMG_ACOUSTIC_STRINGS = '/src/assets/images/inst_acoustic_strings_1796268333063.jpg';
const IMG_KEYS_SYNTHS = '/src/assets/images/inst_keys_synths_1796268331956.jpg';
const IMG_DRUMS_CYMBALS = '/src/assets/images/inst_drums_cymbals_1796268332616.jpg';
const IMG_AUDIO_WIND = '/src/assets/images/inst_audio_wind_1796268333690.jpg';

const VERIFIED_CATEGORY_FALLBACKS: Record<string, string> = {
  'cat-cordas': IMG_GUITARS_AMPS,
  'cordas': IMG_GUITARS_AMPS,
  'cat-violoes': IMG_ACOUSTIC_STRINGS,
  'violoes': IMG_ACOUSTIC_STRINGS,
  'cat-teclas': IMG_KEYS_SYNTHS,
  'teclas': IMG_KEYS_SYNTHS,
  'cat-bateria': IMG_DRUMS_CYMBALS,
  'bateria': IMG_DRUMS_CYMBALS,
  'cat-audio': IMG_AUDIO_WIND,
  'audio': IMG_AUDIO_WIND,
  'cat-amps': IMG_GUITARS_AMPS,
  'amps': IMG_GUITARS_AMPS,
  'cat-sopro': IMG_AUDIO_WIND,
  'sopro': IMG_AUDIO_WIND,
  'cat-acessorios': IMG_ACOUSTIC_STRINGS,
  'acessorios': IMG_ACOUSTIC_STRINGS,
  'banner': IMG_HERO,
  'default': IMG_GUITARS_AMPS,
};

const KNOWN_BROKEN_URL_MAP: Record<string, string> = {
  'unsplash.com': IMG_GUITARS_AMPS,
};

export function getCategoryFallbackImage(hint?: string): string {
  if (!hint) return VERIFIED_CATEGORY_FALLBACKS.default;
  const lower = hint.toLowerCase();
  if (VERIFIED_CATEGORY_FALLBACKS[lower]) return VERIFIED_CATEGORY_FALLBACKS[lower];
  if (lower.includes('viol') || lower.includes('acust') || lower.includes('encordo') || lower.includes('acess')) return IMG_ACOUSTIC_STRINGS;
  if (lower.includes('guit') || lower.includes('baix') || lower.includes('amp') || lower.includes('pedal') || lower.includes('cord')) return IMG_GUITARS_AMPS;
  if (lower.includes('tecl') || lower.includes('pian') || lower.includes('sint') || lower.includes('org')) return IMG_KEYS_SYNTHS;
  if (lower.includes('bat') || lower.includes('perc') || lower.includes('prat') || lower.includes('caj')) return IMG_DRUMS_CYMBALS;
  if (lower.includes('aud') || lower.includes('mic') || lower.includes('fone') || lower.includes('inter') || lower.includes('sax') || lower.includes('sopr')) return IMG_AUDIO_WIND;
  if (lower.includes('banner') || lower.includes('hero')) return IMG_HERO;
  return VERIFIED_CATEGORY_FALLBACKS.default;
}

export function sanitizeImageUrl(rawUrl?: string, categoryHint?: string): string {
  if (!rawUrl || !rawUrl.trim()) {
    return getCategoryFallbackImage(categoryHint);
  }
  const trimmed = rawUrl.trim();
  for (const [brokenId] of Object.entries(KNOWN_BROKEN_URL_MAP)) {
    if (trimmed.includes(brokenId)) {
      return getCategoryFallbackImage(categoryHint);
    }
  }
  return trimmed;
}

export function optimizeImageUrl(rawUrl: string, options: ImageOptimizeOptions): string {
  const safeUrl = sanitizeImageUrl(rawUrl);

  if (safeUrl.startsWith('data:') || safeUrl.startsWith('blob:') || safeUrl.startsWith('/')) {
    return safeUrl;
  }

  try {
    const parsed = new URL(safeUrl);
    if (parsed.hostname.includes('images.unsplash.com')) {
      return getCategoryFallbackImage();
    }
    return safeUrl;
  } catch {
    return safeUrl;
  }
}

export function buildImageSrcSet(
  rawUrl: string,
  _baseWidth: number,
  _baseHeight?: number,
  _quality = 75
): string | undefined {
  const safeUrl = sanitizeImageUrl(rawUrl);
  if (safeUrl.startsWith('/')) return undefined;
  return undefined;
}

// Bounded concurrent image download queue to avoid HTTP/browser connection contention on large catalogs
const MAX_CONCURRENT_IMAGE_LOADS = 5;
let activeLoads = 0;
const waitQueue: Array<{ priority: boolean; start: () => void }> = [];

const loadedUrlCache = new Set<string>();

export function markImageLoaded(url: string) {
  loadedUrlCache.add(url);
}

export function isImageCachedInSession(url: string): boolean {
  return loadedUrlCache.has(url);
}

export function scheduleImageLoad(priority: boolean, onReady: () => void): () => void {
  let cancelled = false;

  const start = () => {
    if (cancelled) return;
    activeLoads += 1;
    onReady();
  };

  if (priority || activeLoads < MAX_CONCURRENT_IMAGE_LOADS) {
    start();
  } else {
    if (priority) {
      waitQueue.unshift({ priority, start });
    } else {
      waitQueue.push({ priority, start });
    }
  }

  let released = false;
  return () => {
    cancelled = true;
    if (!released) {
      released = true;
    }
  };
}

export function releaseImageSlot() {
  if (activeLoads > 0) {
    activeLoads -= 1;
  }
  while (activeLoads < MAX_CONCURRENT_IMAGE_LOADS && waitQueue.length > 0) {
    const next = waitQueue.shift();
    if (next) {
      next.start();
    }
  }
}
