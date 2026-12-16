# Mobile Design Guidelines

## Resource detail hero & byline (unified across devices)

On resource detail pages across phone, tablet, and desktop widths, keep the hero on the **plain white canvas** (`.rp-detail-band-white.rp-detail-hero-band`, `18px` top padding on phones, `24px` at `640px+`, `32px` at `768px+`, `0` bottom padding flowing cleanly into `24px`/`28px`/`36px` top padding on **What’s Included**) following the editorial sequence: **title → 16:9 hero image → borderless author, date & share row → single hairline divider → description**:
- Keep the main `<h1>` title spanning the full content row with natural whole-word wrapping (`clamp(21px, 5.4vw, 23px)`, `1.28` line height on phones; `clamp(24px, 3.3vw, 31px)` at `640px+`; `36px / 44px` at `1024px+`), followed directly by the 16:9 hero image (`14px` gap / `18px` radius on phones; `18px` / `20px` at `640px+`; `22px` / `28px` at `768px+`).
- Directly below the hero image on the same plain white canvas (`.rp-detail-meta`, `12px`/`14px`/`16px` top margin, `12px`/`14px` bottom padding above one single `1px solid var(--rp-outline)` bottom hairline divider separating the header/media lockup from the description prose, with **zero mixed boxes or borders**), align Author on the left and Date + Share on the right with **identical matched typography** (`13.5px` phone / `14px` small tablet / `14.5px` tablet+, `20px` line height, `600` weight, `--rp-ink`): left side holds a single interactive `<a href="/author/">` pairing the circular author portrait (`26px`/`28px`/`30px`) with the author name + classic **blue (`#1D9BF0`)** verified checkmark; right side (`.rp-detail-meta-right`) pairs a flat two-tone brand-orange SVG calendar icon (`17px–19px`) + `tabular-nums` publish date, a quiet `1px` vertical hairline divider (`.rp-detail-meta-divider`), and a clean borderless **Share** button (`.rp-detail-share-btn`, icon-only with expanded `>=40px` hit target on `<480px` phones, showing `Share` text from `480px+`) using the native Web Share API with an instant clipboard Copy Link (`Copied`) fallback.
- Place the resource description right below the bottom hairline divider (`14px`/`16px`/`18px` top gap).



**Scope:** Phone-sized viewports and touch-first use. This guide is the first responsive stage in the planned page-by-page improvement process.

## 1. Mobile objective

Make every page easy to read, scan and operate on a phone without changing its content, identity or functionality. Mobile is not a reduced desktop page; it is a deliberately arranged version of the same website.

**APPROVED WORKFLOW:** establish and review the mobile rules first, use the Resource page as the first detailed reference page, then apply the approved patterns to the remaining pages one by one. Desktop and tablet passes follow as separate review stages. This workflow does not approve any unreviewed visual changes.

## 2. Layout and section structure

- Design for a narrow viewport first, then expand the layout at wider sizes.
- Use a single-column layout when side-by-side content would become cramped or unreadable.
- Keep the page's natural reading order. If visual order changes, the reading and keyboard order must still make sense.
- Keep section headings, descriptions, content and actions grouped together.
- Use consistent left/right page gutters and repeatable section spacing.
- Do not let sections become excessively tall because of unnecessary padding, or too compressed because all spacing was removed.
- Keep important content visible without making the user hunt for it.
- Reflow grids and card lists instead of shrinking desktop columns until their text becomes cramped.
- Do not hide useful content, actions or functionality solely to save vertical space.

**PENDING APPROVAL:** exact mobile page gutters, section padding, section gaps, card widths/heights and image ratios.

## 3. Mobile typography

- Preserve the approved font family and the same semantic type roles used on larger screens.
- Scale font sizes and line heights for comfortable phone reading while maintaining the hierarchy: page title, section title, card title, body, helper text and metadata.
- Keep body text readable; do not make it tiny to fit more content on one screen.
- Avoid long lines, cramped line spacing, clipping and text hidden behind images or controls.
- Let headings wrap naturally. Do not alter approved wording to force a single line.
- Keep metadata visually subordinate to the title and body.

**PENDING APPROVAL:** exact mobile font sizes, weights, line heights and letter spacing for each text role.

## 4. Buttons and touch controls

