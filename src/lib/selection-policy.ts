/**
 * Skill Foundry — Global Site-Wide Text Selection & Copy Policy
 *
 * Keeps ordinary reading content selectable and copyable (including Welcome text,
 * step sub-points, FAQ questions, trust signals under the email CTA, moving
 * category names, and learner review quotes) while excluding:
 * - Header, navigation bar, and mobile menu (nothing above Welcome on homepage)
 * - Footer and its contents
 * - Buttons, button labels (except FAQ question text), button-like links, and action controls
 * - Tabs, filters, and interactive toolbars
 * - Review metadata (stars, rating, writer DP/avatar, writer name, writer category/role)
 * - Icons, logos, and decorative symbols
 * - App icons, tool logos, and their visible names (complete app/tool tiles)
 * - Images, videos, thumbnails, and embedded media
 * - Non-reading interface labels and metadata
 * - Designated AI prompts, workflow prompts, and prompt-pack content (copy-button-only)
 */

export const EDITABLE_INPUT_SELECTOR =
  'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]';

export const EXCLUDED_SELECTION_SELECTOR = [
  /* 1. Header, Navigation Bar & Mobile Menu (Nothing above Welcome selectable) */
  '.rp-header',
  '.rp-nav',
  '.rp-mobile-menu',
  '.site-header',
  '.site-back-bar',
  'nav',

  /* 2. Footer & Contents */
  '.rp-footer',
  '.site-footer',

  /* 3. Buttons & Button-Like Action Controls (FAQ question text remains selectable) */
  'button:not(.rp-faq-trigger)',
  '.rp-faq-toggle-icon',
  '[role="button"]',
  '.button',
  '.home-button',
  'a[class*="button"]',
  'a[class*="btn"]',
  'a[class*="cta"]',
  'a[class*="pill"]',
  '.rp-btn-primary',
  '.rp-btn-secondary',
  '.rp-btn-hero-primary',
  '.rp-btn-hero-secondary',
  '.rp-hero-cta-anchor',
  '.rp-hero-cta-capsule',
  '.rp-section-cta-pill',
  '.rp-why-cta',
  '.rp-footer-cta-btn',
  '.rp-about-btn-primary',
  '.rp-about-link-inline',
  '.rp-about-area-footer',
  '.rp-about-area-action',
  '.rp-about-area-arrow',
  '.rp-guides-all-link',
  '.rp-guides-area-cta',
  '.rp-guides-example-arrow',
  '.rp-detail-primary-pill',
  '.rp-detail-secondary-pill',
  '.rp-detail-guide-dl',
  '.author-back-link',
  '.rp-lib-see-all',
  '.rp-lib-endcap',
  '.rp-contactpage-aside-link',
  '.rp-faq-support-link',
  '.rp-legal-cta',
  '.rp-notfound-actions',

  /* 4. Tabs, Filters & Interface Controls */
  '[role="tab"]',
  '[role="tablist"]',
  '[role="radiogroup"]',
  '[role="radio"]',
  '[role="listbox"]',
  '[role="option"]',
  '[role="switch"]',
  '.rp-detail-step-nav',
  '.rp-detail-step-tab',
  '.rp-detail-subtabs-wrap',
  '.rp-detail-subtabs',
  '.rp-detail-subtab',
  '.author-channel-tabs',
  '.author-channel-tab',
  '.author-filter-groups',
  '.author-resource-sort-tabs',
  '.author-resource-category-tabs',
  '.author-resource-filter-tab',
  '.author-resource-category-tab',
  '.rp-lib-controls',
  '.rp-lib-filter-anchor',
  '.rp-lib-popover',
  '.rp-lib-cat-bar',
  '.rp-lib-active-strip',
  '.rp-lib-shelf-actions',
  '.rp-lib-rail-nav',
  '.rp-faqpage-controls',
  '.rp-faqpage-tabs',
  '.rp-faqpage-toolbar',
  '.rp-contactpage-shortcuts',
  '.rp-contact-menu',

  /* 5. App Icons, Tool Logos & Visible Tool Names (Complete App/Tool Tiles) */
  '.rp-detail-tools-grid',
  '.rp-detail-tools-carousel',
  '.rp-detail-tool-tile',
  '.rp-detail-tool-icon-well',
  '.rp-detail-tool-logo',
  '.rp-detail-tool-label',
  '.rp-detail-spec-val.is-tool',
  '.tool-grid-card',
  '.tool-logo-box',
  '.step-tool-logo-box',
  '.step-tool-logo-link',
  '[class*="app-icon"]',
  '[class*="tool-icon"]',
  '[class*="tool-logo"]',

  /* 6. Designated Prompts & Prompt Chrome (Copy-Button-Only) */
  '.rp-detail-prompt-wrap',
  '.rp-detail-prompt-box',
  '.rp-detail-prompt-bar',
  '.rp-detail-prompt-pre',
  '[data-prompt-content]',
  '.prompt-shell',
  '.workflow-prompt',
  '.dialog-card pre',
  '[data-prompt-modal] pre',

  /* 7. Review Card Metadata (Keep only .rp-testimonial-quote selectable) */
  '.rp-testimonial-top',
  '.rp-testimonial-stars',
  '.rp-testimonial-rating',
  '.rp-testimonial-footer',
  '.rp-testimonial-author',
  '.rp-testimonial-avatar-wrap',
  '.rp-testimonial-author-text',
  '.rp-testimonial-name',
  '.rp-testimonial-role',
  '.rp-testimonial-quote-icon',

  /* 8. Icons, Logos, Decorative Symbols, Images, Videos & Media */
  'img',
  'picture',
  'svg',
  'video',
  'audio',
  'iframe',
  'canvas',
  'object',
  'embed',
  '.rp-icon',
  '.material-symbols-outlined',
  '.brand-mark',
  '.rp-brand',
  '.rp-brand-badge',
  '.rp-brand-name',
  '.rp-footer-brand',
  '.rp-hero-spark',
  '.rp-hero-shoulder-star',
  '.rp-hero-pointer-arrow',
  '.rp-why-spark',
  '.rp-testimonials-burst',
  '.rp-hero-quote-mark',
  '.rp-hero-accent-row',
  '.rp-hero-right-rule',
  '.rp-experience-axis',
  '.rp-service-arrow-btn',
  '.rp-portfolio-arrow-btn',
  '.rp-blog-arrow-btn',
  '.rp-lib-card-arrow',
  '.rp-about-pillar-icon',
  '.rp-contactpage-aside-icon',
  '.rp-faqpage-empty-icon',
  '.author-channel-verified',
  '.rp-detail-verified',
  '.rp-discuss-mail-badge',
  '.rp-discuss-placeholder',
  '.rp-lib-search-icon',
  '.rp-lib-search-kbd',
  '.rp-faqpage-search-icon',
  '.author-search-icon',
  '.rp-marquee-star',
  '.rp-img-wrap',
  '.rp-img-fallback',
  '.rp-hero-visual-box',
  '.rp-why-media-col',
  '.rp-service-stack-wrap',
  '.rp-portfolio-card',
  '.rp-blog-media-wrap',
  '.rp-lib-card-media',
  '.rp-guides-area-media',
  '.rp-about-hero-media',
  '.rp-about-bento-frame',
  '.rp-about-testing-media',
  '.rp-detail-hero-media',
  '.rp-detail-media-block',
  '.rp-detail-media-stage',
  '.rp-detail-media-actions',
  '.rp-detail-media-icon-btn',
  '.rp-detail-ig-shell',
  '.rp-detail-embed-box',
  '.rp-detail-pdf-box',
  '.rp-lightbox',
  '.author-photo-wrap',

  /* 9. Non-Reading Interface Labels, Badges & Metadata */
  '.rp-page-pill',
  '.rp-portfolio-tags',
  '.rp-portfolio-tag',
  '.rp-blog-category-pill',
  '.rp-blog-meta',
  '.rp-lib-total',
  '.rp-lib-shelf-count',
  '.rp-lib-full-count',
  '.rp-lib-card-meta',
  '.rp-lib-card-tools',
  '.rp-detail-meta',
  '.rp-detail-micro-label',
  '.rp-detail-spec-label',
  '.rp-detail-tags',
  '.rp-detail-tag',
  '.author-role-capsules',
  '.author-role-capsule',
  '.author-role-notice',
  '.rp-guides-band-meta',
  '.rp-guides-area-badge',
  '.rp-guides-examples-label',
  '.rp-guides-step-num',
  '.rp-about-step-num',
  '.rp-about-process-badge',
  '.rp-about-area-index',
  '.rp-faqpage-group-num',
  '.rp-faqpage-count',
  '.rp-faqpage-tab-count',
  '.rp-contact-label',
  '.rp-contact-label-row',
  '.rp-contact-charcount',
  '.rp-contact-req',
  '.rp-card-sk-overlay',
  '.rp-lib-skeleton-list',
  '.author-loading-grid',
  '[data-copy-ignore]',
  '[hidden]',
  '[aria-hidden="true"]',
].join(', ');

