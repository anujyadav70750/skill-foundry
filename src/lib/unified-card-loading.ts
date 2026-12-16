/**
 * Unified Whole-Card Loading Controller
 *
 * Ensures every resource card (and guide area card) reveals its thumbnail,
 * cutout corner arrow, category, title, summary, and metadata simultaneously
 * as ONE cohesive element once its media is decoded — preventing half-loaded
 * text floating beside a shimmering image box.
 *
 * Design guarantees:
 * - Uses WeakSet<Element> (never DOM data attributes) so cloneNode(true) in
 *   infinite carousels always binds newly cloned card instances.
 * - Already-cached images reveal synchronously with `.is-card-instant` (zero flicker).
 * - Lazy-loaded images only arm their 4.5s safety fallback timer once the card
 *   approaches the viewport via IntersectionObserver.
 * - Standalone `[data-rp-img-wrap]` wrappers outside `[data-rp-card]` remain
 *   supported seamlessly.
 */

const boundCards = new WeakSet<HTMLElement>();
const boundStandaloneWraps = new WeakSet<HTMLElement>();

const DECODE_RACE_MS = 180;
const LAZY_SAFETY_TIMEOUT_MS = 4500;

let sharedCardObserver: IntersectionObserver | null = null;
const observedCardTimers = new WeakMap<HTMLElement, () => void>();

function getCardObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null;
  }
  if (!sharedCardObserver) {
    sharedCardObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const card = entry.target as HTMLElement;
          sharedCardObserver?.unobserve(card);
          const armTimer = observedCardTimers.get(card);
          if (armTimer) {
            observedCardTimers.delete(card);
            armTimer();
          }
        }
      },
      { rootMargin: '250px 0px' }
    );
  }
  return sharedCardObserver;
}

function decodeWithCap(img: HTMLImageElement): Promise<void> {
  if (typeof img.decode !== 'function') {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    const capTimer = window.setTimeout(finish, DECODE_RACE_MS);
    img
      .decode()
      .catch(() => {})
      .finally(() => {
        window.clearTimeout(capTimer);
        finish();
      });
  });
}

function markCardReady(
  card: HTMLElement,
  wrap: HTMLElement | null,
  img: HTMLImageElement | null,
  opts: { isError?: boolean; instant?: boolean } = {}
): void {
  if (card.classList.contains('is-card-ready')) return;

  if (wrap) {
    wrap.classList.add('is-loaded');
    if (opts.isError) {
      wrap.classList.add('is-error');
    } else {
      wrap.classList.remove('is-error');
    }
  }

  if (img) {
    if (opts.isError) {
      img.classList.remove('is-loaded');
    } else {
      img.classList.add('is-loaded');
    }
  }

  if (opts.instant) {
    card.classList.add('is-card-instant');
  }
  card.classList.add('is-card-ready');
}

function wireSingleCard(card: HTMLElement): void {
  if (boundCards.has(card)) return;
  boundCards.add(card);

  const wrap = card.querySelector<HTMLElement>('[data-rp-img-wrap]');
  const img = (wrap ? wrap.querySelector<HTMLImageElement>('img') : card.querySelector<HTMLImageElement>('img')) || null;

  // No image inside card -> reveal immediately so content is never trapped
  if (!img || !img.getAttribute('src')) {
    markCardReady(card, wrap, img, { isError: Boolean(wrap && !img?.getAttribute('src')), instant: true });
    return;
  }

  // Already decoded/cached in browser memory -> reveal synchronously (zero flicker on clones/back-nav)
  if (img.complete) {
    if (img.naturalWidth > 0) {
      markCardReady(card, wrap, img, { isError: false, instant: true });
    } else {
      markCardReady(card, wrap, img, { isError: true, instant: true });
    }
    return;
  }

  let finished = false;
  let safetyTimer: number | null = null;

  const cleanup = () => {
    if (safetyTimer !== null) {
      window.clearTimeout(safetyTimer);
      safetyTimer = null;
    }
    observedCardTimers.delete(card);
    sharedCardObserver?.unobserve(card);
  };

  const reveal = (isError: boolean) => {
    if (finished) return;
    finished = true;
    cleanup();
    markCardReady(card, wrap, img, { isError, instant: false });
  };

  const onLoad = () => {
    if (finished) return;
    decodeWithCap(img).then(() => reveal(false));
  };

  const onError = () => {
    reveal(true);
  };

  img.addEventListener('load', onLoad, { once: true });
  img.addEventListener('error', onError, { once: true });

  const armSafetyTimer = () => {
    if (finished || safetyTimer !== null) return;
    safetyTimer = window.setTimeout(() => {
      if (finished) return;
      if (img.complete && img.naturalWidth > 0) {
        reveal(false);
      } else {
        reveal(true);
      }
    }, LAZY_SAFETY_TIMEOUT_MS);
  };

  const isLazy = (img.getAttribute('loading') || '').toLowerCase() === 'lazy';
  const observer = isLazy ? getCardObserver() : null;

  if (observer) {
    observedCardTimers.set(card, armSafetyTimer);
    observer.observe(card);
  } else {
    armSafetyTimer();
  }
}

