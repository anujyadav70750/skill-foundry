# Tablet Design Guidelines

**Scope:** Intermediate touch-capable viewports, including portrait and landscape tablet use.

## 1. Tablet objective

Tablet layouts must bridge mobile and desktop without looking like a stretched phone page or a squeezed desktop page. They must retain the same Skill Foundry identity, content, meaning and functionality as every other version.

## 2. Layout decisions

- Select the layout based on the actual available content width, not device names alone.
- Use more than one column only when each column has enough room for readable text and usable controls.
- Do not force a desktop grid onto a narrow tablet viewport.
- Do not keep a single mobile column when the available width would support a clearer, balanced multi-column layout.
- Maintain consistent outer gutters, section alignment and spacing rhythm.
- Keep related headings, descriptions, cards and actions visually grouped.
- Preserve the intended reading order when columns rearrange.

**PENDING APPROVAL:** tablet breakpoint boundaries, content max-width, grid column counts, gutters and section spacing.

## 3. Portrait and landscape

- Check both portrait and landscape orientations where the layout changes materially.
- Re-evaluate card widths, media crops, navigation and section height after rotation.
- Do not assume landscape automatically means the full desktop layout should be used.
- Prevent large unused gaps in portrait and prevent overly wide text lines in landscape.
- Keep menus, popovers, filters and dialogs within the visible viewport.

## 4. Typography and controls

- Use the same approved font family and type roles as mobile and desktop.
- Scale typography smoothly for the available width; do not jump to desktop-sized headings too early.
- Keep body text readable and metadata subordinate.
- Preserve the same primary/secondary action hierarchy and selection-control appearance.
- Ensure touch controls remain easy to use even if the layout becomes more compact.

**PENDING APPROVAL:** tablet typography scale, line heights, control dimensions and minimum tap-target values.

## 5. Tablet verification

Test portrait and landscape at representative widths around every approved breakpoint. Confirm:

- No horizontal overflow or clipped content.
- No awkward one-card slivers or unbalanced grids.
- Buttons and tabs remain distinct and usable.
- Navigation remains discoverable.
- Reading order remains logical.
- Theme and component states remain consistent.
- The same content and functionality are available as on mobile and desktop.
- Global text-selection boundaries hold across portrait and landscape tablet layouts: ordinary reading content remains selectable, while header/navigation/footer, buttons, controls, tabs, filters, icons, media, metadata, complete app/tool tiles and prompt text remain excluded, and the Copy Prompt control works normally.

**PENDING APPROVAL:** exact tablet test widths and breakpoint matrix.

### Quotation marks
- Use the same approved paired curly-quote SVG path as phone and desktop. In the hero description the 28px dark symbol sits above the copy, not inline.
- Testimonial cards use the same mark rotated 180 degrees as a subtle footer watermark: 44px square below 768px; 48px from 768px upward; white at 15% opacity.


## Email CTA supporting points

- Show “Made for beginners”, “Tested workflows” and “Practical digital skills” in one evenly spaced horizontal row below the email form.
- Use the exact orange 16×16px checkmark SVG from the approved reference, with muted semibold labels (12px/17px from 640px to 767px; 13px/18px from 768px upward).
- Keep the group inset 16px from both sides of the email form at tablet widths (640–767px), within the same 640px maximum-width wrapper. Distribute all three points evenly in one horizontal row without wrapping.
- Preserve the email form, its validation and destination, heading, navigation and following marquee.


## Hero quote mark alignment

- Keep the quotation symbol directly above the first description line, with its visible left edge aligned to the first word.
- Use the same stacked quote-over-copy arrangement as desktop; do not position the icon beside the paragraph.
- Preserve tablet typography and icon dimensions.


## Hero CTA arrow removal

- Do not show the decorative black curved arrow pointing toward the hero CTA buttons.
- Keep the CTA capsule and both buttons unchanged.


## Tablet hero portrait-to-headline gap correction
- Preserve the approved tablet headline exactly: wording, line breaks, alignment and typography do not change.
- The portrait is positioned 12px lower than its previous tablet placement to reduce its overlap with the headline.
- This is a gap-only adjustment. Portrait size, CTA capsule, grid layout and all other tablet styling remain unchanged.


## Resource detail author/date byline

