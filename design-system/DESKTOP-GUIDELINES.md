# Desktop Design Guidelines

**Scope:** Larger laptop and desktop viewports, including wide screens.

## 1. Desktop objective

Use the available width to create a balanced, readable and professionally structured layout. More screen space is not a reason to stretch every element or make every section larger.

The desktop page must remain the same Skill Foundry page as mobile: same content, identity, action meanings and functionality.

## 2. Content width and alignment

- Use a consistent content container so paragraphs and page sections do not become excessively wide.
- Align section headings, dividers, cards and content to a predictable page grid.
- Use wider layouts only when they improve comparison, scanning or use of the content.
- Keep comfortable whitespace around content; do not confuse whitespace with oversized empty section padding.
- Reuse the same container and alignment rules across pages with equivalent structure.

**PENDING APPROVAL:** desktop max-widths, side gutters, column grid, section padding and spacing values.

## 3. Grids and page structure

- Choose card column counts according to the available content width and the minimum readable card size.
- Keep repeated cards equal in their component structure and visual alignment.
- Use multi-column layouts for content that benefits from comparison or parallel scanning.
- Avoid very long text lines; constrain reading width where needed.
- Keep page sections visually balanced and consistent in vertical rhythm.
- Use intentional alignment and whitespace rather than adding decorative borders or boxes to every element.

## 4. Desktop navigation and actions

- Keep navigation labels and destinations consistent with mobile.
- Use desktop space to improve clarity, not to introduce extra destinations or unrelated controls.
- Preserve the same primary/secondary action hierarchy used on mobile and tablet.
- Keep action buttons distinct from tabs, filter selectors and identity labels.
- Ensure hover, focus, active and disabled states are visible and consistent.

## 5. Typography and media

- Use the same approved font families and semantic type scale as other screen sizes, with responsive size adjustments where approved.
- Maintain readable body line length and clear contrast between page titles, section headings, card titles, body copy and metadata.
- Maintain consistent aspect ratios within each image/card family.
- Do not stretch images or change the subject/crop in a way that removes important information.

**PENDING APPROVAL:** desktop typography matrix, content widths, image ratios and card dimensions.

## 6. Wide-screen behaviour

- Do not allow content to expand indefinitely on ultrawide screens.
- Keep the main content within the approved container and use outer space deliberately.
- Do not enlarge buttons, headings or section heights solely because the viewport is wide.
- Check that columns and cards remain balanced and do not create excessively long scan paths.

## 7. Desktop verification

Review at representative laptop, standard desktop and wide desktop widths. Confirm:

- Content alignment and container widths are consistent.
- No stretched paragraphs or oversized empty areas.
- Grids and card proportions remain balanced.
- Navigation and action hierarchy remain clear.
- Hover and keyboard focus states work.
- Mobile/tablet behaviour has not regressed due to a desktop change.
- Global text-selection and copy boundaries hold across desktop viewports (`Ctrl+A` / `Cmd+A` and pointer drag): ordinary reading text is selectable and copyable, while header/navigation/footer, buttons, action links, tabs, filters, icons, media, metadata, complete app/tool tiles and copy-button-only prompt blocks remain excluded.

**PENDING APPROVAL:** exact desktop test widths and breakpoint matrix.

## 8. Homepage hero portrait and section connection

- At desktop-width viewports (900px and wider), the hero portrait may grow beyond its normal center-column width by a controlled amount, while staying centered and preserving the source image's aspect ratio.
- The hero's bottom padding must be zero when the portrait is intended to meet the next section. The image frame's bottom edge should align directly with the top edge of the following section; do not leave a white spacer or overlap the next section.
- Keep this desktop treatment out of phone layouts and verify it at both desktop-mode mobile browser widths and standard desktop widths.

### Desktop title/portrait layering

- When the homepage portrait overlaps the headline, keep the headline on a lower stacking layer and the portrait on a higher layer so the portrait naturally covers part of the lower headline line.
- The desktop portrait's upward visual offset must be balanced by an equal negative bottom margin so the portrait's lower edge remains flush with the following Explore Skills section.
- Keep this layering refinement scoped to desktop widths; preserve the phone/tablet implementation unless separately approved.

- Keep a visible clearance between the portrait's head and the headline. The current approved desktop adjustment uses a 12px upward visual offset with an equal negative bottom margin; this reduces the portrait overlap while keeping its lower edge flush with the following Explore Skills section. Do not increase the overlap without screenshot review.

