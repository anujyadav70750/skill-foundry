# Resource Detail Page — Revised Homepage-Matched Redesign Plan

## Overview
Rebuild the Resource Detail page (`/resources/[slug]/`) so it matches the Homepage's exact visual grammar, rhythm, color restraint, and scroll stability—while keeping **100% of your existing sections, copy, and order** intact and restoring every video, link, and metadata field from your markdown files.

---

## 1. Fix Scroll / Reload Glitches & Legacy CSS Conflicts
- **Stop injecting legacy detail stylesheets on redesigned routes**: Update `injectFooterStyles()` in `astro.config.mjs` so redesigned pages (`html.sf-redesign-root`) are no longer polluted by the 6 legacy resource-detail override CSS files (`resource-step-nav-overrides.css`, `resource-instagram-overrides.css`, `resource-step-card-final-overrides.css`, `resource-tool-used-refinement.css`, `resource-aspect-ratio-correction.css`, `resource-desktop-layout.css`, `tools-workflow-overrides.css`) that were fighting the layout and forcing `!important` heights/overflows.
- **Prevent mobile overscroll pull-to-refresh & scroll jumps**:
  - Add `overscroll-behavior-y: none` on `html.sf-redesign-root` and `body.sf-redesign-preview` in `src/styles/redesign-preview.css` so scrolling up or down near bounds never triggers an accidental browser reload.
  - Remove the legacy `.resource-instagram-embed-shell` hook class, reserve a stable `min-height` container around Instagram embeds before load, and throttle/guard Instagram iframe height messages so scrolling past embeds never causes sudden page jumps or re-loading flashes.
  - Keep horizontal scroll rails (`STEP 01..N` nav on mobile) isolated with `overscroll-behavior-x: contain` and `touch-action: pan-x pan-y` so vertical page scrolling is always smooth.

---

## 2. Eliminate Divider Lines & Use Homepage Alternating Rounded Bands
- **Zero horizontal section divider lines and zero row-to-row list lines**: Remove every `border-top` / `border-bottom` divider currently separating sections and list items.
- **Homepage Band Rhythm & Spacing** (`max-width: 1152px` outer bands with `border-radius: 22px` mobile / `32px` desktop and generous `40px`–`72px` vertical rhythm, keeping readable `780px` inner prose width):
  1. **Hero & Overview** (Title → Hero Image → Author & Date Metadata → Description) + **What’s Included** — **White Canvas (`#FFFFFF`)**
  2. **Tools Used** — **Soft-Grey Rounded Band (`#F2F4F7`)** with elevated white rounded-square tool cards, each containing a crisp full-bleed `56×56` (`14px` curved-corner) app icon + clean tool name below
  3. **Preparation** — **White Canvas (`#FFFFFF`)**
  4. **Create It Step by Step** — **Soft-Grey Rounded Band (`#F2F4F7`)** housing the step switcher and elevated white step workspace card, with the **Prompt Box** rendered in **Dark Charcoal (`#171717`)** inside
  5. **Tips for Better Results** — **White Canvas (`#FFFFFF`)**
  6. **Watch the Tutorial** — **Dark Charcoal Rounded Band (`#171717`)** matching Homepage dark showcase bands (crisp white headline + subtle muted lead text + framed Instagram Reel embed + primary `"Watch on Instagram"` pill CTA button)
  7. **Tags** & **Related Resources** — **White Canvas (`#FFFFFF`)**

---

## 3. Strict Separation: Switches vs. Action Buttons
- **Switches (State Toggles — NOT CTA Buttons)**:
  - **`STEP 01`, `STEP 02`, ... Step Switcher**: Quiet **rounded-rectangle tabs** (`border-radius: 10px`, sliding 4-at-a-time window on mobile, centered row on desktop). Inactive = `#FFFFFF` with subtle `#E4E7EC` border and `#3F4756` text; Active = solid dark **charcoal `#171717`** with `#FFFFFF` text. Zero orange glow, zero pill shape.
  - **`Guide | Details` Switch**: True two-position **segmented switch** inside a continuous `#F2F4F7` track (`border-radius: 10px`, `4px` inner padding). Active side fills cleanly with solid **charcoal `#171717`** and white text; inactive side is quiet transparent muted ink. Clearly reads as a panel switch, never as a CTA button.
- **Action Buttons (Real CTAs)**:
  - Primary actions (`Copy`, `See All`, `Watch on Instagram`) use the Homepage's crisp pill capsule CTA style (`#FD5623` brand orange with white text & `north_east` or action icon, `#AC2D00` hover).
  - Secondary actions (`PDF`, `Download Video`) use quiet charcoal/ghost pill buttons.

---

## 4. Strict Color Restraint (~90% Neutral / ~10% Brand Orange)
- Remove `#FD5623` orange from **all** step numbers (`01`, `02`, `03`), **all** `Details` spec icons, **all** active step tabs, and **all** metadata/list markers.
- Use **charcoal `#171717`** and **muted slate `#475467`** for structural numbers, icons, switches, and borders.
- Reserve **`#FD5623` brand orange** strictly for focal emphasis: key highlighted words in landmark section titles (e.g., `Step by Step`, `Tutorial`, `Resources`), primary pill CTA buttons, and card arrow hover states.