- At tablet widths (`640–767px` and intermediate landscape widths up to `1023px`), keep the shared resource header order: **title → author/date byline → hero image → description**, with the main `<h1>` title spanning the full content row naturally (`text-wrap: wrap`, `max-width: none`, `clamp(24px, 3.3vw, 31px)`, `1.24` line height, `-0.025em` tracking — avoiding an abrupt jump to desktop heading size at `768px`; balanced wrapping remains on section headings only).
- Use the unified unboxed two-line editorial block directly below the title (`14px` top gap, `20px` gap before the hero image, `18px` hero-to-description gap): `38px × 38px` circular avatar (`11px` column gap), `14px/20px` semibold author name with `15px` blue verified badge on line 1, and `12.5px/17px` medium muted plain date (no calendar icon, no pill border, no far-right stretching) `2px` below on line 2.


## Resource detail Tools Used section (tablet `640–1023px`)

- Render up to **4 unique tools** as a calm static grid (`.rp-detail-tools-grid`) with zero single-tool duplication and direct 1-tap links; activate the gliding carousel (`.rp-detail-tools-carousel`) only when a resource has **5+ tools**.
- **Small Tablet (`640–767px`):** `1` tool left-aligned (`156px`); `2` tools left-aligned (`repeat(2, 156px)`, `16px` gap — avoiding empty center voids); `3` tools balanced (`repeat(3, minmax(0, 196px))`, `16px` gap); `4` tools equal full-row static (`repeat(4, minmax(0, 1fr))`, `14px` gap); `64px` rounded icon wells and `13.5px/17px` bold labels.
- **Tablet (`768–1023px`):** `1` tool left-aligned (`184px`); `2` tools left-aligned (`repeat(2, 184px)`, `20px` gap); `3` tools balanced (`repeat(3, minmax(0, 216px))`, `20px` gap); `4` tools equal full-row static (`repeat(4, minmax(0, 1fr))`, `18px` gap); `68px` rounded icon wells and `14px/18px` bold labels.
- Use CSS-first visibility rules (`4` tools static at `>=640px`, `5` tools animated at `<=1023px`) paired with `matchMedia` carousel mounting and clean `destroy()` teardown on orientation or viewport changes.


## Resource detail Create It Step by Step & inline tool links (tablet `640–1023px`)

- Keep the `#workflow` band on the clean `#FFFFFF` canvas and center `.rp-detail-step-nav` horizontally as full-pill capsules (`#FFFFFF` inactive with `1px solid #D0D5DD` border, **Charcoal `#171717`** active, omitted completely when a resource has only 1 step and reserving Brand Orange strictly for action buttons).
- Present each step in a distinct **Soft-Grey (`#F2F4F7`)** studio card (`.rp-detail-step-card`, `1px solid #DCE2EA`, `28px 24px` at `640–767px`, `34px 38px` at `768–1023px`) with a centered header separated by a crisp `1px solid #D0D5DD` bottom divider, a matching `1px solid #D0D5DD` disclosure divider above a recessed `#E4E7EC` `Guide | Details` track with an elevated **Pure White (`#FFFFFF`)** active pill (`#171717` bold text, stacked in one shared `grid-area: 1 / 1` slot so card height stays stable on toggle), and `#FFFFFF` Details tiles.
- Enforce matching dark rounded-square (`10px` radius) icon-only media controls with zero duplicates: show **zero** extra buttons on native `<video controls>` or embedded video players (Google Drive, YouTube, Vimeo, TikTok, Instagram); show floating upper-right frosted dark rounded-square `Download` and outward corner-bracket `Expand` buttons (`40px` touch targets, zero text) strictly on Images and PDFs, and the exact same matching dark rounded-square style for both `Download` and inward corner-bracket `Collapse` inside the open Lightbox.
- Place the bold **`Prompt`** title outside directly above the **Dark Charcoal (`#171717`)** Prompt window (matching the footer `"Stay in Touch"` above-input pattern and harmonized with the bold **`How to Use`** Guide heading), keeping only the **three colored window dots (`#FF5F56`, `#FFBD2E`, `#27C93F`)** on the left of the `#22252A` top bar, the dark-elevated rounded-square `Download PDF` button (`36px–38px`) beside the text-only Brand-Orange pill `Copy` button on the right, and symmetric top/bottom `.rp-detail-prompt-body` padding (`14px`–`18px`) around the scrollable prompt text so lines never clip flush at the bottom edge.
- Automatically link mentioned resource tool names across reading prose, lists, step descriptions, guides, handoffs, details notes, and tips (`.rp-inline-tool-link`, matching `.rp-testimonials-inline-link`), skipping prompt code blocks, headings, and Tools Used tiles.