- When the desktop hero CTA capsule appears too high on the portrait backdrop, move the entire `.rp-hero-cta-anchor` group together. Preserve the capsule-to-pointer-arrow relationship; do not reposition the white capsule and arrow independently.

- If the desktop hero CTA capsule and pointer arrow sit too low, move the complete `.rp-hero-cta-anchor` group upward together. Preserve the capsule-to-pointer-arrow relationship; do not reposition the white capsule and arrow independently.

- The latest desktop hero CTA placement uses a 20px upward offset for the complete capsule-and-arrow group. Keep the arrow attached to the capsule as one visual unit.

- The desktop homepage hero CTA uses a slightly larger capsule, buttons and pointer arrow for clearer visibility. Keep the capsule and arrow scaled as one group; this sizing adjustment is desktop-only and must not alter mobile/tablet layouts.

- Desktop hero CTA buttons should be visibly larger than the tablet treatment: 52px minimum height, 17px type, generous horizontal padding, with a 60px pointer arrow. Do not reduce the established 768px button typography/padding when adding desktop overrides.
- Latest approved desktop CTA placement uses a 28px upward offset for the complete capsule-and-arrow group; preserve their relative alignment.
- For the desktop hero CTA, visually center the white capsule over the orange portrait backdrop, not the combined capsule-plus-arrow bounding box. Offset the full group left by approximately half the arrow width while keeping the arrow attached.
- Desktop hero supporting description should sit with clear breathing room below the headline, use compact readable typography, and stay visually secondary to the portrait/title. The decorative curved pointer should remain subtle and not compete with the CTA; keep these refinements desktop-only unless separately approved.

### Quotation marks
- Use the exact approved paired curly-quote SVG silhouette used by the mobile design; do not substitute font glyphs or Material Symbols.
- The hero description uses a 28px dark symbol above the supporting copy.
- Testimonial cards use the same symbol rotated 180 degrees at the footer's far edge, 48px square and white at 15% opacity.


## Email CTA supporting points

- Show “Made for beginners”, “Tested workflows” and “Practical digital skills” in one evenly spaced horizontal row below the email form. Inset the row 22px from both sides of the email form's 640px maximum-width wrapper so the outer points clear the pill's rounded ends.
- Use the exact orange 16×16px checkmark SVG from the approved reference. Labels are muted, semibold, 13px with an 18px line height.
- Keep the points on one line without decorative cards or borders. Do not add ratings, awards, certifications or other unsupported trust claims.
- Preserve the email form, its validation and destination, heading, navigation and following marquee.


## Responsive quote-copy visibility

- The desktop three-line description and the single continuous mobile description are separate text spans. At tablet and desktop widths (640px and above), the mobile span must remain hidden even when `.rp-hero-quote-line` receives shared block/nowrap styling. Use a selector with sufficient specificity, such as `.rp-hero-quote-line.rp-hero-quote-mobile`, to prevent the mobile copy from appearing as an extra desktop line.
- At phone widths (below 640px), explicitly show the mobile span with the same specific selector. Do not change desktop copy or its approved line treatment when adjusting mobile wording or wrapping.

## Homepage hero left description block (desktop)

- Keep the left-side quote and description beside the portrait, vertically lowered to align with the portrait rather than sitting close to the headline.
- Keep the quote mark visually smaller than the description text (20px on desktop).
- Constrain the description to a compact reading width (190px) so it wraps into short lines like the reference instead of reading as a wide paragraph.
- Preserve the existing description copy, text font family, size, line height, weight and color.
- This refinement applies only at 900px and wider. Do not change phone or tablet positioning or typography.


## Desktop hero description: descending line treatment

- Keep the left-side description beside the portrait and at its approved lowered vertical position.
- Use manually controlled, left-aligned line breaks where the reference calls for a descending/stair-step right edge: each successive line should be shorter than the line above it.
- Keep the quote mark visually prominent and larger than the body text (28px desktop).
- Preserve the approved body font, size, line height, weight and color. Do not shrink the quote icon or body copy to force the line shape.
- Keep this treatment scoped to desktop widths (900px and wider); phone layout remains unchanged.


## Desktop hero quote spacing and four-line copy