const COPY_STRIP_SELECTOR = `${EXCLUDED_SELECTION_SELECTOR}, script, style, noscript, template, input, select, textarea`;

function resolveElement(node: EventTarget | Node | null): Element | null {
  if (!node) return null;
  if (node instanceof Element) return node;
  if (node instanceof Node) return node.parentElement;
  return null;
}

function deduplicateVirtualCarouselAndMarqueeNodes(scratch: HTMLElement): void {
  // 1. Deduplicate virtual infinite-carousel slots (e.g. 7 virtual slots wrapping 4 reviews)
  scratch.querySelectorAll<HTMLElement>('.rp-carousel-track').forEach((track) => {
    const seen = new Set<string>();
    track.querySelectorAll<HTMLElement>(':scope > .rp-carousel-slot[data-item-index]').forEach((slot) => {
      const idx = slot.dataset.itemIndex;
      if (!idx) return;
      if (seen.has(idx)) {
        slot.remove();
      } else {
        seen.add(idx);
      }
    });
  });

  // 2. Deduplicate repeated category names inside the seamless marquee loop when copied together
  scratch.querySelectorAll<HTMLElement>('.rp-marquee-group').forEach((group) => {
    const seen = new Set<string>();
    group.querySelectorAll<HTMLElement>('.rp-marquee-item').forEach((item) => {
      const label = (item.textContent || '').trim().toLowerCase();
      if (!label) return;
      if (seen.has(label)) {
        item.remove();
      } else {
        seen.add(label);
      }
    });
  });
}