- Make controls comfortable to tap and keep sufficient space between adjacent controls.
- If two actions appear together in the same section, use one primary and one secondary treatment when one action is clearly the main next step. The secondary action must remain visible but must not compete with the primary action.
- If there is only one main action in the section, it may use the primary treatment.
- Do not make every button primary, and do not use two visually equal primary buttons for a normal action pair.
- If actions cannot fit side by side without becoming cramped, stack or wrap them while preserving their priority and sensible reading order.
- Keep selection controls visually distinct from action buttons.
- Do not use tiny icon-only controls when a clear text label is practical.

See `COMPONENT-STANDARDS.md` for contextual examples and decision rules.

**PENDING APPROVAL:** minimum tap-target size, mobile button height, horizontal padding, gap, radius and label typography.

## 5. Navigation, tabs and filters

- Keep the main navigation easy to discover and operate without crowding the viewport.
- If the desktop navigation cannot fit, use an approved compact mobile navigation pattern rather than squeezing labels or shrinking text excessively.
- The menu must retain the same destinations and functionality.
- Use tabs for switching between clearly related content views; use filters for narrowing a collection; use action buttons for actions.
- Where a tab row or filter list is wider than the available space, choose a documented responsive treatment that keeps every option discoverable. Do not silently remove options.
- Popovers and filter panels must fit within the viewport and must not hide the entire page unnecessarily.

**PENDING APPROVAL:** navigation height, menu geometry, sticky behaviour, tab overflow treatment and filter-panel dimensions.

## 6. Cards, images and media

- Use a consistent card structure for items that serve the same purpose.
- Keep titles, categories, dates and actions in predictable positions.
- Images must use an intentional crop and consistent aspect ratio within each card family.
- Do not distort images to fill a card.
- Keep text readable over images; add a suitable overlay only when required for contrast.
- If a card contains multiple actions, distinguish the card's main navigation from secondary controls and prevent nested click targets from conflicting.

**PENDING APPROVAL:** card dimensions, image ratios, thumbnail treatment, radius, border and shadow.

## 7. Mobile verification

Review the actual rendered page at narrow, typical and wider phone widths. Include the smallest supported viewport identified during the audit.

Check:

- No horizontal page scrolling caused by layout overflow.
- No overlapping text, images, icons, badges or buttons.
- No clipped labels, truncated important information or inaccessible menu options.
- Buttons and controls are comfortably tappable and have visible states.
- Text is readable without browser zoom.
- Sticky navigation does not cover headings or focused elements.
- Dialogs, popovers, dropdowns and filters fit on screen and can be dismissed.
- The page retains all content and functionality.
- Light/dark theme variants are legible wherever both are supported.
- Text selection follows the global standard on touch devices (Android phones and iPhones): long-pressing ordinary reading text selects normally, choosing **Select all** from reading text selects/copies only eligible reading content, and navigation (including the open mobile menu), footer, buttons, tabs, filters, app/tool tiles (icons and visible names), media, metadata and copy-button-only prompt text remain excluded while the Copy Prompt button continues to work.

**PENDING APPROVAL:** the exact smallest supported viewport and the final mobile test-width matrix.

## 8. Approved Resource detail page standards (mobile `<=639px`)

The following values are approved for Resource detail pages (`/resources/[slug]/`) at phone widths (`<=639px`), harmonized with the mobile homepage system while preserving the Top Header (`Urbanist`):