- The left hero description uses four manually controlled lines, preserving the descending stair-step right edge.
- Keep a small, clear vertical gap between the quote mark and the description (8px).
- The quote mark remains 28px. The desktop description is 15px with 22px line height.
- Keep the description beside the portrait at its approved 82px lower offset.
- Keep these refinements scoped to desktop widths (900px and wider); do not change phone/tablet styles.


### Stair-step line widths: desktop hero description

- Use four explicit lines with a clearly descending right edge: first line longest, then each following line shorter.
- Approved wording order: “Practical guides to help you learn new” / “skills, create useful things,” / “and put your knowledge” / “into practice.”
- Do not let automatic wrapping determine the shape; keep each line as its own block.


## Desktop hero quote: prevent automatic wrapping

- The description must form four visible single lines with a progressively shorter right edge.
- Use explicit line lengths and prevent each line from wrapping; automatic wrapping inside a line span breaks the staircase treatment.
- Keep the first line longest, then shorten each following line.
- Preserve the full description wording, approved 15px desktop type, 22px line height, 28px quote mark, 8px quote-to-copy gap, and 82px lowered position.
- Scope the line-locking behaviour to desktop widths (900px and wider). Mobile/tablet copy remains naturally wrapped.


## Desktop hero quote mark scale

- The desktop left quote mark is 56px by 56px (double the previous 28px size), as explicitly requested.
- Keep the quote mark's existing color and icon artwork; change dimensions only.
- Keep the 15px description, 22px line height, four-line descending layout, 8px gap and 82px vertical offset unchanged.
- This 2× sizing applies only at the desktop breakpoint (900px and wider); tablet and mobile sizes remain unchanged.


## Desktop hero quote mark adjustment

- Current desktop quote mark size: 42px × 42px, reduced from 56px after visual review.
- Preserve all other approved quote layout values unless specifically changed.


## Desktop hero description — approved three-line copy

Use these exact three lines for the desktop left-side hero description:
1. Practical guides to help you learn new
2. skills, create useful things, and put
3. your knowledge into practice.

Keep each line on one row to preserve the user's chosen line arrangement. Do not add or remove words or create a fourth line. Preserve the approved quote mark size, description typography, gap and vertical position.


## Desktop hero quote mark alignment

- Align the visible left edge of the quote glyph with the first character of the description, not merely the SVG element box.
- The current desktop SVG has internal left padding, so use a small desktop-only negative left margin to align the visible mark with the text.
- Preserve the 42px icon box, 8px vertical gap and all description typography/content.


## Hero CTA arrow removal

- Do not show the decorative black curved arrow pointing toward the hero CTA buttons.
- Keep the CTA capsule and both buttons unchanged.


## Hero CTA centering

- Center the complete Explore/Guides capsule on the horizontal centerline of the portrait/hero stage.
- Use `left: 50%` with `translateX(-50%)`; vertical offsets may be applied independently.
- Do not retain the previous 30px left shift, which was only associated with the removed pointer arrow.


## Desktop hero portrait-to-headline gap correction
- Preserve the approved desktop headline exactly: wording, line breaks, alignment and typography do not change.
- The portrait is positioned 12px lower than its previous desktop placement to reduce its overlap with the headline.
- Preserve the portrait size, existing desktop visual transform, CTA placement and connection to the following section. No other desktop hero styling changes.


### Small desktop portrait size refinement

- The approved desktop-only portrait width caps are 490px from 900px viewport width and 530px from 1200px viewport width (reduced by 10px from the previous caps).
- Preserve the existing `aspect-ratio: 1 / 1`, centered position, upward 24px visual offset and matching negative bottom margin. The portrait's lower edge must remain flush with the next section (Explore Skills), with no added gap or overlap.
- Keep the existing `calc(100% + 56px)` and `calc(100% + 64px)` responsive constraints. Phone and tablet widths remain unchanged.


## Resource detail author/date byline

- At desktop widths (`768px` and wider), keep the shared resource header order: **title → author/date byline → hero image → description**.
- Let the main resource `<h1>` title span the full content row width (`width: 100%`, `max-width: none`, `text-wrap: wrap`) aligned with the hero image below rather than capping it at `960px` or breaking lines early with `text-wrap: balance`. Use `clamp(24px, 3.3vw, 31px)` / `1.24` line height across `640–1023px` and `36px` / `44px` line height (`-0.025em` tracking) at `1024px` and wider; keep balanced wrapping on section headings only.
- Render the byline directly below the title (`16px` top gap, `24px` gap before the hero image, `20px` hero-to-description gap) as an unboxed, left-aligned two-line editorial block — never stretched to opposite edges across the full container width.
- Use a `40px × 40px` circular portrait (`1px` subtle outline, `12px` column gap), `14.5px/20px` semibold author name (`--rp-ink`) with `16px` blue verified badge on line 1, and `13px/18px` medium muted plain date (`--rp-ink-muted`, `tabular-nums`, no calendar icon) `2px` below on line 2.
- Apply the orange hover accent only on pointer-fine hover (`@media (hover: hover) and (pointer: fine)`) and keep a clear `:focus-visible` ring on keyboard focus.