function wireStandaloneWrap(wrap: HTMLElement): void {
  if (boundStandaloneWraps.has(wrap)) return;
  boundStandaloneWraps.add(wrap);

  const img = wrap.querySelector<HTMLImageElement>('img');
  if (!img) {
    wrap.classList.add('is-loaded');
    return;
  }

  const markLoaded = () => {
    img.classList.add('is-loaded');
    wrap.classList.add('is-loaded');
    wrap.classList.remove('is-error');
  };

  const markError = () => {
    wrap.classList.add('is-error');
    wrap.classList.add('is-loaded');
  };

  if (img.complete) {
    if (img.naturalWidth > 0) {
      markLoaded();
    } else {
      markError();
    }
    return;
  }

  img.addEventListener('load', markLoaded, { once: true });
  img.addEventListener('error', markError, { once: true });
}

/**
 * Binds unified whole-card loading on every `[data-rp-card]` inside `root`
 * (and `root` itself if it matches), plus standalone `[data-rp-img-wrap]`
 * elements outside cards. Safe to call repeatedly after DOM mutations.
 */
export function wireUnifiedCardLoading(root: ParentNode | Element | null | undefined = document): void {
  if (!root || typeof window === 'undefined') return;

  if (root instanceof HTMLElement && root.matches('[data-rp-card]')) {
    wireSingleCard(root);
  }

  const cards = root.querySelectorAll<HTMLElement>('[data-rp-card]');
  cards.forEach((card) => wireSingleCard(card));

  const wraps = root.querySelectorAll<HTMLElement>('[data-rp-img-wrap]');
  wraps.forEach((wrap) => {
    if (wrap.closest('[data-rp-card]')) return;
    wireStandaloneWrap(wrap);
  });
}

/**
 * Preloads a single image URL with a hard timeout cap so coordinated stage
 * reveals (like the homepage Trending carousel) can display thumbnail and
 * caption together without ever blocking indefinitely.
 */
export function preloadImageWithCap(
  src: string | null | undefined,
  timeoutMs = 2500,
  options: { srcSet?: string; sizes?: string } = {}
): Promise<boolean> {
  if (!src || typeof window === 'undefined') {
    return Promise.resolve(false);
  }
  return new Promise((resolve) => {
    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve(ok);
    };

    const timer = window.setTimeout(() => finish(false), Math.max(200, timeoutMs));
    const img = new Image();
    img.decoding = 'async';

    img.addEventListener(
      'load',
      () => {
        decodeWithCap(img).then(() => finish(true));
      },
      { once: true }
    );
    img.addEventListener('error', () => finish(false), { once: true });
    if (options.sizes) img.sizes = options.sizes;
    if (options.srcSet) img.srcset = options.srcSet;
    img.src = src;

    if (img.complete && img.naturalWidth > 0) {
      decodeWithCap(img).then(() => finish(true));
    }
  });
}
