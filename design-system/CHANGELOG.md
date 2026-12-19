## 2026-12-18 — Dynamic Author Allowlist Wiring, Non-Colour Accessibility Fixes & Separate Playwright Contrast Reporting

**Type:** Approved non-colour hardening and verification updates under the mandatory colour/visual-theme freeze.

**Implementation:** `src/pages/admin/index.astro`, `public/admin/resource-publisher.js`, `src/components/redesign/RedesignTestimonials.astro`, `src/components/redesign/RedesignBlog.astro`, `src/components/authors/AuthorChannelPage.astro`, `src/pages/resources/[slug].astro`, `scripts/verify-browser-qa.mjs`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Extensible Registered Author Allowlist (`src/pages/admin/index.astro`, `public/admin/resource-publisher.js`):** Derived Admin `#registered-authors` `<datalist>` options, default `authorId`, and helper text dynamically from `Object.keys(AUTHOR_PROFILES)` instead of hardcoding `skill-foundry`, and updated `resource-publisher.js` to read registered author IDs directly from `#registered-authors option` with dynamic validation messages.
- **Non-Colour ARIA & Keyboard-Scroll Accessibility Fixes (`RedesignTestimonials.astro`, `RedesignBlog.astro`, `AuthorChannelPage.astro`, `[slug].astro`):** Added `role="img"` to `.rp-testimonial-stars` (live slot and `<template>`) and `.author-channel-verified`, added `aria-label` to `.rp-blog-card` anchor elements (live slot and `<template>` / author carousels) so off-screen lazy skeleton cards remain named in the accessibility tree, and added `tabindex="0" role="region" aria-label="Prompt text"` to `<pre class="rp-detail-prompt-pre">` on resource detail pages.
- **Playwright WCAG 2.0 A/AA & Separate Contrast Reporting (`scripts/verify-browser-qa.mjs`):** Updated browser QA to enforce non-colour Axe `wcag2a`/`wcag2aa` rules strictly while running `color-contrast` in a separate reporting audit that logs `[contrast-audit]` findings for future review without altering any colours.
- **Zero Colour Changes:** No text, button, icon, hover, background, border, or accent colour was changed.

**Scope:** Verified in workspace preview across desktop (`1440×900`) and mobile (`390×844`) viewports; not yet pushed to GitHub or deployed to Cloudflare.

**Verification:** `npm ci --dry-run`, `npm run build`, `node scripts/verify-security.mjs`, `node scripts/verify-site-output.mjs`, `node scripts/verify-browser-qa.mjs`, `node scripts/report-dependency-audit.mjs`, `compile_applet`, and `lint_applet`.

---

## 2026-12-16 — Restore FAQ Support Link Colour, Resource Inline Tool Link Colour & 5 Approved Footer Social Icons

**Type:** Explicitly approved targeted restorations preserving the colour/visual-theme freeze across unrelated elements.

**Implementation:** `src/styles/homepage.css`, `src/styles/pages/resource-detail.css`, `src/components/redesign/RedesignFooter.astro`, `scripts/verify-browser-qa.mjs`, `design-system/COMPONENT-STANDARDS.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Homepage FAQ Support Link (`src/styles/homepage.css`):** Restored `.rp-faq-support-link` resting text/icon colour from `--rp-orange-hover` (`#AC2D00`) back to `--rp-orange` (`#FD5623`) while preserving `:hover` at `--rp-orange-hover` (`#AC2D00`) and keeping wording, size, and position unchanged.
- **Resource Detail Inline Tool Links (`src/styles/pages/resource-detail.css`):** Restored `.rp-inline-tool-link` resting text colour from `--rp-orange-hover` (`#AC2D00`) back to `--rp-orange` (`#FD5623`) with `text-decoration-color: rgba(253, 86, 35, 0.45)`, keeping pointer-fine `:hover` at `--rp-orange-hover` (`#AC2D00`).
- **Footer Social Icons (`src/components/redesign/RedesignFooter.astro`):** Restored the 5 approved social icons (`Facebook`, `Instagram` at `https://www.instagram.com/skillfoundary/`, `YouTube`, `LinkedIn`, `X`, with Pinterest and GitHub excluded) using the existing `.rp-footer-social-btn` and `.rp-footer-social-svg` styles with zero colour changes.

**Scope:** Verified across desktop (`1440×900`) and mobile (`390×844`) viewports with zero horizontal overflow and all unrelated colours/layout preserved.

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-security.mjs`, `node scripts/verify-site-output.mjs`, and `node scripts/verify-browser-qa.mjs` verified.

---

## 2026-12-16 — Restore Approved Reference Brand Orange (`#FD5623`) Colours Across Public UI

**Type:** Approved colour-only restoration to match the approved `redesign-reference/new-homepage/` palette while keeping all security, SEO, functionality, layout, spacing, typography, and readable small-text contrast improvements intact.

**Implementation:** `src/styles/shell.css`, `src/styles/shared-components.css`, `src/styles/homepage.css`, `src/styles/inner-shared.css`, `src/styles/pages/about.css`, `src/styles/pages/guides.css`, `src/styles/pages/author.css`, `src/styles/pages/faq.css`, `src/styles/pages/resources-library.css`, `src/styles/pages/resource-detail.css`, `src/pages/search.astro`, `scripts/verify-browser-qa.mjs`, `design-system/DESIGN-SYSTEM.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Restored Primary CTAs, Badges, Active Navigation & Featured Card to `#FD5623` (`--rp-orange`):** Restored `.rp-btn-hero-primary`, `.rp-carousel-slot.is-center .rp-service-card-body`, `.rp-why-cta`, `.rp-discuss-submit`, `.rp-btn-primary` (`/contact/` submit), `.rp-about-btn-primary`, `.rp-nav-link.is-active`, `.rp-mobile-link.is-active`, `.rp-brand-badge`, `.rp-footer-brand-badge`, `.rp-footer-cta-btn`, `.rp-section-cta-pill`, `.author-role-notice-icon`, `.author-channel-tab.is-active`, `.rp-faqpage-tab.is-active .rp-faqpage-tab-count`, active `/resources/` filter/search/sort buttons (`.rp-lib-filter-btn`, `.rp-lib-search-btn`, `.rp-lib-sort-pill.is-selected`, `.rp-lib-popover-done:hover`, `.rp-lib-empty-btn:hover`), `.rp-detail-primary-pill`, `.rp-detail-prompt-copy-btn`, `.rp-blog-card:hover .rp-blog-card-title`, `.rp-portfolio-title-link:hover`, and `/search` fallback CTA back to `#FD5623` (`--rp-orange`).
- **Restored Soft-Grey Section Heading Accents (`homepage.css`, `about.css`, `guides.css`, `author.css`):** Removed the `--rp-orange-dark` overrides on `.rp-why .rp-accent-text`, `.rp-faq .rp-accent-text`, `.rp-about-grey-band .rp-accent-text`, `.rp-guides-directory .rp-accent-text`, and `.author-connect-band .rp-accent-text` so highlighted heading accents match the reference `#FD5623` across both white and `#F2F4F7` bands.
- **Preserved Hover States & Readable Small Text (`#D73B03` / `#AC2D00`):** Kept `--rp-orange-hover` (`#AC2D00`) on button hover states matching reference `hover:bg-light-primary` and kept `--rp-orange-dark` (`#D73B03`) / `--rp-orange-hover` (`#AC2D00`) on small inline links, numbered indices, required asterisks, and secondary hover labels on light surfaces.
- **Zero Non-Colour Changes:** Section background colours, layout, spacing, dimensions, typography, borders, shadows, animations, responsiveness, content, Resend/SSRF/authorId security controls, `.env.example`, and CI workflows remain intact.

**Scope:** Verified in workspace preview across desktop and mobile viewports (awaiting user approval before GitHub `main` sync and Cloudflare deployment).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-security.mjs`, `node scripts/verify-site-output.mjs`, `node scripts/verify-browser-qa.mjs`, and `node scripts/report-dependency-audit.mjs` verified.

---

## 2026-12-16 — Soft-Grey Heading Contrast (`#D73B03`), Registered Author Enforcement, Resend Onboarding Sender, SSRF DNS Guard & Automated Browser QA

**Type:** Approved targeted post-audit remediation across public Soft Grey (`#F2F4F7`) section headings, Worker API endpoints, Admin author validation, git tracking hygiene, and CI verification.

**Implementation:** `src/styles/homepage.css`, `src/styles/pages/about.css`, `src/styles/pages/guides.css`, `src/styles/pages/author.css`, `src/lib/security-validation.js`, `src/lib/security-validation.d.ts`, `src/content.config.ts`, `src/pages/admin/index.astro`, `public/admin/resource-publisher.js`, `src/worker.js`, `.gitignore`, `.env.example`, `scripts/verify-security.mjs`, `scripts/verify-browser-qa.mjs`, `.github/workflows/deploy-cloudflare.yml`, and `design-system/CHANGELOG.md`.

**Changes:**
- **WCAG AA Large-Text Contrast on `#F2F4F7` Headings (`homepage.css`, `about.css`, `guides.css`, `author.css`):** Switched `.rp-accent-text` inside the five Soft Grey bands (`.rp-why`, `.rp-faq`, `.rp-about-grey-band`, `.rp-guides-directory`, `.author-connect-band`) from `--rp-orange` (`#FD5623`, `2.92:1`) to `--rp-orange-dark` (`#D73B03`, `4.22:1`), while preserving `#FD5623` on white and dark charcoal backgrounds.
- **Resend Onboarding Sender & Strict Recipient Lock (`worker.js`, `.env.example`):** Added conditional default `"Skill Foundry <onboarding@resend.dev>"` when `RESEND_API_KEY` and `CONTACT_EMAIL` are configured, paired with strict single-recipient validation and `CONTACT_OWNER_EMAIL` enforcement.
- **Registered Author Profile Validation (`security-validation.js`, `content.config.ts`, `admin/index.astro`, `resource-publisher.js`):** Restricted `authorId` across both publish-time Worker validation and build-time Astro schema validation to registered `AUTHOR_PROFILES` keys (`skill-foundry`), with automated parity verification against `src/data/authors.ts`.
- **Logo Proxy SSRF & `.env.example` Tracking (`worker.js`, `.gitignore`):** Added private/reserved IPv4 & IPv6 CIDR checks, dynamic wildcard-DNS domain blocks, pre-fetch DNS-over-HTTPS A/AAAA/CNAME checks across redirects, `!.env.example` tracking in `.gitignore`, and repeatable Playwright + `@axe-core/playwright` browser/contrast verification (`scripts/verify-browser-qa.mjs`) in `.github/workflows/deploy-cloudflare.yml`.

**Scope:** Verified in workspace preview; awaiting final user approval before GitHub `main` synchronization and Cloudflare production deployment.

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-security.mjs`, `node scripts/verify-site-output.mjs`, `node scripts/verify-browser-qa.mjs`, and `node scripts/report-dependency-audit.mjs` verified.

---

## 2026-12-16 — Final QA Audit Correction Plan (Phases 1–3): Mobile Payload Optimization, WCAG AA Contrast, Admin & Worker Hardening, and SEO/RSS Polish

**Type:** Approved three-phase quality-assurance remediation across Mobile (`<=639px`), Small Tablet (`640–767px`), Tablet (`768–1023px`), Desktop (`>=1024px`), Admin studio (`/admin/`), and Cloudflare Worker API endpoints.

**Implementation:** `wrangler.jsonc`, `.env.example`, `src/lib/fonts.ts`, `src/components/redesign/RedesignTestimonials.astro`, `src/pages/about.astro`, `src/components/redesign/RedesignHero.astro`, `src/components/redesign/RedesignWhy.astro`, `src/components/authors/AuthorChannelPage.astro`, `src/pages/admin/index.astro`, `public/admin/resource-builder.js`, `public/admin/resource-publisher.js`, `public/images/car-transition-reference-poster.jpg`, `src/content/resources/car-transition-video-ai.md`, `src/pages/resources/[slug].astro`, `src/worker.js`, `src/styles/shell.css`, `src/styles/shared-components.css`, `src/styles/inner-shared.css`, `src/styles/homepage.css`, `src/styles/pages/about.css`, `src/styles/pages/contact.css`, `src/styles/pages/faq.css`, `src/styles/pages/author.css`, `src/styles/pages/guides.css`, `src/styles/pages/resources-library.css`, `src/styles/pages/resource-detail.css`, `src/components/seo/SeoMeta.astro`, `src/layouts/RedesignLayout.astro`, `src/pages/404.astro`, `src/pages/index.astro`, `src/pages/rss.xml.ts`, `src/pages/search.astro`, `src/content/resources/cinematic-medieval-knight-video-google-flow.md`, `scripts/verify-site-output.mjs`, `design-system/DESIGN-SYSTEM.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Phase 1 — Mobile Payload, Routing & Environment Baseline (`wrangler.jsonc`, `.env.example`, `fonts.ts`, image components):** Switched Worker assets to `"not_found_handling": "404-page"`, added clean `.env.example`, subsetted the Material Symbols font query (`1.12 MB` → `13.29 KB`), and added responsive WebP `srcset` + `sizes` to avatar, About, Hero, Why, and Author channel imagery.
- **Phase 2 — Admin Reliability, Video Posters, Worker Security Headers & WCAG AA Contrast:**
  - Updated `/admin/` Category options to active site taxonomy (`AI Video`, `AI Images`, `Automation`, `Video Editing`, `Prompt Systems`, `AI Tools`, `Creative Workflows`, `Productivity`), bound `for="hero-image-input"`, proxied external admin tool logo previews via same-origin `/api/tool-logo-image?url=...`, emitted validated `authorId` in `resource-publisher.js`, and bumped the publisher script cache-buster (`?v=20261216-1`).
  - Added extracted video poster frame (`/images/car-transition-reference-poster.jpg`) to Step 1 of `car-transition-video-ai.md` and bound explicit `poster=` attributes to `<video class="rp-detail-step-video">` in `[slug].astro`.
  - Added `X-Frame-Options: DENY`, HTTPS `Strict-Transport-Security`, and `Content-Security-Policy` headers on `json()` / `401` Worker responses alongside full YAML frontmatter validation (`title`, `authorId`, `description`, `category`, `YYYY-MM-DD` `date`) in `publishResource()`.
  - Upgraded small-text Brand Orange fills, inline links, active tabs, pills, and card hover accents across all public CSS files from `--rp-orange` (`#FD5623`) to `--rp-orange-dark` (`#D73B03`, `4.65:1` on `#FFFFFF`) and `--rp-orange-hover` (`#AC2D00`, `6.47:1` on `#F2F4F7` / `7.12:1` on `#FFFFFF`), and reconciled Section 3 of `DESIGN-SYSTEM.md`.
- **Phase 3 — SEO, RSS & Structured Metadata Polish (`SeoMeta.astro`, `RedesignLayout.astro`, `404.astro`, `index.astro`, `rss.xml.ts`, `search.astro`, `cinematic-medieval-knight-video-google-flow.md`, `verify-site-output.mjs`):**
  - Added `includeCanonical` opt-out for `404.astro` (removing misleading homepage canonical on `noindex, follow` 404 responses), shortened homepage `<title>` to 56 chars, computed real byte lengths on `rss.xml` `<enclosure>` tags, added accessible `.sr-only` `<h1>` and `#d73b03` fallback CTA on `search.astro`, standardized `@skillfoundary` on Medieval Knight metadata, and added automated build guards in `scripts/verify-site-output.mjs`.

**Scope:** Approved Final QA Audit Phases 1–3 in workspace preview (awaiting final preview approval before GitHub `main` sync and Cloudflare deployment).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, Worker frontmatter/header checks, WCAG AA contrast audit, and live preview route checks verified.

---

## 2026-12-15 — Full-Site Audit & Correction Plan (Phases 1–5): Bug Fixes, Security Hardening, Guides 3-Zone Editorial Redesign & Mobile Performance

**Type:** Approved full-site security hardening, broken media & slug validation fixes, `/guides/` 3-zone borderless editorial redesign, legal/404 pill cleanup, single verified Instagram footer link, mobile inert `<template>` carousel optimization, CI action pinning, and enforcing SHA-256 Content-Security-Policy across Mobile (`<=639px`), Small Tablet (`640–767px`), Tablet (`768–1023px`), and Desktop (`>=1024px`).

**Implementation:** `src/pages/resources/[slug].astro`, `src/components/redesign/RedesignPortfolio.astro`, `src/components/redesign/RedesignServiceCard.astro`, `src/components/redesign/RedesignServices.astro`, `src/components/redesign/RedesignBlog.astro`, `src/components/redesign/RedesignTestimonials.astro`, `src/components/authors/AuthorChannelPage.astro`, `src/lib/redesign-carousel.ts`, `src/lib/redesign-data.ts`, `src/lib/published-slugs.js`, `astro.config.mjs`, `src/worker.js`, `public/_headers`, `public/admin/resource-builder.js`, `src/components/redesign/RedesignDiscuss.astro`, `src/components/redesign/RedesignFooter.astro`, `src/pages/contact.astro`, `src/pages/search.astro`, `src/pages/privacy.astro`, `src/pages/terms.astro`, `src/pages/404.astro`, `src/pages/guides/index.astro`, `src/styles/pages/guides.css`, `src/lib/selection-policy.ts`, `scripts/sync-github.sh`, `scripts/verify-site-output.mjs`, `.github/workflows/deploy-cloudflare.yml`, `design-system/DESIGN-SYSTEM.md`, `design-system/COMPONENT-STANDARDS.md`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Broken Media, Worker Routes & Privacy/Security Controls (`[slug].astro`, `RedesignPortfolio.astro`, `worker.js`, `published-slugs.js`, `astro.config.mjs`, `RedesignDiscuss.astro`, `RedesignFooter.astro`, `contact.astro`, `sync-github.sh`):**
  - Removed empty `src=""` on `#lightbox-img` (`removeAttribute('src')` on open/close), enforced exact `https:` + `instagram.com`/`www.instagram.com` origin checks for Instagram embed `postMessage` resizing, routed author avatars through `resourceDisplayImage(..., 320)`, and changed step `<video>` preload to `preload="none"`.
  - Replaced nonexistent `/images/placeholder.webp` fallbacks with `/images/placeholder.svg` and moved dynamic Trending blueprints to inert `<template>` nodes.
  - Auto-generated `PUBLISHED_RESOURCE_SLUGS` from published content in `astro.config.mjs` so `POST /api/resource-view` rejects unknown slugs with HTTP 404, removed dev-middleware forged-origin production POSTs, scrubbed upstream `result?.message` from `/api/contact` 502 errors, disallowed `'image/svg+xml'` in `/api/tool-logo-image`, and removed missing `/admin/*.js` injections plus duplicate `resource-builder.js` injection.
  - Moved Discuss/Footer email prefill from `?email=` query strings into `sessionStorage` (`sf_prefill_email`) and replaced inline `onerror` in `public/admin/resource-builder.js` and `<script is:inline>` on `contact.astro` cleanly.
  - Replaced hardcoded personal git identity and CLI token-in-URL remotes in `scripts/sync-github.sh` with env-overridable noreply defaults and ephemeral `-c http.extraheader` auth.
- **Guides 3-Zone Editorial Redesign & Supporting Page Cleanup (`guides/index.astro`, `guides.css`, `selection-policy.ts`, `RedesignFooter.astro`, `privacy.astro`, `terms.astro`, `404.astro`, `search.astro`):**
  - Rebuilt `/guides/` into an editorial header (`#FFFFFF`, `max-width: 1088px`) → borderless numbered Live Guided Tracks (`01 / AI Video`, reusing `.rp-blog-card` 16:9 cutout grids with `data-rp-card` whole-card loading) → full-bleed Soft Grey (`#F2F4F7`) hairline-numbered `All Skill Areas` directory (`01`–`04`) with quiet `Browse All Resources ↗` and `Request a Guide ↗` editorial footer links.
  - Kept only the verified active Instagram profile (`https://www.instagram.com/skillfoundary/`) in `RedesignFooter.astro` and removed legacy `.rp-page-pill` eyebrows from `/privacy/`, `/terms/`, and `/404`.
- **Mobile Image Optimization & Inert Carousel Blueprints (`redesign-carousel.ts`, `RedesignServices.astro`, `RedesignServiceCard.astro`, `RedesignBlog.astro`, `RedesignTestimonials.astro`, `AuthorChannelPage.astro`):**
  - Converted hidden carousel blueprints from `<div>` to inert `<template data-rp-carousel-item>` (extracting `RedesignServiceCard.astro` for clean HTML5 template compilation) and added responsive `srcset` + `sizes` to Latest Resources cards.
- **Regression Guards, CI Pinning & Enforcing SHA-256 CSP (`verify-site-output.mjs`, `deploy-cloudflare.yml`, `public/_headers`, `src/worker.js`, `/design-system/`):**
  - Deleted unused stray root image, pinned GitHub Actions to 40-char commit SHAs, reconciled `DESIGN-SYSTEM.md` Sections 3–5 to the Public Redesign tokens, switched `public/_headers` and `src/worker.js` from Report-Only to enforcing `Content-Security-Policy` with exact SHA-256 hashes (no `'unsafe-inline'` in `script-src`), and added automated regression assertions in `scripts/verify-site-output.mjs`.

**Scope:** Approved Phases 1–5 full-site audit corrections (no GitHub commit/push or Cloudflare deployment until approved in AI Studio preview).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, and `dist/` HTML/CSP hash checks verified.

---

## 2026-12-14 — Redesign Guides & Skill Areas page (`/guides/`) with pure-white canvas, signature cutout cards, upcoming tracks, and closing action strip

**Type:** Approved full-page layout, component alignment, responsive typography, touch/hover discipline, and content cleanup on `/guides/` across Mobile (`<=639px`), Small Tablet (`640–767px`), Tablet (`768–1023px`), and Desktop (`>=1024px`).

**Implementation:** `src/pages/guides/index.astro`, `src/styles/pages/guides.css`, `src/styles/shell.css`, `src/lib/selection-policy.ts`, `design-system/COMPONENT-STANDARDS.md`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Removed Clutter & Duplicate Filler (`guides/index.astro`, `guides.css`):** Removed the repetitive `"How Every Guide Works"` 3-step section (already on Homepage and `/about/`), the `"1 active area"` counter, the competing top-right Hero pill button, the dark frosted badge covering thumbnails, and the nested grey-band → white-card → grey-box layering.
- **Signature Cutout Skill Area Cards & Readable 2-Line Guide Rows (`guides/index.astro`, `guides.css`):** Moved `/guides/` onto a continuous Pure White `#FFFFFF` canvas aligned to `max-width: 1088px`, upgraded active Skill Area cards to unobstructed `16:9` thumbnails with Skill Foundry's bottom-right radial cutout and Charcoal→Orange circular arrow (`34px`/`38px`/`42px`/`46px`), moved the workflow count to a Soft-Grey `#F2F4F7` pill inside the card body, replaced single-line truncated boxes with clean hairline-separated 2-line readable guide rows with publish dates, and updated the unified whole-card loading skeleton (`.rp-guides-sk-overlay`) to match stacked and horizontal `is-featured` layouts identically.
- **Upcoming Core Tracks & Compact Closing Strip (`guides/index.astro`, `guides.css`):** Added an automatic `"Upcoming Skill Areas"` quiet `#F2F4F7` preview grid for unpublished core tracks (`AI Images`, `Automation`, `Video Editing` — auto-promoting once published) and a compact closing bar with Primary Brand Orange `Browse All Resources ↗` and Secondary white-bordered `Request a Guide`.
- **Responsive Typography, Touch Parity & Selection Policy (`guides.css`, `shell.css`, `selection-policy.ts`):** Fixed the tablet-to-desktop font-size inversion bug, added the `640–767px` Small Tablet breakpoint, aligned horizontal `is-featured` split cleanly to `768px+` while preserving `16:9` media framing, scoped all `:hover` rules to `@media (hover: hover) and (pointer: fine)` with `.is-pressed` touch parity and `:focus-visible` outlines, and synchronized all new non-reading chrome with the global selection policy.

**Scope:** Guides & Skill Areas page (`/guides/`), global selection selectors, and design-system documentation (shared header, footer, homepage, `/resources/`, and all other pages unchanged).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, built `dist/guides/index.html` & CSS assertions, and live dev server verification passed.

---

## 2026-12-14 — Site-wide filter & ranking accuracy (`Trending` / `Popular` / `Category` / `Tool` / `Search`) and unified whole-card loading states

**Type:** Approved site-wide filter accuracy, live analytics ranking, and cohesive whole-card loading implementation across Homepage, `/resources/`, `/search/`, `/resources/[slug]/`, Author Channel, and `/guides/` across Mobile (`<=639px`), Tablet (`640–1023px`), and Desktop (`>=1024px`).