## Resource detail Tools Used section (desktop `>=1024px`)

- Render up to **5 unique tools** as a static grid (`.rp-detail-tools-grid`) with zero duplication and direct single-click links; activate the gliding carousel (`.rp-detail-tools-carousel`) only when a resource has **6+ tools**.
- **Desktop (`>=1024px`, `1088px` inner width):** `1` tool left-aligned (`196px`); `2` tools left-aligned (`repeat(2, 196px)`, `22px` gap); `3` tools left-aligned (`repeat(3, 196px)`, `22px` gap, aligned cleanly under the `760px` lead measure); `4` tools balanced (`repeat(4, minmax(0, 224px))`, `22px` gap); `5` tools equal full-row static (`repeat(5, minmax(0, 1fr))`, `22px` gap, spanning edge-to-edge).
- Scope tile hover borders (`#FD5623`) and `#2E2E2E` surface lift strictly to `@media (hover: hover) and (pointer: fine)`, with visible `:focus-visible` rings and `prefers-reduced-motion` awareness when the carousel is active.


## Resource detail Create It Step by Step & inline tool links (desktop `>=1024px`)

- Keep the `#workflow` band on the clean `#FFFFFF` canvas and center `.rp-detail-step-nav` horizontally as full-pill capsules across multi-step resources (`#FFFFFF` inactive with `1px solid #D0D5DD` border, **Charcoal `#171717`** active, omitting the bar completely for single-step resources and reserving Brand Orange strictly for action buttons).
- Render each active step inside a distinct **Soft-Grey (`#F2F4F7`)** studio workspace card (`.rp-detail-step-card`, `34px 38px` padding, `1px solid #DCE2EA` border) with a centered header (`26px / 34px` Bold step title, centered `#475467` 1-line description capped at `max-width: 660px`, crisp `1px solid #D0D5DD` bottom divider), a matching `1px solid #D0D5DD` separator above a recessed `#E4E7EC` `Guide | Details` track with an elevated **Pure White (`#FFFFFF`)** active pill (`#171717` bold text, stacked in one shared `grid-area: 1 / 1` slot so card height never jumps on toggle), and pure-white `#FFFFFF` Details tiles.
- Enforce matching dark rounded-square (`10px` radius) icon-only controls and zero duplicate video controls: native `<video controls>` and embedded players (Google Drive, YouTube, Vimeo, TikTok, Instagram) show **zero** extra buttons; Images and PDFs display floating upper-right frosted-dark rounded-square `Download` and outward corner-bracket `Expand` buttons (`38px × 38px`, zero text, orange pointer-fine hover); open Lightbox uses the exact same matching dark rounded-square treatment for both `Download` and inward corner-bracket `Collapse` (`38px × 38px`); the bold **`Prompt`** title sits outside left-aligned directly above the **Dark Charcoal (`#171717`)** Prompt window (matching the footer `"Stay in Touch"` pattern and harmonized with the bold **`How to Use`** Guide heading), while the `#22252A` top bar holds only the **three colored window dots (`#FF5F56`, `#FFBD2E`, `#27C93F`)** on the left and the dark-elevated rounded-square `Download PDF` button (`36px × 36px`, `10px` radius) beside the text-only Brand-Orange pill `Copy` button on the right, with symmetric `18px` top/bottom `.rp-detail-prompt-body` padding framing the scrollable prompt text so lines never clip flush at the bottom border.
- Automatically turn mentioned resource tool names in reading prose, lists, step guides, handoffs, details notes, and tips into external `.rp-inline-tool-link` links styled like `.rp-testimonials-inline-link` (`#FD5623`, `600`, pointer-fine hover to `--rp-orange-hover`, `:focus-visible` orange outline), skipping copyable prompt blocks, headings, and Tools Used tiles.


## Homepage carousels (desktop `>=1024px`)