---

## 5. Clear Distinction: Descriptions vs. Points vs. Sequential Steps
- **Descriptions** (Hero description, section lead sentences, step purpose): Clean unadorned `Montserrat` / `Urbanist` prose (`#475467` / `#262626`), generous line height, zero bullets or boxes.
- **Points** (*What’s Included*, *Preparation*, *Tips for Better Results*): Clean unboxed scannable lists with quiet neutral **charcoal dot/dash markers** (`6px` charcoal dot in `#171717`/`#475467`) and comfortable vertical spacing — zero orange ticks, zero row divider lines, zero step numbers on unordered points.
- **Sequential Steps** (*How to Use* inside each step's `Guide` panel): Modeled directly on Homepage's `RedesignLearnTimeline.astro` — a **vertical dotted connector rail** with compact **charcoal circular nodes** (`01`, `02`, `03`...) inside subtle dashed rings so ordered instructions look unmistakably like sequential steps.

---

## 6. Related Resources — Exact Homepage Cutout Cards (1:1 Match)
- Replace `.rp-lib-card` in *Related Resources* with the exact Homepage `RedesignBlog.astro` card anatomy inside a responsive grid (`1` column mobile → `2` columns tablet → `3` columns desktop):
  - `16:9` `.rp-blog-media-frame` with the signature **radial corner cutout mask** (`.rp-blog-card-cutout`)
  - Bottom-right circular **`.rp-blog-arrow-btn`** (`#171717` charcoal circle with white `north_east` arrow, transitioning to `#FD5623` orange on hover) seated inside the cutout
  - `.rp-blog-category-pill`, `.rp-blog-card-title`, and `.rp-blog-meta` (author + date)
  - Section header matching Homepage `Latest Resources` (`Related Resources` + `View All` capsule button)

---

## 7. Restore Every Linked Video, Asset & Metadata Field
- **`src/content/config.ts`**: Add the currently-stripped frontmatter fields so Astro Zod preserves them:
  - `instagramReelUrl`, `instagramHandle`, `instagramAudio`, `finalTitle`, `finalDescription` on resources
  - `detailsNote` on `workflowStep`
- **`src/lib/resource.ts`**: Fix the escaped regex bug (`\\.` → `\.`) in `resourceDisplaySrcSet` so responsive image `srcset` generation works properly.
- **`src/pages/resources/[slug].astro`**:
  - Wire `Watch the Tutorial` CTA button to `data.originalVideoUrl || data.instagramReelUrl` so both resources render a working **"Watch on Instagram"** link button (plus subtle credit/audio info if present).
  - Add a visible **"Preview & Download Video"** action bar on local `<video>` steps (such as Step 1's `/lv_0_20261025125126.mp4` in the Car Transition resource) so users can both play inline and download directly in one click.
  - Render `step.handoff` / `step.next` guidance when present (e.g., Knight Step 04 → Step 05 handoff) and `step.detailsNote` cleanly in the `Details` panel.
  - Keep every existing image, video, Instagram embed, prompt Copy, PDF generator, lightbox modal, and visible-text copy handler fully working.

---

## Files to Modify (Resource Detail Scope Only)
1. `src/content/config.ts` — preserve `instagramReelUrl`, `instagramHandle`, `instagramAudio`, `finalTitle`, `finalDescription`, and `step.detailsNote`.
2. `src/lib/resource.ts` — fix `resourceDisplaySrcSet` regex.
3. `astro.config.mjs` — skip injecting legacy resource-detail override stylesheets into redesigned `html.sf-redesign-root` pages.
4. `src/pages/resources/[slug].astro` — rebuild markup with alternating bands, quiet switches, vertical dotted step timeline, exact Homepage cutout related cards, and restored video/Instagram links.
5. `src/styles/redesign-preview.css` — replace `.rp-detail-*` section styles with zero-divider Homepage-matched bands, switches, dotted timeline, charcoal tutorial band, responsive cutout card grid, and `overscroll-behavior-y: none` scroll stability.

*(No approved pages — Homepage, About, FAQ, Contact, Resources Library, Guides — will be modified. No GitHub push or Cloudflare deploy will run without your explicit approval.)*

---

## Verification Plan
- Run `compile_applet` and `lint_applet` together and verify zero errors.
- Run `node scripts/verify-site-output.mjs`.
- Restart and verify live HTTP `200` loading on port `3000` across both resource detail pages (`/resources/car-transition-video-ai/`, `/resources/cinematic-medieval-knight-video-google-flow/`), every linked video/image asset (`/lv_0_20261025125126.mp4`, hero images, step outputs, app logos), and core routes (`/`, `/resources/`, `/guides/`, `/about/`, `/faq/`, `/contact/`).