**Implementation:** `src/lib/trending-ranking.js`, `src/worker.js`, `astro.config.mjs`, `src/lib/resource-analytics-client.ts`, `src/lib/unified-card-loading.ts`, `src/lib/redesign-carousel.ts`, `src/lib/selection-policy.ts`, `src/layouts/RedesignLayout.astro`, `src/pages/index.astro`, `src/styles/shell.css`, `src/styles/shared-components.css`, `src/styles/homepage.css`, `src/styles/pages/resources-library.css`, `src/styles/pages/author.css`, `src/styles/pages/guides.css`, `src/pages/search.astro`, `src/pages/resources/index.astro`, `src/pages/resources/[slug].astro`, `src/pages/guides/index.astro`, `src/components/redesign/RedesignPortfolio.astro`, `src/components/redesign/RedesignBlog.astro`, `src/components/authors/AuthorChannelPage.astro`, and `/design-system/` guides.

**Changes:**
- **Strict 7-Day Trending & Composable All-Time Popular Ranking (`trending-ranking.js`, `worker.js`, `astro.config.mjs`, `resource-analytics-client.ts`):** Added `?slugs=` subset support (up to 100 valid slugs per request) to `GET /api/trending-resources` (D1 `resource_view_daily` rolling 7-day `HAVING recent_views > 0`) and `Cache-Control: no-store` to `GET /api/resource-views`; introduced chunked client analytics helpers (`<=80` slugs/chunk) scaling cleanly past 100 resources and refreshing on `pageshow` / `visibilitychange`.
- **Site-Wide Filter & Metadata Fixes (`resources/index.astro`, `AuthorChannelPage.astro`, `search.astro`, `resources/[slug].astro`):** Added `Trending` sort to `/resources/` (balanced `2×2` Sort grid) and Author Channel tabs with honest empty states (never substituting lifetime Popular or Latest for 7-day Trending) and retryable errors; composed Popular and Trending strictly within active Category, Tool, Search, and Author filters; forwarded `tool` in `/search/`; added tool names to Author search index; fixed `authorId` resolution on `/resources/` and Related Resources.
- **Unified Whole-Card Loading & Simultaneous Reveal (`unified-card-loading.ts`, `RedesignLayout.astro`, `shared-components.css`, page templates):** Added synchronous `sf-js` head class and `data-rp-card` + `.rp-card-sk-overlay` across every resource card (`Latest Resources`, `Trending Resources`, `/resources/` horizontal rows, Related Resources, Author Channel carousels/grids, and `/guides/` skill area cards) plus matched `#lib-skeleton-list` and `.author-loading-grid` analytics skeletons and coordinated Trending lead-image preloading (`preloadImageWithCap`) so thumbnail, corner arrow, category pill, title, summary, and author/date load and reveal together as one single element with zero text flash, zero layout shift, and zero Brand Orange in loading states.

**Scope:** Filter/ranking APIs, card loading states, and design-system documentation across Homepage, `/resources/`, `/search/`, `/resources/[slug]/`, Author Channel, and `/guides/` (shared navigation bar, footer, copy, and unrelated sections unchanged).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, Worker/ranking automated test suite, built `dist/` HTML inspection, and live dev server endpoint checks verified.

---

## 2026-12-14 — Remove row divider lines and vertically compress right-side resource info on `/resources/`

**Type:** Approved visual separation and vertical rhythm refinement on `/resources/` across Mobile (`<=639px`), Small Tablet (`640–767px`), Tablet (`768–1023px`), and Desktop (`>=1024px`).

**Implementation:** `src/styles/pages/resources-library.css`, `design-system/COMPONENT-STANDARDS.md`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Divider-Free Whitespace Separation (`resources-library.css`):** Removed `border-top` from `.rp-lib-list` and `border-bottom` from `.rp-lib-row`, separating resource rows cleanly through responsive whitespace gaps (`20px` phone, `24px` small tablet, `28px` tablet, `32px` desktop) and balanced search-bar bottom clearance (`24px`/`28px`/`32px`/`36px`).
- **Vertically Centered & Compressed Right-Column Info Stack (`resources-library.css`):** Switched `.rp-lib-row` from `align-items: stretch` to `align-items: center`, removed `margin-top: auto` on `.rp-blog-meta`, bumped mobile thumbnail width gently to `clamp(136px, 38vw, 160px)`, and tightened vertical line heights and element spacing across Category, Title, Summary, and Author/Date so the right-side info block sits noticeably shorter than its `16:9` left thumbnail at every breakpoint—giving each row unmistakable visual separation without needing horizontal lines.

**Scope:** Resources & Search page (`/resources/`) and design-system documentation (shared navigation bar, footer, homepage, and all other pages unchanged).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, and `restart_dev_server` verified.

---

## 2026-12-14 — Refine `/resources/` search bar proportions, functional right Search button, and honest default vs. custom filter states

**Type:** Approved search-bar ergonomics, submit-button functionality, and default/active filter state polish on `/resources/` across Mobile (`<=639px`), Small Tablet (`640–767px`), Tablet (`768–1023px`), and Desktop (`>=1024px`).

**Implementation:** `src/pages/resources/index.astro`, `src/styles/pages/resources-library.css`, `design-system/COMPONENT-STANDARDS.md`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Slimmer Search Bar Proportions (`resources-library.css`):** Tightened `.rp-lib-bar` height to `46px` (`12px` radius) on phones, `48px` (`13px` radius) on tablet, and `50px` (`14px` radius) on desktop while widening `.rp-lib-controls` cleanly to `max-width: 760px` above the `960px` results list, keeping exact nested corner radii (`8px` phone / `9px` tablet+) on both inner end buttons.
- **Functional Right-Side Search Submit Button (`index.astro`, `resources-library.css`):** Converted `.rp-lib-bar` into a native `<form id="lib-search-form">` (`enterkeyhint="search"`) and moved the `search` icon to the right edge as a symmetrical `38px`/`40px` rounded-square submit button (`#171717` Charcoal at rest, transitioning to `#FD5623` Brand Orange on hover, press, or when a query is active `.has-query`). Clicking focuses the input when empty or submits the query (closing the popover and dropping the touch keyboard on mobile), while the quiet Clear (`×`) button appears neatly beside it only while typing.
- **Honest Default vs. Custom Filter Visual States (`resources-library.css`):** Kept the left Filter icon calm Soft Grey (`#F2F4F7`) with zero orange glow at default (`Latest`, `All Categories`, `All Tools`), lighting up in Brand Orange (`#FD5623`) only when opened or when a non-default filter/sort is active; inside the popover, updated selected defaults (`Latest`, `All Categories`, `All Tools`) to calm Charcoal/Soft Grey so Brand Orange highlights strictly custom active selections (`Popular`, `Oldest`, or a chosen Category/Tool).

**Scope:** Resources & Search page (`/resources/`) and design-system documentation (shared navigation bar, footer, homepage, and all other pages unchanged).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, built `dist/resources/index.html` inspection, and `restart_dev_server` verified.

---

## 2026-12-14 — Update Resources & Search page (`/resources/`) with rounded-rectangle blank search bar, hidden visible heading, and all-device horizontal cutout rows

**Type:** Approved layout, search-bar geometry, mobile horizontal-row adaptation, and button/colour polish on `/resources/` across Mobile (`<=639px`), Small Tablet (`640–767px`), Tablet (`768–1023px`), and Desktop (`>=1024px`).

**Implementation:** `src/pages/resources/index.astro`, `src/styles/pages/resources-library.css`, `design-system/COMPONENT-STANDARDS.md`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Zero Visible Top Heading & Rounded-Rectangle Blank Search Bar (`index.astro`, `resources-library.css`):** Removed the visible page title and subtitle above the search bar (retaining an accessible visually hidden `.rp-lib-sr-only` `<h1>` for SEO and screen readers), replaced the pill search bar with a curved-corner rectangle (`14px` radius, `max-width: 680px`) to contrast cleanly with the pill-shaped top navigation bar, and removed all placeholder text inside the search input (`aria-label="Search resources"` preserved).
- **Unified Rounded-Square / Rounded-Rectangle Button System & Colour Discipline (`resources-library.css`):** Styled the inside-left icon-only `tune` Filter button as a nested `10px` rounded square (`#F2F4F7` Soft Grey resting with `#171717` icon, solid Brand Orange `#FD5623` with `#FFFFFF` icon when open or active, plus `#171717` white-ringed confirmation dot when filtered), matched the trailing Clear button (`9px` radius), updated the left-aligned popover (`16px` radius) with `10px` rounded-rectangle Sort buttons (Brand Orange selected), `10px` Category/Tool rows, Brand Orange `Reset`, and Charcoal `#171717` `Done` button, and aligned `Load More` / Empty-State recovery buttons to `12px` rounded rectangles.
- **Horizontal Left-Media / Right-Information Rows Across Every Version (`index.astro`, `resources-library.css`):** Extended horizontal left-image / right-info rows down to Mobile phones (`<=639px`, `grid-template-columns: clamp(128px, 36vw, 152px) minmax(0, 1fr)` with `align-self: start` on the `16:9` thumbnail, proportionally scaled `28px` Charcoal→Orange corner arrow inside a `19px` radial cutout scoop, and right-column **Category, 2-line Title, Author & Date**), while preserving full `244px`/`288px`/`344px` horizontal split rows with 2-line summaries and `38px`/`42px`/`46px` cutout arrows across Small Tablet, Tablet, and Desktop.

**Scope:** Resources & Search page (`/resources/`) and design-system documentation (shared navigation bar, footer, homepage, and all other pages unchanged).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, built `dist/resources/index.html` inspection, and `restart_dev_server` verified.

---

## 2026-12-14 — Refine Resources & Search page (`/resources/`) to all-white canvas, neutral-to-orange filter, horizontal cutout rows & hover/tap orange arrows

**Type:** Approved visual color harmony, horizontal search-result architecture, and corner-arrow interaction upgrade on `/resources/` across Mobile (`<=639px`), Small Tablet (`640–767px`), Tablet (`768–1023px`), and Desktop (`>=1024px`).

**Implementation:** `src/pages/resources/index.astro`, `src/styles/pages/resources-library.css`, `design-system/COMPONENT-STANDARDS.md`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **All-White Canvas & Navbar-Harmonized Neutral-to-Orange Filter Trigger (`index.astro`, `resources-library.css`):** Removed the boxed soft-grey hero slab beneath the floating Charcoal navbar so `/resources/` flows cleanly on a continuous Pure White (`#FFFFFF`) canvas. Restyled the left-side icon-only `tune` filter trigger to a calm neutral fill (`#F2F4F7` with `#171717` icon) at rest that shifts to solid **Brand Orange (`#FD5623`)** with white icon (`#FFFFFF`) when open or when any filter/sort is active (plus a crisp `#171717` white-ringed dot when non-default filters/sort are applied), and aligned active sort pills inside the popover to Brand Orange (`#FD5623`).
- **Horizontal Left-Media / Right-Information Cut-Out Result Rows (`index.astro`, `resources-library.css`):** Replaced the 3-column vertical grid with a centered `960px` single-column search-results list separated by subtle `1px solid #EAECF0` hairlines: left `16:9` radial corner-cutout thumbnail (`244px` at `640–767px`, `288px` at `768–1023px`, `344px` at `>=1024px`) paired with a clean 4-layer right column (**Category**, 2-line bold **Title**, 2-line muted **Short Summary** `.rp-lib-card-desc` with `<mark>` query highlighting on both Title and Summary, and bottom-aligned orange-dot **Author & Date**), adapting smoothly to stacked cards on phones (`<=639px`).
- **Hover & Touch-Tap Orange Corner Arrow Parity (`index.astro`, `resources-library.css`):** Kept `.rp-blog-arrow-btn` Charcoal (`#171717`) at rest and added crisp `180ms` transitions to **Brand Orange (`#FD5623`)** with a subtle diagonal arrow nudge across desktop hover (`@media (hover: hover) and (pointer: fine)`), keyboard `:focus-visible`, and immediate touch press (`.is-pressed` / `:active`, cleared cleanly on scroll, cancel, visibility change, and bfcache `pageshow`).

**Scope:** Resources & Search page (`/resources/`) and design-system documentation (shared navigation bar, footer, homepage, and all other pages unchanged).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, built `dist/resources/index.html` inspection, and `restart_dev_server` verified.

---

## 2026-12-14 — Redesign Resources & Search page (`/resources/`) with Homepage cutout cards & left-side filter bar

**Type:** Full visual, structural, and functional redesign of `/resources/` across Mobile (`<=639px`), Small Tablet (`640–767px`), Tablet (`768–1023px`), and Desktop (`>=1024px`).

**Implementation:** `src/pages/resources/index.astro`, `src/styles/pages/resources-library.css`, `src/lib/selection-policy.ts`, `src/styles/shell.css`, `design-system/COMPONENT-STANDARDS.md`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Homepage-Aligned Section Rhythm & Brand Palette (`index.astro`, `resources-library.css`):** Replaced the flat top utility bar with Skill Foundry's signature alternating band rhythm — a rounded Soft-Grey (`#F2F4F7`) Search Hero band (`Explore Resources` + 1-line subtitle + elevated Pure White `#FFFFFF` pill search bar) flowing cleanly into a Pure White (`#FFFFFF`) Resource Grid and Dark Charcoal rounded footer.
- **Left-Side Icon-Only Filter Trigger & Contained Popover (`index.astro`, `resources-library.css`):** Placed a circular icon-only `tune` trigger (`#FFEDE8`/`#FD5623` resting, Charcoal `#171717` + `#FD5623` active indicator dot when filtered or open, zero visible `"Filter"` label) on the **left side** of the search bar opening a left-aligned popover with **Sort by** (`Latest`, `Popular`, `Oldest`), **Category**, **Tool**, and `Reset` / `Done` footer — keeping all active filter selections strictly inside the Filter button with zero chips or tabs repeated beneath the search bar and zero total counts anywhere on the page.
- **Exact Homepage Cut-Out Resource Cards (`index.astro`, `resources-library.css`):** Replaced cramped multi-row boxed cards and duplicated horizontal shelves with one unified SSR-rendered responsive grid (`1 col` phone, `2 cols` tablet, `3 cols` desktop) using the exact Homepage `.rp-blog-card` radial corner cutout silhouette (`.rp-blog-card-cutout`, circular Charcoal→Orange `.rp-blog-arrow-btn`, `.rp-img-wrap` shimmer skeleton, soft-grey `.rp-blog-category-pill`, clean 2-line bold title with search `<mark>` highlighting, and orange-dot author/date `.rp-blog-meta` row).
- **Search UX, Selection & Hover Discipline (`index.astro`, `resources-library.css`):** Fixed `/search/?q=...` → `/resources/?focus=search` auto-focus handoff, kept silent desktop `/` shortcut and `Escape` dismissal, prevented iOS auto-zoom (`16px` phone input), preserved global text-selection boundaries, and gated all `:hover` styles behind `@media (hover: hover) and (pointer: fine)`.

**Scope:** Resources & Search page (`/resources/`) and design-system documentation (shared header, footer, homepage, and all other pages unchanged).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, built `dist/resources/index.html` inspection, and `restart_dev_server` verified.

---

## 2026-12-13 — Recalibrate Instagram embed loading height and eliminate slow-load collapse

**Type:** Cross-device Instagram embed height calibration and slow-network stability fix across Mobile (`<=639px`), Small Tablet (`640–767px`), Tablet (`768–1023px`), and Desktop (`>=1024px`).

**Implementation:** `src/styles/pages/resource-detail.css`, `src/pages/resources/[slug].astro`, `design-system/COMPONENT-STANDARDS.md`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Calibrated Default Card Height (`resource-detail.css`, `[slug].astro`):** Reduced `.rp-detail-ig-shell` default container-proportional reservation from oversized `calc(100cqi * 1.28 + 218px)` (`~907px` desktop / `~676px` phone) to `calc(100cqi + 210px)` (`~748px` tablet/desktop, `~568px` 390px phone tutorial, `~540px` mobile step card) with `210px` skeleton chrome (`54px` header + `42px` watch + `42px` actions + `22px` likes + `50px` footer) so Watch the Tutorial and Steps no longer oversize and shrink once Instagram renders.
- **Zero Slow-Load Collapse (`resource-detail.css`, `[slug].astro`):** Removed the fixed `7.5s` timer that hid the skeleton and collapsed `.rp-detail-ig-shell.is-fallback` to `220px`; `.rp-detail-ig-shell` now holds its full reserved height until Instagram reports its real `MEASURE` height (including on script error), and after `6s` adds `.is-slow` to gently fade in a clickable `"Still loading… Open on Instagram"` helper pill inside `.rp-detail-ig-sk-media` without changing container height.
- **Exact Repeat-Visit Height Cache (`[slug].astro`):** Versioned the synchronous pre-paint `localStorage` height cache to `sf_ig_h_v3` (keyed by post shortcode and rounded container breadth with `210px` chrome ratio fallback) and set `MEASURE` reveal settle debounce to `150ms`.

**Scope:** Instagram embeds inside `#tutorial` ("Watch the Tutorial") and `#workflow` ("Create It Step by Step") on `/resources/[slug]/` pages across Mobile, Small Tablet, Tablet, and Desktop (unrelated sections and copy unchanged).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, built HTML/CSS inspection, and `restart_dev_server` verified.

---

## 2026-12-13 — Fix Instagram embed loading footprint, full-bleed card anatomy, and MEASURE-only reveal

**Type:** Cross-device Instagram embed layout-stability and loading-screen size/crop correction across Mobile (`<=639px`), Small Tablet (`640–767px`), Tablet (`768–1023px`), and Desktop (`>=1024px`).

**Implementation:** `src/styles/pages/resource-detail.css`, `src/pages/resources/[slug].astro`, `design-system/COMPONENT-STANDARDS.md`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Container-Proportional Height & Breadth (`resource-detail.css`, `[slug].astro`):** Replaced the short fixed `640px` (`>=560px`) / `148vw` viewport reservation with `.rp-detail-ig-frame` (`width: 100%; max-width: 540px; container-type: inline-size`) driving `--rp-ig-height` (`calc(100cqi * 1.28 + 218px)` — `~635–676px` on phones and `~907px` at `538px` tablet/desktop breadth), and removed the `width: calc(100% - 2px)` / `min-width: 326px` inline `<blockquote>` mismatch so both loading skeleton and rendered iframe occupy the exact same full `100%` breadth.
- **Full-Bleed Instagram Reel Skeleton Anatomy (`resource-detail.css`, `[slug].astro`):** Rebuilt `.rp-detail-ig-skeleton` to match the real uncaptioned Instagram v14 Reel card 1-to-1: `54px` bordered header, edge-to-edge full-bleed media stage (zero horizontal padding or inner rounding), `44px` "Watch more on Instagram" strip, `44px` action icons row, `24px` likes bar, and `52px` bordered comment footer.
- **MEASURE-Only Reveal, Deferred Hidden Step Activation & Pre-Paint Height Cache (`[slug].astro`):** Positioned the loading `<iframe>` out of flow (`position: absolute; inset: 0 0 auto 0; opacity: 0`) and ignored premature `iframe.load`, `LOADING`, and `MOUNTED` (`220px` splash/blockquote) heights so the Watch the Tutorial section never shrinks or double-jumps before Instagram sends its real `MEASURE` height (with a `140ms` settle debounce); deferred inactive step-card Instagram embeds (`data-deferred-ig-permalink`) so hidden `0px`-wide steps never initialize prematurely; added synchronous pre-paint restoration of per-post measured heights (`sf_ig_h_v2`) plus `ResizeObserver` support.

**Scope:** Instagram embeds inside `#tutorial` ("Watch the Tutorial") and `#workflow` ("Create It Step by Step") on `/resources/[slug]/` pages across Mobile, Small Tablet, Tablet, and Desktop (unrelated sections and copy unchanged).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, rendered HTML/CSS inspection, and `restart_dev_server` verified.

---

## 2026-12-13 — Automatic WhatsApp-safe social share cards and Open Graph / Twitter metadata upgrade

**Type:** Site-wide Open Graph & Twitter Card link preview correction and automated `1200×630` `< 300 KB` share-card generation pipeline.