- **Alternating band rhythm & Dark Charcoal Tutorial showcase:** `White (Hero: Title → Hero Image → Single Divider + Balanced Author/Date Row → Description + What's Included)` → `Dark Charcoal (Tools Used)` → `White (Before You Start)` → `White (Create It Step by Step, featuring distinct Soft-Grey #F2F4F7 Step Cards)` → `White (Tips for Better Results)` → `Dark Charcoal showcase (Watch the Tutorial, with elevated Instagram embed card)` → `White (Resource Tags + Related Resources)` → `Dark Charcoal (Site Footer)`. White, soft-grey, and dark bands use `24px` top/bottom padding (`18px/0` hero band, `24px/24px` `#what-you-get`, `6px` top transition on adjacent white `#workflow` and `#tips` bands for a crisp `30px` gap, `22px/8px` tags band, `24px/0` Related Resources so `.rp-footer`'s `24px` top margin creates one clean `24px` transition).
- **Unified typography hierarchy:** Main `<h1>` title at `clamp(21px, 5.4vw, 23px)` (`1.28` line height); all section `<h2>` headings (`#what-you-get .rp-detail-h2`, `.rp-detail-h2`, and `.rp-blog-heading`) unified at **`20px / 27px` Bold (`700`)** matching the mobile homepage; step titles at `17px / 23px` Bold; all reading prose, section leads, step purposes, bullet points, spec notes, and empty spec notices unified at **`13.5px / 21px` Medium (`500`)** with consistent `5px` bullet dots (`16px` inset, `10px` gap); action pills and resource tags unified at **`12.5px / 18px` Semibold (`600`)**; `.rp-detail-handoff` next-step callouts styled as crisp white cards with subtle orange border (`13.5px / 21px` Semibold with orange `arrow_forward` icon).
- **Step-by-Step workspace, button discipline & inline tool links:** The `#workflow` band sits on the clean `#FFFFFF` canvas while each `.rp-detail-step-card` uses a distinct **Soft-Grey (`#F2F4F7`)** studio surface (`20px 16px` padding, `1px solid #DCE2EA` border). Centered full-pill step capsules (`.rp-detail-step-nav`, crisp `#FFFFFF` inactive with `1px solid #D0D5DD` border / **Charcoal `#171717`** active, never orange) omit completely when a resource has only 1 step (`workflowSteps.length === 1`). Inside each step card, the centered step title (`17px / 23px` Bold) and `#475467` 1-line description sit above a clearly visible `1px solid #D0D5DD` header divider. Media controls follow strict rounded-square (`10px`) icon-only discipline with zero duplicates: native `<video controls>` and embedded players (Google Drive, YouTube, Vimeo, TikTok, Instagram) show **zero** extra buttons; only Images and PDFs display floating upper-right frosted-dark rounded-square `Download` and outward corner-bracket `Expand` buttons (`40px × 40px`, zero text), and the open Lightbox uses the exact same matching dark rounded-square style for both `Download` and inward corner-bracket `Collapse` (`40px × 40px`). Above the dark **Charcoal (`#171717`)** Prompt window (`#22252A` top chrome bar, symmetric `14px` top/bottom `.rp-detail-prompt-body` inset framing the scrollable `216px`-max prompt text so lines never touch the bottom edge), the bold **`Prompt`** title sits outside left-aligned (matching the footer `"Stay in Touch"` pattern and harmonized with the bold **`How to Use`** Guide heading), leaving the prompt header bar cleanly displaying only the **three colored window dots (`#FF5F56`, `#FFBD2E`, `#27C93F`)** on the left and the dark-elevated rounded-square (`38px × 38px`, `10px` radius) `Download PDF` button beside the Brand-Orange pill `Copy` button (`Copy` → `Copied`, zero icon). Below a `1px solid #D0D5DD` divider, Guide/Details uses a cool-slate recessed pill track (`#E4E7EC`, `1px solid #D5DBE3`, `38px` tabs) with an elevated **Pure White (`#FFFFFF`)** selected pill (`#171717` bold text — distinct from Charcoal `STEP` capsules and orange actions), keeping both subpanels stacked in one shared `grid-area: 1 / 1` slot so the step card height stays stable on toggle alongside pure-white Details tiles (`#FFFFFF`, `repeat(auto-fill, minmax(132px, 1fr))`). Mentioned resource tool names in reading prose, lists, step descriptions, guides, handoffs, details notes, and tips automatically render as clickable external links (`.rp-inline-tool-link`, orange `#FD5623`, `600`, subtle underline matching homepage `Share your review`), skipping copyable prompt blocks, headings, and Tools Used tiles.
- **Tools Used adaptive static grid & conditional carousel (`#tools`):** Never duplicate a single tool into 3 copies. Render a static grid for `1–3` unique tools (`1` compact tile left-aligned at `clamp(108px, 31vw, 136px)`; `2` balanced left/right columns `1fr 1fr` with `12px` gap capped cleanly at `max-width: 360px` on `480–639px` phones; `3` equal full-row columns `1fr 1fr 1fr` with `10px` gap and `52px` icon wells at `<=390px`, `12px` gap and `56px` icon wells at `391–639px`) with direct 1-tap app links and shared `.is-pressed` orange tap feedback. Activate the gliding carousel only when a resource has `4+` tools.
- **Related Resources & touch-safe interactions:** Related Resources uses a compact horizontal snap-scroll rail (`grid-auto-flow: column`, `grid-auto-columns: min(264px, 72vw)`, `14px` gap, edge-to-edge scroll snap) so cards remain smaller than the hero image and naturally peek the next card from the right edge, paired with immediate `160ms` brand-orange arrow feedback on tap/press/focus/hover cleared cleanly on release, scroll, or cancel. All `:hover` rules on Resource detail controls and shared `.rp-section-cta-pill` buttons are scoped to `@media (hover: hover) and (pointer: fine)`.

## 9. Mobile homepage hero structure (phone widths up to 639px)

The mobile homepage hero follows this reading sequence:
1. Existing greeting pill.
2. Existing centered headline.
3. Existing centered hero visual.
4. Existing primary and secondary CTA capsule overlapping the lower part of the visual.
5. Existing practical-guides description in its shared information panel.

Keep the hero limited to its existing content. Trust points belong below the email form in the Project Discussion section, not in the hero. Preserve headline, description, portrait, CTA labels/destinations and navigation.


## 10. Mobile hero portrait refinement

- Keep the approved small portrait overlap at phone widths only, with the portrait layered above a small part of the second headline line.
- Keep the description legible using the darker primary ink token.
- Preserve the existing desktop/tablet composition and all unrelated homepage sections.


## 11. Mobile headline/portrait overlay correction

- On phone widths, raise the existing portrait further into the headline area so the visible hair/head overlaps and covers part of the second headline line.
- Keep the headline behind the portrait through explicit stacking order.
- Preserve the headline copy, portrait asset, CTAs, proof panel, navigation and all non-mobile layouts.
- Review the actual rendered result to ensure only a small, intentional portion of the second line is covered and the text remains understandable.


## 12. Mobile portrait overlap and clean-edge treatment

- Keep only a modest upward portrait overlap (32px) so the portrait covers a small portion of the second headline line rather than obscuring too much text.
- Do not add a shadow, border, outline or glow around the portrait cutout.
- If a light fringe remains after removing CSS effects, inspect and correct the source image's transparent edge rather than hiding it with a background shape.


## 13. Fine-tune mobile portrait overlap

- After the 32px overlap review, reduce the mobile portrait upward offset to 16px (half the previous overlap amount).
- Preserve the headline-behind-portrait layering, but limit how much of the second headline line is covered.


## 14. Final small mobile portrait overlap adjustment

- Increase the mobile portrait upward offset from 32px to 40px after visual review, keeping the portrait in front of the headline and the heading readable.


## 16. Keep desktop hero layout independent from mobile changes

- Mobile portrait overlap is 44px upward at phone widths only.
- At tablet and desktop widths, preserve the original three-column hero: quote and Step-by-Step content on the left, portrait and CTA in the centre, Tested Workflows on the right.
- Mobile proof-panel grouping and mobile portrait positioning must not change tablet or desktop placement.




## Homepage hero divider
- On phone widths, the hero description panel may carry a single fine orange divider directly above it, centered and sized to visually continue the orange portrait semicircle.
- The divider is part of the existing hero composition, not a separate section border or container.
- Keep the portrait asset, description, navigation and wider-screen hero layout unchanged.

- Keep the mobile hero description panel above the portrait's stacking layer when its orange divider must meet the semicircle baseline; the panel's own background remains below the divider, with no new section border.


## Homepage hero portrait-to-description join
- The mobile hero description must remain on the same page background; do not place it in a separate tinted card or rounded panel.
- Use a thin neutral divider, inset from both page edges, between the portrait's semicircle baseline and the description.
- The divider is a structural separator, not a brand-orange accent. Keep the description copy and quotation mark unchanged.


- The mobile hero divider should extend slightly beyond the orange semicircle's width and remain clearly visible: use a crisp neutral grey 1.5px line, not a soft blur or orange accent. Keep it inset from the page edges.


- The mobile hero divider width must match the description text block width exactly, not the portrait semicircle width or the full viewport. Align its left and right ends with the description block.

### Quotation marks
- Use the approved paired curly-quote SVG silhouette (same exact path as the desktop version), not a text quote glyph or alternate icon.
- In the hero supporting description, place the 24px dark mark to the left of the copy with an 8px gap and top alignment.
- In testimonial cards, place the same symbol rotated 180 degrees at the footer's far edge, 44px square and white at 15% opacity.


## Email CTA supporting points

- Use these exact three short labels below the email form: “Made for beginners”, “Tested workflows” and “Practical digital skills”.
- Use the exact orange checkmark SVG from the approved Jenny portfolio reference: `viewBox="0 0 16 16"`, `fill="currentColor"`, path `M1.2 8.2L5.8 10.4L14.6 2.4L6.0 13.6L1.2 8.2Z`. Keep it 16×16px at every breakpoint.
- On phone widths, keep the first two points on their current row but inset the complete two-column group by 11px on both sides. This aligns the first point and second point beneath the straight horizontal section of the email pill, with a smaller inset from its rounded ends. Keep the third point centered on the second row; the symmetric inset must not shift its center.
- Keep labels at 11.5px/16px, semibold, using the muted text token. Keep all three points selectable. Do not add ratings, awards, certifications or other unsupported claims.
- Preserve the email form, its validation and destination, heading, navigation and following marquee.


## Hero quote mark alignment

- Keep the quotation symbol directly above the first description line, with its visible left edge aligned to the first word.
- Do not place the quote symbol beside the paragraph in a horizontal row.
- Preserve the current mobile icon dimensions and description typography.


## Hero CTA arrow removal

- Do not show the decorative black curved arrow pointing toward the hero CTA buttons.
- Keep the CTA capsule and both buttons unchanged.


## Mobile hero description alignment

- Show the hero description in exactly three lines.
- Center-align all three lines as a compact text block; do not use the desktop staircase/right-edge treatment on phone widths.
- Center the quote mark above the description block.
- Preserve the existing 13px font size, 19px line height, wording and icon size.


## Mobile hero description — two-line version

- Show the description in exactly two centered lines on phone widths.
- Hide the quotation mark on mobile only.
- Keep desktop and tablet three-line staircase copy and quote mark unchanged.
- Preserve the existing mobile font size, color and line height.


## 9. Approved homepage hero supporting copy (mobile)

The homepage hero supporting statement is platform description copy, not a testimonial.

- Hide the decorative quotation symbol on phone widths.
- Keep a short, centered neutral divider between the hero visual/CTA area and the supporting copy: 72px wide, 2px thick, light neutral grey (#D9DDE3), with rounded ends.
- Place the divider in normal layout flow as its own flex item; do not position it with a negative offset or overlay it on the supporting text.
- Keep the mobile description centered in a compact reading block: 320px maximum width, 15px type and 22px line height at standard phone widths. At narrower widths, let the block shrink naturally without horizontal overflow.
- Use exactly the same complete wording as desktop in one continuous mobile text span. Let it wrap naturally; at a 393px-wide CSS viewport it should read as a balanced three-line block similar to the approved reference, not a nearly full-width two-line sentence.
- Keep the neutral divider 72px wide and 3px thick in #D9DDE3. Place it closer to the portrait baseline with no extra top padding on the information panel, then leave a deliberate 16px gap before the description. Do not change the divider width or description block alignment.
- Keep the quotation mark hidden on phones.
- Preserve the existing mobile headline, portrait, CTA sizing/placement and navigation.
- Tablet and desktop copy, typography, quote mark, layout and spacing must remain unchanged.


## Mobile headline and portrait overlap
- Preserve the complete headline exactly: same wording, line breaks, centering, font size and line height. Do not shift either headline line horizontally.
- When the portrait hair obscures the lower headline line, correct the overlap by adjusting the portrait stage vertically, not by moving or rewriting the text.
- Keep the image and headline visually close, with a small clear gap rather than hair covering any letters.
- This rule applies only to phone widths; tablet and desktop remain unchanged.


## Homepage Learner Reviews carousel (mobile)

- Preserve the original phone review carousel proportions (`mobileCardRatio: 0.62`, `12px` gap, `14px` card padding, `10px` top/bottom viewport padding) with the approved `44px` closing quote watermark; tablet and desktop layout improvements remain scoped to `640px` and wider.


## Homepage Hero & Why Learn With Skill Foundry (mobile `<=639px`)

- **Hero (`#home`):** Keep the greeting pill (`Welcome!`) and display headline (`Build Practical Digital Skills`) centered tightly above the portrait (`margin-top: -25px`, `width: min(324px, 88vw)`, sitting cleanly right under the headline baseline with proportional breathing room and zero letter overlap) with the white dual-CTA capsule (`Explore ↗` / `Guides`, no pointer arrow, tactile tap compression) anchored `10px` above the portrait baseline. Directly below the portrait (using `display: contents` on `.rp-hero-left` for `<=767px` so tablet `768px+` and desktop stay untouched), render the mobile proof & description strip (`<=639px` only): a full-width crisp `1px` top border (`#D0D5DD`, `margin-top: -6px` reducing the portrait-to-divider gap by half from `12px` to `6px`, `14px 2px 2px` padding) with the quote mark hidden on phones and the `15px/22.5px` `Montserrat` medium `#171717` description center-aligned across the full available mobile width (`max-width: none`, natural `text-wrap: wrap`), followed underneath by a unified bordered soft-grey proof card (`#F2F4F7`, `20px` outer radius, `1px` `#E4E7EC` outer border and center vertical divider, no visible arrows, crisp left-aligned 3-row rhythm across both full-half `>=44px` interactive links with non-selectable link policy and `:focus-visible` outlines): left (`16px 14px 16px 18px` padding) **dot-only smooth continuous live beacon** (`10px` `#FD5623` breathing dot with `2.4s` fade-in/out halo ring aligned to the left spine inside an `18px` top row) + **02 Live** + **Resources** (navigating to `/resources/`), and right (`16px` padding) **5 filled orange stars** (`15.5px`, `2px` gap, `18px` top row) + **04 Tracks** + **Categories** (smooth-scrolling to `#services`, `clamp(22px, 6vw, 25px)/28px` `Montserrat` bold `#171717` GPU-rolling odometer counts + `12.5px/16px` semibold `#3F4756` labels, with the bottom underline under `Categories` removed on phones). Pair the Hero with a subtle GPU-only choreographed entrance (`rp-hero-rise`) and gentle ambient float on the greeting spark and shoulder star (`prefers-reduced-motion` compliant).
- **Why Learn With Skill Foundry (`#about`):** Keeps the 12-column (`5 / 7`) side-by-side layout on phones (`<=639px`, `28px 16px` padding, `14px` gap, responsive `min(126px, 100%)` square portrait, `20px/27px` heading, `12.5px/18.5px` body copy, `20px` bold headlines with `11.5px/16px` labels, `min-height: 42px` `12.5px` weight `600` `Start Learning ↗` pill CTA), displaying **`100%` / `Tested Workflows`** (smooth GPU-rolling `000% → 100%` odometer animation on scroll, `prefers-reduced-motion` compliant) and **`Free` / `Practical Guides`**. Tablet (`640px+`) and desktop (`1024px+`) scaling improvements remain scoped strictly to wider breakpoints.


## Primary navigation bar (mobile `<=639px`)

- Keep the floating dark charcoal pill (`padding: 5px 12px 5px 16px`, `66px` top main offset) with the `28px` orange `SF` badge + `16px` `Skill Foundry` brand (`Urbanist`) on the left and a `40px × 40px` circular menu toggle button (`20px` icon) on the right.
- Inside the open mobile dropdown, keep `6px` vertical gaps and `42px`-tall full-pill links (`padding: 11px 16px`, `14px/20px` Urbanist semibold) for comfortable thumb tapping, and reset the drawer state cleanly whenever the viewport expands to `768px` or wider.


## Homepage mobile section spacing, headings, typography & proportions (`<=639px`)

- **Consistent horizontal gutters (`16px`) & unified `20px / 27px` headings:** Keep all mobile homepage sections aligned to `16px` (`--rp-gutter-md`) outer page gutters (`#experience`: `margin: 0`, `padding: 36px 16px`), and use a consistent `20px / 27px` `Montserrat` bold (`-0.02em`) primary section heading scale across `Explore Skills`, `How You'll Learn`, `Why Learn With Skill Foundry?`, `Trending Resources`, `What Learners Say`, `Have a Question or Topic Idea?`, `Latest Resources`, `Frequently Asked Questions`, and `Let's Connect`.
- **Harmonized button, card title, description & metadata hierarchy:** Keep every homepage CTA pill at `12.5px / 18px` weight `600` (`Explore`, `Guides`, `Start Learning`, `See All`, `Get in Touch`, `View All`, `All FAQs`, `Contact Us`), card/step/question titles (`#services`, `#experience`, `#blog`, `#faq`) at `14px` bold (`700`), descriptions & review quotes/subtitles (`#services`, `#experience`, `#about`, `#trending`, `#reviews`, FAQ support, footer bio) at `12.5px`, category/tag pills at `11px / 16px` (`600`), review roles at `11px / 15px`, and supporting metadata/labels (`#experience` phases, `#about` labels, `#contact-cta` points, `#blog` author/date meta) subordinate at `11.5px / 16px`.
- **How You'll Learn (`#experience`) column & copy balance:** Use `0.74fr | 24px | 1.26fr` columns with `8px` left padding and `12px` right padding around the vertical axis, `14px/20px` bold step titles, `11.5px/16px` phase labels, and `12.5px/18.5px` step descriptions.
- **Explore Skills (`#services`) & Discuss (`#contact-cta`) sizing:** Keep `12.5px/18px` subtitle text in `Explore Skills` (wrapping cleanly below `360px`), `min-height: 42px` Hero CTAs (`Explore` / `Guides`), and a `48.5px`-tall email pill (`38px` mail badge, `16px` `<input>` text to prevent iOS zoom, `13px` placeholder, `38px` `Get in Touch` button).
- **Balanced Tilted Marquee & Latest Resources transitions:** Keep `32px` top padding above **Have a Question** (`#contact-cta`) and `24px` bottom padding below it paired with `8px` top/bottom padding on `.rp-marquee-banner` (`32px` total above and `32px` total below the orange marquee band) and `24px` top/bottom padding on **Latest Resources** (`#blog`).


## Site footer (mobile `<=639px`)

- Keep the dark charcoal rounded-top footer (`22px` top radius, `24px` top margin separating it from the preceding section band, `28px 16px 24px` padding), `20px/27px` `Let's Connect` heading with `40px`-tall weight `600` `Contact Us ↗` button, `12.5px/18px` bio, `40px × 40px` verified Instagram social button & email send button (`16px` email input text), 2-column grid (`Brand` full width, `Navigation` + `Contact` side-by-side 50/50, `Stay in Touch` full width), and stacked copyright/legal footer bar.
- Scope footer `:hover` rules to `@media (hover: hover) and (pointer: fine)` so tapped links and social buttons do not retain sticky hover highlights on touchscreens, while keeping `:focus-visible` outlines intact.


## Layout stability & shimmer loading (mobile `<=639px`)

- **Unified whole-card loading (`data-rp-card` + `.rp-card-sk-overlay`):** Every resource card (`Latest Resources`, `Trending Resources`, `/resources/` compact horizontal rows, Related Resources, Author Channel, and `/guides/` `.rp-blog-card` workflow cards) renders a single cohesive neutral shimmer overlay covering thumbnail, corner circle, category pill, title, and metadata until its thumbnail decodes (`240ms` simultaneous fade-in, zero pre-hydration text flash, zero layout shift, zero Brand Orange).
- **Instagram embeds (`.rp-detail-ig-frame` + `.rp-detail-ig-shell`):** Reserve calibrated container-proportional card dimensions immediately (`calc(100cqi + 210px)` driven by `.rp-detail-ig-frame`'s `container-type: inline-size` and pre-paint cached `sf_ig_h_v3` measurements) with a full-bleed white Instagram-card shimmer skeleton matching real header, edge-to-edge media stage, watch bar, actions, likes, and comment footer anatomy; ignore premature `LOADING` / `MOUNTED` heights, reveal only once `MEASURE` settles (`150ms`), and never collapse on slow loads (after `6s`, fade in a subtle `"Still loading… Open on Instagram"` pill inside the media stage while holding full height; preserve full height on script error).
- **Homepage Trending Resources (`.rp-portfolio-skeleton`):** Reserve the exact `62%` center `16:9` card + peeking side cards + caption skeleton footprint (`12px` gap) while live 7-day rankings fetch and the lead thumbnail preloads so active image and caption reveal together and lower homepage sections never jump.
- **CSS-first carousels & fixed-box icons:** Apply initial phone slot widths (`54%` Explore Skills, `62%` Testimonials, `56%` Latest Resources/Author, `min(34%, 148px)` Tools Used) in CSS prior to JS hydration and lock `.material-symbols-outlined` glyphs to `1em × 1em`.


## Resources & Search page (mobile `<=639px`)

- **Sleek `46px` Rounded-Rectangle Search Bar & Symmetrical Left/Right Controls:** Start directly with `.rp-lib-top` on the pure white `#FFFFFF` canvas (`18px 16px 24px` padding, zero visible page title/description above the search bar, accessible `.rp-lib-sr-only` `<h1>` preserved) holding a `46px`-tall curved-corner rectangle (`12px` radius) `<form>` search bar with **no visible placeholder text** (`16px` input font size preventing iOS auto-zoom, `enterkeyhint="search"`), a left `38px × 38px` (`8px` radius) icon-only `tune` Filter button (calm Soft Grey `#F2F4F7` at default with zero glow; solid Brand Orange `#FD5623` when open or when custom filters/sort are applied), a quiet `30px` Clear (`×`) button while typing, and a symmetrical right `38px × 38px` (`8px` radius) functional **Search submit button** (Charcoal `#171717` at rest, Brand Orange `#FD5623` when a query is entered or pressed; focuses blank input or submits and dismisses touch keyboard).
- **Contained Left-Aligned Popover (`2×2` Sort Grid, Neutral Defaults vs. Orange Custom Filters):** Anchor `.rp-lib-popover` (`16px` radius) at `left: -5px` (`width: min(332px, calc(100vw - 32px))`) with `>=44px` touch targets and a balanced `2×2` Sort grid (`Latest`, `Trending`, `Popular`, `Oldest`) where defaults (`Latest`, `All Categories`, `All Tools`) stay calm Charcoal/neutral while custom filters/sorts highlight in Brand Orange, paired with Brand Orange `Reset`, Charcoal `Done`, zero outside chips, and zero total counts. Show matched horizontal shimmer skeletons (`#lib-skeleton-list`) while live 7-day `Trending` or all-time `Popular` analytics fetch.
- **Divider-Free Compact Horizontal Rows with Vertically Centered Info:** On the pure white `#FFFFFF` canvas (`.rp-lib-list` with **no divider lines** and clean `20px` vertical row gaps), render every phone resource in a vertically centered (`align-items: center`) horizontal split row (`grid-template-columns: clamp(136px, 38vw, 160px) minmax(0, 1fr)`, `12px–14px` gap): left `16:9` thumbnail (`14px` radius) with a proportionally scaled **28px circular Charcoal arrow** (`14px` `north_east` icon, `19px` radial cutout scoop) turning **Brand Orange `#FD5623`** immediately on tap/press (`.is-pressed`), paired on the right with a compact vertically compressed stack — **Category** (`10px`), **2-line bold Title** (`13.5px–14px`, `<mark>` query highlight), and tightly grouped orange-dot **Author & Date** (`10.5px–11px`, `margin-top: 0`) — sitting cleanly shorter than the left thumbnail so consecutive rows separate effortlessly without lines (summary hidden visually on `<=639px`), each wrapped with a matched whole-card horizontal skeleton overlay until decoded.


## Guides & Skill Areas page (mobile `<=639px`)

- **Editorial Opening & Borderless Live Tracks (`#FFFFFF`):** Start with `.rp-guides-hero` (`22px 16px`, `28px/35px` bold `<h1>`, `14px/22px` lead) with zero top pills or extra buttons. Immediately below, stack live skill tracks separated by a crisp `1px solid var(--rp-outline-subtle)` top rule, pairing orange index `01 /` + `22px/28px` track heading + `13.5px/20.5px` description + `44px`-tall `Explore [Area] ↗` link above a 1-column stack of Skill Foundry `.rp-blog-card` 16:9 cutout cards (`24px` gap, unified `data-rp-card` whole-card shimmer overlay).
- **Full-Bleed Soft Grey Numbered Directory (`#F2F4F7`):** Render `All Skill Areas` (`24px/30px` bold) as an ordered hairline list (`01`–`04`, `17px/23px` titles) distinguishing clickable `Live · N Workflows ↗` rows from calm `In Preparation` rows, followed by `>=44px` `Browse All Resources ↗` and `Request a Guide ↗` editorial links with `.is-pressed` tap parity and `:focus-visible` outlines.