- **3-Card Aligned Carousels (`Explore Skills`, `Latest Resources`, `What Learners Say`, plus Author Channel `Latest Resources`):** Maintain their 3-visible-card layout (`28px` gap — starting at `768px` for `Explore Skills`, `Latest Resources`, and `AuthorChannelPage`, and `desktopBreakpoint: 1024` for `What Learners Say`), sizing card widths off `.rp-carousel-stage` (`desktopUseStageWidth: true`) so the 3 settled cards stay flush with the `1152px` (`1088px` inner) section headers. Extend each carousel viewport horizontally by `-30px` with a matching `30px` linear alpha fade mask at `>= 1024px` so active cards remain 100% opaque and duplicate outer slots stay hidden at rest while sliding cards dissolve smoothly beyond the header grid edges without hard mid-air slicing.
- **What Learners Say:** Keep `22px` top and `24px` bottom padding on `.rp-testimonials-viewport` from `768px` upward so the scaled center card (`1.04x`) and its drop shadow never clip inside the carousel viewport (`>= 301px` card width at `1024px`, `344px–365px` at `1216px+`).
- **Trending Resources:** Keep the carousel stage (`#trending .rp-carousel-stage`) and sliding caption viewport (`.rp-portfolio-caption-viewport`) spanning the full `100%` page width while `.rp-portfolio-container` aligns the header and status box to `max-width: 1152px` (and `.rp-portfolio-caption` keeps centered inner text bounds and page gutters at rest). Cap center card width cleanly via `desktopMaxCardWidth: 609` (`0.56 × 1088px`, `max-width: 609px` in single-item fallback) so peeking left and right resource cards and sliding captions clip at the exact same outer edge (`48px` outer edge feather at `>= 1600px`).


## Homepage Hero & Why Learn With Skill Foundry (desktop `>=1024px`)

- **Hero (`#home`):** Use a single clean 3-column grid (`minmax(0, 1fr) minmax(0, 2fr) minmax(0, 1fr)`, `24px` gap, `padding: 32px 32px 0` flush with Explore Skills, centered `max-width: 1000px` stage from `1120px+` so both side blocks sit symmetrically closer to the portrait rather than pinned to the outer `1088px` edges, `14.5px/19px` `Welcome!` pill) with diagonal reference-matched left and right interactive live-metric anchors unified in Skill Foundry's `Montserrat` system: left `30px` primary black `#171717` curly quote mark (`8px` vertical gap) + 3-line descending staircase description (`15.5px/23px` at `1024px`, `16px/24px` from `1120px+`, `Montserrat` medium `#171717`, `38 → 33 → 23` characters curving away from the orange semicircle) stacked with `36px` gap (`padding-bottom: 28px`) above the interactive **02 Live / ● Resources** shortcut link (`/resources/`, live GPU-rolling `00 → 02` beside `Live` in `32px/38px` `Montserrat` bold `#171717` + smooth continuous `9.5px` brand-orange `#FD5623` breathing live pulse dot beside semibold `14.5px/20px` `#3F4756` `Resources` label, no visible arrow), center `min(468px, 100%)` portrait (`-39px` top offset matching mobile's exact proportional headline-to-hair clearance with zero overlap, `26px` shoulder star) and baseline-anchored centered dual-CTA capsule (`bottom: 20px`, `46px` min-height buttons at `16px/22px`, no curved pointer arrow, tactile hover elevation and `Explore ↗` arrow glide), and elevated right interactive category metric shortcut (`padding-bottom: 68px`, smooth-scrolls to `#services`, 5 filled orange stars at `20px`, live GPU-rolling `32px/38px` `Montserrat` bold tabular **`04 Tracks`**, semibold `14.5px/20px` `#3F4756` `Categories` sublabel with no visible arrow, and `152px` dark underline with an animated orange hover sweep). Scope hover treatments to `@media (hover: hover) and (pointer: fine)`, keep metric shortcut links non-selectable with clear `:focus-visible` outlines, and pair the stage with GPU-only staggered entrance (`rp-hero-rise`, `backwards` fill-mode) and gentle ambient float on the greeting spark (`26px`) and shoulder star (`prefers-reduced-motion` compliant).
- **Why Learn With Skill Foundry (`#about`):** Use `56px 32px` (`56px var(--rp-gutter-xl)`) outer padding, `max-width: 1088px` explicit 2-column grid (`minmax(0, 5fr) minmax(0, 7fr)`) with `48px` gap, `min(336px, 100%)` circular portrait (`min(356px, 100%)` at `1200px+`), `40px/48px` heading, `16px/25px` body copy (`max-width: 480px`), two factual value pillars (**`100%` / `Tested Workflows`** with smooth GPU-rolling `000% → 100%` odometer animation on scroll and **`Free` / `Practical Guides`** instant display at `34px/40px` bold with `14px/21px` labels), and a `48px` tall semibold (`600`) primary orange `Start Learning ↗` CTA.