**Implementation:** `scripts/generate-og-images.mjs`, `src/lib/social-og.ts`, `astro.config.mjs`, `src/components/seo/SeoMeta.astro`, `src/pages/resources/[slug].astro`, `src/pages/about.astro`, `src/components/authors/AuthorChannelPage.astro`, `scripts/verify-site-output.mjs`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Automatic Resource Hero Share Cards (`generate-og-images.mjs`, `astro.config.mjs`, `social-og.ts`, `[slug].astro`):** Added an Astro build/dev lifecycle integration that automatically generates clean `1200×630` baseline JPEG share cards (`/og/resources/<slug>.jpg`) strictly under `260 KB` (safely beneath WhatsApp's `~300 KB` preview cap) from every published resource's hero image—working automatically for Mustang Car, Medieval Knight, and all future resources with safe fallback handling.
- **Tailored About & Author Share Cards + Duplicate Title Fix (`about.astro`, `AuthorChannelPage.astro`, `generate-og-images.mjs`):** Replaced About's build-hashed `4:3` OG image with a stable `1200×630` studio card (`/og/about.jpg`), generated tailored editorial `1200×630` Author channel cards (`/og/authors/<authorId>.jpg`), and fixed the duplicate `"Skill Foundry | Skill Foundry"` title on the main `/author/` channel pages.
- **Complete WhatsApp & Social Metadata (`SeoMeta.astro`):** Added `og:image:secure_url`, ensured exact `1200×630` dimensions and matching `og:image:type` across all pages, kept the branded `/og-image.png` (`97.6 KB`) for core site pages, and aligned `twitter:image` / `twitter:image:alt` and JSON-LD `Article.image`.
- **Automated Share-Card Verification (`scripts/verify-site-output.mjs`):** Extended build output verification to enforce `og:image:secure_url`, `og:image:type`, `1200×630` dimensions, clean static non-SVG URLs without query strings or `/media/` proxies, `< 300 KB` file sizes on every local `og:image`, and zero duplicate `Skill Foundry | Skill Foundry` titles across all generated pages.

**Scope:** Social & messaging link preview metadata and generated static OG assets across all public Skill Foundry pages (no visual page layout, copy, or component changes).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, visual inspection of all generated `1200×630` OG images, and `restart_dev_server` verified.

---

## 2026-12-13 — Site-wide layout stability and card-shaped shimmer loading skeletons

**Type:** Site-wide Cumulative Layout Shift (CLS) prevention and progressive shimmer loading upgrade across Mobile (`<=639px`), Small Tablet (`640–767px`), Tablet (`768–1023px`), and Desktop (`>=1024px`).

**Implementation:** `src/styles/shell.css`, `src/styles/shared-components.css`, `src/styles/homepage.css`, `src/styles/pages/resource-detail.css`, `src/layouts/RedesignLayout.astro`, `src/pages/resources/[slug].astro`, `src/components/redesign/RedesignPortfolio.astro`, `src/components/redesign/RedesignServices.astro`, `src/components/redesign/RedesignBlog.astro`, `src/components/authors/AuthorChannelPage.astro`, `src/pages/resources/index.astro`, `src/pages/guides/index.astro`, `design-system/COMPONENT-STANDARDS.md`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Instagram Embed Reserved Footprint & Shimmer Reveal (`[slug].astro`, `resource-detail.css`, `RedesignLayout.astro`):** Added `<slot name="head" />` with early `preconnect`/`dns-prefetch` hints for Instagram, reserved responsive portrait dimensions on `.rp-detail-ig-shell` (`clamp(540px, 148vw, 660px)` mobile, `640px` at `>= 560px`) with a structured white Instagram-card shimmer skeleton overlay (`.rp-detail-ig-skeleton`), wired `MutationObserver` + iframe `load` + `postMessage` exact-height settling (`transition: min-height 240ms ease-out`, smooth opacity fade-in), and added a safe `7s` fallback state (`.is-fallback`) if third-party scripts fail or are blocked.
- **Step Output Media & Hero Progressive Framing (`[slug].astro`, `resource-detail.css`):** Extended `aspect-ratio: 16 / 9` stage framing (`max-height: 460px` mobile / `520px` tablet+desktop) to tablet and desktop step media stages (`.rp-detail-media-stage:not(.is-instagram):not(.is-pdf)`), added dark shimmer loading overlays on step stages and `.rp-detail-embed-box` (and light shimmer on `.rp-detail-hero-media`), and wired instant cached checks + `load` / `loadedmetadata` / safe fallback reveal handlers.
- **Homepage Trending Resources Exact-Footprint Shimmer (`RedesignPortfolio.astro`, `homepage.css`):** Replaced the small initial loading box with `.rp-portfolio-skeleton` matching the exact mobile (`62%`) and tablet/desktop (`min(56%, 609px)`) `16:9` 3-card carousel + caption footprint while `/api/trending-resources` loads, cross-fading cleanly into live 7-day ranked cards or preserving the honest `.rp-portfolio-status` panel when recent activity is empty or unavailable.
- **CSS-First Carousel Slots, Shared Image Shimmer & Icon Box Stability (`shell.css`, `shared-components.css`, `homepage.css`, `resource-detail.css`, card components):** Added shared light/dark shimmer classes (`@keyframes rp-skeleton-sweep`, disabled under `prefers-reduced-motion: reduce`), progressive shimmer on `.rp-img-wrap:not(.is-loaded):not(.is-error)::before`, CSS-first responsive `.rp-carousel-slot` widths across Explore Skills, Testimonials, Latest Resources, Tools Used, and Author carousels, explicit `width="1280" height="720"` attributes across all card thumbnails, and locked `1em × 1em` box dimensions on all `.material-symbols-outlined` icons.

**Scope:** Public Skill Foundry pages across Mobile, Small Tablet, Tablet, and Desktop (existing content, wording, approved palette, typography, navigation, and selection-policy exclusions preserved).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, rendered HTML/CSS checks, and `restart_dev_server` verified.

---

## 2026-12-13 — Refine Create It Step by Step hierarchy: distinct STEP capsules vs Guide/Details switch, outside Prompt title, balanced prompt padding, and stable card height

**Type:** Cross-device visual hierarchy and structural refinement for the Resource Detail `#workflow` workspace across Mobile (`<=639px`), Small Tablet (`640–767px`), Tablet (`768–1023px`), and Desktop (`>=1024px`).

**Implementation:** `src/pages/resources/[slug].astro`, `src/styles/pages/resource-detail.css`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, `design-system/COMPONENT-STANDARDS.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Distinct 3-Tier Control & Surface Hierarchy:** Restyled outer `STEP` tabs as full-pill capsules (`9999px`) with crisp `#FFFFFF` inactive fill (`1px solid #D0D5DD`) and **Charcoal (`#171717`)** selected fill so they stay visibly distinct from the Soft-Grey (`#F2F4F7`, `1px solid #DCE2EA`) step card below; restyled the inner `Guide | Details` segmented switch as a recessed `#E4E7EC` slate track (`1px solid #D5DBE3`) with an elevated **Pure White (`#FFFFFF`)** selected pill (`#171717` bold text) so outer `STEP` selection (Charcoal), inner `Guide | Details` selection (Elevated White), and primary actions (`Copy`, Brand Orange) each carry their own unmistakable visual role.
- **Crisp Header & Disclosure Dividers:** Strengthened `.rp-detail-step-head` bottom divider to `1px solid #D0D5DD` beneath the centered step title and 1-line description (kept for beginner clarity without removing content) and added a matching `1px solid #D0D5DD` separator above `.rp-detail-disclosure`.
- **Outside `Prompt` Heading, Harmonized `How to Use` & Balanced Prompt Inset Padding:** Moved the `Prompt` heading outside directly above `.rp-detail-prompt-box` (matching the footer's `"Stay in Touch"` above-input pattern in bold `14px–16px` `#171717`) and harmonized `How to Use` to the same bold title-case scale, leaving the `#22252A` dark prompt chrome bar uncluttered with only the three colored window dots (`#FF5F56`, `#FFBD2E`, `#27C93F`) on the left and `Download PDF` + Brand-Orange `Copy` on the right. Wrapped `<pre class="rp-detail-prompt-pre">` inside `.rp-detail-prompt-body` (`14px` mobile / `16px`–`18px` desktop symmetric top/bottom padding) so scrolled prompt text always maintains equal top and bottom breathing room instead of clipping flush against the bottom border.
- **Stable Non-Jumping Guide/Details Card Height:** Preserved the shared `grid-area: 1 / 1` subpanel stack with smooth opacity/visibility toggling so switching between `Guide` and `Details` never shifts the step card's height or page scroll position.

**Scope:** Resource Detail `#workflow` section across all `/resources/[slug]/` pages on Mobile, Small Tablet, Tablet, and Desktop (Top Header, Homepage, Hero Author/Date/Share row, Tools Used, Watch the Tutorial, Related Resources, and unrelated pages unchanged).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, rendered HTML checks across published resources, and `restart_dev_server` verified.

---

## 2026-12-13 — Redesign Resource Detail "Create It Step by Step" workspace and add automatic inline tool links

**Type:** Cross-device Resource Detail structural, visual, button-discipline, prompt-window, and automatic inline tool-linking upgrade across Mobile (`<=639px`), Small Tablet (`640–767px`), Tablet (`768–1023px`), and Desktop (`>=1024px`).

**Implementation:** `src/lib/inline-tool-links.ts`, `src/components/redesign/ToolLinkedText.astro`, `src/pages/resources/[slug].astro`, `src/styles/pages/resource-detail.css`, `src/lib/selection-policy.ts`, `src/styles/shell.css`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, `design-system/COMPONENT-STANDARDS.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **White Section Band + Distinct Soft-Grey Step Card (`resource-detail.css`, `[slug].astro`):** Moved `#workflow` onto the clean `#FFFFFF` canvas (tightening adjacent white-band transitions for `#intro + #workflow` and `#workflow + #tips`) and gave `.rp-detail-step-card` the distinct **Soft-Grey (`#F2F4F7`)** studio surface (`1px solid #E2E7EE` border) with a centered header separated by a crisp bottom hairline divider, pure-white `#FFFFFF` `Guide | Details` switch track, pure-white `#FFFFFF` Details tiles, and white subtle-orange-bordered handoff cards. Reserved **Brand Orange (`#FD5623`)** strictly for the `Copy` pill action and inline tool links, keeping all navigation/view switches (`STEP`, `Guide | Details`) in **Charcoal (`#171717`)**.
- **Dark Charcoal 3-Dot Prompt Window:** Styled `.rp-detail-prompt-box` as a crisp `#171717` window card (`#22252A` top chrome bar, `#F3F4F6` monospace text, natural height up to `240px` mobile / `340px` desktop) with the restored **three colored window dots (`#FF5F56`, `#FFBD2E`, `#27C93F`)** + `PROMPT` on the left, a clearly visible dark-elevated rounded-square `Download PDF` button (`10px` radius, `rgba(255,255,255,0.10)` fill / `0.24` border) beside the Brand-Orange pill `Copy` button (`Copy` → `Copied`), and full `:focus-visible` rings.
- **Centered Step Selector & Single-Step Omission:** Centered `.rp-detail-step-nav` horizontally on all viewports using safe horizontal overflow (`:first-child { margin-left: auto; }` / `:last-child { margin-right: auto; }`), scoped 4-across mobile `.is-sliding` stretching strictly to `<=639px`, and omitted the step selector `<nav>` completely when a resource has only 1 step (`workflowSteps.length === 1`).
- **Unified Rounded-Square Expand/Collapse/Download Icons & Zero Duplicate Video Controls:** Replaced `open_in_full`/`close` with crisp outward and inward 90° corner-bracket SVGs matching the approved icon reference, unified `Download`, `Expand`, and `Collapse` across both the media stage and the expanded Lightbox into matching dark rounded squares (`border-radius: 10px`, turning orange on pointer-fine hover/active), removed `.rp-detail-video-actions` and `.rp-detail-media-hint`, excluded `.is-pdf` from mobile's dark `16:9` media frame, and restricted floating upper-right media controls strictly to Images and PDFs (zero extra buttons on native `<video controls>` or embedded players).
- **Automatic Inline Tool Links (`inline-tool-links.ts`, `ToolLinkedText.astro`):** Added a build-time longest-name-first, case-insensitive, word-boundary-safe tokenizer that automatically turns mentioned resource tool names inside reading prose, bullet lists, step descriptions, step guides, handoffs, details notes, and tips into external `.rp-inline-tool-link` links matching `.rp-testimonials-inline-link` (`#FD5623`, `600`, subtle underline, fine-pointer hover, `:focus-visible` outline), while intentionally skipping copyable prompt blocks, headings, and Tools Used tiles.

**Scope:** Resource Detail `#workflow` section and reading prose across all `/resources/[slug]/` pages on Mobile, Small Tablet, Tablet, and Desktop (Top Header, Homepage, Hero Author/Date/Share row, Tools Used, Dark Charcoal Watch the Tutorial band, Related Resources, and unrelated pages unchanged).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, rendered HTML verification across published resources, and `restart_dev_server` verified.

---

## 2026-12-13 — Replace always-on Tools Used carousel with responsive static grid and conditional carousel

**Type:** Cross-device Resource Detail refinement across Mobile (`<=639px`), Small Tablet (`640–767px`), Tablet (`768–1023px`), and Desktop (`>=1024px`) removing unnecessary single-tool duplication and activating sliding carousel animation only when tool count exceeds what fits statically on the current viewport.

**Implementation:** `src/pages/resources/[slug].astro`, `src/styles/pages/resource-detail.css`, `src/lib/selection-policy.ts`, `src/styles/shell.css`, `src/styles/global.css`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, `design-system/COMPONENT-STANDARDS.md`, `design-system/DESIGN-SYSTEM.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Zero Single-Tool Duplication & Lean Static Markup (`[slug].astro`):** Removed the `tools.length === 1` 3-copy duplication hack. Resources with `1–3` tools now render only `.rp-detail-tools-grid` with zero carousel clones or background JS timers; resources with `4–5` tools render both `.rp-detail-tools-grid` and `.rp-detail-tools-carousel` toggled cleanly by CSS media queries and `matchMedia` lifecycle mounting/teardown (`controller.destroy()`); resources with `6+` tools animate across all viewports (respecting `prefers-reduced-motion`).
- **Responsive Static Alignment Matrix (`resource-detail.css`):**
  - **Mobile (`<=639px`, animates at `4+`):** `1` tool left-aligned (`clamp(108px, 31vw, 136px)`); `2` tools balanced left/right (`1fr 1fr`, `12px` gap, capped at `max-width: 360px` on `480–639px` phones); `3` tools equal full-row (`1fr 1fr 1fr`, `10px` gap and `52px` icon wells on `<=390px`, `12px` gap and `56px` wells on `391–639px`).
  - **Small Tablet (`640–767px`, animates at `5+`):** `1` left-aligned (`156px`); `2` left-aligned (`repeat(2, 156px)`, `16px` gap); `3` balanced (`repeat(3, minmax(0, 196px))`, `16px` gap); `4` full-row static (`1fr × 4`, `14px` gap).
  - **Tablet (`768–1023px`, animates at `5+`):** `1` left-aligned (`184px`); `2` left-aligned (`repeat(2, 184px)`, `20px` gap); `3` balanced (`repeat(3, minmax(0, 216px))`, `20px` gap); `4` full-row static (`1fr × 4`, `18px` gap).
  - **Desktop (`>=1024px`, animates at `6+`):** `1–3` compact left-aligned (`196px`, `22px` gap under the `760px` lead measure); `4` balanced (`repeat(4, minmax(0, 224px))`, `22px` gap); `5` equal full-row static (`1fr × 5`, `22px` gap across `1088px`).
- **Interaction & Selection Policy Compliance:** Direct 1-tap links in static mode, shared `.is-pressed` touch feedback across `#tools`, fine-pointer `:hover` scoping (`@media (hover: hover) and (pointer: fine)`), visible `:focus-visible` rings, and `.rp-detail-tools-grid` added to `selection-policy.ts`, `shell.css`, and `global.css`.

**Scope:** Resource Detail `#tools` showcase band across Mobile, Small Tablet, Tablet, and Desktop (Hero Author/Date/Share row, Top Header, Tutorial showcase, Create It Step by Step, Related Resources, and unrelated pages unchanged).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, rendered HTML checks on `car-transition-video-ai` (1 static tile) and `cinematic-medieval-knight-video-google-flow` (3 static tiles), and `restart_dev_server` verified.

---

## 2026-12-13 — Add clean borderless Author, Date & Share row with single bottom divider below the Resource Detail Hero Image

**Type:** Hero metadata and organic-reach refinement across all Resource Detail pages (`/resources/[slug]/`, including Car and Knight workflows) pairing `Title → Hero Image → Borderless Author, Date & Share Row` cleanly above one single hairline divider separating the header block from the description.

**Implementation:** `src/pages/resources/[slug].astro`, `src/styles/pages/resource-detail.css`, `design-system/MOBILE-GUIDELINES.md`, `design-system/COMPONENT-STANDARDS.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Unified Borderless Author, Date & Share Row (`.rp-detail-meta`):** Positioned directly beneath the 16:9 hero image (`12px`–`16px` top gap) with one single `1px solid var(--rp-outline)` bottom hairline divider separating the header/media credit row from the description below (`zero` mixed borders or boxes). Matches Author, Publish Date, and Share to identical typography (`13.5px` phone / `14px` small tablet / `14.5px` tablet+, `20px` line height, `600` weight, `--rp-ink`), pairing the circular portrait + classic blue `#1D9BF0` verified checkmark on the left with a flat brand-orange two-tone SVG calendar icon (`17px–19px`), quiet `1px` vertical hairline divider, and borderless native Share + Copy Link control (`Copied` confirmation state) on the right.

**Scope:** Resource Detail pages (`/resources/[slug]/`) across Mobile, Tablet, and Desktop (Top Header, Tools Used, Create It Step by Step, Watch the Tutorial, Related Resources, and unrelated pages unchanged).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, and `restart_dev_server` verified.

---

## 2026-12-12 — Upgrade Resource Detail "Watch the Tutorial" band to Dark Charcoal showcase

**Type:** Section background rhythm refinement across all Resource Detail pages (`/resources/[slug]/`, including Car and Knight workflows) giving **Watch the Tutorial** (`#tutorial`) a dedicated Dark Charcoal showcase surface while keeping all other sections in their approved layout.

**Implementation:** `src/pages/resources/[slug].astro`, `src/styles/pages/resource-detail.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Dark Charcoal Showcase Band (`#tutorial`):** Switched **Watch the Tutorial** from `.rp-detail-band-soft` to `.rp-detail-band-dark` with `.is-on-dark` heading and lead contrast (`White Hero → Dark Tools → White Prep → Soft Grey Steps → White Tips → Dark Tutorial → White Tags/Related → Dark Footer`), and added crisp elevation shadow (`0 16px 36px rgba(0, 0, 0, 0.36)`) to `.rp-detail-ig-shell` on the dark background.

**Scope:** Resource Detail pages (`/resources/[slug]/`) across Mobile, Tablet, and Desktop (Author/Date row, Tools Used, Create It Step by Step, Resource Tags, Related Resources, Top Header, and unrelated pages unchanged).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, and `restart_dev_server` verified.

---

## 2026-12-12 — Harmonize mobile Resource Detail pages (`<=639px`) with mobile homepage typography, sizing, touch targets, and section rhythm

**Type:** Mobile-only (`<=639px`) Resource Detail refinement across all `/resources/[slug]/` pages (including Car and Knight workflows) plus base `.rp-detail-handoff` callout styling and touch-safe hover scoping, keeping Top Header (`Urbanist`), Small Tablet (`640–767px`), Tablet (`768–1023px`), Desktop (`>=1024px`), and unrelated pages unchanged.

**Implementation:** `src/styles/pages/resource-detail.css`, `src/pages/resources/[slug].astro`, `src/styles/shared-components.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Unified Mobile Typography Hierarchy (`<=639px`):** Raised `.rp-detail-title` (`<h1>`) to `clamp(21px, 5.4vw, 23px)` (`1.28` line height), unified all section `<h2>` headings (`#what-you-get .rp-detail-h2`, `.rp-detail-h2`, and `.rp-blog-heading`) to **`20px / 27px` Bold** matching the mobile homepage, set `.rp-detail-step-title` to `17px / 23px`, unified all reading prose, section leads, step purposes, bullet items, spec notes, and empty spec notices to **`13.5px / 21px` Medium** with uniform `5px` bullet dots (`16px` inset, `10px` gap), aligned action pills and resource tags to **`12.5px / 18px` Semibold (`600`)**, and styled the previously unstyled `.rp-detail-handoff` callout (Knight Step 04) as a clean soft-grey bordered card with an aligned orange `arrow_forward` icon.
- **Responsive Grids & Touch Targets (`<=639px`):** Kept `.rp-detail-related-grid` at a compact card size (`min(264px, 72vw)`, `14px` gap) in an edge-to-edge horizontal snap-scroll rail (`grid-auto-flow: column`) so cards stay clearly subordinate to the hero image and naturally peek the next card from the right edge whenever multiple related resources exist; switched `.rp-detail-specs` to `repeat(auto-fill, minmax(132px, 1fr))` (`11px 12px` padding, `13.5px/19px` values) so Details tiles render in 2 compact columns on `360px+` phones and stop inflating the paired Guide tab height; updated `.rp-detail-step-card` padding to `20px 16px`; increased prompt bar to `50px` with `38px`-tall PDF/Copy buttons, Guide/Details subtabs to `38px`, resource tags to `38px`, video action pills to `40px` (`flex: 1 1 auto` at `<=390px`), and lightbox buttons to `40px`; tightened `.is-sliding` 4-across step tab typography (`11.5px`, `0.02em`) at `<=390px`.
- **Section Rhythm & Touch-Safe Hover/Press Feedback (`<=639px` & pointer-fine):** Fixed the `.rp-detail-band-white` override of `.rp-detail-band-hero`, aligned mobile white/soft/dark/`#tutorial` bands to `24px` (`18px` hero top, `22px` `#what-you-get` margin, `22px/8px` tags band, `24px/0` Related Resources so `.rp-footer`'s `24px` top margin creates a single `24px` gap above the footer), wrapped all interactive `:hover` rules in `resource-detail.css` and `.rp-section-cta-pill:hover` in `shared-components.css` inside `@media (hover: hover) and (pointer: fine)`, and added crisp `160ms` orange arrow feedback on Related Resources card tap/press/focus/hover (`.is-pressed`, `:active`, `:focus-visible`, pointer-fine `:hover`) cleared cleanly on release, scroll, or cancel.

**Scope:** Resource Detail template (`/resources/[slug]/`) mobile layout (`<=639px`), base `.rp-detail-handoff` styling, and pointer-fine hover scoping.

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, and `restart_dev_server` verified.

---

## 2026-12-12 — Fix pre-scrolled opening position on first load and page refresh

**Type:** Cross-page scroll-position and URL-hash hygiene fix ensuring all redesigned pages open cleanly at the very top (`y = 0`) on first load and refresh without breaking intentional section anchors or back/forward navigation.

**Implementation:** `src/components/redesign/RedesignScrollReset.astro`, `src/pages/index.astro`, `src/layouts/RedesignLayout.astro`, `src/components/redesign/RedesignHeader.astro`, `src/components/redesign/RedesignHero.astro`, `src/styles/tokens.css`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Early `<head>` Scroll-Top Guard (`RedesignScrollReset.astro`, `index.astro`, `RedesignLayout.astro`):** Added a shared inline `<head>` script across the homepage and every `RedesignLayout` inner page that sets `history.scrollRestoration = 'manual'` on fresh loads and reloads without a section hash (and strips stray `#home` hashes), resetting scroll to `(0, 0)` before paint, at `DOMContentLoaded`, on non-bfcache `pageshow`, and at `load` while immediately yielding if the visitor begins scrolling.
- **Clean Home/Brand & Hero Shortcut URLs (`RedesignHeader.astro`, `RedesignHero.astro`):** Switched header Home/Brand links to canonical `/` with smooth top-of-page scrolling when already on `/`, and stopped the Hero Categories shortcut from writing `#services` into the URL bar so subsequent refreshes always open from the top.
- **Mobile Anchor Clearance (`src/styles/tokens.css`):** Raised `< 768px` `scroll-padding-top` from `68px` to `78px` (`88px` on `>= 768px`) so intentional deep section links clear the fixed floating header cleanly.

**Scope:** Homepage and all `RedesignLayout` pages across Mobile, Small Tablet, Tablet, and Desktop.

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, and `restart_dev_server` verified.

---

## 2026-12-12 — Upgrade 100% stat in Why Learn With Skill Foundry to smooth 000% → 100% GPU rolling odometer

**Type:** Animation smoothness and fixed 3-digit width fix for `#about` (`Tested Workflows`).

**Implementation:** `src/components/redesign/RedesignWhy.astro`, `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **000% → 100% GPU Rolling Odometer (`RedesignWhy.astro`, `homepage.css`):** Replaced the discrete `0% → 100%` integer `textContent` counter (whose 1-to-2-to-3 digit transitions shifted `%` horizontally and stepped whole digits discretely) with the shared `.rp-odo` GPU vertical rolling digit odometer starting at **`000%`**. Waits for font readiness plus double `rAF` before smoothly rolling right-to-left (`ones` and `tens` spinning `0..9..0` while `hundreds` glides `0 → 1` via `translate3d` and `cubic-bezier(0.16, 1, 0.3, 1)`), with `--rp-odo-h: 1.17em` preventing vertical shift and full `prefers-reduced-motion` support.

**Scope:** Homepage `#about` (`Tested Workflows` `100%`) across Mobile, Small Tablet, Tablet, and Desktop.

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, and `restart_dev_server` verified.

---

## 2026-12-12 — Harmonize Small Tablet (640–767px), Tablet (768–1023px), and Desktop (>=1024px) homepage alignment, spacing, sizing, and typography

**Type:** Viewport-tailored homepage and footer refinement across Small Tablet (`640–767px`), Tablet (`768–1023px`), and Desktop (`>=1024px`), keeping Mobile (`<=639px`), Top Header (`Urbanist`), and all inner pages unchanged.

**Implementation:** `src/styles/homepage.css`, `src/styles/shell.css`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Small Tablet (`640–767px`):** Unified `24px` (`--rp-gutter-lg`) side gutters, `28px` rounded-band corner radius, `-24px` full-bleed carousel edges, and symmetric `36px` marquee transitions across Hero, Explore Skills, How You'll Learn, Why Learn, Trending Resources, Latest Resources, What Learners Say, Subscribe, FAQ, and Footer. Scaled buttons (`42px` Hero CTAs & section pills at `14px`, `40px` form badge/submit/footer actions, `34px` FAQ toggles), headings (`28px/36px` across all 9 sections + footer), titles (`15.5px/22px` `700`), reading copy (`13.5px/21px`), and subordinate tags/meta (`11.5px` / `12px`).
- **Tablet (`768–1023px`):** Aligned `.rp-experience` horizontal gutters to `32px`, balanced the tilted marquee transition (`72px` above/below), harmonized `#trending`/`#blog` `.rp-section-cta-pill` (`44px`, `14.5px`), matched `#blog .rp-blog-category-pill` (`12.5px/18px`) with `.rp-portfolio-tag`, and standardized reading descriptions, quotes, FAQ answers, and support text at `15px/23px` with bold (`700`) `.rp-service-card-title` and semibold (`600`) `.rp-why-cta` / `.rp-footer-cta-btn`.
- **Desktop (`>=1024px`):** Aligned `.rp-services-inner`, `.rp-experience-inner`, `.rp-testimonials-inner`, and `.rp-faq-inner` to the `1088px` inner column width (matching Header, Hero, Why Learn `56px 32px`, Trending Resources, and Latest Resources), upgraded reading copy to `16px/25px` (`.rp-portfolio-desc` `50px` height), and tuned `.rp-service-card-title` (`20px/28px`), `#faq .rp-faq-trigger` (`18px/26px`), `.rp-section-cta-pill` (`44px`, `15px`), `.rp-discuss-submit` (`42px`, `14.5px`), `.rp-footer-bio` (`15px/23px`), and subordinate labels.
- **Inner Page Isolation:** Scoped homepage-specific `.rp-section-cta-pill`, `.rp-blog-*`, and `.rp-faq-*` overrides under `#trending`, `#blog`, and `#faq` in `src/styles/homepage.css` so `/about`, `/faq`, `/resources`, `/guides`, `/contact`, and `/author` remain unchanged.

**Scope:** Homepage and shared footer across `640px+` (`<=639px` mobile, Header, and inner pages preserved).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, and `restart_dev_server` verified.

---

## 2026-12-12 — Harmonize mobile homepage font weights, card titles, descriptions & metadata hierarchy (`<=639px`)

**Type:** Mobile-only (`<=639px`) typography consistency pass keeping the header (`Urbanist`) and all Small Tablet (`640–767px`), Tablet (`768–1023px`), and Desktop (`>=1024px`) rules unchanged.

**Implementation:** `src/styles/homepage.css`, `src/styles/shared-components.css`, `src/styles/shell.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Unified Button Weight (`600`) & Heading Line Height (`27px`):** Updated `.rp-why-cta` and `.rp-footer-cta-btn` to `font-weight: 600` (matching `Explore`, `Guides`, `See All`, `View All`, `All FAQs`, and `Get in Touch`) and aligned `.rp-why-heading` line height to `27px` so all nine mobile section headings use `20px / 27px` Bold (`700`).
- **Unified `14px` Card & Step Titles (`700`):** Updated `.rp-service-card-title` (`14px / 20px`, `700`) and `.rp-experience-col-title` (`14px / 20px`, `700`) to match `.rp-blog-card-title` (`14px / 20px`, `700`) and `.rp-faq-trigger` (`14px / 21px`, `700`).
- **Balanced `12.5px` Descriptions vs `11.5px` Metadata:** Aligned `.rp-services-desc` (`12.5px / 18px`), `.rp-portfolio-desc` (`12.5px / 18.5px`, `37px` height), `.rp-testimonials-subtitle` (`12.5px / 18.5px`), and `.rp-testimonial-quote` (`12.5px / 18.5px`) with `.rp-experience-desc` and `.rp-why-desc`, while keeping `.rp-blog-meta` subordinate at `11.5px / 16px`.
- **Micro-Text & Tag Polish:** Raised `.rp-testimonial-role` from `10.5px / 14px` to `11px / 15px` and aligned `.rp-blog-category-pill` line height (`16px`) with `.rp-portfolio-tag`.

**Scope:** Homepage and shared footer/blog-card mobile typography (`<=639px`) only.

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, and `restart_dev_server` verified.

---

## 2026-12-12 — Refine mobile homepage section sizes, typography legibility, and touch targets (`<=639px`)

**Type:** Mobile-only (`<=639px`) proportion, typography, and touch-target polish keeping Small Tablet (`640–767px`), Tablet (`768–1023px`), and Desktop (`>=1024px`) unchanged.

**Implementation:** `src/styles/homepage.css`, `src/styles/shell.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **How You'll Learn Column & Text Balance (`src/styles/homepage.css`):** Rebalanced `.rp-experience-row` to `minmax(0, 0.74fr) 24px minmax(0, 1.26fr)` (`8px` left / `12px` right padding) and bumped `.rp-experience-phase` (`11.5px/16px`) and `.rp-experience-desc` (`12.5px/18.5px`) for cleaner line lengths and scanning on phones.
- **Legible Descriptions & Narrow-Phone Portrait Safety (`src/styles/homepage.css`, `src/styles/shell.css`):** Upgraded small `11.5px` mobile copy in `.rp-services-desc` (`12px/17.5px`, wrapping cleanly under `360px`), `.rp-why-desc` (`12.5px/18.5px`), `.rp-why-highlight-label` (`11.5px/16px`), and `.rp-footer-bio` (`12.5px/18px`), and made `.rp-why-portrait-box` fluid (`width: min(126px, 100%); height: auto; aspect-ratio: 1 / 1;`) on `<=639px` so ultra-narrow `320px` screens never squeeze.
- **Mobile Tap Targets & Input Ergonomics (`src/styles/homepage.css`, `src/styles/shell.css`):** Increased Hero CTAs and `.rp-why-cta` to `min-height: 42px`, `.rp-discuss-submit` & `.rp-discuss-mail-badge` to `38px` (`16px` input text to avoid iOS Safari auto-zoom, `13px` placeholder), `.rp-footer-cta-btn` to `min-height: 40px`, `.rp-mobile-menu-btn` / `.rp-footer-social-btn` / `.rp-footer-send-btn` to `40px × 40px` (`16px` footer input text), and matched `.rp-main` mobile `padding-top: 66px`.
- **Unified `20px` Section Headings (`src/styles/homepage.css`, `src/styles/shell.css`):** Aligned `.rp-experience-heading`, `.rp-why-heading`, `.rp-discuss-heading`, and `.rp-footer-top-heading` to `20px` on phones, matching the rest of the homepage sections.

**Scope:** Homepage & shared shell header/footer on phones (`<=639px`) only.

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, and `restart_dev_server` verified.

---

## 2026-12-12 — Normalize mobile homepage section spacing, marquee balance, and side gutters (`<=639px`)

**Type:** Mobile-only (`<=639px`) homepage spacing and gutter refinement keeping Small Tablet (`640–767px`), Tablet (`768–1023px`), and Desktop (`>=1024px`) untouched.

**Implementation:** `src/styles/homepage.css`, `src/styles/shell.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Balanced Tilted Marquee & Latest Resources Gaps (`src/styles/homepage.css`):** Under `@media (max-width: 639px)`, adjusted `.rp-discuss` padding to `32px var(--rp-gutter-md) 24px`, `.rp-marquee-banner` padding to `8px 0`, and `.rp-blog` padding to `24px var(--rp-gutter-md)`, equalizing the vertical white space around the orange marquee band from `44px / 48px` to a symmetric `32px` above and `32px` below.
- **Consistent `16px` Side Gutters on How You'll Learn (`src/styles/homepage.css`):** Under `@media (max-width: 639px)`, updated `.rp-experience` to `margin-left: 0; margin-right: 0; padding: 36px var(--rp-gutter-md);` so its content aligns with the `16px` page gutters used across all other mobile sections (previously `22px`).
- **Matched `24px` FAQ-to-Footer Gap (`src/styles/shell.css`):** Under `@media (max-width: 639px)`, set `.rp-footer` `margin-top: var(--rp-gutter-lg)` (`24px`, up from `16px`), matching the `24px` white transitions below Hero and Latest Resources.

**Scope:** Homepage mobile layout (`<=639px`) and mobile `.rp-footer` top spacing (`<=639px`).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, and `restart_dev_server` verified.

---

## 2026-12-12 — Mobile-only Hero refinement: hide quote mark, halve divider-to-portrait gap, and center description (`<=639px`)

**Type:** Mobile-only (`<=639px`) Hero (`#home`) layout refinement keeping Small Tablet (`640–767px`), Tablet (`768–1023px`), and Desktop (`>=1024px`) black quote marks and 3-line staircase layouts unchanged.

**Implementation:** `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Hide Quote Mark on Mobile (`<=639px`):** Added `@media (max-width: 639px)` override hiding `.rp-hero-quote-mark` on phone screens only while preserving the black `#171717` quote mark on `640px+` devices.
- **Halve Divider-to-Portrait Gap & Natural Centered Description (`<=639px`):** Set `margin-top: -6px` on `.rp-hero-quote-wrap` (halving the `12px` gap between the portrait bottom and the top divider line to `6px`) and centered `.rp-hero-quote` across the full available mobile width (`max-width: none`, `text-align: center`, `text-wrap: wrap`, `margin: 0`).

**Scope:** Homepage Hero (`#home`) on phones (`<=639px`) only.

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, and `restart_dev_server` verified.

---

## 2026-12-12 — Change Hero section quote mark to black (`#171717`)

**Type:** Cross-breakpoint visual token update switching the Hero quote mark from brand orange (`--rp-orange`) to primary black (`--rp-ink` / `#171717`) across Mobile, Small Tablet, Tablet, and Desktop.

**Implementation:** `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Hero Quote Mark (`src/styles/homepage.css`):** Updated both `.rp-hero-quote-mark` and the mobile `.rp-hero-quote-mark.rp-hero-quote-mark-block` rule from `color: var(--rp-orange)` to `color: var(--rp-ink)` (`#171717`) without altering icon sizing, optical offset, or layout across any breakpoint.

**Scope:** Homepage Hero (`#home`) across all viewport sizes.

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, and `restart_dev_server` verified.

---

## 2026-12-12 — Align Trending Resources sliding text edge clipping with resource cards

**Type:** Cross-breakpoint carousel polish ensuring Trending Resources sliding caption text (`tags`, `title`, `description`) wraps/clips at the exact same outer page boundary as the Trending Resources cards instead of clipping early inside an inner `720px` / padded container.

**Implementation:** `src/components/redesign/RedesignPortfolio.astro`, `src/styles/homepage.css`, `design-system/COMPONENT-STANDARDS.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Full-Width Caption Viewport (`RedesignPortfolio.astro`, `homepage.css`):** Moved `.rp-portfolio-caption-viewport` outside `.rp-portfolio-container` directly under `.rp-carousel-root`, removed its `max-width: 720px` constraint so it spans `100%` page width (`margin: 14px 0 0` / `var(--rp-gutter-xl)` at `768px+`), and applied the matching `48px` outer linear alpha fade mask at `>= 1600px` so sliding text glides and clips at the exact same edges as `.rp-portfolio-viewport`.
- **Preserved Centered Text Proportions at Rest (`homepage.css`):** Added `padding: 0 var(--rp-gutter-md)` (`0 var(--rp-gutter-xl)` at `>=768px`) and `box-sizing: border-box` directly onto `.rp-portfolio-caption`, keeping centered tags, title (`max-width: 576px`), and description (`max-width: 672px`) spacing identical at rest across mobile, tablet, and desktop.

**Scope:** Homepage `#trending` section (`RedesignPortfolio.astro`).

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, and `restart_dev_server` verified.

---

## 2026-12-12 — Prevent Trending and Latest Resources carousel side cards from turning orange on tap, press, or hover

**Type:** Cross-device carousel interaction fix aligning Trending Resources and Latest Resources card arrows with Explore Skills so only the centered card arrow turns orange.

**Implementation:** `src/styles/homepage.css`, `src/styles/shared-components.css`, `design-system/COMPONENT-STANDARDS.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Trending Resources Arrows (`src/styles/homepage.css`):** Removed the unscoped `.rp-portfolio-card:hover .rp-portfolio-arrow-btn` orange override so left/right side carousel cards stay charcoal on tap, press, hold, and hover (only `.rp-carousel-slot.is-center .rp-portfolio-arrow-btn` is orange, matching Explore Skills). Gated `.rp-carousel-slot.is-center .rp-portfolio-card:hover .rp-portfolio-arrow-btn` and `.rp-portfolio-title-link:hover` behind `@media (hover: hover) and (pointer: fine)` while preserving unconditional `:focus-visible`.
- **Latest Resources Arrows & Titles (`src/styles/shared-components.css`):** Removed the unscoped `.rp-blog-card:hover .rp-blog-arrow-btn` override inside `.rp-carousel-slot` carousels (both homepage Latest Resources and `AuthorChannelPage` carousels) so side cards never turn orange alongside the active center card. Scoped `.rp-carousel-slot.is-center .rp-blog-card:hover .rp-blog-arrow-btn`, static grid hover (`:not(.rp-carousel-slot) > .rp-blog-card:hover .rp-blog-arrow-btn`), and `.rp-blog-card:hover .rp-blog-card-title` inside `@media (hover: hover) and (pointer: fine)`, with `@media (hover: none), (pointer: coarse)` guarding touchscreens against sticky active/hover title recolouring.

**Scope:** Homepage `#trending` and `#blog` carousels, shared `.rp-blog-card` components across `AuthorChannelPage`.

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, and `restart_dev_server` verified.

---

## 2026-12-12 — Fix carousel edge clipping on Tablet and Desktop (Option 1 Hybrid)

**Type:** Approved Option 1 cross-breakpoint carousel edge-bleed and geometry update eliminating premature vertical side clipping on Tablet (`768–1023px`) and Desktop (`>=1024px`) while preserving exact Mobile (`<=639px`) and Small Tablet (`640–767px`) edge-to-edge behavior.

**Implementation:** `src/lib/redesign-carousel.ts`, `src/components/redesign/RedesignServices.astro`, `src/components/redesign/RedesignPortfolio.astro`, `src/components/redesign/RedesignTestimonials.astro`, `src/components/redesign/RedesignBlog.astro`, `src/components/authors/AuthorChannelPage.astro`, `src/styles/homepage.css`, `src/styles/shared-components.css`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, `design-system/COMPONENT-STANDARDS.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Carousel Stage Sizing Support (`src/lib/redesign-carousel.ts`):** Added `desktopUseStageWidth` option and observed `.rp-carousel-stage` via `ResizeObserver` so 3-card carousels calculate exact original aligned card widths from their `.rp-carousel-stage` parent while allowing `.rp-carousel-viewport` to bleed horizontally beyond the stage borders during slides.
- **Full-Width Trending Resources Stage (`RedesignPortfolio.astro`, `homepage.css`):** Moved header, status panel, and caption viewport into `.rp-portfolio-container` (`max-width: 1152px`) while letting `#trending .rp-portfolio` and `.rp-carousel-stage` span `100%` page width cleanly (`desktopMaxCardWidth: 609`, `max-width: 609px` in single-item mode, `48px` outer feather on `>= 1600px`), so left and right peeking cards always enter directly from the website edges.
- **Tablet Full Edge-to-Edge Glide (`768–1023px`):** Extended `.rp-services-viewport`, `.rp-testimonials-viewport`, and `.rp-blog-viewport` with `-32px` side margins to reach exact tablet band/page edges while keeping every section's existing card counts, breakpoints, and sliding behavior untouched (`Explore Skills`, `Latest Resources`, and `AuthorChannelPage` keep their original 3-card sliding layout from `768px+`, sized via `desktopUseStageWidth: true`; `What Learners Say` keeps its balanced center+peek layout through `1023px`).
- **Desktop 3-Card Stage Alignment & Slide Feathering (`>=1024px`):** Applied `-30px` horizontal bleed paired with a `30px` linear alpha fade mask on `.rp-services-viewport`, `.rp-testimonials-viewport`, and `.rp-blog-viewport` (`desktopUseStageWidth: true`) so all 3 active cards stay crisp and aligned at rest (with duplicate outer slots hidden on 4-item sets) while sliding cards dissolve softly at the outer boundaries.

**Scope:** Homepage carousels (`#services`, `#trending`, `#reviews`, `#blog`) and shared `.rp-blog-viewport` on `AuthorChannelPage`.

**Verification:** `compile_applet`, `lint_applet`, `node scripts/verify-site-output.mjs`, and `restart_dev_server` verified.

---

## 2026-12-12 — Fix Tablet footer column squeeze (`768–1023px`) and scope footer hover states to pointer-fine devices

**Type:** Approved Tablet (`768–1023px`) Option 1 footer layout refinement and cross-device touch-hover cleanup, keeping Mobile (`<=639px`), Small Tablet (`640–767px`), and Desktop (`>=1024px`) structure unchanged.

**Implementation:** `src/styles/shell.css`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Tablet Footer 4-Column Proportions (`768–1023px`):** Replaced the cramped 12-track `32px`-gap grid at `768–1023px` (which squeezed Brand to `213px` and clipped the `"Email address"` placeholder inside a `152px` `Stay in Touch` track) with direct balanced 4-column tracks: `minmax(244px, 1.35fr) minmax(100px, 0.72fr) minmax(134px, 0.92fr) minmax(188px, 1.08fr)` (`18px` column gap, `44px 24px 28px` padding) at `768–899px`, stepping to `minmax(0, 1.35fr) minmax(0, 0.72fr) minmax(0, 0.95fr) minmax(0, 1.05fr)` (`24px` gap, `52px 28px 30px` padding) at `900–1023px`, and restoring the reference 12-column (`4 / 2 / 3 / 3`, `32px` gap, `56px 32px 32px` padding) layout cleanly at `1024px+`.
- **Touch-Safe Hover Scoping (All Versions):** Wrapped footer `:hover` rules (`.rp-footer-cta-btn`, `.rp-footer-brand`, `.rp-footer-social-btn`, `.rp-footer-link`, `.rp-footer-send-btn`, `.rp-footer-legal-link`) in `@media (hover: hover) and (pointer: fine)` while keeping `:focus-visible` keyboard focus rings active everywhere.

**Scope:** Shared `RedesignFooter` (`src/styles/shell.css`) across all public Skill Foundry pages.

**Verification:** Build, lint, and local `verify-site-output.mjs` verified; dev server restarted for live preview review.

---

## 2026-12-12 — Frame Desktop Hero left and right blocks symmetrically closer to portrait (`>=1120px`)

**Type:** Approved Desktop-only (`>=1120px`) Hero (`#home`) Option 1 symmetrical framing refinement, keeping Mobile, Small Tablet, Tablet, and the `468px` portrait unchanged.

**Implementation:** `src/styles/homepage.css`, `design-system/DESKTOP-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Symmetrical Desktop Stage Framing (`>=1120px`):** Added `width: 100%; max-width: 1000px; margin: 0 auto;` on `.rp-hero-stage` inside the `1152px` Hero container (`1088px` inner width), bringing both the left block (`3-line staircase` + `02 Live`) and right block (`★★★★★` + `04 Tracks / Categories`) symmetrically inward by `44px` on each side (`88px` closer together around the centered `468px` portrait) while keeping clean clearance next to the staircase headline.

**Scope:** Homepage Hero (`#home`) on Desktop (`>=1120px`) only.

**Verification:** Build, lint, and local `verify-site-output.mjs` verified; dev server restarted for live preview review.

---

## 2026-12-12 — Open comfortable white space between Tablet Hero staircase copy and portrait (`768–1023px`)

**Type:** Approved Tablet-only (`768–1023px`) Hero (`#home`) spacing and proportion refinement opening generous horizontal white clearance between the 3-line descending staircase description and the center portrait without changing Mobile (`<=639px`), Small Tablet (`640–767px`), or Desktop (`>=1024px`).

**Implementation:** `src/styles/homepage.css`, `design-system/TABLET-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Outer Side Gutters & Track Proportions (`768–1023px`):** Reduced outer horizontal padding (`20px` at `768–899px`, `24px` at `900–1023px`) and rebalanced the 3-column grid (`1.2fr | 1.6fr | 1.2fr` with `16px` gap at `768px`; `1.15fr | 1.7fr | 1.15fr` with `18px` gap at `900px`), while restoring Desktop `1024px+` back to `32px` gutters and `1fr | 2fr | 1fr`.
- **Trimmer Portrait, Compact Tablet CTA & Higher Upper-Air Alignment:** Sized Tablet portrait to `min(272px, 100%)` (`-26px` top offset, `bottom: 15px` CTA anchor, `42px` `14.5px` buttons) at `768–899px` and `min(340px, 100%)` (`-30px` top offset, `bottom: 18px`, `44px` `15.5px` buttons) at `900–1023px`; raised `.rp-hero-left` (`padding-bottom: 34px`/`30px`, `gap: 20px`/`26px`) and tuned quote typography to `13px/19.5px` (`768px`) and `14px/21px` (`900px`) with `-0.015em` tracking (resetting to `0` at `1024px+`), opening ~50–65px+ of clear white air beside the portrait.

**Scope:** Homepage Hero (`#home`) at Tablet (`768–1023px`) only.

**Verification:** Build, lint, and local `verify-site-output.mjs` verified; dev server restarted for live preview review.

---

## 2026-12-12 — Apply 3-line descending staircase Hero description across Small Tablet & Tablet (`640px+`, Mobile untouched)

**Type:** Approved cross-breakpoint Hero (`#home`) description refinement unifying Small Tablet (`640–767px`), Tablet (`768–1023px`), and Desktop (`>=1024px`) onto the reference 3-line descending staircase (`38 → 33 → 23` chars) with stacked orange quote mark while keeping Mobile (`<=639px`) untouched.

**Implementation:** `src/styles/homepage.css`, `design-system/TABLET-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Small Tablet (`640–767px`):** Switched `.rp-hero-quote-wrap` inside the `520px` track to stack the `26px` orange quote mark (`6px` gap, `-4px` left optical offset) directly above the non-wrapping 3-line staircase (`16px/24px` `Montserrat` medium `#171717`).
- **Tablet (`768–1023px`):** Enabled the locked 3-line staircase (`display: block; white-space: nowrap;`) from `640px` upward at `13.5px/20.5px` (`768–899px`) and `14.5px/22px` (`900–1023px`), paired with wider side grid tracks (`1.1fr | 1.8fr | 1.1fr` + `min(320px, 100%)` portrait at `768px`; `1fr | 1.9fr | 1fr` at `900px`) and raised left offset (`padding-bottom: 24px`/`22px`) so all 3 lines clear the portrait cleanly.
- **Mobile (`<=639px`) & Desktop (`>=1024px`):** Mobile keeps its hairline divider, row-1 `21px` orange quote mark, and hanging-indent natural wrapping; Desktop preserves its existing `38 → 33 → 23` staircase (`15.5px`–`16px`).

**Scope:** Homepage Hero (`#home`) description at `640–1023px`.

**Verification:** Build, lint, and local `verify-site-output.mjs` verified; dev server restarted for live preview review.

---

## 2026-12-12 — Align mobile Hero description lines under the first word beside the orange quote mark (`<=767px`)

**Type:** Approved mobile & small-tablet Hero (`#home`) description hanging-indent alignment keeping the brand-orange quote mark on row 1 while aligning all wrapped text lines to one clean vertical left rail.

**Implementation:** `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Hanging-Indent Quote Row (`<=767px`):** Switched `.rp-hero-quote-wrap` from `column` + inline icon to a crisp `row` layout (`align-items: flex-start`, `gap: 7px` on phones, `8px` at `640–767px`), keeping the `21px` (`22px` at `640–767px`) `#FD5623` curly quote mark optically flush at `-4px` on the left while `.rp-hero-quote` occupies the text column (`flex: 1 1 auto; min-width: 0;`) so lines 2 and 3 align directly beneath the first word instead of wrapping underneath the quote mark.

**Scope:** Homepage Hero (`#home`) description for phone (`<=639px`) and small tablet (`640–767px`); `768px+` tablet and desktop layouts stay unchanged.

**Verification:** Build, lint, and local `verify-site-output.mjs` verified; dev server restarted for live preview inspection.

---

## 2026-12-12 — Fix Hero typography scaling drops and rebalance vertical/horizontal placement across small tablet, tablet, and desktop

**Type:** Approved cross-breakpoint Homepage Hero (`#home`) typography & placement alignment (`640–767px`, `768–1023px`, and `>=1024px`), adding zero new sections and keeping mobile (`<=639px`) untouched.

**Implementation:** `src/styles/homepage.css`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Small Tablet (`640–767px`):** Stepped the `Welcome!` pill to `13px/17px`, CTA capsule buttons to `40px` min-height, quote copy to `16px/24px` inside the aligned `520px` track (`margin: 0 auto`, `22px` inline quote mark), and proof card top accent slots to `20px` height alongside `26px/32px` stats and `13px/18px` labels.
- **Tablet (`768–1023px`):** Eliminated the reverse size shrink (`12px` copy and `24px` stats) by switching tablet quote copy from forced `nowrap` to clean natural wrapping inside `204px` (`768–899px`, `14.5px/21.5px`) and `240px` (`900–1023px`, `15px/22.5px`) well clear of the portrait, scaling stacked quote marks (`26px` → `28px`), stats (`27px/33px` → `29px/35px`), labels (`13.5px/18px` → `14px/19px`), live dot (`8.5px` → `9px`), stars (`17px` → `18px`), and dark rule (`122px` → `136px`), and rebalancing left/right column offsets (`gap: 22px–28px`, `padding-bottom: 16px–20px` vs `46px–56px` on right).
- **Desktop (`>=1024px`):** Upgraded desktop scale to match the `66px` headline and `468px` portrait: `14.5px/19px` `Welcome!` pill, `26px` spark/star accents, `30px` quote mark with `8px` gap, 3-line descending staircase copy at `15.5px/23px` (`1024px+`) → `16px/24px` (`1120px+`), `32px/38px` stats, `14.5px/20px` labels, `9.5px` live dot, `20px` stars, `152px` rule, `46px` min-height `16px` CTA buttons, and balanced diagonal framing (`gap: 36px; padding-bottom: 28px` on left vs `padding-bottom: 68px` on right).

**Scope:** Homepage Hero (`#home`) for `640px+`; mobile (`<=639px`) remains unchanged.

**Verification:** Build, lint, and local `verify-site-output.mjs` verified; dev server restarted for live preview review.

---

## 2026-12-12 — Extend Hero description contrast, orange quote accent, smooth live dot, and balanced `02 Live / Resources` across tablet & desktop

**Type:** Cross-breakpoint Homepage Hero polish (`640–767px`, `768–1023px`, and `>=1024px`) preserving each breakpoint's existing section layout and adding zero new sections while bringing the same visual clarity established on mobile.

**Implementation:** `src/components/redesign/RedesignHero.astro`, `src/styles/homepage.css`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Small Tablet (`640–767px`):** Unified the portrait-on-top proof & description band into a cohesive `520px`-aligned track: replaced the pale centered bar with the crisp `1px` `#D0D5DD` top border (`16px 4px 2px` padding), inline `22px` brand-orange `#FD5623` quote icon in row 1 of `15.5px/23.5px` `#171717` copy, and the bordered `#F2F4F7` center-divided `260px × 2` proof card (`[10px live dot]` / **`02 Live`** / **`Resources`** aligned 1-to-1 with `[★★★★★]` / **`04 Tracks`** / **`Categories`**).
- **Tablet (`768–1023px`) & Desktop (`>=1024px`):** Upgraded the 3-column diagonal stage's supporting copy to full `#171717` ink (`15px/22.5px` on desktop) with the `28px` brand-orange `#FD5623` quote icon, balanced the left interactive metric as **`02 Live`** / **`● Resources`** against **`★★★★★`** / **`04 Tracks`** / **`Categories`** (retaining the desktop/tablet diagonal offset and animated dark-to-orange underline), and applied the seamless `2.4s` continuous `rp-live-beacon-core` + `rp-live-beacon-ring` pulse to `.rp-live-beacon` across all devices (`prefers-reduced-motion` compliant).

**Scope:** Homepage Hero (`#home`) across small tablet (`640–767px`), tablet (`768–1023px`), and desktop (`>=1024px`); mobile (`<=639px`) appearance remains unchanged.

**Verification:** Build, lint, and local `verify-site-output.mjs` verified; awaiting preview approval.

---

## 2026-12-12 — Strengthen mobile Hero description contrast, inline first-row quote mark, and portrait-to-divider spacing (`<=639px`)

**Type:** Approved mobile-only (`<= 639px`) contrast and spacing upgrade for the Hero description band below the portrait, keeping the headline, portrait, CTA capsule, Live/Categories proof card, and all `640px+` layouts untouched.

**Implementation:** `src/components/redesign/RedesignHero.astro`, `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Inline First-Row Quote Mark & Tighter Portrait-to-Divider Rhythm:** Reduced the vertical gap between the portrait semicircle and the `#D0D5DD` hairline divider from `24px` (`16px` row-gap + `8px` top margin) down to a crisp `12px` (`row-gap: 12px`, `margin-top: 0`) while giving balanced `14px` spacing below the divider and before the proof card (`padding: 14px 2px 2px`), placed the `21px` brand-orange (`#FD5623`) curly quote icon inline on the first text row (`vertical-align: -0.22em`, `6px` gap) so subsequent lines wrap flush to the left margin, and upgraded description copy to crisp `15px/22.5px` `#171717` (`var(--rp-ink)`).

**Scope:** Homepage Hero (`#home`) mobile description (`<=639px`) only.

**Verification:** Build, lint, and local `verify-site-output.mjs` verified; ready for preview review.

---

## 2026-12-12 — Refine mobile Hero proof card to crisp left-aligned geometry and silky continuous live dot pulse (`<=639px`)

**Type:** Mobile-only (`<= 639px`) placement and animation refinement improving visual alignment and eliminating loop flicker on the Live beacon, while keeping the headline, portrait, CTA capsule, and all `640px+` layouts untouched.

**Implementation:** `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Left-Aligned Card Geometry:** Restored crisp left-aligned columns inside both halves of the `#F2F4F7` proof card (`16px 14px 16px 18px` on left, `16px` on right) so the live dot (`3px` left offset), `02 Live`, and `Resources` share a clean vertical left rail matching the description copy above and `★★★★★ / 04 Tracks / Categories` beside it.
- **Smooth Continuous Live Dot Animation:** Upgraded `rp-live-beacon-ring` to fade in smoothly from `opacity: 0` (`0% → 22% → 88%–100%`, `2.4s` sine ease, `scale3d`) with zero abrupt loop reset, paired with a gentle `2.4s` `ease-in-out` core breathe (`rp-live-beacon-core`) on a crisp `10px` dot (`prefers-reduced-motion` compliant).

**Scope:** Homepage Hero (`#home`) mobile proof card (`<=639px`) and live beacon animation curve.

**Verification:** Build, lint, and local `verify-site-output.mjs` verified; awaiting user preview review.

---

## 2026-12-12 — Upgrade mobile Hero proof card sizing, centered placement, and dot-only pulse + `02 Live / Resources` (`<=639px`)

**Type:** Approved mobile-only (`<= 639px`) size, placement, and hierarchy refinement of the Hero proof card, keeping the headline, portrait, CTA capsule, and all `640px+` layouts untouched.

**Implementation:** `src/components/redesign/RedesignHero.astro`, `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- **Cleaner Non-Repetitive Hierarchy:** Replaced `● Live / 02 Guides / Resources` on mobile with a **dot-only animated live beacon** (`9px` `#FD5623` pulse dot with warm soft halo inside an `18px` top slot) above **`02 Live`** and **`Resources`**, pairing 1-to-1 with **`★★★★★`** / **`04 Tracks`** / **`Categories`** without repeating `"Live"` or `"Guides" / "Resources"`.
- **Centered Symmetrical Placement & Visual Sizing:** Centered both halves cleanly (`16px 12px` padding, `4px` row gap) inside the bordered `#F2F4F7` proof card so the top beacon sits directly above `02 Live` just as the 5 stars sit above `04 Tracks`; bumped mobile stat sizing to `clamp(22px, 6vw, 25px)/28px`, stars to `15.5px` (`2px` gap), labels to `12.5px/16px`, and stage/quote spacing to `14px`.

**Scope:** Homepage Hero (`#home`) mobile view (`<=639px`) only.

**Verification:** Build, lint, and local `verify-site-output.mjs` verified; ready for preview review before GitHub sync.

---

## 2026-12-12 — Remove Hero metric arrows and balance mobile Live Resources card 1-to-1 with Categories (`<=639px`)

**Type:** Approved Hero refinement removing visible metric arrows across viewports and balancing the mobile (`<= 639px`) Live Resources half 1-to-1 with Categories, keeping the headline, portrait, CTA capsule, and all `640px+` layouts intact.

**Implementation:** `src/components/redesign/RedesignHero.astro`, `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, and `design-system/DESKTOP-GUIDELINES.md`.

**Changes:**
- **Arrow-Free Clickable Hero Metrics:** Removed `.rp-hero-metric-arrow` (`north_east` / `south`) across `RedesignHero.astro` and `homepage.css` so both **Live Resources** (navigating to `/resources/`) and **Categories** (smooth-scrolling to `#services`) work cleanly on click/tap without any visible arrows.
- **1-to-1 Balanced Mobile Live / Categories Card (`<= 639px`):** Matched the mobile left half (`● Live` breathing orange dot + `Live` / `02 Guides` / `Resources`) line-for-line with the right half (`★★★★★` / `04 Tracks` / `Categories`), aligned both halves to matching `15px` padding inside the `#F2F4F7` center-divided bordered card, kept `clamp(20px, 5.5vw, 24px)/28px` bold stats and `12px/16px` labels, hid the duplicate mobile `Live ` prefix/bottom dot (`>= 640px` continues to display `02` / `● Live Resources`), and kept the Categories underline hidden on phones.

**Scope:** Homepage Hero (`#home`) mobile metric card balance (`<=639px`) and arrow removal across Hero metric links.

**Verification:** Build, lint, and local `verify-site-output.mjs` verified; ready for preview review before GitHub sync.

---

## 2026-12-12 — Balance mobile Hero Live/Categories proof card, add top Live pulse cue and corner arrows, remove Categories underline (`<=639px` only)

**Type:** Approved mobile-only (`<= 639px`) visual refinement of the Hero description and Live/Categories proof card, keeping the headline, portrait, CTA capsule, and all `640px+` layouts untouched.

**Implementation:** `src/components/redesign/RedesignHero.astro`, `src/styles/homepage.css`, and `design-system/MOBILE-GUIDELINES.md`.

**Changes:**
- **Top-Row Visual Balance:** Added a mobile-only `● Live` breathing brand-orange `#FD5623` eyebrow (`.rp-hero-left-kicker`, `15px` height, `aria-hidden="true"`, hidden at `>= 640px`) above `02` so it aligns on the exact same top row as the 5 orange stars above `04 Tracks`, and hid the duplicate inline dot beside `Live Resources` strictly on `<= 639px`.
- **Bordered, Center-Divided Soft-Grey Card & Left Alignment:** Framed both left-aligned halves inside the `#F2F4F7` (`20px` radius) container with a `1px` `#E4E7EC` outer border and center vertical divider so all three rows (`● Live` / `★★★★★`, `02` / `04 Tracks`, `Live Resources` / `Categories`) align cleanly.
- **Removed Categories Underline & Added Corner Arrows:** Hid `.rp-hero-right-rule` beneath `Categories` on phones (`<= 639px`), positioned subtle `14px` directional corner arrows (`north_east` on Live Resources, `south` on Categories) in the top-right corner of each clickable half, and tightened vertical spacing (`12px` stage row-gap, `12px` description top padding, `13.5px/20px` copy, `14px` card padding).

**Scope:** Homepage Hero (`#home`) mobile view (`<=639px`) only.

**Verification:** Build, lint, and local `verify-site-output.mjs` verified; awaiting user preview review.

---

## 2026-12-12 — Align mobile Homepage Hero description and Live/Categories proof card to mobile reference (`<=639px` only)

**Type:** Mobile-only (`<= 639px`) Homepage Hero visual polish below the portrait, keeping the headline, portrait position/size, CTA capsule, and all `640px+` small-tablet/tablet/desktop layouts untouched.

**Implementation:** `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`.

**Changes:**
- **Mobile Hero Description (`<=639px`):** Updated `.rp-hero-quote-wrap` to match the mobile reference strip with a full-width `1px` `#E4E7EC` top hairline (`padding-top: 16px`, `margin-top: 4px`), the `24px` dark curly quote icon beside left-aligned `14px/21px` `Montserrat` medium `#1D2939` copy (`8px` gap), removing the centered grey accent bar on phones while leaving `640–767px` small tablet and `768px+` unchanged.
- **Rounded Soft-Grey Live & Categories Proof Card (`<=639px`):** Replaced the thin border dividers on phones with a unified rounded `#F2F4F7` (`20px` outer radius, `16px` padding) two-column proof card: left-aligned **02 / Live Resources** (with the `7px` brand-orange `#FD5623` breathing pulse dot, linking to `/resources/`) and right-aligned **5 stars + 04 Tracks / Categories** (smooth-scrolling to `#services`, `clamp(21px, 6vw, 24px)/30px` bold counts, `12px/16px` semibold labels, and restored `64px × 1px` dark rule beneath `Categories`, with flat combined hover safeguard to prevent any vertical card split on pointer-fine preview).

**Scope:** Homepage Hero (`#home`) description and metric block on mobile (`<=639px`) only.

**Verification:** Build, lint, and local `verify-site-output.mjs` verified; ready to push to GitHub `main` once approved.

---

## 2026-12-12 — Add live orange breathing beacon, interactive Hero metric shortcuts, small-tablet balance, and choreographed Hero motion

**Type:** Cross-device Homepage Hero polish adding an unmistakable live signal, interactive metric shortcuts, small-tablet (`640–767px`) structural harmony, and GPU-only entrance/hover micro-interactions.

**Implementation:** `src/components/redesign/RedesignHero.astro`, `src/styles/homepage.css`, `src/styles/shell.css`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, and `design-system/DESKTOP-GUIDELINES.md`.

**Changes:**
- **Live Orange Beacon (`#FD5623`):** Added a calm `7px` brand-orange breathing pulse dot (with an expanding `2.4s` soft halo ring) beside **Live Resources** across phone, tablet, and desktop so the live metric visibly feels active without adding neon status badges or pill chrome.
- **Interactive Hero Metric Shortcuts:** Upgraded **02 / Live Resources** into a clean interactive link to `/resources/` and **★★★★★ / 04 Tracks / Categories** into an interactive link that smooth-scrolls to `#services` (*Explore Skills* carousel right below the Hero), with unboxed typographic hover transitions (`@media (hover: hover) and (pointer: fine)`), subtle directional micro-arrows (`north_east` / `south` on `>=768px`), an animated orange sweep along the right dark underline, `>=44px` tap targets, clear `:focus-visible` rings, and non-selectable interactive UI control rules in `src/styles/shell.css` while keeping Hero headline and description copy selectable.
- **Small-Tablet (`640–767px`) Structural Harmony:** Extended the clean symmetrical portrait-on-top stack (`display: contents` on `.rp-hero-left`) through `767px` with dedicated `640–767px` intermediate scaling (`64px` hairline, `440px` centered description at `14.5px/22px`, `240px`-capped symmetrical metric halves = `480px` centered bar, `26px/32px` bold stats, `13px/18px` labels), while keeping `768px+` tablet and `1024px+` desktop in their 3-column diagonal stage.
- **Choreographed Entrance & Tactile Micro-Interactions:** Added staggered GPU-only entrance (`rp-hero-rise` with `backwards` fill-mode so hover lifts remain unobstructed), synced the GPU rolling odometer start (`160ms` entrance offset), added gentle ambient float to the greeting spark and shoulder star, refined dual-CTA capsule hover/active feedback (`Explore ↗` arrow glide + elevation lift), and disabled all non-essential animation under `@media (prefers-reduced-motion: reduce)`.

**Scope:** Homepage Hero (`#home`) across phone (`<=639px`), small tablet (`640–767px`), tablet (`768–1023px`), and desktop (`>=1024px`).

**Verification:** Build, lint, and local preview verified; awaiting user approval before GitHub sync and Cloudflare deployment.

---

## 2026-12-12 — Update Homepage Hero left metric label to Live Resources across all viewports

**Type:** Cross-device Hero metric copy refinement for cleaner visual balance alongside **Categories**.

**Implementation:** `src/components/redesign/RedesignHero.astro`, `src/lib/redesign-data.ts`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, and `design-system/DESKTOP-GUIDELINES.md`.

**Changes:**
- Updated the Hero left-side live resource count label and accessible `aria-label` from **Published Resources** to **Live Resources** across phone, tablet, and desktop (matching `getRedesignWhyStats()` labels).

**Scope:** Homepage Hero (`#home`) across phone, tablet, and desktop.

**Verification:** Build, lint, and local preview verified; awaiting user approval before GitHub sync and Cloudflare deployment.

---

## 2026-12-12 — Rebalance mobile Homepage Hero with centered description and symmetrical 2-column live metric row

**Type:** Mobile-only (`<= 639px`) Homepage Hero layout refinement fixing lopsided column heights and cramped description width while keeping tablet (`640px+`) and desktop (`1024px+`) untouched.

**Implementation:** `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`.

**Changes:**
- Scoped a `@media (max-width: 639px)` layout rule using `display: contents` on `.rp-hero-left` so the mobile Hero flows cleanly in three balanced vertical bands below the headline: centered portrait + dual-CTA capsule → full-width centered description (`56px × 2px` subtle neutral divider, quote icon hidden on phones, readable `13.5px/20px` `Montserrat` `#1D2939`, `max-width: 316px`, `text-wrap: balance`) → symmetrical 2-column live metric row (`1px` subtle top divider `#EAECF0` and center vertical divider `#D0D5DD`).
- Centered **02 / Published Resources** on the left half and **5 filled orange stars (14px) + 04 Tracks / Categories** on the right half (`clamp(21px, 6vw, 24px)/28px` bold counts + `11.5px/16px` semibold labels, asymmetric bottom underline hidden on phones) so both stats align evenly with zero empty void or narrow-screen crowding.
- Left all `640px+` small-tablet, `768–1023px` tablet, and `1024px+` desktop Hero rules, portrait offsets, and smooth rolling odometer animations untouched.

**Scope:** Homepage Hero (`#home`) on mobile widths (`<= 639px`) only.

**Verification:** Build, lint, and local preview verified; awaiting user approval before GitHub sync and Cloudflare deployment.

---

## 2026-12-12 — Unify Hero typography with Skill Foundry design system, simplify Categories label, and upgrade smooth rolling number animations

**Type:** Homepage Hero typographic cohesion, right-label simplification, and silky-smooth 60fps count-animation upgrade across phone, tablet, and desktop.

**Implementation:** `src/components/redesign/RedesignHero.astro`, `src/components/redesign/RedesignWhy.astro`, `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, and `design-system/DESKTOP-GUIDELINES.md`.

**Changes:**
- **Hero Typographic & Ink Cohesion (`#home`):**
  - Bound all Hero typography selectors (`.rp-hero`, `.rp-hero-greeting-pill`, `.rp-hero-title`, `.rp-hero-quote`, `.rp-hero-left-stat`, `.rp-hero-left-stat-label`, `.rp-hero-right-highlight`, `.rp-hero-right-sublabel`, `.rp-btn-hero-primary`, `.rp-btn-hero-secondary`) explicitly to `Montserrat` (`var(--rp-font-section)`) with the exact same `html.sf-redesign-root body.sf-redesign-preview` specificity used across all other homepage sections.
  - Restored Hero description ink to `#1D2939` (`var(--rp-ink-deep)`, medium `500`, `11.5px → 13px → 12px → 13.5px → 14.5px`) and the approved `24px / 28px` curly quote mark.
  - Unified left (`02`) and right (`04 Tracks`) stat values (`700` bold `#171717`, matched `20px → 24px → 24px → 28px → 30px`) and sublabels (`600` semibold `#3F4756`, matched `11px → 12.5px → 12.5px → 13.5px → 14px`) to match *Why Learn With Skill Foundry* (`#about`).
  - Simplified the right-side sublabel from **Skill Categories** to **Categories**, preserving all approved placement, portrait offsets, diagonal balance, and 3-line descending staircase layout.
- **Smooth Count-Up Animations:**
  - Upgraded the Hero's live small counts (`02` and `04`) from choppy discrete integer jumps to a GPU-accelerated vertical rolling digit odometer (`translate3d`, `cubic-bezier(0.16, 1, 0.3, 1)`, subtle vertical edge mask while rolling, waits for `document.fonts.ready` + double `rAF` before starting, restores crisp plain text on finish, `prefers-reduced-motion` compliant).
  - Smoothed `0% → 100%` in *Why Learn With Skill Foundry* with `1350ms` `easeOutQuart`, frame-settled start, and change-only DOM writes.

**Scope:** Homepage Hero (`#home`) and Why Learn With Skill Foundry (`#about`) across phone, tablet, and desktop.

**Verification:** Build, lint, and local preview verified; awaiting user approval before GitHub sync and Cloudflare deployment.

---

## 2026-12-12 — Rebalance Homepage Hero with live Resource & Category counts, staircase copy, and restored count-up animations

**Type:** Approved Homepage Hero reference-matched visual alignment (`HeroSection.tsx` + uploaded Jenny desktop screenshot) and *Why Learn With Skill Foundry* value-pillar update.

**Implementation:** `src/components/redesign/RedesignHero.astro`, `src/components/redesign/RedesignWhy.astro`, `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, and `design-system/DESKTOP-GUIDELINES.md`.

**Changes:**
- **Homepage Hero (`#home`):**
  - Shaped the left description into a single-DOM 3-line descending staircase (`Practical guides to help you learn new` / `skills, create useful things, and` / `put them into practice.`) at `768px+` (`display: block; white-space: nowrap`, `11px → 12.5px → 13.5px`) while keeping natural inline wrapping on phones and small tablets (`< 768px`).
  - Moved the live, build-time **Published Resources** count (`02`) below the left description with reference-matched airy vertical rhythm (`12px` phone → `16px` sm → `28px` `768px` → `36px` `900px` → `42px` desktop) and live **Skill Categories** count (`04 Tracks` / `Skill Categories`) into the slightly elevated right column (`padding-bottom: 52px / 60px / 72px`, `152px` desktop dark bottom rule) for clean diagonal visual balance.
  - Restored smooth `easeOutCubic` (`1100ms`, `prefers-reduced-motion` compliant, tabular-nums) count-up animations on both live Hero metrics (`00 → 02`, `00 → 04`), and softened prose and sublabels to medium `#475467` so the bold `#171717` metrics stand out crisply.
  - Preserved the calibrated Hero portrait spacing (`-25px / -30px / -30px / -34px / -39px`) and centered dual-CTA capsule (`Explore ↗` / `Guides`) untouched.
- **Why Learn With Skill Foundry (`#about`):**
  - Replaced the moved resource and category counts with **`100%` / `Tested Workflows`** (with restored scroll-triggered `0% → 100%` `easeOutCubic` count-up animation and `prefers-reduced-motion` compliance) and **`Free` / `Practical Guides`**.
  - Preserved the exact restored mobile (`<=639px`) 12-column (`5 / 7`) compact layout and `640px+` tablet/desktop grid proportions unchanged.

**Scope:** Homepage Hero (`#home`) and Why Learn With Skill Foundry (`#about`) across phone, tablet, and desktop.

**Verification:** Build, lint, and local preview verified; awaiting user approval before GitHub sync and Cloudflare deployment.

---

## 2026-12-12 — Refine primary navigation bar across phone, tablet, and desktop

**Type:** Cross-device floating navigation pill spacing, center brand alignment, and phone touch-target refinement.

**Implementation:** `src/components/redesign/RedesignHeader.astro`, `src/styles/shell.css`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, and `design-system/DESKTOP-GUIDELINES.md`.

**Changes:**
- Kept all 6 inline navigation links visible starting at `768px` while replacing `flex / space-between` with a centered 3-column grid (`minmax(0, 1fr) auto minmax(0, 1fr)`) so **SF Skill Foundry** stays dead-center above the centered Hero headline on both tablet and desktop.
- Tightened `768–899px` tablet pill proportions (`24px` outer gutters, `8px 14px` pill padding, `12px` column gap, `4px` link gap, `7px 11px` link padding at `12.5px`, `30px` brand badge and `16px/22px` brand name) and added a smooth `900–1023px` intermediate step (`28px` gutters, `9px 18px` padding, `6px` link gap, `8px 13px` links at `13px`, `33px` badge, `17px/24px` brand) before full `1024px+` desktop spacing (`32px` gutters, `10px 24px` padding, `8px 16px` links, `36px` badge, `18px/26px` brand).
- Added intermediate `640–767px` small-tablet padding (`24px` gutters, `8px 20px` pill) and improved phone (`<=639px`) touch usability: `36px × 36px` menu toggle button (`18px` icon), `42px`-tall open dropdown links (`padding: 11px 16px`, `14px/20px`, `6px` gap), aligned `.rp-main` top offset (`64px` phone / `68px` tablet / `72px` desktop), and a `matchMedia('(min-width: 768px)')` reset in `RedesignHeader.astro` so rotating from phone to landscape cleanly closes the drawer state.
- Scoped link and menu-button hover states to `@media (hover: hover) and (pointer: fine)` to prevent sticky touch highlights on touch devices.
- Preserved all navigation link labels, destinations, focus indicators, and global text-selection boundaries.

**Scope:** Primary floating navigation bar across all pages (phone, tablet, and desktop).

**Verification:** Build, lint, and local preview verified; awaiting user approval before GitHub sync and Cloudflare deployment.

---

## 2026-12-12 — Refine Homepage Hero and Why Learn With Skill Foundry across phone, tablet, and desktop

**Type:** Cross-device layout, symmetry, and typography refinement aligned to the homepage reference design (`HeroSection.tsx` and `WhyHireMeSection.tsx`).

**Implementation:** `src/components/redesign/RedesignHero.astro`, `src/components/redesign/RedesignWhy.astro`, `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, and `design-system/DESKTOP-GUIDELINES.md`.

**Changes:**
- **Hero Section (`#home`):**
  - Restored balanced 3-column symmetry by adding the factual right-side Skill Foundry highlight block (5 filled orange stars, **Step-by-Step**, **Tested Workflows**, and the signature dark bottom rule) alongside the left supporting description and center portrait.
  - Replaced five conflicting legacy CSS override blocks in `src/styles/homepage.css` with one clean mobile-first cascade: center portrait + 2-column proof row below on phone (`<=639px`) and small tablet (`640–767px`), switching cleanly to an explicit 3-column grid (`1fr 2fr 1fr`) flush with Explore Skills at `768px+` and full `468px` desktop proportions at `1024px+`.
  - Calibrated headline-to-portrait offsets (`-25px` phone / `-30px` small tablet & `768px` tablet / `-34px` `900px` tablet / `-39px` desktop) using the portrait cutout's exact visible hairline (`y=59/840`) and Montserrat headline baseline metrics so every screen size shares the exact same proportional breathing room (`~1.4–1.5%` of portrait height) below **Digital Skills** with zero overlap; anchored the centered **Explore / Guides** CTA capsule cleanly near the semicircle baseline (`10px / 14px / 18px / 20px`), balanced `768px` right highlight typography (`20px`/`24px`/`28px`), eliminated `nowrap` quote overflow into the portrait on `900–1100px` screens, and scoped hover states to pointer-fine devices.
- **Why Learn With Skill Foundry (`#about`):**
  - Kept phone widths (`<=639px`) completely unchanged from the original reference implementation (`28px 16px` padding, `126px` circular portrait, `19px/24px` heading, `11.5px/16.5px` body copy, `20px` live counters with `10.5px` labels, `12.5px` CTA), scoping all layout/scaling upgrades strictly to `640px+`.
  - Switched `640px+` to an explicit 2-column grid (`minmax(0, 5fr) minmax(0, 7fr)`) so column gaps never squeeze the portrait track, smoothed tablet progression (`640–767px`: `min(212px, 100%)` circle, `28px/35px` heading; `768–1023px`: `min(264px, 100%)` circle, `34px/42px` heading), and refined desktop proportions (`1024px+`: `56px 40px` padding, `1088px` inner grid, `48px` gap, `min(336px, 100%)` / `min(356px, 100%)` circular portrait, `40px/48px` heading, `16px/25px` body, `34px` live counters).
  - Added `prefers-reduced-motion: reduce` support to the live counter animation in `RedesignWhy.astro`.
- Preserved all existing wording, portrait assets, live counter data, CTA destinations, global text-selection boundaries, and unrelated sections.

**Scope:** Homepage Hero (`#home`) and Why Learn With Skill Foundry (`#about`) sections across phone, tablet, and desktop.

**Verification:** Build, lint, and preview verification run locally; awaiting user approval before GitHub sync and Cloudflare deployment.

---

## 2026-12-12 — Fix homepage Learner Reviews carousel responsiveness across phone, tablet, and desktop

**Type:** Cross-device responsive layout and polish fix for the homepage Reviews section (`What Learners Say About Skill Foundry`).

**Implementation:** `src/lib/redesign-carousel.ts`, `src/components/redesign/RedesignTestimonials.astro`, `src/styles/homepage.css`, `design-system/COMPONENT-STANDARDS.md`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, and `design-system/DESKTOP-GUIDELINES.md`.

**Changes:**
- Added optional `tabletBreakpoint`, `tabletCardRatio`, `tabletMaxCardWidth`, `tabletGap`, and `desktopBreakpoint` options to `mountRedesignCarousel` (defaulting `desktopBreakpoint` to `768` so all other homepage and resource carousels remain unchanged).
- **Phone (`<= 639px`):** Preserved the original phone review carousel proportions (`mobileCardRatio: 0.62`, `12px` gap, `14px` card padding, `10px` top/bottom viewport padding) per user review.
- **Tablet (`640–1023px`):** Replaced the cramped 3-card squeeze at `768–1023px` with a balanced tablet layout (`tabletCardRatio: 0.56`, `tabletMaxCardWidth: 380px`, `20px` gap) and added smooth `640px` intermediate card styling (`20px` radius/padding, `17px` stars, `36px` avatar, `14px/19px` name, `11.5px/15px` role).
- **Desktop (`>= 1024px`):** Enabled the 3-visible-card layout at `1024px+` and increased `.rp-testimonials-viewport` vertical padding to `22px`/`24px` so the scaled center card (`1.04x`) and its shadow never clip.
- Scoped `.rp-testimonials-inline-link:hover` to `@media (hover: hover) and (pointer: fine)` and updated the carousel `aria-label` from `"Skill Foundry review preview carousel"` to `"Skill Foundry learner reviews carousel"`.
- Expanded the Learner Reviews carousel to **7 distinct learner reviews**, each with its own unique portrait avatar (preserving the existing 4 review quotes and adding 3 new balanced-length learner reviews with unique portraits in `src/assets/images/`).
- Preserved heading scale, closing quote SVG dimensions, text-selection rules, and carousel interactions.

**Scope:** Homepage Learner Reviews section (`#reviews`) across mobile, tablet, and desktop.

**Verification:** Build, lint, and local preview verified; awaiting user approval before GitHub sync and Cloudflare deployment.

---

## 2026-12-12 — Unify Resource page Author & Date byline across mobile, tablet, and desktop

**Type:** Approved cross-device Resource detail header byline redesign.

**Implementation:** `src/pages/resources/[slug].astro`, `src/styles/pages/resource-detail.css`, `design-system/COMPONENT-STANDARDS.md`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, and `design-system/DESKTOP-GUIDELINES.md`.

**Changes:**
- Unified the reading and DOM order across phone, tablet, and desktop to **Title → Author & Date Byline → Hero Image → Description**, removing mobile CSS `order` overrides and desktop far-left/far-right stretching (`margin-left: auto`).
- Replaced mobile pill capsules and the single stretched desktop row with a clean, unboxed left-aligned **two-line editorial block**: circular portrait on the left (`36px` phone / `38px` tablet / `40px` desktop), author name + blue verified badge on line 1 (`13.5px/18px` phone, `14px/20px` tablet, `14.5px/20px` desktop, semibold `600`), and plain muted publish date (`12px/16px` phone, `12.5px/17px` tablet, `13px/18px` desktop, medium `500`, `tabular-nums`) `2px` below on line 2.
- Removed the calendar icon beside the publish date while preserving `<time datetime="...">` semantics and `formatResourceDate(displayDate)`.
- Scoped hover color transitions to `@media (hover: hover) and (pointer: fine)` to prevent sticky touch hover states, preserved a single keyboard Tab stop with a visible `:focus-visible` outline, and preserved the global metadata text-selection exclusion.
- Set consistent vertical header spacing: Title→Byline `12px/14px/16px`, Byline→Hero `16px/20px/24px`, Hero→Description `16px/18px/20px`.
- Changed the main resource page `<h1>` title (`.rp-detail-title`) from `text-wrap: balance` and desktop `max-width: 960px` to full-row natural wrapping (`width: 100%`, `max-width: none`, `text-wrap: wrap`, `-0.025em` tracking) with smooth proportional sizing across devices: `clamp(18.5px, 4.9vw, 21px)` / `1.3` on phones (`<= 639px`), `clamp(24px, 3.3vw, 31px)` / `1.24` on tablet and small laptops (`640–1023px`), and `36px` / `44px` on desktop (`>= 1024px`), removing the abrupt `768px` jump to `40px` while preserving existing section heading (`.rp-detail-h2`) typography and wrapping.
- Preserved all page copy, hero media, descriptions, workflow sections, view tracking, and unrelated pages untouched.

**Scope:** All resource detail pages (`/resources/[slug]/`) across mobile, tablet, and desktop.

**Verification:** Build, lint, and preview verification run locally; awaiting user approval before GitHub sync and Cloudflare deployment.

---

## 2026-12-12 — Place mobile author/date capsules above the resource title

**Type:** Mobile-only resource header ordering adjustment.

**Implementation:** `src/styles/pages/resource-detail.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/COMPONENT-STANDARDS.md`.

**Changes:**
- Reordered the mobile header to author/date capsules at the top-left → resource title → hero image → description.
- Removed the previous top margin from the metadata row and set a restrained 12px gap below it before the title.
- Reused the existing metadata markup and capsule styling; author photo, blue verification badge, date, sizes, colours, and interactions are unchanged.
- Kept desktop and tablet order and styling unchanged.
- No other page sections, navigation, content or functionality changed.

**Scope:** Phone widths up to 639px only.

**Verification:** Source-level scope checked; Cloudflare deployment pending.

---

## 2026-12-12 — Move mobile author/date metadata above the hero image

**Type:** Mobile-only resource header ordering adjustment.

**Implementation:** `src/styles/pages/resource-detail.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/COMPONENT-STANDARDS.md`.

**Changes:**
- Changed the mobile resource header order to title → author/date row → hero image → description.
- Reused the existing metadata markup and CSS presentation; no HTML was moved or rewritten.
- Preserved the author photo, verified badge, date, separate full-pill capsules, sizes, colours, spacing and interactions.
- Kept the desktop and tablet order unchanged.
- No other page sections, content, navigation or functionality changed.

**Scope:** Phone widths up to 639px only.

**Verification:** Source order and scope checked; build and Cloudflare deployment pending.

---

## 2026-12-12 — Reduce mobile author/date metadata visual weight

**Type:** Mobile-only resource byline refinement based on the latest phone screenshot.

**Implementation:** `src/styles/pages/resource-detail.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/COMPONENT-STANDARDS.md`.

**Changes:**
- Reduced the existing author portrait from 24px to 22px while retaining the same image.
- Reduced author name typography to 12.5px semibold and the existing blue verification icon to 13px.
- Reduced both separate full-pill capsules to 30px minimum height and tightened their internal gaps and padding.
- Reduced date typography to 11.5px regular/medium and the calendar icon to 12px.
- Preserved the existing subtle grey surface, light outline, separate left-grouped arrangement and 8px gap between capsules.
- Kept the title → hero image → author/date row → description order and did not change markup or page content.

**Scope:** Phone widths up to 639px only. Tablet/desktop styles, navigation, hero, description and all other sections remain unchanged.

**Verification:** Source-level scope checked; build and Cloudflare deployment pending.

---

## 2026-12-12 — Refine mobile author/date capsule proportions

**Type:** Mobile-only resource metadata visual refinement based on the live screenshot.

**Implementation:** `src/styles/pages/resource-detail.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/COMPONENT-STANDARDS.md`.

**Changes:**
- Reduced both full-pill capsules from a 36px to a 34px minimum height.
- Reduced the author name from 14px bold to 13px semibold while retaining the existing 24px author photo and blue verified badge.
- Tightened internal gaps and horizontal/vertical padding.
- Added a very light `--rp-outline` border so the light-grey capsule surfaces are gently defined against the white page.
- Kept the date at 12px muted text and reduced its calendar icon to 13px.
- Preserved the separate left-grouped capsules, the 8px gap between them, and the existing title → hero image → author/date row → description order.

**Scope:** Phone widths up to 639px only. Desktop/tablet, page structure, navigation, content and all other sections remain unchanged.

**Verification:** Source-level scope checked; build and production deployment pending.

---

## 2026-12-12 — Make mobile author and date capsules full pills

**Type:** Mobile-only resource metadata shape refinement.

**Implementation:** `src/styles/pages/resource-detail.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/COMPONENT-STANDARDS.md`.

**Changes:**
- Changed the author capsule and date capsule independently from a 10px corner radius to a full pill radius (`9999px`).
- Preserved the two separate capsules, their existing surface colour, contents, sizing, left grouping and gap.
- Kept the approved title → hero image → author/date row → description order.
- Desktop and tablet metadata styling, page structure, navigation and all other sections remain unchanged.

**Scope:** Phone widths up to 639px only.

**Verification:** Source-level scope checked; build and production deployment pending.

---

## 2026-12-12 — Widen Guide / Details segmented bar and simplify labels

**Type:** Resource workflow segmented-control layout refinement across screen sizes.

**Implementation:** `src/styles/pages/resource-detail.css` and `design-system/COMPONENT-STANDARDS.md`.

**Changes:**
- Expanded the outer track to fill the available width of the workflow card.
- Made Guide and Details equal-width options, each occupying half of the inner track.
- Hid the decorative book and info icons so the options show centred text labels only.
- Preserved the full-pill outer and inner shapes, subtle light-grey track, black selected pill, white selected text, muted unselected text, existing heights, responsive font sizes, padding, gap, hover/focus states, transitions and tab behaviour.
- No markup, accessible tab semantics, content panels, workflow content or surrounding layout changed.

**Scope:** All viewport sizes.

**Verification:** Source-level scope checked; build and production deployment pending.

---

## 2026-12-12 — Make the Guide / Details switch fully pill-shaped

**Type:** Resource workflow segmented-control shape refinement across screen sizes.

**Implementation:** `src/styles/pages/resource-detail.css` and `design-system/COMPONENT-STANDARDS.md`.

**Changes:**
- Changed the outer Guide/Details track to a full pill radius.
- Changed both inner options to full pill radii, creating the same nested-pill structure used by the homepage tag capsules.
- Preserved the existing subtle outer surface, border, black selected state, white selected text/icons, unselected treatment, spacing, dimensions, centered position, hover/focus states, transitions and tab behaviour.
- No markup, labels, icons, workflow content, panels or surrounding layout changed.

**Scope:** All viewport sizes; geometry and sizing remain as already implemented.

**Verification:** Source-level scope checked; build and production deployment pending.

---

## 2026-12-12 — Group the mobile author and date capsules together

**Type:** Mobile-only alignment correction based on the live-page screenshot.

**Implementation:** `src/styles/pages/resource-detail.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/COMPONENT-STANDARDS.md`.

**Changes:**
- Removed the automatic left margin from the date capsule so it no longer moves to the far-right edge of the row.
- The author capsule and date capsule now sit next to each other, grouped on the left, using the existing 8px byline gap.
- Preserved both capsule styles, the author photo/name/verified mark, the date/calendar, and the existing title → hero image → metadata → description order.
- No markup, content, hero spacing, description spacing, navigation, tablet or desktop styling was changed.

**Scope:** Phone widths up to 639px only.

**Verification:** Source and scope checked; build and production deployment pending.

---

## 2026-12-12 — Reapply separate author/date capsules without changing the mobile header layout

**Type:** Mobile-only resource metadata styling correction.

**Implementation:** `src/styles/pages/resource-detail.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/COMPONENT-STANDARDS.md`.

**Changes:**
- Styled the existing author link and date element as two separate, subtle surface capsules; no markup, content or element order was changed.
- Preserved the single non-wrapping byline row, with the author capsule on the left and the date capsule held at the right using its existing auto margin.
- Kept the existing header order: title → hero image → author/date row → description.
- The author capsule uses the existing 24px portrait, a one-line 14px semibold name and the existing blue verified badge. The date capsule keeps 12px muted text and uses a smaller 14px calendar icon.
- Reused the existing subtle surface token and 10px radius. Existing margins, hero spacing, description spacing and all other page sections remain unchanged.

**Scope:** Phone widths up to 639px only. Tablet/desktop styling, navigation, hero media, page content and functionality are unchanged.

**Verification:** Source scope and layout safeguards checked. Build, deployment and rendered mobile verification are pending.

---

## 2026-12-12 — Revert mobile author/date capsule styling

**Type:** Reversal of the separate capsule treatment on resource detail pages.

**Changes:** Restored the previous single-row mobile byline: author portrait, name and verified badge on the left; date and calendar icon on the right. Removed the capsule backgrounds, padding and rounded containers. Preserved the approved title → hero image → author/date row → description order. Desktop/tablet, page content, navigation and all other resource sections remain unchanged.

---

## 2026-12-12 — Use separate tag-style author and date capsules on mobile

**Type:** Approved mobile-only resource byline refinement.

**Implementation:** `src/pages/resources/[slug].astro`, `src/styles/pages/resource-detail.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/COMPONENT-STANDARDS.md`.

**Changes:**
- Kept the order title → hero image → author/date capsules → description.
- Split the attribution into two separate rounded-rectangle capsules, matching the subtle surface treatment used by resource tags.
- Author capsule retains the original portrait and blue verified badge; the author name is kept on one line.
- Date capsule uses a smaller muted calendar icon and 12px muted date text.
- The date capsule may wrap on exceptionally narrow screens; the author name must never wrap.

**Scope:** Phone widths up to 639px only. Desktop and tablet styling and metadata position remain unchanged.

---

## 2026-12-12 — Restore mobile resource author/date row below hero image

**Type:** Approved mobile-only layout restoration.

**Implementation:** `src/styles/pages/resource-detail.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/COMPONENT-STANDARDS.md`.

**Changes:**
- Restored the mobile order: title → hero image → author/date row → description.
- The author portrait, name and blue verified badge sit together on the left; the date and calendar icon sit on the right.
- Returned to a compact 28px portrait and removed the divider introduced in the previous iteration.

**Scope:** Phone widths up to 639px only. Desktop and tablet layouts, navigation, page content and other sections remain unchanged.

---

## 2026-12-12 — Compact the mobile resource author byline into one row

**Type:** Approved mobile-only visual refinement after screenshot review.

**Implementation:** `src/styles/pages/resource-detail.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/COMPONENT-STANDARDS.md`.

**Changes:**
- Replaced the two-line author/date profile treatment with a single horizontal byline below the title and above the hero image.
- 36px author portrait, 15px semibold author name, existing blue verified badge, subtle vertical divider, and 12px muted date with calendar icon.
- Removed the stacked two-row date alignment so the byline reads as one compact article attribution.

**Scope:** Phone widths up to 639px only. Desktop/tablet layout, navigation, content, hero image, and all other resource sections remain unchanged.

---

## 2026-12-12 — Correct mobile author/date alignment in resource header

**Type:** Corrective mobile-only refinement.

**Implementation:** `src/pages/resources/[slug].astro`, `src/styles/pages/resource-detail.css`, `design-system/MOBILE-GUIDELINES.md`, `design-system/COMPONENT-STANDARDS.md`.

**Correction:** The previous CSS-only grid placed the date in a separate implicit column and allowed it to drift alongside the title. The markup now groups the avatar, author link, verified badge and date within one byline grid. On mobile, the avatar spans two rows; the author name and badge occupy the first row; the date sits directly below the name in the second row. Removed negative-margin positioning.

**Approved mobile order:** Title → author/date byline → hero image → description.

**Scope:** Phone widths up to 639px only. Desktop and tablet retain the original metadata row and title → hero image → metadata → description order. No navigation, content, hero image or other page sections changed.

---

## 2026-12-12 — Move resource author/date byline above hero on mobile

**Type:** Approved mobile-only resource header refinement.

**Implementation:** `src/styles/pages/resource-detail.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/COMPONENT-STANDARDS.md`.

**Changes:**
- Mobile order is now title → author/date byline → hero image → description.
- Kept the existing author portrait and blue verified badge; enlarged the portrait to 44px.
- Author name is 16px semibold. Date is 13px muted grey with a smaller calendar icon, placed beneath the author name and aligned with its text.
- No extra card, border or background was added.

**Scope:** Phone widths up to 639px only. Tablet and desktop order, navigation, hero image, article text and other resource sections remain unchanged.

---

## 2026-12-12 — Use simple dot bullets in every resource Guide panel

**Type:** Approved shared resource-page visual correction.

**Implementation:** `src/pages/resources/[slug].astro`, `src/styles/pages/resource-detail.css`, `src/lib/selection-policy.ts`, `design-system/COMPONENT-STANDARDS.md`, and `design-system/DESIGN-SYSTEM.md`.

**Changes:**
- Replaced the numbered two-column timeline inside each step's **Guide → HOW TO USE** panel with the existing plain `.rp-detail-points` list style.
- Guide instructions now use the same small charcoal dot markers, typography and spacing as the other point lists on resource pages.
- Applied through the shared resource template, so all published resources use the same treatment. The original instruction wording and order remain unchanged.
- Removed obsolete timeline-only styles, helper logic and decorative selection handling.

**Scope:** Guide-panel presentation across all resource pages and screen sizes. The outer workflow step tabs, Guide/Details switch, instruction content, other page sections and navigation remain unchanged.

---

## 2026-12-11 — Keep Explore Skills placeholder layers colour-stable

**Type:** Carousel selected-state refinement for the three placeholder thumbnail layers.

- Kept the back, middle and front placeholder layers on the same charcoal base at every carousel position.
- Kept their white tint levels fixed at 20%, 45% and 70%; removed the orange centre-state background and centre-only tint overrides.
- Preserved the outer category card's orange centre/selected treatment, title, divider, arrow, populated resource images, carousel animation, timing and navigation.

**Files:** `src/styles/homepage.css`, `design-system/COMPONENT-STANDARDS.md`, and this changelog.

**Verification:** Build and production deployment pending.

## 2026-12-11 — Increase desktop hero head-to-headline clearance

**Type:** Desktop-only portrait position refinement.

- Reduced the desktop portrait's upward visual offset from 24px to 12px, increasing the visible gap between the lady's head and the “Build Practical / Digital Skills” headline.
- Matched the negative bottom margin to the new 12px transform so the portrait's lower edge remains flush with the Explore Skills section.
- Left the desktop portrait width, scale, horizontal alignment, CTA placement, headline typography, mobile and tablet layouts unchanged.

**Files:** `src/styles/homepage.css`, `design-system/DESKTOP-GUIDELINES.md`, and this changelog.

**Verification:** Build and deployment pending.

## 2026-12-11 — Slightly reduce desktop hero portrait size

**Type:** Desktop-only portrait scale refinement.

- Reduced the desktop hero portrait width cap by 10px: 500px to 490px from 900px viewport width, and 540px to 530px from 1200px upward.
- Preserved the existing portrait aspect ratio, horizontal centering, CTA position, upward visual offset and matching negative bottom margin so the portrait remains flush with the following Explore Skills section.
- Left the phone and tablet portrait sizes and all other hero content, layout and interactions unchanged.

**Files:** `src/styles/homepage.css`, `design-system/DESKTOP-GUIDELINES.md`, and this changelog.

**Verification:** Build and deployment pending.

## 2026-12-11 — Prevent sticky touch hover on FAQ questions

**Type:** Touch interaction state correction for FAQ accordions.

- Restricted FAQ card border and toggle-icon hover feedback to devices with a hover-capable fine pointer (mouse/trackpad).
- Prevented touch-generated sticky hover from leaving a question or plus/minus icon visually highlighted after tapping or closing the answer.
- Kept the orange open-state treatment tied to the actual `.is-open` state and preserved the keyboard `:focus-visible` outline.
- Left accordion logic, accessibility attributes, content, spacing and animation unchanged. The shared FAQ accordion styling is used by the homepage and full FAQ page, so both now behave consistently on touchscreens.

**Files:** `src/styles/shared-components.css`, `design-system/COMPONENT-STANDARDS.md`, and this changelog.

**Verification:** Build and deployment pending.

## 2026-12-11 — Standardise homepage section heading sizes

**Type:** Responsive typography consistency.

- Matched all five homepage section headings — Frequently Asked Questions, Latest Resources, What Learners Say About Skill Foundry, Trending Resources and Explore Skills — to 20px/27px on phones, 28px/36px on tablets (640–767px), and 40px/48px on desktop (768px+).
- Changed only the previously mismatched What Learners and Explore Skills heading sizes and line heights.
- Preserved each section's existing colours, orange accents, wording, spacing, layout and interactions.

**Files:** `src/styles/homepage.css`, `design-system/COMPONENT-STANDARDS.md`, and this changelog.

**Verification:** Build and deployment pending.

## 2026-12-11 — Match Latest Resources heading to Trending Resources

**Type:** Homepage section-heading consistency.

- Matched Latest Resources heading font sizes to Trending Resources at phone, tablet and desktop breakpoints (20px, 28px and 40px).
- Applied the same orange accent to the word “Resources” while keeping “Latest” in the normal heading colour.
- Preserved heading line breaks, section spacing, cards and interactions.

**Files:** `src/components/redesign/RedesignBlog.astro`, `src/styles/shared-components.css`, `design-system/COMPONENT-STANDARDS.md`, and this changelog.

**Verification:** Build and deployment pending.

## 2026-12-11 — Keep Latest Resources titles stable on touch

**Type:** Touch interaction refinement.

- Prevent Latest Resources card titles from turning orange during or after a touchscreen tap.
- Keep the normal title colour on touch devices while preserving the existing desktop mouse-hover treatment and arrow interaction.
- Leave Trending Resources, card layout, carousel behaviour, links and content unchanged.

**Files:** `src/styles/shared-components.css`, `design-system/COMPONENT-STANDARDS.md`, and this changelog.

**Verification:** Build and deployment pending.

## 2026-12-11 — Set populated Explore Skills layer opacity hierarchy

**Type:** Refined image-layer depth and clarity.

- Set populated front/top image media to 100% opacity, matching Trending Resources image clarity.
- Set populated middle image media to 65% and back image media to 40% to create progressively subdued depth.
- Kept the opacity on the image media itself; no white overlays are applied to real resource images.
- Left empty placeholder colour/tint styling, carousel loop markers, whole-card carousel opacity, image sources, geometry and interactions unchanged.

**Files:** `src/styles/homepage.css`, `design-system/COMPONENT-STANDARDS.md`, and this changelog.

**Verification:** Build and deployment pending.

## 2026-12-11 — Correct populated thumbnail brightness to use layer opacity

**Type:** Correction to the populated-image brightness implementation.

- Removed the translucent white overlays that were washing out resource thumbnails.
- Applied the requested opacity levels directly to the image media: side-card back 20%, middle 45%, front/top 70%; highlighted centre-card back 25%, middle 50%, front/top 70%.
- Kept the original empty-placeholder tint colours and levels unchanged.
- Preserved the hidden-blueprint front-layer marker so placeholder styling remains consistent after every carousel loop.

**Files:** `src/styles/homepage.css`, `design-system/COMPONENT-STANDARDS.md`, and this changelog.

**Verification:** Build and deployment pending.

## 2026-12-11 — Keep Explore Skills layer brightness consistent through carousel loops

**Type:** Infinite-carousel clone consistency fix and matching image-layer brightness treatment.

- Added the missing front-layer `data-placeholder` marker to the hidden carousel blueprints. Newly cloned cards now retain the same front-layer placeholder styling as the initial server-rendered cards through every full animation cycle.
- Applied the existing progressive brightness hierarchy to populated image layers as translucent white overlays while keeping each actual resource image visible: back 20% (25% on the highlighted centre card), middle 45% (50% on the highlighted centre card), and front/top 70%.
- Kept the existing empty-placeholder colours and tint hierarchy unchanged.

**Files:** `src/components/redesign/RedesignServices.astro`, `src/styles/homepage.css`, `design-system/COMPONENT-STANDARDS.md`, and this changelog.

**Verification:** Build and deployment pending.

## 2026-12-11 — Correct the existing Explore Skills card divider

**Type:** Correction of the previous divider update.

- Removed the incorrectly added extra line above the thumbnail stack.
- Kept the original divider directly beneath each carousel card title and made it only slightly brighter: side cards #383838 (previously #343434) and the highlighted centre card 28% white (previously 25%).
- Preserved divider position, 1px thickness, card layout, placeholder colours, images, carousel behaviour and content.

**Files:** `src/styles/homepage.css`, `design-system/COMPONENT-STANDARDS.md`, and this changelog.

**Verification:** Build and deployment pending for this correction.

## 2026-12-11 — Strengthen the Explore Skills placeholder front layer

**Type:** Follow-up correction to the placeholder-only colour hierarchy.

- Use the same charcoal or highlighted orange base across all three placeholder layers.
- Set the tint order to back 20%, middle 45%, front/top 70% white.
- Apply the treatment only when that individual thumbnail is a placeholder, including carousel blueprint clones.
- Real resource images, layout, carousel, links and interactions remain unchanged.

**Files:** `src/components/redesign/RedesignServices.astro`, `src/styles/homepage.css`, `design-system/COMPONENT-STANDARDS.md`, and this changelog.

**Verification:** Pending build and deployment for the resulting commit.

## 2026-12-11 — Match Explore Skills placeholder layers to reference colours

**Type:** Placeholder-only colour refinement for the homepage Explore Skills cards.

- Apply the uploaded reference's charcoal and orange base surfaces with the matching white tints to placeholder back and middle layers only.
- Preserve the existing front/top layer, all real resource thumbnails, three-slot placeholder behaviour, card layout, carousel, links and interactions.
- No content or responsive geometry changes.

**Files:** `src/components/redesign/RedesignServices.astro`, `src/lib/redesign-data.ts`, `src/styles/homepage.css`, `design-system/COMPONENT-STANDARDS.md`, and this changelog.

**Verification:** Pending build and deployment for the resulting commit.

## 2026-12-11 — Align tablet and desktop email CTA supporting points

**Type:** Responsive alignment refinement for the homepage contact section.

- Tablet (640–767px): inset the single horizontal row by 16px on each side (32px total width reduction).
- Desktop (768px and above): inset the single horizontal row by 22px on each side (44px total width reduction).
- Keep all three points evenly spaced on one row. Labels, orange checkmark SVGs, type sizes, form behavior and section content remain unchanged.
- Preserve the approved phone layout with an 11px inset on each side.
- Updated the tablet and desktop design guides to record their respective measurements.

**Files:** `src/styles/homepage.css`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, and this changelog.

**Verification:** Source update committed to `main`; deployment status to be checked for this exact commit.

## 2026-12-11 — Reduce mobile email CTA point inset by half

**Type:** Fine adjustment to the phone-only horizontal alignment.

- Reduced the two-column signal group's symmetric inset from 22px to 11px per side (44px to 22px total width reduction).
- This moves the first point 11px back toward the left and the second point 11px back toward the right, keeping both on the same row.
- The centered third point remains centered. Tablet and desktop retain their full-width row.

**Files:** `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, and this changelog.

**Verification:** Source committed to `main`; production deployment must complete before calling this live.

## 2026-12-11 — Inset mobile email CTA points below the pill's straight edge

**Type:** Phone-only horizontal alignment correction based on the email pill's rounded end geometry.

- Reduced the mobile supporting-points grid width by 44px (22px inset on each side), moving the first point inward from the left and the second inward from the right.
- The two points remain on their existing first row. The symmetric inset keeps the third point centered in its existing second row.
- Restored the full 100% signal width from 640px upward, leaving tablet and desktop unchanged.
- Preserved labels, checkmark SVGs, type styling, vertical spacing, email form, heading, navigation and marquee.

**Files:** `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, and this changelog.

**Verification:** Source committed to `main`; production deployment must complete before calling this live.

## 2026-12-11 — Refine homepage email CTA supporting points across screen sizes

**Type:** Approved copy and responsive visual refinement of the three points beneath the homepage email form.

**Changes:**
- Replaced the previous labels with the approved concise wording: “Made for beginners”, “Tested workflows” and “Practical digital skills”.
- Replaced the three unrelated line icons with the exact orange 16×16px checkmark SVG from the approved Jenny portfolio reference.
- Phone layout keeps the first point left-aligned, the second right-aligned, and the third centered on a second row. Tablet and desktop use one evenly distributed horizontal row.
- Matched the points container to the email form's 640px maximum width. Labels remain selectable and use the theme's muted text and orange accent tokens, so both light and dark themes retain the same semantic colours.
- Preserved the email form, validation, destination, heading, navigation, and following marquee.

**Files:** `src/components/redesign/RedesignDiscuss.astro`, `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, `design-system/COMPONENT-STANDARDS.md`, and this changelog.

**Verification:** Source committed to `main`; rendered viewport checks and Cloudflare deployment must succeed before calling the change live.

## 2026-12-11 — Match tablet and desktop hero text-to-portrait gap

**Type:** Gap-only responsive correction, matching the 12px portrait clearance already applied on mobile.

- Moved the portrait down by 12px at tablet and desktop breakpoints by reducing the effective negative top margins.
- Preserved each viewport's headline wording, line breaks, alignment and typography.
- Preserved portrait size, CTA capsule, responsive grid layout, desktop visual transform and all other section styling.
- Mobile values and the Explore Skills section are untouched.

**Files:** `src/styles/homepage.css`, `design-system/TABLET-GUIDELINES.md`, `design-system/DESKTOP-GUIDELINES.md`, and this changelog.

**Verification:** Source committed to main; Cloudflare deployment must succeed before calling it live.

## 2026-12-11 — Remove unrequested mobile Explore Skills separator

**Correction:** The vertical separator between “Explore Skills” and its description was added without approval and has been removed.

- Removed the phone-only vertical border and its added left padding from the description.
- Removed the extra phone-only header gap that was added solely to accommodate that separator.
- Restored the original Explore Skills header spacing and appearance. The section title, paragraph, horizontal divider, cards, carousel and all content remain unchanged.

**Scope:** Only the unrequested phone-width Explore Skills CSS and its matching design-guideline entry were removed. No other Explore Skills styling or functionality was changed.

**Files:** `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, and this changelog.

**Verification:** Source committed to main; Cloudflare deployment must complete before this correction is considered live.

## 2026-12-11 — Restore mobile headline and correct overlap using portrait position

**Correction:** The previous attempt moved the “Digital Skills” line horizontally. That was not the right approach and is removed.

- Restored the entire mobile headline to its original centered position. No headline text, wording, line breaks, font size or line height has been changed.
- Reduced the mobile portrait stage's negative top margin from -44px to -32px, moving the portrait down by 12px so its hair no longer covers the headline.
- Kept the portrait and headline close, with only a small clearance. The portrait asset, image size, CTA capsule and other content remain unchanged.
- Tablet and desktop are untouched.

**Files:** `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, and this changelog.

**Verification:** Committed to main; deployment must complete before calling this live.

## 2026-12-11 — Shift only the mobile lower headline line

- Replaced the ineffective whole-headline 8px offset with a 22px rightward shift on only the second line, “Digital Skills”.
- Kept “Build Practical” centered and unchanged.
- The portrait position, portrait size, vertical headline-to-portrait spacing, and all tablet/desktop styles remain unchanged.
- Files: `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, and this changelog.

**Verification:** Committed to main; Cloudflare deployment pending.
## 2026-12-11 — Improve mobile headline visibility beside portrait

- Added an 8px horizontal offset to the mobile hero headline only, reducing the portion visually covered by the portrait while keeping the portrait and vertical overlap in place.
- Headline wording and typography are unchanged. Tablet and desktop are unaffected.
- Files: `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, and this changelog.

**Verification:** Source committed to main; deployment pending.
## 2026-12-11 — Tighten mobile hero divider position and visibility

**Type:** Small phone-only spacing and divider-weight correction from screenshot comparison.

- Removed the extra 6px top padding above the divider so it sits closer to the portrait's orange semicircle.
- Increased divider thickness from 2px to 3px while preserving its 72px width, centered alignment, rounded ends and neutral #D9DDE3 colour.
- Preserved the divider-to-description gap, description typography/width, and all other mobile hero content.

**Scope:** Existing phone-only reference-match override below 640px. No tablet or desktop changes.

**Files:** `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, and this changelog.

**Verification:** Source committed to main; Cloudflare deployment must complete before calling it live.

## 2026-12-11 — Match mobile hero description and Explore Skills header to reference

**Type:** Phone-only visual alignment based on side-by-side screenshot comparison.

**Hero supporting copy:**
- Changed the phone description from a nearly full-width, small two-line treatment to a centered reading block with a 320px maximum width, 15px font size and 22px line height. The complete existing sentence is unchanged and wraps naturally at narrower widths.
- Moved the 72px neutral divider closer to the portrait baseline and increased the separation between the divider and description. The description remains on the page background, with no card or quote mark.

**Explore Skills header:**
- Added the missing subtle vertical separator between the existing title and description at phone widths only.
- Preserved the existing horizontal separator above the category carousel and all section copy/cards.

**Scope:** `max-width: 639px` only. No changes to tablet/desktop layout, navigation, hero headline, portrait asset, CTA buttons or destinations, section content, carousel behaviour or card data.

**Files:** `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, and this changelog.

**Verification:** Source-level change committed to `main`; rendered appearance and Cloudflare deployment still require confirmation.

## 2026-12-11 — Prevent mobile hero copy from appearing on desktop

**Type:** Desktop regression fix caused by competing CSS selector specificity.

**Root cause:** The desktop rule for `.rp-hero-quote-line` set every line to `display: block` and overrode the earlier, equally specific `.rp-hero-quote-mobile { display: none; }`. That exposed the full mobile sentence as an unwanted extra desktop line.

**Fix:** Scoped visibility with the more specific `.rp-hero-quote-line.rp-hero-quote-mobile` selector: hidden at tablet/desktop widths and explicitly visible only within the phone-width media query. Desktop's three intended copy lines and their typography, quote mark, placement and staircase treatment remain unchanged.

**Files:** `src/styles/homepage.css`, `design-system/DESKTOP-GUIDELINES.md`, and this changelog.

## 2026-12-11 — Allow natural mobile hero description wrapping

**Change:** Kept the exact complete desktop wording in one mobile text span. Removed forced no-wrap and allowed the sentence to wrap naturally according to the available phone width.

**Preserved:** Existing mobile centering, typography, divider, hidden quotation mark, and all other mobile layout. Desktop/tablet and navigation remain unchanged.

## 2026-12-11 — Match mobile hero description wording to desktop

**Correction:** Mobile retains its existing centered two-line presentation, typography, width, and spacing. Only the wording is synchronized with desktop; desktop line breaks and layout are not copied to mobile.

**Preserved:** Mobile quotation mark remains hidden; the centered 72px neutral divider remains in normal layout flow. Navigation, hero headline, portrait, buttons, desktop/tablet layout, and other sections are unchanged.

## 2026-12-11 — Correct mobile homepage hero supporting copy and divider

**Correction:** Restored the original approved mobile description wording across two centered lines. Kept the quotation mark hidden on mobile. Moved the short neutral divider into normal flex layout flow so it sits in its own space above the copy rather than overlapping adjacent content. Adjusted the mobile text width and type size responsively to keep the original two-line copy intact without horizontal page overflow.

**Preserved:** Desktop/tablet quote mark and original copy, navigation bar, hero headline, portrait, CTA buttons, and all other homepage sections.

## 2026-12-11 — Two-line mobile hero description, no quote mark

**Change:** Added a mobile-specific two-line centered description and hid the quote symbol on phone widths only.

**Preserved:** Desktop/tablet three-line staircase description and quote symbol; mobile font size (13px), line height (19px), color, and all other hero elements.

## 2026-12-11 — Center three-line hero description on mobile

**Change:** At phone widths only, the three approved description lines are now centered as a block instead of using the desktop staircase edge. The quote mark is centered above the description.

**Preserved:** Exact wording and three-line count, 13px font size, 19px line height, 24px quote mark, and all tablet/desktop styling.

## 2026-12-11 — Center hero CTA capsule on desktop

**Finding:** Mobile/tablet base positioning already used `left: 50%` and `translateX(-50%)`. Desktop added an extra 30px left shift, which made the CTA capsule visibly off-center after the decorative arrow was removed.

**Fix:** Removed the extra horizontal 30px offset at 900px and wider. Kept the existing -28px vertical lift. The CTA capsule is now centered on the hero stage in desktop, while mobile and tablet retain their already-centered positioning.

**Preserved:** Button labels, sizes, spacing, capsule styling, portrait and all other hero elements.

## 2026-12-11 — Remove black pointer arrow from hero CTA

**Change:** Removed the decorative curved black arrow pointing toward the Explore/Guides button capsule from the hero component and deleted its responsive CSS rules.

**Scope:** All versions — mobile, tablet and desktop.

**Preserved:** Portrait, CTA capsule, both buttons, button styling and placement, quote mark, description and navigation.

## 2026-12-11 — Align hero quote symbol across all versions

**Change:** Applied the quote symbol alignment to phone, tablet and desktop. On phone/tablet the quote block now stacks the symbol above the description instead of placing it in a horizontal row. Added the same small left offset used on desktop so the visible glyph aligns with the first word.

**Preserved:** Responsive icon sizes, three-line description content, font styles, desktop position and all unrelated hero elements.

## 2026-12-11 — Align desktop hero quote mark with first description line

**Change:** Shifted the 42px desktop quote SVG left by 8px so the visible quotation glyph aligns with the left edge of the first description word, matching the reference. The 8px quote-to-copy gap, three-line copy, text typography, position and mobile/tablet styles remain unchanged.

## 2026-12-11 — Set desktop hero description to three approved lines

**Change:** Replaced the four-line desktop quote with the user's exact three-line arrangement:
- Practical guides to help you learn new
- skills, create useful things, and put
- your knowledge into practice.

**Preserved:** Existing wording, quote mark dimensions (42px desktop), 15px body type, 22px line height, quote gap, 82px vertical position, and desktop-only non-wrapping behavior. Mobile/tablet styles and all other hero elements unchanged.

## 2026-12-11 — Reduce desktop hero quote mark

**Change:** Reduced the desktop quote mark from 56px × 56px to 42px × 42px, reversing half of the previous 28px increase. No other hero values changed.

## 2026-12-11 — Double desktop hero quote mark

**Type:** User-requested desktop-only size adjustment.

**Change:** Increased `.rp-hero-quote-mark` from 28px × 28px to 56px × 56px at the desktop breakpoint (900px and wider).

**Preserved:** Icon artwork/color, 15px description font, 22px line height, four-line descending layout, 8px quote-to-copy gap, 82px vertical position, and all tablet/mobile rules.

**Verification:** Source and design documentation committed to `main`; Cloudflare deployment status is being checked.

## 2026-12-11 — Prevent wrapping in desktop hero staircase quote

**Type:** Correction after checking the live screenshot.

**Cause:** The four manually authored spans were still allowed to wrap within the narrow left grid column. In particular, the first phrase broke into two visible rows, so the result did not have the intended four-step descending edge.

**Fix:** Replaced the phrases with four progressively shorter lines and added desktop-only `white-space: nowrap` plus max-content sizing so each phrase stays on one row.

**Preserved:** Full wording, 15px description type, 22px line height, 28px quote mark, 8px icon-to-copy gap, 82px lowered position, mobile/tablet wrapping, portrait, heading, buttons and navigation.

**Verification:** Source and design rules committed to `main`; deployment and live visual result require workflow verification.

## 2026-12-11 — Correct the desktop hero quote's staircase shape

**Type:** Follow-up correction after reviewing the live screenshot.

**Implementation:** `src/components/redesign/RedesignHero.astro` and desktop/component design guidance.

**Change:** Reordered only the line breaks in the existing four-line description so its line widths now descend clearly from the longest first line to the shortest fourth line. Exact wording and order are preserved. No font, color, size, spacing, quote mark, position, mobile/tablet layout, or other hero elements changed.

**Verification:** Source and design guidance committed to `main`; deployment status requires workflow verification.

## 2026-12-11 — Refine desktop hero description line count and spacing

**Type:** User-requested desktop typography/layout refinement.

**Implementation:** `src/components/redesign/RedesignHero.astro`, `src/styles/homepage.css`, and desktop/component design guidance.

**Changes:**
- Reduced the manually controlled desktop description from five lines to four while retaining the descending stair-step right edge and exact wording.
- Increased the gap between the quote symbol and description from 4px to 8px.
- Increased desktop description font size slightly from 14.5px to 15px; kept line height at 22px and preserved font family, weight and color.
- Kept the 28px quote mark, 250px text width and approved 82px lowered position.
- Phone/tablet layouts and all other hero elements remain unchanged.

**Verification:** Source and design guidance committed to `main`; production deployment and rendered appearance require workflow verification.

## 2026-12-11 — Correct desktop hero quote hierarchy and line shape

**Type:** User-requested correction after comparing the actual Skill Foundry and reference screenshots.

**Implementation:** `src/components/redesign/RedesignHero.astro`, `src/styles/homepage.css`, and desktop/component design guidance.

**Changes:**
- Restored the desktop quote mark from 20px to 28px so it reads larger than the description text, as in the reference.
- Restored the description's 250px maximum width and kept the existing 14.5px font size, 22px line height, weight and color.
- Preserved the full description wording but added controlled desktop line breaks with progressively shorter lines, creating the requested descending stair-step right edge.
- Kept the already-approved 82px lower position beside the portrait.
- Left phone/tablet treatment, heading, portrait, CTA buttons, navigation and other homepage sections unchanged.

**Verification:** Source and design rules committed to `main`; deployment and live desktop rendering require workflow verification.

## 2026-12-11 — Compact desktop homepage hero description

**Type:** User-requested desktop hero alignment and proportion refinement.

**Implementation:** `src/styles/homepage.css`, `design-system/DESKTOP-GUIDELINES.md`, and `design-system/COMPONENT-STANDARDS.md`.

**Changes:**
- Kept the left quote/description lowered beside the portrait (82px desktop vertical offset), away from the main heading.
- Reduced the desktop quote mark from 28px to 20px so it is visually smaller than the description.
- Narrowed the description width from 250px to 190px to create shorter, compact line wrapping like the reference.
- Preserved the description wording, font family, size, line height, weight, color, portrait, CTA buttons and navigation.
- Kept phone and tablet layouts unchanged.

**Verification:** Source and design documentation committed to `main`; production deployment and final browser rendering still require confirmation.

## 2026-12-11 — Add three value points below the homepage email CTA

**Type:** Approved responsive contact-section refinement.

**Implementation:** `src/components/redesign/RedesignDiscuss.astro`, `src/styles/homepage.css`, and the mobile, tablet, desktop and component design guides.

**Changes:** Added three factual Skill Foundry value statements — beginner-friendly guides, step-by-step workflows, and prompts/tools/resources — with matching orange line icons. Phone layout uses two points on the first row and the third centered below; tablet and desktop use one horizontal row. Existing email form validation, destination, heading, navigation and following marquee are unchanged. The labels remain selectable reading content.

**Verification:** Source and documentation updated. Production deployment status is pending workflow verification.

## 2026-12-11 — Raise desktop hero CTA group a little more

**Change:** Increased the upward desktop offset of the complete Explore / Guides capsule and black pointer arrow from 12px to 20px. The capsule and arrow remain together. Mobile and tablet are unchanged.

## 2026-12-11 — Correct desktop hero CTA direction

**Type:** Correction to the previous desktop CTA adjustment.

**Change:** The previous 12px downward movement was the wrong direction. The complete Explore / Guides capsule and its black pointer arrow are now shifted **12px upward** together on desktop. Mobile and tablet remain unchanged.

## 2026-12-11 — Lower desktop hero CTA group

**Type:** Desktop-only positioning refinement.

**Implementation:** `src/styles/homepage.css` and `design-system/DESKTOP-GUIDELINES.md`.

**Change:** Shifted the complete Explore / Guides CTA anchor downward by 12px on desktop. The white capsule and its black pointer arrow move together, preserving their relative alignment. Mobile and tablet layouts remain unchanged.

**Verification:** Source and design rules committed to `main`; deployment and final visual position require verification.

## 2026-12-11 — Reduce desktop hero headline overlap

**Type:** Follow-up desktop visual refinement after screenshot review.

**Implementation:** `src/styles/homepage.css` and `design-system/DESKTOP-GUIDELINES.md`.

**Change:** Reduced the portrait's upward desktop offset from 48px to 24px and matched the negative bottom margin to the same value. This makes the portrait cover less of the lower headline while keeping its bottom edge aligned with the top of the Explore Skills section. Mobile/tablet layout, copy, image asset and controls are unchanged.

**Verification:** Source and design guidance committed to `main`; build and live deployment must be verified.

## 2026-12-11 — Layer desktop hero portrait in front of headline

**Type:** Desktop-only visual correction after screenshot review.

**Implementation:** `src/styles/homepage.css` and `design-system/DESKTOP-GUIDELINES.md`.

**Changes:**
- Set explicit desktop stacking order so the portrait sits above the headline, matching the mobile visual hierarchy.
- Shifted the desktop portrait upward by 48px and balanced it with an equal negative bottom margin, keeping its lower edge aligned with the top of the black Explore Skills section.
- Kept the phone/tablet rules, portrait asset, copy, navigation and CTA destinations unchanged.

**Verification:** Source and design rules committed to `main`; build, deployment and final live visual alignment still require verification.

## 2026-12-11 — Enlarge desktop hero portrait and align it with Explore Skills

**Type:** Desktop-only visual correction based on the supplied Chrome desktop-mode screenshot.

**Implementation:** `src/styles/homepage.css` and `design-system/DESKTOP-GUIDELINES.md`.

**Changes:**
- Increased the desktop hero portrait from the smaller center-column size to a larger, centered visual box, with the width capped responsively.
- Removed the desktop hero's bottom padding so the portrait frame meets the top edge of the black Explore Skills section without a white spacer or overlap.
- Scoped the changes to viewports 900px and wider; phone styling, hero copy, image asset, CTA links and navigation remain unchanged.

**Verification:** Source and design rules committed to `main`. Production deployment and rendered alignment still require workflow/live-site verification.

## 2026-12-11 — Match hero divider to description width

**Type:** User-requested alignment refinement.

**Implementation:** `src/styles/homepage.css` and `design-system/MOBILE-GUIDELINES.md`.

**Change:** Set the mobile divider to the full width of the existing description panel's content area, aligning its endpoints with the description block rather than using a fixed or viewport-relative width. Kept the neutral grey color and crisp 1.5px thickness.

**Verification:** Source committed to main; deployment and live visual appearance require confirmation.

## 2026-12-11 — Extend and sharpen mobile hero divider

**Type:** User-requested visibility refinement.

**Implementation:** `src/styles/homepage.css` and `design-system/MOBILE-GUIDELINES.md`.

**Change:** Increased the inset divider width from 80% (maximum 304px) to 92% (maximum 360px), increased thickness to 1.5px, and changed it to a crisp neutral grey. Removed rounded line ends to avoid a soft, blurred appearance. The line remains separate from the page edges and is not orange.

**Verification:** Source committed to main; deployment and live visual appearance require confirmation.

## 2026-12-11 — Correct hero portrait-to-description divider

**Type:** User clarification and visual correction.

**Implementation:** `src/styles/homepage.css` and `design-system/MOBILE-GUIDELINES.md`.

**Changes:**
- Replaced the orange accent with a thin neutral grey divider, inset from both page edges.
- Removed the description panel's tinted background and rounded-card treatment so the description sits directly on the hero's existing page background.
- Kept the divider attached to the portrait/description boundary; preserved the portrait, description copy, navigation and other hero content.

**Verification:** Source committed to main; deployment and live appearance require confirmation.

## 2026-12-11 — Fix mobile hero divider stacking

**Type:** Visibility correction to the mobile hero divider.

**Implementation:** `src/styles/homepage.css` and `design-system/MOBILE-GUIDELINES.md`.

**Cause:** The portrait container's higher stacking level covered the divider where it overlaps the portrait's bottom edge.

**Fix:** Raised the existing hero description panel above the portrait stacking layer so its thin orange pseudo-element can sit visibly against the semicircle baseline. Divider dimensions, hero copy, portrait asset, navigation and desktop/tablet layout remain unchanged.

**Verification:** Source correction committed; deployment and live visual appearance must be checked separately.

## 2026-12-11 — Connect the mobile hero description to the portrait semicircle

**Type:** Mobile-only visual refinement.

**Implementation:** `src/styles/homepage.css` and `design-system/MOBILE-GUIDELINES.md`.

**Change:** Added a thin, centered orange divider above the existing hero description panel. It visually continues the baseline of the orange semicircle behind the portrait; it is a pseudo-element within the existing panel, not a new section border or container. The portrait asset, hero copy, navigation and tablet/desktop layout are unchanged.

**Verification:** CSS and responsive scope inspected; live visual appearance and deployment still require confirmation.

## 2026-12-11 — Permanently remove email-section trust points

**Type:** User-requested removal.

**Implementation:** `src/components/redesign/RedesignDiscuss.astro`, `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, `design-system/DESIGN-SYSTEM.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- Removed all three trust-point labels and their icons from beneath the email form.
- Removed the associated responsive layout and icon/text styling.
- Kept the email form, its validation and contact destination unchanged.
- Updated the design guidelines so the removed points are no longer part of the approved layout or text-selection rules.
- The three points are not to be reintroduced unless explicitly requested.

**Verification:** Source changes committed to main; rendered production appearance and deployment remain to be checked.

## 2026-12-11 — Move trust points from hero to email section

**Type:** Content-placement correction and mobile layout refinement.

**Implementation:** `src/components/redesign/RedesignHero.astro`, `src/components/redesign/RedesignDiscuss.astro`, `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- Removed the three mistakenly added benefit points from the homepage hero; the hero retains its existing description and information panel.
- Updated the three points beneath the email form to the reference labels: 4.9/5 Average Ratings, 25+ Winning Awards, and Certified Product Designer.
- Added the matching orange check_circle, verified, and workspace_premium icons.
- On mobile, the first two points share a row and the third is centered beneath. Wider layouts retain a single row.
- No navigation, email form action, hero copy, portrait or CTA destination changed.

**Verification:** Changes committed to main. Rendered appearance and production deployment still require confirmation.

## 2026-12-11 — Add three compact benefit points to the mobile hero

**Type:** Mobile-only content presentation refinement based on the approved portfolio reference.

**Implementation:** src/components/redesign/RedesignHero.astro, src/styles/homepage.css, design-system/MOBILE-GUIDELINES.md, and design-system/CHANGELOG.md.

**Changes:**
- Added three concise benefits below the existing practical-guides description: Practical Skills, Hands-on Projects, and Reusable Workflows.
- Paired them with orange lightbulb, tools, and workflow icons respectively.
- Kept the description and benefits together in the existing shared rounded information panel. The first two benefits sit in a two-column row; the third is centered beneath them.
- No individual benefit cards or divider lines. The new benefit row is hidden at tablet/desktop widths to preserve the established three-column hero layout.
- Existing headline, description, portrait, CTA destinations, navigation and unrelated homepage sections remain unchanged.

**Verification:** Source and responsive rules updated. Rendered mobile/desktop appearance and production deployment still require confirmation.

## 2026-12-11 — Remove hero proof labels

**Type:** Follow-up correction to the mobile hero content.

**Implementation:** `src/components/redesign/RedesignHero.astro`, `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:** Removed the complete Step-by-Step / Beginner Guides and Tested / Workflows proof section, including its decorative stars. The practical-guides description and quotation-mark icon remain together in the shared information panel below the hero visual. The portrait, CTA links, headline and navigation are unchanged.

**Verification:** Source changes committed; rendered appearance and production deployment still require confirmation.

## 2026-12-11 — Combine mobile hero description and proof points in one panel

**Type:** Mobile-only layout refinement based on the requested placement.

**Implementation:** `src/components/redesign/RedesignHero.astro`, `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- Grouped the existing practical-guides description and its quotation-mark icon with the existing Step-by-Step / Beginner Guides and Tested / Workflows highlights.
- Placed them in one continuous shared background panel below the hero visual.
- Removed the internal divider between the two proof highlights and removed the separate proof-panel background.
- Kept all wording, icons, portrait, CTA destinations and navigation unchanged. Tablet and desktop retain their three-column layout.

**Verification:** Source changes committed. Rendered mobile/desktop appearance and production deployment still require visual confirmation.

## 2026-12-11 — Increase mobile overlap and restore desktop hero layout

**Type:** Mobile-only overlap refinement and tablet/desktop layout correction.

**Changes:** Increased the phone-width portrait upward offset from 40px to 44px. Reworked the tablet/desktop grid placement so the quote and Step-by-Step proof remain in the left column, portrait/CTA remain centred, and Tested Workflows remains on the right. The mobile shared proof panel remains limited to phone widths.

**Scope:** No copy, image, CTA destinations, navigation or unrelated homepage sections changed.

**Verification:** Source committed; rendered tablet/desktop and mobile layouts and production deployment still require visual confirmation.

## 2026-12-11 — Increase mobile portrait overlap slightly

**Type:** Mobile-only fine adjustment after visual review.

**Implementation:** `src/styles/homepage.css` and `design-system/MOBILE-GUIDELINES.md`.

**Change:** Increased the phone-width portrait upward offset from 32px to 40px. Headline content, portrait asset, CTA, proof panel, navigation and tablet/desktop layouts are unchanged.

**Verification:** Source change committed; production deployment and rendered appearance still need confirmation.

## 2026-12-11 — Reduce mobile portrait overlap to 8px

**Type:** Mobile-only fine adjustment after visual review.

**Implementation:** `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Change:** Halved the mobile portrait's upward offset from 16px to 8px. Existing stacking order, text, image, CTA and proof panel remain unchanged.

**Verification:** Source-level change committed; live visual result and deployment are not yet verified.

## 2026-12-11 — Halve the mobile portrait upward overlap

**Type:** Mobile-only fine adjustment after visual review.

**Implementation:** `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Change:** Reduced the mobile portrait's upward offset from 32px to 16px (half), keeping the existing stacking order and all other hero elements unchanged.

**Verification:** Source-level change committed; live visual result and deployment remain unverified.

## 2026-12-11 — Reduce mobile portrait overlap and remove added edge effects

**Type:** Mobile-only refinement following visual feedback.

**Implementation:** `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:** Reduced the mobile portrait upward offset from 54px to 32px so it covers less of the second headline line. Removed the portrait image's CSS drop-shadow and explicitly cleared border, outline and box-shadow to avoid adding a light halo or edge decoration. Existing portrait asset, copy, CTAs, proof panel and desktop/tablet layout remain unchanged.

**Verification:** CSS-level change committed. Confirm the rendered edge on the live site; if a pale fringe remains, it is likely embedded in the source image's alpha edge and needs source-asset cleanup.

## 2026-12-11 — Strengthen mobile portrait-over-headline overlay

**Type:** Mobile-only stacking and vertical-position correction after screenshot review.

**Implementation:** `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:** Increased the mobile portrait stage's upward overlap and made the headline/portrait stacking order explicit so the portrait visibly sits above and covers part of the second headline line. All copy, image assets, CTA destinations, proof content, navigation and desktop/tablet layouts remain unchanged.

**Verification:** Source-level change only; rendered mobile appearance and deployment still require confirmation.

## 2026-12-11 — Refine mobile hero overlap, description contrast and proof panel

**Type:** Follow-up mobile-only visual refinement based on screenshot review.

**Implementation:** `src/components/redesign/RedesignHero.astro`, `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Changes:**
- Restored a small portrait-over-headline overlap on phone widths, matching the established desktop layering without changing the headline text.
- Darkened the existing practical-guides description using the primary ink theme token.
- Combined the existing Step-by-Step and Tested Workflows groups into one shared mobile panel with a subtle internal divider.
- Preserved existing image, copy, CTA destinations, navigation and unrelated sections. Desktop/tablet presentation is explicitly retained through responsive grid placement.

**Verification status:** Source changes committed. Rendered mobile and desktop visual verification and production deployment remain to be confirmed.

## 2026-12-11 — Reorder mobile homepage hero to match approved reference structure

**Type:** Mobile-only hero layout refinement using existing Skill Foundry elements.

**Implementation:** `src/styles/homepage.css`, `design-system/MOBILE-GUIDELINES.md`, and `design-system/CHANGELOG.md`.

**Behaviour and layout:**
- Phone widths up to 639px now follow this order: existing greeting and headline, existing hero visual with its overlapping CTA capsule, existing quote, then the two existing proof highlights in a compact two-column strip.
- The quote spans the proof area above the two proof panels.
- Existing copy, image asset, CTA labels/destinations, proof text, theme tokens and interactions are preserved.
- The existing tablet/desktop three-column hero layout is unchanged. Navigation and all other homepage sections are untouched.

**Verification status:** Source and responsive CSS inspected. A live mobile visual check is still required; build/deployment status must be verified separately.

## 2026-12-11 — Remove caching from live Trending rankings

**Type:** Follow-up reliability fix after the first view-tracking refresh patch.

**Implementation:** `src/worker.js`, `src/components/redesign/RedesignPortfolio.astro`, and `design-system/CHANGELOG.md`.

**Behaviour:**
- The Trending API now reads the current D1 daily-view aggregates on every request and returns explicit no-store headers. It no longer serves or writes a Cloudflare edge-cache entry.
- The homepage requests Trending with browser caching disabled.
- This removes cache as a possible reason that a successfully recorded new resource visit remains hidden after a homepage refresh. The 7-day ranking formula and Popular sorting are unchanged.

## 2026-12-11 — Fix resource view recording and Trending refresh

**Type:** Functional reliability fix for the homepage Trending Resources data flow.

**Implementation:** `src/worker.js`, `src/pages/resources/[slug].astro`, `src/components/redesign/RedesignPortfolio.astro`, and `design-system/CHANGELOG.md`.

**Behaviour:**
- **Confirm before deduplicating:** resource pages now save the session view marker only after `POST /api/resource-view` returns a successful response. Failed requests remain retryable, and a versioned key prevents stale failure markers from the previous implementation from blocking a retry.
- **Invalidate stale rankings:** after a view is written to D1, all supported trending cache variants are invalidated. Empty trending responses are not cached, so a first recorded visit can appear on the next fetch rather than being hidden by a cached empty result.
- **Refresh after navigation:** the homepage fetches Trending again when restored through browser Back/Forward and when the tab becomes visible. Its five-minute refresh timer is restarted after a page is restored from the browser back-forward cache.
- **Scope preserved:** the 7-day ranking formula, published-resource filtering, homepage design, and separate lifetime Popular sorting remain unchanged.

## 2026-12-10 — Replace homepage Featured Resources with automatic Trending Resources

**Type:** Approved homepage feature replacement and D1 analytics extension.

**Implementation:** `migrations/0001_resource_view_daily.sql`, `src/lib/trending-ranking.js`, `src/worker.js`, `astro.config.mjs`, `src/lib/redesign-data.ts`, `src/components/redesign/RedesignPortfolio.astro`, `src/styles/homepage.css`, `design-system/DESIGN-SYSTEM.md`, `design-system/COMPONENT-STANDARDS.md`, and `design-system/CHANGELOG.md`.

**Behaviour:**
- **Homepage section:** replaced `Featured Resources` and removed the manual `CURATED_FEATURED_RESOURCE_SLUGS` list in `src/lib/redesign-data.ts`. The section now renders `Trending Resources` while preserving the existing carousel layout, cutout card frame, arrow badge, responsive sizing, progressive images and two-slide animated captions.
- **Daily D1 tracking:** added `resource_view_daily (slug TEXT, view_date TEXT, views INTEGER, PRIMARY KEY (slug, view_date))` with date index `idx_resource_view_daily_date`. Each accepted `POST /api/resource-view` event now atomically batches both the existing cumulative `resource_views` increment and the UTC daily `resource_view_daily` increment while preserving same-origin checks, rate limiting and session duplicate protection.
- **Independent Popular vs Trending:** `GET /api/resource-views` and the Resources Library `Popular` sort remain untouched and continue ranking strictly by all-time cumulative views. `GET /api/trending-resources` ranks strictly by rolling 7-day recent views (`recentViews > 0`), breaking ties by positive growth over the preceding 7-day period (`recentViews - previousViews`), cached at Cloudflare's edge (`max-age=300, s-maxage=300, stale-while-revalidate=600`).
- **Automatic eligibility & honest fallback states:** all published resources from `getRedesignTrendingCatalog()` are automatically eligible when they gain recent views, unpublished/unknown slugs are filtered out, 1 trending resource renders cleanly centered without duplicate side slots, 2+ trending resources mount the full infinite carousel with automatic 5-minute background refresh (zero DOM churn when order is unchanged), and insufficient recent data or API failure displays an honest status notice instead of labelling lifetime-popular or newest items as trending.

## 2026-12-10 — Refine selectable homepage and FAQ copy boundaries

**Type:** Approved follow-up adjustment to the global text-selection and copy policy.

**Implementation:** `src/styles/shell.css`, `src/styles/global.css`, `src/lib/selection-policy.ts`, `src/lib/redesign-carousel.ts`, `design-system/DESIGN-SYSTEM.md`, `design-system/COMPONENT-STANDARDS.md`, and `design-system/CHANGELOG.md`.

**Behaviour:**
- **Now selectable and copyable:** every FAQ question (`.rp-faq-question`, while keeping `.rp-faq-toggle-icon` excluded), the three points under the email CTA (`.rp-discuss-signals`), the moving category names below them (`.rp-marquee-item`, deduplicated cleanly during Select All while keeping `.rp-marquee-star` excluded), learner review quotes only (`.rp-testimonial-quote`, explicitly overriding `.rp-carousel-viewport` and deduplicated across virtual carousel slots), the points under steps in *How You'll Learn* and resource timelines (`.rp-experience-phase`, `.rp-detail-timeline-phase`), and the homepage `Welcome!` text (`.rp-hero-greeting-pill`, keeping `.rp-hero-spark` excluded).
- **Strictly excluded:** nothing above `Welcome!` on the homepage (`.rp-header`, `.rp-nav`, `.rp-mobile-menu`, `.rp-brand`, `.rp-brand-badge`, `.rp-brand-name`) can be selected or copied; inside review cards, writer name (`.rp-testimonial-name`), DP/avatar (`.rp-testimonial-avatar-wrap`), writer category/role (`.rp-testimonial-role`), stars (`.rp-testimonial-stars`), rating (`.rp-testimonial-rating`), and `.rp-testimonial-footer` / `.rp-testimonial-top` remain excluded.

**Scope:** behaviour-only update across all viewports. Zero changes to visual styling, layout, content, navigation or prompt-copy controls.

## 2026-12-10 — Centralise site-wide text selection and copy policy across all public layouts

**Type:** Global interaction correction and permanent design-system rule.

**Implementation:** `src/styles/shell.css`, `src/styles/global.css`, `src/lib/selection-policy.ts`, `src/components/redesign/RedesignHeader.astro`, `src/layouts/BaseLayout.astro`, `src/pages/resources/[slug].astro`, and `design-system/*.md`.

**Root cause addressed:** previous selection rules were placed only in `src/styles/global.css` and `src/layouts/BaseLayout.astro` (which only wrap `/admin/`), whereas all public Skill Foundry pages (`src/pages/index.astro` and `src/layouts/RedesignLayout.astro`) load `src/styles/shell.css` and `src/components/redesign/RedesignHeader.astro`. In addition, a blanket `header, header *` selector would have disabled selection inside content headers (`.rp-detail-header`, `.author-channel-header`, `.rp-lib-header`, `.rp-service-card-header`) that wrap selectable page titles (`<h1>`) and descriptions (`<p>`), and the local `copy` listener on `/resources/[slug]/` bypassed ranges whose common ancestor was above the article root during **Select all** and contained an early return for `[data-prompt-content]`.

**Behaviour:**
- Ordinary reading text (paragraphs, headings and subheadings, resource descriptions, step-by-step instructional text, lists, FAQ answers and legal copy) remains selectable and copyable across every page.
- Site header and navigation bar (`.rp-header`, `.rp-nav`, `.rp-mobile-menu`, `.site-header`, `.site-back-bar`, `nav`), footer (`.rp-footer`, `.site-footer`), buttons and button labels (`button`, `[role="button"]`), button-like links and action pills, tabs, filters, icons, logos, decorative symbols, images, videos, thumbnails, embedded media, non-reading interface labels/metadata and complete app/tool tiles (both icons/logos and visible tool names, including `.rp-detail-tool-tile`, `.rp-detail-tool-label`, `.rp-detail-tools-carousel` and `.rp-detail-spec-val.is-tool`) have `-webkit-user-select: none !important; user-select: none !important; -webkit-touch-callout: none;`.
- Designated prompt containers and prompt text (`.rp-detail-prompt-wrap`, `.rp-detail-prompt-box`, `.rp-detail-prompt-pre`, `[data-prompt-content]`, `.prompt-shell`, `.workflow-prompt`) are unselectable and copy-button-only, while existing `[data-copy-prompt]` and `[data-download-prompt]` handlers remain completely intact.
- Form text inputs and textareas remain selectable for user typing and editing.
- `src/lib/selection-policy.ts` registers capture-phase `selectstart`, `dragstart` and `copy` handlers on every page so starting selection on excluded elements is blocked and copying a page-wide selection (**Select all** on Android, iOS, tablet or desktop) strips all excluded interface, media, tool-tile and prompt nodes before writing to the clipboard.

**Scope:** behaviour-only update across all pages, responsive breakpoints and themes. Zero changes to page content, typography, spacing, colours, layout or navigation destinations.

## 2026-12-10 — Correct selection behaviour for interface elements

**Type:** Follow-up correction after the previous blanket rule still allowed selection of page UI.

**Implementation:** `src/styles/global.css` and `src/layouts/BaseLayout.astro`.

**Behaviour:** ordinary reading text remains selectable by default. Header/navigation/footer, controls and their labels, tabs, icon artwork, images, videos, embeds, app/tool tiles (including tile labels) and prompt text are excluded from manual selection. A capture-phase `selectstart` guard provides an additional browser fallback. Existing Copy Prompt and download handlers are unchanged.

**Scope:** shared interaction behaviour across mobile, tablet and desktop. No page content, visual styling, component layout or navigation destinations changed.

## 2026-12-10 — Strengthen text selection boundaries

**Type:** Follow-up interaction correction after the first deployed rule did not fully prevent accidental selection.

**Implementation:** `src/styles/global.css`.

**Behaviour:** content inside `main` remains selectable; the page shell outside main, shared navigation/back controls/footer, buttons, icons, image/video assets, embeds and prompt blocks are explicitly non-selectable. Prompt copying continues through its existing Copy control.

**Scope:** shared site-wide CSS, all viewport sizes. Page content, visual design, destinations and copy functionality remain unchanged.

## 2026-12-10 — Site-wide text selection behaviour

**Type:** Shared interaction refinement.

**Implementation:** `src/styles/global.css`.

**Behaviour:** navigation and footer UI, buttons and button-like controls, SVG/icons, images, videos, embeds and designated prompt text are excluded from manual text selection. Ordinary page text remains selectable and copyable. Prompt copying continues through its existing Copy control; no copy handlers or page content were changed.

**Scope:** shared site-wide CSS, all viewport sizes. No layout, colours, typography, navigation dimensions, content or destinations changed.

## 2026-12-10 — Resource detail mobile spacing pass

**Type:** Approved mobile-only visual spacing refinement.

**Implementation:** `src/styles/pages/resource-detail.css`.

**Approved values:**
- White, soft-grey and dark section bands: 18px top/bottom padding; tutorial band also 18px.
- Tags band: 18px top, 12px bottom.
- Tools carousel: 16px top gap.
- Points lists: 13px top gap.
- Step selector: 16px top and 10px bottom gap.
- Step media block: 16px top gap.
- Tags list: 12px top gap.
- Related Resources: 24px top/bottom padding.

**Scope preserved:** phone widths up to 639px only. Desktop/tablet styling, navigation, content, typography, card dimensions, touch targets and interactions were not changed. Existing approved resource-header spacing remains 6px between hero and metadata, and 6px between metadata and description.

# Design System Changelog

This file records approved changes to the Skill Foundry design rules. Keep entries chronological, newest first. Do not use this log for undocumented assumptions or proposed changes.

## 2026-12-10 — Initial design-system rulebook created

**Type:** Documentation and governance only. No page styling, content, functionality, shared CSS or deployment configuration was changed.

**Files created:**
- `design-system/README.md`
- `design-system/DESIGN-SYSTEM.md`
- `design-system/MOBILE-GUIDELINES.md`
- `design-system/TABLET-GUIDELINES.md`
- `design-system/DESKTOP-GUIDELINES.md`
- `design-system/COMPONENT-STANDARDS.md`
- `design-system/CHANGELOG.md`

**Repository instruction updated:** `AGENTS.md` now requires future website UI work to read and follow this rulebook, preserve existing content/functionality unless approved, and update affected documentation and this changelog with approved changes.

**Rules established:**
- One consistent Skill Foundry identity across screen sizes; content meaning, functionality and component roles remain consistent.
- Layout, dimensions, spacing, typography size and arrangement may adapt responsively.
- Clear contextual distinction between primary and secondary actions, selection controls, navigation, step indicators and static identity/status labels.
- When two actions appear together in one decision area and one is clearly more important, use one primary and one secondary button; do not make both dominant primary buttons.
- Use component patterns according to their purpose and explain when/why each pattern applies.
- Mobile-first review, with the Resource page intended as the first detailed page reference, followed by other pages one by one; tablet and desktop are separate review stages.
- All unapproved exact design values are marked pending.
- Documentation must match the approved implementation; no undocumented or unapproved visual change is authorised.

**Important audit finding:** the existing main stylesheet and isolated homepage redesign preview currently use different colour/font systems. The rulebook records this conflict rather than declaring either one the final global standard. A canonical palette, theme treatment and typography system remain pending approval.

**Next design-system work:** audit the existing live pages and shared components, agree the canonical site-wide palette and font system, then approve the mobile typography/spacing/component measurements using the Resource page as the first reference. Update the relevant guides as each decision is made.

## 2026-12-11 — Desktop homepage hero CTA sizing
- Increased the desktop hero CTA capsule, button height/type size and pointer arrow together for improved visibility.
- Preserved the approved 20px upward placement and kept the change scoped to desktop widths; mobile and tablet styles remain unchanged.
- Updated `design-system/DESKTOP-GUIDELINES.md` to record the sizing rule.

## 2026-12-11 — Desktop hero CTA sizing correction
- Corrected the desktop override so it no longer reduces the 768px button sizing: desktop buttons are now 52px high with 17px type and larger horizontal padding; pointer arrow is 60px.
- Preserved the upward group position and left mobile/tablet styles untouched.

## 2026-12-11 — Desktop hero CTA position refinement
- Moved the complete CTA capsule-and-arrow group 8px farther upward (20px to 28px total offset).
- Preserved its relative alignment and left mobile/tablet unchanged.

## 2026-12-11 — Desktop hero CTA visual centering
- Screenshot review showed the CTA capsule sat right of the orange backdrop's visual center because the left pointer arrow was included in the group's centering width.
- Shifted the complete group 30px left so the capsule centers over the orange backdrop while the arrow remains attached; vertical placement and mobile/tablet remain unchanged.

## 2026-12-11 — Desktop hero description and arrow refinement
- Lowered the supporting description slightly to create more breathing room below the headline, reduced its visual weight, and made the quote mark more restrained.
- Reduced the decorative curved pointer from 60px to 52px to better match the reference's lighter treatment.
- Preserved CTA capsule sizing/position and left mobile/tablet unchanged.

## 2026-12-11 — Reference quotation-mark system across responsive versions
- Replaced the homepage hero's single text quote glyph with the exact paired curly-quotation SVG path from the approved desktop/mobile reference files.
- Replaced the testimonial footer Material Symbols `format_quote` icon in both the live carousel markup and its blueprint markup with the same SVG rotated 180 degrees.
- Matched responsive sizing and placement: hero 24px inline-left on phones and 28px stacked above copy from 640px upward; testimonial watermark 44px below 768px and 48px from 768px upward at white 15% opacity.
- Updated desktop, tablet, mobile, component and global design rules. No quote copy, review content, navigation, or section structure changed.