## Homepage carousels (tablet `640–1023px`)

- **Edge-to-Edge Tablet Bleed:** Keep carousel viewports full-bleed so peeking and sliding cards enter directly from the viewport/band edges rather than clipping behind side padding: `-24px` margin bleed (`var(--rp-gutter-lg)`) on `Explore Skills`, `Latest Resources`, and `What Learners Say` across `640–767px`, `-32px` margin bleed across `768–1023px`, and full-width `100%` carousel and sliding caption stage on `Trending Resources` (`padding-inline: 0` on `.rp-portfolio`, with `.rp-portfolio-container` keeping heading and status aligned inside `max-width: 1152px`).
- **Explore Skills & Latest Resources:** Preserve their original sliding rhythm (`54%` / `56%` centered cards with `12px` gap at `640–767px`, and `desktopVisibleCount: 3` with `28px` gap from `768px` upward, sized from `.rp-carousel-stage` via `desktopUseStageWidth: true`) while the `-24px` / `-32px` viewport bleed lets sliding cards glide cleanly to the tablet page/band edges. Shared `.rp-blog-viewport` styling keeps Author Channel carousels consistent.
- **Trending Resources:** Switch at `768px` to `desktopVisibleCount: 1`, `desktopCardRatio: 0.56`, `desktopMaxCardWidth: 609`, `desktopGap: 28` inside the full-bleed stage so peeking left/right resource cards glide cleanly from both tablet page edges.
- **Homepage Learner Reviews Carousel:** Across `640–1023px`, keep a balanced centered card with generous edge-to-edge side-card peeks (`tabletCardRatio: 0.56`, `tabletMaxCardWidth: 380px`, `20px` gap) instead of squeezing three narrow columns at `768px`. Upgrade card proportions smoothly at `640px` (`20px` radius, `20px` padding, `14px` top spacing, `17px` stars, `36px` avatar, `14px/19px` name, `11.5px/16px` role) before reaching full `768px` card tokens (`24px` radius/padding, `40px` avatar, `18px` stars, `48px` quote watermark) and `14px`/`22px–24px` vertical viewport clearance.


## Homepage Hero & Why Learn With Skill Foundry (tablet `640–1023px`)