const BLOCK_SEPARATOR_TAGS = new Set([
  'ADDRESS',
  'ARTICLE',
  'ASIDE',
  'BLOCKQUOTE',
  'BUTTON',
  'DD',
  'DIV',
  'DL',
  'DT',
  'FIGCAPTION',
  'FIGURE',
  'H1',
  'H2',
  'H3',
  'H4',
  'H5',
  'H6',
  'HEADER',
  'LI',
  'MAIN',
  'OL',
  'P',
  'PRE',
  'SECTION',
  'TR',
  'UL',
]);

function extractCleanText(root: Node): string {
  let out = '';

  const walk = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      out += node.nodeValue || '';
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;

    const el = node as Element;
    const tag = el.tagName;
    if (tag === 'BR') {
      out += '\n';
      return;
    }

    const isBlock = BLOCK_SEPARATOR_TAGS.has(tag);
    const isSeparatedInlineItem =
      el.classList.contains('rp-marquee-item') ||
      el.classList.contains('rp-discuss-signal-text') ||
      el.classList.contains('rp-hero-greeting-pill');

    if ((isBlock || isSeparatedInlineItem) && out.length > 0 && !out.endsWith('\n')) {
      out += '\n';
    }

    for (let i = 0; i < node.childNodes.length; i += 1) {
      walk(node.childNodes[i]);
    }

    if ((isBlock || isSeparatedInlineItem) && out.length > 0 && !out.endsWith('\n')) {
      out += '\n';
    }
  };

  walk(root);

  return out
    .replace(/[ \t\r\f\v]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function initGlobalSelectionPolicy(): void {
  if (typeof document === 'undefined') return;
  if (document.documentElement.dataset.sfSelectionPolicyBound === 'true') return;
  document.documentElement.dataset.sfSelectionPolicyBound = 'true';

  // 1. Prevent selection from starting inside excluded interface, media, tool-tile, or prompt elements
  document.addEventListener(
    'selectstart',
    (event) => {
      const targetEl = resolveElement(event.target);
      if (!targetEl) return;
      if (targetEl === document.documentElement || targetEl === document.body) return;
      if (targetEl.closest(EDITABLE_INPUT_SELECTOR)) return;
      if (targetEl.closest('.rp-faq-question, .rp-testimonial-quote')) return;
      if (targetEl.closest(EXCLUDED_SELECTION_SELECTOR)) {
        event.preventDefault();
      }
    },
    true
  );

  // 2. Prevent dragging images, icons, videos, or app/tool tiles into text selections
  document.addEventListener(
    'dragstart',
    (event) => {
      const targetEl = resolveElement(event.target);
      if (!targetEl) return;
      if (
        targetEl.closest(
          'img, picture, svg, video, .rp-detail-tool-tile, .tool-grid-card, .rp-portfolio-card'
        )
      ) {
        event.preventDefault();
      }
    },
    true
  );

  // 3. Sanitize copied selections (including mobile/Android & desktop "Select all" -> Copy)
  // so only eligible reading text enters the clipboard while preserving Copy Prompt button handlers.
  document.addEventListener(
    'copy',
    (event) => {
      const activeEl = document.activeElement;
      if (
        activeEl instanceof HTMLInputElement ||
        activeEl instanceof HTMLTextAreaElement ||
        (activeEl instanceof HTMLElement && activeEl.isContentEditable)
      ) {
        return;
      }

      const selection = window.getSelection();
      if (!selection || selection.isCollapsed || selection.rangeCount === 0) return;

      const anchorEl = resolveElement(selection.anchorNode);
      const focusEl = resolveElement(selection.focusNode);
      const insideExplicitlyAllowed = Boolean(
        anchorEl?.closest('.rp-faq-question, .rp-testimonial-quote') ||
          focusEl?.closest('.rp-faq-question, .rp-testimonial-quote')
      );
      if (
        !insideExplicitlyAllowed &&
        anchorEl &&
        focusEl &&
        anchorEl.closest(EXCLUDED_SELECTION_SELECTOR) &&
        focusEl.closest(EXCLUDED_SELECTION_SELECTOR)
      ) {
        event.preventDefault();
        return;
      }

      const scratch = document.createElement('div');
      for (let i = 0; i < selection.rangeCount; i += 1) {
        const range = selection.getRangeAt(i);
        const ancestorEl = resolveElement(range.commonAncestorContainer);
        if (
          ancestorEl &&
          ancestorEl !== document.documentElement &&
          ancestorEl !== document.body &&
          !ancestorEl.closest('.rp-faq-question, .rp-testimonial-quote') &&
          ancestorEl.closest(EXCLUDED_SELECTION_SELECTOR)
        ) {
          continue;
        }
        scratch.appendChild(range.cloneContents());
      }

      scratch.querySelectorAll(COPY_STRIP_SELECTOR).forEach((el) => el.remove());
      deduplicateVirtualCarouselAndMarqueeNodes(scratch);

      const cleaned = extractCleanText(scratch);

      if (!cleaned) {
        event.preventDefault();
        return;
      }

      if (event.clipboardData) {
        event.clipboardData.setData('text/plain', cleaned);
        event.preventDefault();
      }
    },
    true
  );
}