## Homepage alignment & typography pass (desktop `>=1024px`)

- **Unified `1088px` Inner Editorial Column:** Align `.rp-services-inner`, `.rp-experience-inner`, `.rp-testimonials-inner`, and `.rp-faq-inner` to `max-width: 1088px` inside `32px`-padded bands (matching Header inner link edges, Hero, Why Learn `max-width: 1088px`, Trending Resources, and Latest Resources), while keeping `.rp-footer-inner` at `max-width: 1152px` so inner pages remain unaffected.
- **Balanced Desktop Hierarchy (`>=1024px`):** Standardize reading copy at `16px/25px` (`.rp-services-desc`, `.rp-experience-desc`, `.rp-why-desc`, `.rp-portfolio-desc` at `height: 50px`, `.rp-testimonials-subtitle`, `.rp-testimonial-quote`, and `#faq .rp-faq-answer`), `#faq .rp-faq-support` at `15px/23px`, `.rp-service-card-title` at `20px/28px` bold (`700`), `#faq .rp-faq-trigger` at `18px/26px` bold (`700`), `#trending` & `#blog` `.rp-section-cta-pill` at `44px` min-height (`10px 26px`, `15px/20px`), `.rp-discuss-submit` at `42px` height (`0 30px`, `14.5px/20px`), `#blog .rp-blog-meta` at `13px/18px`, `.rp-discuss-signal` at `13.5px/19px`, `.rp-testimonial-name` at `15px/20px`, and `.rp-testimonial-role` at `12.5px/17px`.


## Primary navigation bar (desktop `>=1024px`)

- Keep the floating dark charcoal pill centered with a 3-column grid (`minmax(0, 1fr) auto minmax(0, 1fr)`, `20px` column gap, `32px` outer gutters, `10px 24px` pill padding) so **SF Skill Foundry** (`36px` orange badge + `18px/26px` brand text) stays geometrically centered above the Hero headline while left (`Home`, `Resources`, `Guides`) and right (`About`, `FAQ`, `Contact`) link groups keep `8px` gaps and `8px 16px` (`13px`) link padding.


## Site footer (desktop `>=1024px`)

- Keep the full 12-column (`4 / 2 / 3 / 3`) grid (`32px` gaps, `40px 0` grid padding) inside the `1152px` container (`56px 32px 32px` footer padding, `32px` top radius, `32px` top margin), `40px/48px` `Let's Connect` heading with semibold (`600`) `Contact Us ↗`, `15px/23px` bio, `40px` brand & social circles, and horizontal copyright/legal row, with hover states scoped to `@media (hover: hover) and (pointer: fine)`.


## Layout stability & shimmer loading (desktop `>=1024px`)

- **Unified whole-card loading (`data-rp-card` + `.rp-card-sk-overlay`):** Every resource card (`Latest Resources`, `Trending Resources`, `/resources/` horizontal rows, Related Resources, Author Channel carousels and grids, and `/guides/` `.rp-blog-card` workflow grids) displays a matched neutral whole-card shimmer overlay covering media, cutout circle, category pill, title, summary, and metadata until its thumbnail decodes, revealing the entire card together in one `240ms` transition with zero text flash, zero layout shift, and zero Brand Orange.
- **Instagram embeds & step media:** Wrap `.rp-detail-ig-shell` in `.rp-detail-ig-frame` (`max-width: 540px; container-type: inline-size`) reserving `calc(100cqi + 210px)` (`~748px` at `538px` breadth) plus pre-paint cached `sf_ig_h_v3` per-post heights with early Instagram preconnect hints, full-bleed white Instagram-card shimmer skeleton, `MEASURE`-only reveal (`150ms` settle) once `postMessage` reports exact rendered height, and a non-collapsing `6s` slow-load helper pill (`"Still loading… Open on Instagram"`) that preserves full height on slow connections or script errors; frame `.rp-detail-media-stage:not(.is-instagram):not(.is-pdf)` at `16:9` (`max-height: 520px`) with dark shimmer overlays until images, videos, or Google Drive/YouTube iframes finish loading.
- **Homepage Trending Resources & 3-card carousels:** Render `.rp-portfolio-skeleton` at the exact `min(56%, 609px)` `16:9` card + peeking side cards + caption height (`28px` gap) while live 7-day data fetches and the lead thumbnail preloads so image and caption appear together; mirror `calc((100% - 56px) / 3)` (`28px` gap) and `min(21%, 216px)` (Tools Used) slot widths in CSS prior to JS hydration, include explicit `width`/`height` attributes across card images, and lock `.material-symbols-outlined` icons to `1em × 1em`.


