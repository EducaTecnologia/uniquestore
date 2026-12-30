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

import {
  IMG_HERO,
  IMG_LES_PAUL,
  IMG_ACOUSTIC_STRINGS,
  IMG_KEYS_SYNTHS,
  IMG_DRUMS_CYMBALS,
  IMG_CAT_AUDIO_PA,
  IMG_CAT_AMPS,
  IMG_SAX_ALTO,
  IMG_CAT_ACESSORIOS,
  IMG_GUITARS_AMPS,
  isKnownMusicAssetUrl,
  resolveLegacyAssetUrl,
} from '../assets/mediaAssets';

const VERIFIED_CATEGORY_FALLBACKS: Record<string, string> = {
  'cat-cordas': IMG_LES_PAUL,
  'cordas': IMG_LES_PAUL,
  'cat-violoes': IMG_ACOUSTIC_STRINGS,
  'violoes': IMG_ACOUSTIC_STRINGS,
  'cat-teclas': IMG_KEYS_SYNTHS,
  'teclas': IMG_KEYS_SYNTHS,
  'cat-bateria': IMG_DRUMS_CYMBALS,
  'bateria': IMG_DRUMS_CYMBALS,
  'cat-audio': IMG_CAT_AUDIO_PA,
  'audio': IMG_CAT_AUDIO_PA,
  'cat-amps': IMG_CAT_AMPS,
  'amps': IMG_CAT_AMPS,
  'cat-sopro': IMG_SAX_ALTO,
  'sopro': IMG_SAX_ALTO,
  'cat-acessorios': IMG_CAT_ACESSORIOS,
  'acessorios': IMG_CAT_ACESSORIOS,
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
  if (lower.includes('encordo') || lower.includes('acess') || lower.includes('case') || lower.includes('cabo')) return IMG_CAT_ACESSORIOS;
  if (lower.includes('viol') || lower.includes('acust')) return IMG_ACOUSTIC_STRINGS;
  if (lower.includes('amp') || lower.includes('pedal')) return IMG_CAT_AMPS;
  if (lower.includes('guit') || lower.includes('baix') || lower.includes('cord')) return IMG_LES_PAUL;
  if (lower.includes('tecl') || lower.includes('pian') || lower.includes('sint') || lower.includes('org')) return IMG_KEYS_SYNTHS;
  if (lower.includes('bat') || lower.includes('perc') || lower.includes('prat') || lower.includes('caj')) return IMG_DRUMS_CYMBALS;
  if (lower.includes('sax') || lower.includes('sopr') || lower.includes('orquest')) return IMG_SAX_ALTO;
  if (lower.includes('aud') || lower.includes('mic') || lower.includes('fone') || lower.includes('inter') || lower.includes('mesa')) return IMG_CAT_AUDIO_PA;
  if (lower.includes('banner') || lower.includes('hero')) return IMG_HERO;
  return VERIFIED_CATEGORY_FALLBACKS.default;
}

export function sanitizeImageUrl(rawUrl?: string, categoryHint?: string): string {
  if (!rawUrl || !rawUrl.trim()) {
    return getCategoryFallbackImage(categoryHint);
  }
  const trimmed = rawUrl.trim();
  const resolvedLegacy = resolveLegacyAssetUrl(trimmed);
  if (resolvedLegacy !== trimmed) {
    return resolvedLegacy;
  }
  if (isKnownMusicAssetUrl(trimmed)) {
    return trimmed;
  }
  if (trimmed.startsWith('/src/assets/')) {
    return getCategoryFallbackImage(categoryHint);
  }
  for (const [brokenId] of Object.entries(KNOWN_BROKEN_URL_MAP)) {
    if (trimmed.includes(brokenId)) {
      return getCategoryFallbackImage(categoryHint);
    }
  }
  return trimmed;
}

export function optimizeImageUrl(rawUrl: string, options: ImageOptimizeOptions, categoryHint?: string): string {
  const safeUrl = sanitizeImageUrl(rawUrl, categoryHint);

  if (safeUrl.startsWith('data:') || safeUrl.startsWith('blob:') || safeUrl.startsWith('/')) {
    return safeUrl;
  }

  try {
    const parsed = new URL(safeUrl);
    if (parsed.hostname.includes('images.unsplash.com')) {
      return getCategoryFallbackImage(categoryHint);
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
  _quality = 75,
  categoryHint?: string
): string | undefined {
  const safeUrl = sanitizeImageUrl(rawUrl, categoryHint);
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