- **Hero (`#home`):** At `640–767px`, preserve the symmetrical portrait-on-top stack (`display: contents` on `.rp-hero-left` through `767px`) with intermediate small-tablet scaling (`13px/17px` `Welcome!` pill, `row-gap: 14px`): centered portrait (`364px`, `-30px` top offset matching mobile's exact proportional clearance right under the headline baseline with zero letter overlap, `bottom: 14px` CTA anchor, `42px` min-height `14px/20px` CTA buttons) above a centered `520px`-wide stacked quote block (`1px` `#D0D5DD` top border, `16px 4px 2px` padding, `6px` gap) with the `26px` primary black `#171717` curly quote icon (`-4px` left alignment) directly above the **3-line descending staircase** (`38 → 33 → 23` chars non-wrapping at `16px/24px` `Montserrat` medium `#171717`), followed by the aligned `520px` (`260px` per half) bordered soft-grey proof card (`#F2F4F7`, `20px` outer radius, `1px` `#E4E7EC` outer border and center vertical divider, `18px 20px 18px 24px` / `18px 24px 18px 20px` padding, `26px/32px` bold GPU-rolling counts, `13px/18px` semibold `#3F4756` labels, `20px` top accent row height, bottom rule hidden): left **dot-only smooth live beacon** (`10px` `#FD5623` breathing dot with continuous `2.4s` ripple) + **02 Live** + **Resources** (`/resources/`) and right **5 stars** (`16.5px`) + **04 Tracks** + **Categories** (`#services`). At `768–1023px`, use comfortable portrait-to-text breathing room on the 3-column diagonal stage (`padding: 26px 20px 0`, `minmax(0, 1.2fr) minmax(0, 1.6fr) minmax(0, 1.2fr)` with `16px` gap, `min(272px, 100%)` portrait, `-26px` top offset, `bottom: 15px` CTA anchor and `42px` `14.5px` CTA buttons at `768–899px`; `padding: 28px 24px 0`, `minmax(0, 1.15fr) minmax(0, 1.7fr) minmax(0, 1.15fr)` with `18px` gap, `min(340px, 100%)` portrait, `-30px` top offset, `bottom: 18px` CTA anchor and `44px` `15.5px` CTA buttons at `900–1023px`, `padding-bottom: 0` flush into Explore Skills, `14px/18px` `Welcome!` pill), flanked diagonally by the left stacked primary black `#171717` quote mark (`26px` at `768–899px`, `28px` at `900–1023px`) + the locked **3-line descending staircase** (`38 → 33 → 23` chars at `13px/19.5px` at `768–899px` and `14px/21px` at `900–1023px`, `-0.015em` tracking, raised `padding-bottom: 34px–30px` and `20px–26px` gap above the interactive **02 Live / ● Resources** link so all three lines sit cleanly beside the narrower upper portrait with `50–65px+` white clearance; `8.5px–9px` orange continuous breathing beacon, `27px–29px` bold count and `13.5px–14px` semibold label) and the slightly elevated right interactive **5 stars (`17px–18px`) + 04 Tracks / Categories** link (`padding-bottom: 40px–50px`, smooth-scrolls to `#services`, `27px–29px` bold count, `13.5px–14px` label, `122px–136px` dark underline with animated orange sweep on pointer-fine hover, no visible arrows). Include GPU-only choreographed entrance (`rp-hero-rise`), gentle ambient spark/star float, and tactile CTA capsule feedback (`prefers-reduced-motion` compliant).
- **Why Learn With Skill Foundry (`#about`):** Switch to an explicit 2-column grid (`minmax(0, 5fr) minmax(0, 7fr)`) at `640px` so column gaps never squeeze the portrait track, with smooth intermediate scaling (`min(212px, 100%)` portrait, `28px` band radius, `36px 24px` padding, `28px/36px` heading, `13.5px/21px` copy, `44px` CTA at `640–767px`; `min(264px, 100%)` portrait, `32px` band radius, `44px 32px` padding, `34px/42px` heading, `15px/23px` copy, `46px` CTA height at `768–1023px`), displaying **`100%` / `Tested Workflows`** (smooth GPU-rolling `000% → 100%` odometer animation on scroll, `prefers-reduced-motion` compliant) and **`Free` / `Practical Guides`** with semibold (`600`) primary CTAs.


## Homepage section alignment, sizing & typography (tablet `640–1023px`)

- **Small Tablet (`640–767px`):** Use uniform `24px` (`var(--rp-gutter-lg)`) horizontal side gutters across every homepage band (`.rp-services`, `.rp-experience` with `margin-inline: 0; padding: 36px 24px`, `.rp-why`, `.rp-portfolio-container`, `.rp-portfolio-caption`, `.rp-blog` at `28px 24px`, `.rp-testimonials` at `28px 24px`, `.rp-discuss` at `36px 24px 28px`, `.rp-faq` at `36px 24px`), `28px` rounded-band corner radius (`Explore Skills`, `Why Learn`, `What Learners Say`, `FAQ`), and symmetric `36px` marquee transitions above/below the tilted orange band (`padding: 8px 0`). Unify all nine section headings at `28px/36px` bold (`700`), card/step/FAQ trigger titles at `15.5px/22px` bold (`700`), reading descriptions/quotes/answers/FAQ support at `13.5px/21px` (`height: 42px` `.rp-portfolio-desc`), category pills at `11.5px/16px` (`3px 12px`), blog meta & email signals at `12px/17px`, `42px` min-height section CTA pills (`14px/20px`), `40px` email form mail-badge and `Get in Touch` submit (`5px` form padding, `13.5px/19px`), and `34px` FAQ toggle circles.
- **Tablet (`768–1023px`):** Align `.rp-experience` outer gutters to `32px` (`margin-inline: 0; padding: 72px 32px`), balance the tilted marquee (`72px 32px 56px` `.rp-discuss`, `16px 0` marquee, `56px 32px 32px` `.rp-blog`), keep `#trending` & `#blog` `.rp-section-cta-pill` at `44px` min-height (`10px 24px`, `14.5px/20px`), match `#blog .rp-blog-category-pill` (`6px 14px`, `12.5px/18px`) with `.rp-portfolio-tag`, and keep all reading descriptions, quotes, and FAQ answers/support at `15px/23px` (`height: 46px` `.rp-portfolio-desc`) with bold (`700`) `.rp-service-card-title`.


## Primary navigation bar (tablet `640–1023px`)

- At `640–767px`, keep the compact floating pill with `24px` outer gutters, `8px 20px` inner padding, `30px` brand badge (`16.5px` brand name), and a `36px × 36px` menu toggle button.
- Starting at `768px`, display all 6 inline navigation links in a centered 3-column grid (`minmax(0, 1fr) auto minmax(0, 1fr)`) so **SF Skill Foundry** stays dead-center above the centered Hero headline despite asymmetric left/right link widths:
  - `768–899px`: `24px` outer gutters, `8px 14px` pill padding, `12px` column gap, `4px` link gap, `7px 11px` link padding (`12.5px` label), `30px` badge + `16px/22px` brand name.
  - `900–1023px`: `28px` outer gutters, `9px 18px` pill padding, `16px` column gap, `6px` link gap, `8px 13px` link padding (`13px` label), `33px` badge + `17px/24px` brand name.
- Scope hover color transitions to `@media (hover: hover) and (pointer: fine)` to prevent sticky hover highlights on touch tablets.


## Site footer (tablet `640–1023px`)

- At `640–767px`, preserve the 2-column grid (`Brand` full width, `Navigation` + `Contact` 50/50 side-by-side, `Stay in Touch` full width) with `28px` top margin and top radius, `36px 24px 28px` padding, `28px/36px` `Let's Connect` heading, `42px` `Contact Us ↗` button (`14px/20px`, `font-weight: 600`), `13.5px/20.5px` bio, `40px` social/send buttons, and a `12px/17px` horizontal copyright/legal row (`flex-direction: row`).
- At `768–1023px`, keep the 4-column desktop-style row with tuned tablet proportions (direct 4-track grid instead of 12 tracks with `32px` gaps) so the verified Instagram social button, `Navigation`, `Contact`, and the `Stay in Touch` email input fit cleanly without overflowing or clipping `"Email address"`:
  - `768–899px`: `44px 24px 28px` footer padding (`24px` top margin), `32px` top-row/grid vertical rhythm, `minmax(244px, 1.35fr) minmax(100px, 0.72fr) minmax(134px, 0.92fr) minmax(188px, 1.08fr)` grid with `18px` column gaps.
  - `900–1023px`: `52px 28px 30px` footer padding (`28px` top margin), `40px` top-row padding, `minmax(0, 1.35fr) minmax(0, 0.72fr) minmax(0, 0.95fr) minmax(0, 1.05fr)` grid with `24px` gaps (`36px 0` grid padding).
- Scope all footer `:hover` treatments (`.rp-footer-cta-btn`, `.rp-footer-brand`, `.rp-footer-social-btn`, `.rp-footer-link`, `.rp-footer-send-btn`, `.rp-footer-legal-link`) to `@media (hover: hover) and (pointer: fine)` while keeping `:focus-visible` outlines unconditional.


## Layout stability & shimmer loading (tablet `640–1023px`)

- **Unified whole-card loading (`data-rp-card` + `.rp-card-sk-overlay`):** Every resource card (including `/guides/` `.rp-blog-card` workflow cards) loads as one unified neutral shimmer skeleton (matching cutout media, corner circle, category pill, title, summary, and metadata geometry at both `640–767px` and `768–1023px`) and reveals all elements together in one `240ms` fade once thumbnail decoding finishes, with zero Brand Orange in loading states and zero layout shift.
- **Instagram embeds & step media:** Wrap `.rp-detail-ig-shell` in `.rp-detail-ig-frame` (`max-width: 540px; container-type: inline-size`) reserving `calc(100cqi + 210px)` (`~748px` at `538px` breadth) plus pre-paint cached `sf_ig_h_v3` per-post heights with the full-bleed white Instagram-card shimmer skeleton, `MEASURE`-only reveal (`150ms` settle), and a non-collapsing `6s` slow-load helper pill (`"Still loading… Open on Instagram"`) so slow networks never shrink the section; reserve a framed `16:9` dark shimmer stage (`max-height: 520px` from `768px`) for `.rp-detail-media-stage:not(.is-instagram):not(.is-pdf)` and `.rp-detail-embed-box` so step images, direct videos, and embeds never collapse to `0px` before loading.
- **Homepage Trending Resources & carousels:** Match `.rp-portfolio-skeleton` to the exact `min(56%, 609px)` `16:9` card + caption footprint from `768px` upward (`62%` on `640–767px`) and hold it until live 7-day data fetches and the lead thumbnail preloads so media and caption reveal together; mirror tablet carousel slot widths in CSS (`min(56%, 380px)` Testimonials, `calc((100% - 56px) / 3)` 3-up carousels from `768px`) prior to JS hydration.


## Resources & Search page (tablet `640–1023px`)

- **Sleek `48px` Rounded-Rectangle Search Form & Symmetrical Controls:** Render `.rp-lib-top` on the continuous pure white `#FFFFFF` canvas (`22px 24px 28px` at `640–767px`; `26px 32px 32px` at `768–1023px`, zero visible page title/description) around the centered `48px`-tall `13px`-radius rounded-rectangle search bar (`max-width: 760px`, zero placeholder text) pairing a left `40px` (`9px` radius) Soft-Grey→Orange `tune` Filter button (calm at defaults, orange only when open/filtered) with a symmetrical right `40px` (`9px` radius) Charcoal→Orange functional Search submit button and left-aligned `332px` popover (`16px` radius, `2×2` Sort grid with `Latest` / `Trending` / `Popular` / `Oldest`, neutral defaults vs. orange custom filters, Charcoal `Done`, zero outside chips or counts). Show matched horizontal shimmer rows (`#lib-skeleton-list`) while live `Trending` or `Popular` rankings load.
- **Divider-Free Horizontal Rows with Vertically Centered Compact Info:** Inside the centered `960px` column (`.rp-lib-list` with **no divider lines**, `24px` row gap at `640–767px` and `28px` at `768–1023px`), render vertically centered (`align-items: center`) split rows at `244px minmax(0, 1fr)` (`20px` gap, `38px` arrow, `15.5px/20.5px` title, `12.5px/17px` summary revealed at `640px`) and `288px minmax(0, 1fr)` (`24px` gap, `20px` radius, `42px` arrow, `17.5px/23px` title, `13px/18.5px` summary) at `768–1023px`, keeping the compact right-side stack (**Category → 2-line Title → 2-line Summary → tightly grouped Author & Date**) noticeably shorter vertically than the `16:9` left thumbnail for clean separation without lines, wrapped with a matched whole-card horizontal skeleton overlay until decoded and Charcoal→Orange corner arrow feedback on hover and touch press.


## Guides & Skill Areas page (tablet `640–1023px`)

- **Small Tablet (`640–767px`, `24px` gutters):** Smooth intermediate scale (`34px/42px` `<h1>`, `15px/23.5px` lead, `24px/30px` track titles, `28px/34px` directory heading) displaying live track cards in a crisp **2-column `.rp-guides-card-grid`** (`24px` gap) reusing `.rp-blog-card` 16:9 cutouts and unified `data-rp-card` shimmers.
- **Tablet (`768–1023px`, `32px` gutters):** Upgrade to `40px/48px` `<h1>`, `15.5px/24.5px` lead, `28px/34px` track headings (`flex-direction: row` with `Explore [Area] ↗` aligned right), and `32px/38px` directory heading; align `.rp-guides-dir-row` into a single `44px minmax(0, 1fr) auto` horizontal hairline row (`19px/26px` titles, right-aligned `Live · N Workflows ↗` or `In Preparation`) above the single-row `.rp-guides-dir-foot` action strip (`Browse All Resources ↗` and `Request a Guide ↗`), with `:hover` scoped to `@media (hover: hover) and (pointer: fine)` and `.is-pressed` touch parity.