## Resources & Search page (desktop `>=1024px`)

- **Sleek `50px` Rounded-Rectangle Search Form & Symmetrical Controls:** Render `.rp-lib-top` directly on the pure white `#FFFFFF` canvas (`30px 32px 36px` padding, zero visible page title/description above the search bar, accessible `.rp-lib-sr-only` `<h1>` preserved) holding the centered `50px`-tall `14px`-radius rounded-rectangle `<form>` search bar (`max-width: 760px`, blank input with no placeholder text) balancing a left `40px` (`9px` radius) icon-only `tune` Filter button (calm `#F2F4F7` at default with no glow; solid `#FD5623` Brand Orange only when open or filtered) against a symmetrical right `40px` (`9px` radius) functional Search submit button (Charcoal `#171717` at rest, Brand Orange `#FD5623` on hover or when a query is entered) and left-aligned `332px` popover (`16px` radius, `2×2` Sort grid with `Latest` / `Trending` / `Popular` / `Oldest`, Charcoal default selections vs. Brand Orange custom selections, Charcoal `Done`, zero chips below the bar and zero counts). Display matched horizontal shimmer rows (`#lib-skeleton-list`) while live 7-day `Trending` or all-time `Popular` rankings load.
- **Divider-Free Centered `960px` Horizontal Rows with Compact Vertically Centered Info:** Inside the centered `max-width: 960px` search-results column (`.rp-lib-list` with **no divider lines** and clean `32px` vertical row gaps), render each resource in a vertically centered (`align-items: center`) `344px minmax(0, 1fr)` horizontal row (`28px` gap): left `344px` `16:9` radial cutout thumbnail (`22px` radius, `46px` circular Charcoal→Orange arrow with `180ms` hover/press transition and subtle diagonal arrow nudge), paired on the right with a compact vertically compressed stack — soft-grey `.rp-blog-category-pill` (`11.5px`), 2-line `19.5px/25.5px` bold title, 2-line `14px/20px` muted summary (`.rp-lib-card-desc`, both supporting `<mark>` query highlighting), and tightly grouped orange-dot author/date `.rp-blog-meta` (`12.5px`, `margin-top: 0`) — sitting noticeably shorter than the `193.5px` thumbnail height so each row stands apart effortlessly without lines, each revealing as one cohesive element via its matched whole-card horizontal skeleton overlay.


## Guides & Skill Areas page (desktop `>=1024px`)

- **Unified `1088px` Editorial Column (`32px` gutters):** Render `.rp-guides-hero` (`40px 32px 34px`, `44px/52px` `<h1>`, `16px/25px` lead) above borderless `.rp-guides-track` sections on `#FFFFFF` (`28px` top gap under `1px` rule, `01 /` index, `28px/34px` track title + `14.5px/22px` description, right-aligned `Explore [Area] ↗` link) and a **3-column `.rp-guides-card-grid`** (`28px` gap) reusing Skill Foundry `.rp-blog-card` 16:9 cutout cards (`344px` card sizing, `data-rp-card` unified shimmer overlay).
- **Full-Bleed Soft Grey Numbered Directory (`#F2F4F7`):** Render `.rp-guides-directory` (`60px 32px 64px`, `32px/38px` `All Skill Areas` heading) with `44px minmax(0, 1fr) auto` hairline rows (`19px/26px` titles, `14px/21px` descriptions, `Live · N Workflows ↗` vs. `In Preparation`) and `.rp-guides-dir-foot` horizontal editorial footer links (`Browse All Resources ↗` and `Request a Guide ↗`), keeping `:hover` accents strictly inside `@media (hover: hover) and (pointer: fine)`.







