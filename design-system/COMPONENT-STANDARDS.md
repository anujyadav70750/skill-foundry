## 17. Homepage Latest Resources heading

- Match the Trending Resources heading typography at every breakpoint: 20px on phones, 28px from 640px, and 40px from 768px, with matching line heights and weight.
- Colour only the word “Resources” with the established orange accent treatment, matching the Trending Resources heading; keep “Latest” in the normal heading colour.
- Preserve the two-line heading layout and all card/touch interactions.

# Component Standards — When to Use Each Pattern

This file explains **when a component should be used, why it should be used, and how it should look/behave in context**. Do not choose a component only because it looks attractive. Choose it because its purpose matches the user's task.

Exact sizes, colours, radii, borders and shadows remain **PENDING APPROVAL** unless a value is explicitly approved in the shared design system.

## 1. Action buttons: primary and secondary

### Primary button

**Use it when:** a section or decision area has one clearly most important next action. Examples include the main action that advances a task, opens the main destination or completes the intended step.

**How it should behave:**
- It receives the strongest visual emphasis in that action group.
- Its label states the action clearly.
- It must lead to the expected destination or perform the stated action.
- Use one primary button for a normal action group.

### Secondary button

**Use it when:** another useful action appears beside or near the primary action, but it is an alternative, supporting action or less important next step.

**How it should behave:**
- It remains easy to see and use, but has less visual weight than the primary button.
- Use a neutral or outlined treatment from the approved palette so it does not compete with the primary action.
- Its label and function must remain clear.

### Rule for two buttons close together in the same section

When two action buttons appear together in the same section or decision area **and one action is clearly more important**, style the main action as **Primary** and the other as **Secondary**. Do not make both buttons look like primary CTAs.

Example: `Explore Resources` (primary) beside `Learn More` (secondary), if Explore Resources is the main intended next step in that section.

If the two actions are genuinely equal in importance, do not arbitrarily promote one. Use a balanced, approved treatment or separate the actions into different groups, then get approval for the pattern. Do not solve the problem by styling both as dominant primary buttons.

If there is only one action, use the appropriate primary or low-emphasis link treatment according to its importance. Not every link needs to be a button.

**Mobile behaviour:** if two buttons do not fit comfortably side by side, stack or wrap them. Keep the primary/secondary hierarchy and logical reading order. Never reduce label size excessively to force them into one row.

**PENDING APPROVAL:** exact primary/secondary colours, fill/outline treatment, height, padding, spacing, radius, typography and responsive stacking breakpoint.

## 2. Text links versus buttons

**Use a text link when:** the user is navigating to another page, article, resource or external destination and the action is part of normal content.

**Use a button when:** the user is triggering an action, such as submitting, copying, opening a dialog, applying a change or confirming a choice.

Do not style every ordinary text link as a CTA. A link may receive emphasis when it is the main action, but its destination and accessible behaviour must remain clear.

## 3. Tabs and segmented controls

**Use tabs when:** users switch between related content panels or sections within one page/context, such as `Home / Resources / About`, and the options represent different views of the same content area.

**Use a segmented control when:** users choose one option from a small, closely related set that changes the same data/view, such as `Latest / Popular / Oldest`.

**How they should behave:**
- Clearly show which option is selected.
- Keep unselected options visible and readable.
- Maintain the same selected/unselected meaning across screen sizes and themes.
- Do not make a tab or selector look like the page's main CTA.
- Use the control's real interaction state; do not make a static label appear selectable.

**When there are many options:** use a filter menu, category list or another suitable selection pattern rather than forcing a long row of tiny tabs. Do not remove options to make the row fit.

**PENDING APPROVAL:** selected/unselected colours, shape, border, spacing, active indicator and mobile overflow treatment.

## 4. Navigation items

**Use navigation styling when:** an item takes the user to another page or a major section of the site.

Navigation must be visually separate from action buttons and in-page selectors. The current page/active destination must be identifiable. Keep destinations and labels consistent on every device; only the arrangement may change.

## 5. Step indicators and progress controls

**Use a step indicator when:** a task has a sequence of ordered stages, such as Step 1, Step 2 and Step 3.

Use a numbered progress/step pattern rather than ordinary CTA buttons. Clearly distinguish completed, current and upcoming steps. If steps are clickable, their interaction and state must be explicit; do not make a decorative step label look interactive.

Do not repeat the same step number in multiple nearby places unless the repetition has a clear instructional purpose.

## Resource workflow Guide / Details segmented switch

For the Guide/Details control inside each soft-grey (`#F2F4F7`) workflow step card, use a wide, full-width segmented bar separated from the media/prompt workspace above by a `1px solid #D0D5DD` hairline divider:
- The outer track fills the available width inside the workflow card, with a full-pill shape, cool-slate recessed surface (`#E4E7EC`), and crisp outline (`1px solid #D5DBE3`).
- Divide the track into two equal-width options. Each option fills exactly half of the available inner track.
- Show text labels only: **Guide** and **Details**. Hide the decorative book and info icons; do not remove or change the accessible tab labels or interaction semantics.
- Both inner options use full-pill shapes. The selected option uses a crisp elevated **Pure White (`#FFFFFF`)** fill with bold dark `#171717` ink and subtle elevation (`0 2px 6px rgba(16, 24, 40, 0.10)`) so its selected state stays visually distinct from both the outer Charcoal (`#171717`) `STEP` capsules and Brand-Orange (`#FD5623`) action buttons; the unselected option remains transparent with muted `#475467` text.
- Keep labels horizontally and vertically centred, keep both panels stacked in one shared `grid-area: 1 / 1` slot so the step card height stays stable with zero jump when switching between **Guide** and **Details**, and preserve responsive type sizes, inner padding, track gap, hover/focus feedback, smooth colour transition, and working tab behaviour.

## Resource detail page title

Let the main resource page `<h1>` title (`.rp-detail-title`) span the full width of the content row (`width: 100%`, `max-width: none`, left-aligned natural whole-word wrapping via `text-wrap: wrap`) aligned edge-to-edge with the hero image below across phone, tablet and desktop. Use smooth proportional sizing tuned for Montserrat Bold (`-0.025em` tracking) rather than jumping abruptly to `40px` at `768px`:
- Phone (`<= 639px`): `clamp(18.5px, 4.9vw, 21px)`, `1.3` line height.
- Tablet (`640–1023px`): `clamp(24px, 3.3vw, 31px)`, `1.24` line height.
- Desktop (`>= 1024px`): `36px` / `44px` line height.
Keep balanced wrapping (`text-wrap: balance`) and the existing section-heading scale reserved for section headings (`.rp-detail-h2`).

## Resource detail author/date byline

Directly beneath the 16:9 hero image and above the description across phone, tablet, and desktop (`Title → Hero Image → Borderless Author, Date & Share Row → Single Divider → Description`), render `.rp-detail-meta` directly on the plain white canvas with one single bottom hairline divider (`border-bottom: 1px solid var(--rp-outline)`, zero mixed boxes or button borders, flush left/right with the hero image):
- **Balanced matched typography:** Author name, Publish Date, and Share label all share identical size, weight, line height, and dark ink (`13.5px` phone / `14px` small tablet / `14.5px` tablet+, `20px` line height, `600`, `--rp-ink`).
- **Left — Author link (`<a href="/author/">`):** Pairs the circular author portrait (`26px` phone / `28px` small tablet / `30px` tablet+, `1px solid var(--rp-outline)`) with the author name and classic **blue (`#1D9BF0`)** verified checkmark (`15.5px`–`16.5px`). Keep a single keyboard Tab stop, expanded vertical tap padding (`>=42px–46px` reach), visible orange `:focus-visible` ring, and pointer-fine orange hover accent (`@media (hover: hover) and (pointer: fine)`).
- **Right — Publish date & Borderless Share control (`.rp-detail-meta-right`):** Pairs a crisp flat two-tone brand-orange SVG calendar icon (`17px`–`19px`) and `tabular-nums` publish date, separated by a quiet `1px` vertical hairline divider (`.rp-detail-meta-divider`, `14px`–`16px` tall), from a borderless **Share** control (`.rp-detail-share-btn`, icon-only with expanded touch area on `<480px` phones, showing `Share` text at `480px+`) that opens the native Web Share sheet on supporting devices and falls back to copying the clean resource URL with an instant orange `Copied` state.
- Preserve global text-selection metadata exclusion across `.rp-detail-meta`.

## Resource Guide instruction points

Inside each resource workflow card's **Guide** tab, show the **HOW TO USE** instructions as a plain unordered list using the shared `.rp-detail-points` styling. Match the small charcoal dot markers, text styling and spacing used by **Before You Start**, **What’s Included** and **Tips for Better Results**. Do not add internal step numbers, phase labels, orange nodes or connector rails to these individual points. Preserve the resource's own wording and point order; the outer workflow tabs already communicate the sequence.

## Resource detail Tools Used showcase

Inside the Dark Charcoal `#tools` band on Resource Detail pages, render deduplicated workflow tools without ever duplicating a single tool into placeholder copies:
- **Responsive animation thresholds:** Stay static in `.rp-detail-tools-grid` up to `3` tools on Mobile (`<=639px`), up to `4` tools on Small Tablet & Tablet (`640–1023px`), and up to `5` tools on Desktop (`>=1024px`). Activate the sliding carousel (`.rp-detail-tools-carousel`) only when tool count exceeds the active viewport threshold (`4+` mobile, `5+` tablet, `6+` desktop), with zero carousel DOM or JS timers rendered for `1–3` tool resources.
- **Balanced static alignment:** Single tools always align left as one compact tile matching multi-tool scale; 2 tools span left/right symmetrically on narrow phones (`<=479px`, capped at `360px` on `480–639px`) and left-align cleanly at fixed compact widths on `640px+` to avoid empty center voids; 3–5 tools balance naturally across each screen's content container.
- **Interaction & selection policy:** Static tiles open external tool URLs on the first tap/click with shared `.is-pressed` orange press states, pointer-fine `:hover` accents, `:focus-visible` outlines, `prefers-reduced-motion` carousel compliance, and full exclusion from manual text selection (`.rp-detail-tools-grid`, `.rp-detail-tools-carousel`, `.rp-detail-tool-tile`).

## Resource detail Create It Step by Step workspace & inline tool links

Inside the clean White (`#FFFFFF`) `#workflow` band on Resource Detail pages:
- **Centered Charcoal step capsules & single-step omission:** Horizontally center `.rp-detail-step-nav` across all viewports using safe horizontal overflow (`:first-child { margin-left: auto; }`, `:last-child { margin-right: auto; }`) so multi-step rows never clip left tabs on narrow phones. Style inactive `STEP` capsules as crisp white full-pill buttons (`#FFFFFF`, `1px solid #D0D5DD` border) so they stand visually distinct from the `#F2F4F7` step card below, and style the selected `STEP` capsule in **Charcoal (`#171717`)** with white text (never orange). Omit `<nav class="rp-detail-step-nav">` completely when a resource has only 1 step (`workflowSteps.length === 1`).
- **Distinct Soft-Grey Step Card, Crisp Header Divider, Outside Prompt Title & Elevated White Guide/Details:** Render each `.rp-detail-step-card` as a distinct **Soft-Grey (`#F2F4F7`)** studio card (`1px solid #DCE2EA`) with a centered step header (`<h3>` title + concise `#475467` 1-line description above a clearly visible `1px solid #D0D5DD` bottom divider). Above the dark Charcoal (`#171717`) Prompt window, place the left-aligned bold **`Prompt`** title outside the box (matching the footer's `"Stay in Touch"` above-input pattern and harmonized with the bold **`How to Use`** Guide heading), leaving the `#22252A` prompt header bar uncluttered with only the **three colored window dots (`#FF5F56`, `#FFBD2E`, `#27C93F`)** on the left and the `Download PDF` + Brand-Orange `Copy` controls on the right, and wrap the scrollable `<pre>` in `.rp-detail-prompt-body` so top and bottom inset padding remain perfectly balanced even while scrolling. Below a `1px solid #D0D5DD` separator, render the `Guide | Details` switch as a recessed `#E4E7EC` slate pill track with an elevated **Pure White (`#FFFFFF`)** active pill (`#171717` bold text) — visually distinct from both Charcoal `STEP` capsules and Brand-Orange actions — keeping both subpanels stacked in one shared `grid-area: 1 / 1` container so the step card never shifts height on toggle alongside pure-white `#FFFFFF` Details tiles.
- **Unified dark rounded-square icon buttons vs pill text-only Copy button & zero duplicate video controls:**
  - **Matching dark rounded-square icon-only (`border-radius: 10px`, zero visible text, explicit `aria-label` + `title`):** Floating upper-right media `Download` and outward corner-bracket SVG `Expand` (`40px` touch / `38px` desktop) inside `.rp-detail-media-actions`; open Lightbox `Download` and inward corner-bracket SVG `Collapse` (`40px` / `38px`) in the exact same matching dark rounded-square color and border (turning orange on pointer-fine hover/active); and Prompt `Download PDF` (`38px` / `36px`) in matching dark-elevated rounded-square treatment.
  - **Pill text-only (zero icons):** Prompt Brand-Orange `Copy` (`Copy` → `Copied`) and `Guide | Details` segmented tabs.
  - **Non-duplicative media rule:** Never render extra overlay or footer buttons on native `<video controls>` players or third-party embeds (Google Drive, YouTube, Vimeo, TikTok, Instagram) that already supply native controls. Render `.rp-detail-media-actions` strictly on Images and PDFs, exclude `.is-pdf` from mobile's dark 16:9 media frame, and avoid nested interactive elements by wiring click-to-preview directly on the media surface rather than wrapping buttons inside a `role="button"` container.
- **Automatic inline tool links (`.rp-inline-tool-link`):** At build time (`src/lib/inline-tool-links.ts` + `ToolLinkedText.astro`), match each resource's deduplicated tool names (longest-name-first, case-insensitive, word-boundary-safe) inside reading prose, bullet lists, step descriptions, step guides, handoffs, details notes, and tips, rendering `<a class="rp-inline-tool-link" target="_blank" rel="noopener noreferrer">` styled like `.rp-testimonials-inline-link` (`#FD5623`, `600`, subtle underline, fine-pointer hover, `:focus-visible` outline, naturally selectable as reading text). Skip copyable prompt blocks, headings, and Tools Used tiles.

## 6. Identity, category and status labels

**Use a badge or label when:** information identifies a role, author, category, status or attribute rather than asking the user to perform an action.

Examples: `Admin`, `Author`, `AI Video`, `New`, `Published`.

Rules:
- Static labels must not look like buttons.
- Do not add a pointer/hover affordance unless the label is genuinely interactive.
- Labels for different roles may have distinct treatments only when the distinction is meaningful and approved.
- Do not use several bright colours just to make badges look varied.
- Keep category/status labels visually subordinate to the content title.
- If a label is clickable, its purpose and selected/active state must be clear.

An `Admin` label can identify a privileged role; an `Author` label can identify a contributor. Their visual treatment must distinguish them from action buttons and selection controls, but exact colours are **PENDING APPROVAL**.

## 7. Cards

**Use a card when:** a set of related information belongs together and benefits from a defined visual boundary or surface, such as a resource preview, author summary or category item.

Rules:
- Repeated cards serving the same purpose must share structure, hierarchy, image treatment and spacing.
- Make the whole card clickable only when the whole card leads to the same destination.
- When a card contains a separate action (for example, a save or overflow control), prevent nested click behaviour and make each target independently usable.
- Keep the title primary, supporting details secondary and metadata tertiary.
- Do not add borders, shadows or boxed containers by default. Use them only when they improve grouping or contrast.
- Use consistent image ratios within the same card family.

### Homepage Explore Skills placeholder stack
- Keep the existing three-thumbnail slot behaviour: missing resource slots use the existing placeholder asset.
- For missing-image placeholder slots, keep one fixed charcoal base and progressive white tint hierarchy in every carousel position: back 20% white, middle 45% white, and front/top 70% white. Do not switch these three placeholder layers to orange or change their tint levels when the card is selected or centred.
- Keep the selected-state colour change on the outer category card and its existing surrounding elements only; it must not recolour the three placeholder thumbnail layers.
- On populated resource-image layers, set opacity directly on the image media (never use a white overlay): front/top 100%, middle 65%, and back 40%. Keep the same values on side and highlighted centre cards; the carousel's existing whole-card side opacity remains independent. The actual resource images remain visible beneath these opacity levels.
- Keep all three thumbnail layers' `data-placeholder` markers consistent in both visible markup and hidden carousel blueprints so the styling survives every virtual-slot clone and complete animation cycle.
- Preserve image sources, layer geometry, card layout, carousel timing, links and interactions.
- Keep the existing 1px divider directly beneath each card title. Brighten it only slightly: side cards use #383838 instead of #343434, and the highlighted centre card uses 28% white instead of 25%. Do not add a second divider above the thumbnail stack.

## 8. Filters, search and sort controls

**Use search when:** the user needs to find content by entering a query.

**Use filters when:** the user narrows a collection by category, property or condition.

**Use sorting when:** the user changes the order of the same result set, such as Latest, Popular or Oldest.

Keep these purposes visually distinct. A selected category filter should not look like a CTA. A sort control should clearly show the active sorting option. Search, filters and sorting must preserve existing result functionality.

Use a compact popover or panel for a small set of filter options when this avoids permanently consuming page space. Use a dialog only when the task genuinely needs focused interaction. A filter panel should not cover the entire page unnecessarily; it must remain usable on a phone and dismissible.

## 9. Forms and inputs

Use labels that explain what each input is for. Keep helper text near its input. Show validation errors beside the relevant field and make them understandable without relying only on colour. Clearly distinguish enabled, focused, invalid, disabled and submitted states.

Do not change form behaviour or remove fields as part of a visual-only improvement.

## 10. Icons and icon buttons

Use an icon when it helps users recognise a familiar action or understand content. Keep icon style, stroke/fill treatment, optical size and alignment consistent within a component family.

An icon-only control is appropriate only when the symbol is widely understood and its accessible name is provided. Otherwise use an icon with a text label. Do not use decorative icons to imply that a static label is interactive.

## 11. Dividers, borders, radius and shadows

Use a divider when it clarifies a transition between content groups. Use a border when it defines a control or a necessary boundary. Use a shadow when elevation helps distinguish a floating layer or card from its background.

Do not apply borders, rounded containers and shadows to every element. Related components should use the same approved treatment. Exact values are **PENDING APPROVAL**.

## 12. Dialogs, popovers and menus

Use a dialog for a focused task that needs the user's attention. Use a popover for a small contextual choice or compact filter. Use a menu for a list of actions or navigation choices.

Keep the dismissal control easy to find, preserve keyboard/touch usability and prevent content from being cut off by the viewport. Match the current theme. Do not use a full-screen overlay for a small choice unless the mobile context genuinely requires it.

## 13. Reusable component decision checklist

Before adding or styling a component, answer:

1. What is the user's task here: navigate, act, select, identify, read or filter?
2. Is this the main action, a supporting action or not an action at all?
3. Is another similar control nearby, and what hierarchy should they have?
4. Does the pattern already exist elsewhere in Skill Foundry?
5. How should it adapt on mobile, tablet and desktop?
6. Which states must be visible: default, hover, focus, selected, disabled, loading, success or error?
7. Does it work in every supported theme?
8. Have any exact values that are not approved been clearly marked as pending?
9. Does it follow the global text-selection policy (genuine reading text selectable; buttons, controls, tabs, filters, icons, media, metadata, app/tool tiles including visible tool names, and prompt text excluded via `src/styles/shell.css` and `src/lib/selection-policy.ts`)?

## 14. Text selection: reading content versus interface

**Reading content:** normal paragraphs, headings and subheadings, the homepage `Welcome!` greeting text, resource Guide instructions (`.rp-detail-points li`), resource descriptions and explanations, step-by-step instructional text, learner review quotes only (excluding writer name, DP/avatar, writer category/role, stars and rating), the three points under the email CTA, the moving category names, every FAQ question and open FAQ answer, and legal copy remain selectable and copyable. Do not wrap genuine reading headings or descriptions inside selectors that carry `user-select: none`.

**Interface and media:** everything above `Welcome!` on the homepage (the header and navigation bar, including mobile menu items), the footer and its contents, action buttons and their labels (with `.rp-faq-question` text inside `.rp-faq-trigger` explicitly allowed while `.rp-faq-toggle-icon` remains excluded), button-like links and action controls, tabs, filters, review author/rating metadata, icons, logos, decorative symbols, images, videos, thumbnails, embedded media and non-reading interface labels/metadata are not manually selectable. App/tool tiles are treated as complete interface components — neither their icons/logos nor their visible tool names may be selectable. Form inputs (`input`, `textarea`) remain selectable for user text entry.

**Prompt blocks:** designated AI prompts, workflow prompts and prompt-pack content are copy-button-only. Users copy prompt text only through the existing Copy Prompt control. The existing Copy Prompt and PDF download handlers must remain intact.

**Central enforcement & review:** global rules are enforced centrally in `src/styles/shell.css`, `src/styles/global.css` and `src/lib/selection-policy.ts` (including capture-phase `selectstart`, `dragstart` and `copy` sanitization for mobile/Android and desktop **Select all**, plus deduplication of infinite-carousel and marquee clones). Every newly created or redesigned page and component must inherit and be verified against this standard before completion.

## 16. Homepage Latest Resources cards

- Keep resource titles at the standard text colour while a card is tapped or held on touchscreens. Do not allow a touch-generated sticky hover state to recolour the title; gate desktop title hover styling behind `@media (hover: hover) and (pointer: fine)` and guard `@media (hover: none), (pointer: coarse)`.
- Match Explore Skills inside carousels (`.rp-carousel-slot`): only the centered active card shows the orange arrow indicator (`.rp-blog-arrow-btn`). Left and right side carousel cards remain charcoal during tap, press, hold, and hover so two orange arrows are never shown simultaneously. Center-card hover (`--rp-orange-hover`) and non-carousel grid card hover (`:not(.rp-carousel-slot) > .rp-blog-card:hover .rp-blog-arrow-btn` on author grids) apply strictly under `@media (hover: hover) and (pointer: fine)`.

## 15. Homepage Trending Resources carousel

**Purpose:** automatically surface published resources with the strongest recent 7-day visitor activity on the homepage without manual slug maintenance or redeploys.

**Visual & interaction continuity:**
- Reuse the established showcase carousel geometry, cutout card frame (`.rp-portfolio-card`), corner arrow indicator (`.rp-portfolio-arrow-btn`), progressive image loading, animated two-slide caption (`.rp-portfolio-caption-viewport`) and header `See All` pill to `/resources/`.
- Match Explore Skills arrow state discipline: only `.rp-carousel-slot.is-center .rp-portfolio-arrow-btn` turns orange (`--rp-orange`), while left and right peeking cards stay charcoal on tap, press, hold, and hover so two cards never show orange arrows simultaneously. Scope `.rp-carousel-slot.is-center .rp-portfolio-card:hover .rp-portfolio-arrow-btn` (`--rp-orange-hover`) and `.rp-portfolio-title-link:hover` inside `@media (hover: hover) and (pointer: fine)`.
- Let `.rp-carousel-stage` / `.rp-portfolio-viewport` and `.rp-portfolio-caption-viewport` span the full `100%` viewport width across mobile, tablet, and desktop (while `.rp-portfolio-container` keeps the section header and status notice aligned within `max-width: 1152px`, and `.rp-portfolio-caption` keeps centered inner text bounds and page gutters at rest), capping active card width at `desktopMaxCardWidth: 609` (`max-width: 609px` in single-item mode) so both peeking cards and sliding caption text enter and clip at the exact same website page edges (`48px` outer feather on `>= 1600px` ultrawide screens).
- Preserve touch swipe, mouse drag, trackpad wheel, keyboard Left/Right navigation and autoplay when 2 or more trending resources are present.
- When exactly 1 published resource has recent 7-day activity (such as during the initial collection period), render a single centered card (`.rp-portfolio-viewport.is-single-item`) with its caption rather than repeating duplicate copies of the same card across side slots.
- When 0 published resources have recent 7-day activity or the trending endpoint is unavailable, show a calm, honest status panel (`.rp-portfolio-status`) using existing surface, border and typography tokens. Never substitute lifetime-popular or newest items under the `Trending Resources` heading.

**Data & refresh behaviour:**
- Fetch rankings from the single cached Worker endpoint (`GET /api/trending-resources`) and map returned slugs against build-time published resource metadata (`getRedesignTrendingCatalog()`).
- Refresh automatically at a low periodic interval while the tab is visible, and avoid rebuilding the carousel DOM when the ranked slug order has not changed.

## Quote mark component treatment
- Quote marks in the homepage hero and testimonial cards use the same double-curly-quote SVG silhouette from the approved reference files.
- Do not mix font-rendered quote characters, `format_quote` Material Symbols and the reference SVG for the same visual role.
- Hero placement is responsive: inline-left of the description on phones; above the description from tablet upward. Testimonial cards use the same mark rotated 180 degrees as a low-contrast footer watermark.


## Email CTA supporting points

The contact section uses these three selectable value statements immediately below its email form: “Made for beginners”, “Tested workflows” and “Practical digital skills”. Pair each label with the exact orange checkmark SVG from the approved Jenny portfolio reference (16×16px, `viewBox="0 0 16 16"`, `fill="currentColor"`, path `M1.2 8.2L5.8 10.4L14.6 2.4L6.0 13.6L1.2 8.2Z`). Use muted semibold labels. The signal group shares the form's 640px maximum width. Phone layout aligns the first point left, the second right, and centers the third below; tablet/desktop layout is one evenly distributed horizontal row. These are descriptive service statements, not quantified testimonials or credentials. Do not alter form validation, query parameters or navigation.


## Homepage hero supporting quote

Use a compact, plain-text quote block beside the portrait when a hero needs a supporting explanation. Keep the quote mark smaller and visually subordinate to the copy. Constrain the text width to create short, easy-to-scan lines; do not add a card or background panel just to contain the quote. Preserve approved copy and typography. Apply position and width refinements only to the approved responsive breakpoint.


## Quote/description blocks with a descending edge

When matching a reference that uses a stair-step quote block, control the line breaks explicitly. Keep each line left-aligned and make successive lines shorter so the right edge descends in steps. The quote mark should remain clearly visible and larger than the body text, not smaller than it. Preserve established copy and typography; change wrapping and positioning rather than reducing the type size. Scope the treatment to the approved breakpoint.


## Desktop hero quote spacing and compact line count

For a quote-style hero description that follows a reference with a descending edge, use four deliberate lines when the copy allows. Keep the quote mark distinct and larger than the body copy, leave a small gap beneath it, and make only a slight text-size adjustment when requested. Do not change font family, color or other approved typography without approval.


### Stair-step quote line shape

For the desktop homepage hero quote, use four separate text lines whose widths visibly decrease from top to bottom. The first line must be the longest; every next line must be shorter than the previous one. Preserve the sentence wording and order. Do not use a conventional paragraph wrap that produces equal or increasing line widths.


## Desktop staircase quote — single-line spans

When the design calls for a descending staircase right edge, each explicit quote line must stay on one line. Do not allow a line span to wrap based on the narrow grid column, because that creates unexpected extra lines and destroys the stepped silhouette. Keep the full copy and arrange it as progressively shorter single-line phrases.


## Desktop quote mark sizing

When specifically requested, the desktop hero quote mark may be scaled independently of the body copy. Preserve its artwork and color; adjust only its dimensions. Do not alter the description typography, spacing or line arrangement as a side effect.


## Hero description line breaks

When the user supplies exact line breaks for the hero description, preserve those exact lines. Render each as a separate non-wrapping line at the desktop breakpoint; do not let automatic wrapping create extra lines or silently rearrange the copy.


## Hero quote mark across responsive versions

The hero quote symbol belongs directly above the description, not beside it. Align the visible glyph edge with the first word at phone, tablet and desktop breakpoints. Account for the SVG's internal side padding with a small negative left offset. Keep icon size responsive and do not alter the description's approved copy or typography.


## Hero CTA pointer arrow

The decorative black curved pointer arrow aimed at the hero CTA buttons is removed across every responsive version. Do not reintroduce it unless explicitly requested. Preserve the CTA capsule, button order, labels, sizing and placement.


## Hero CTA capsule alignment

The Explore/Guides CTA capsule must be horizontally centered relative to the hero portrait stage at every breakpoint. Apply only vertical transforms independently; avoid breakpoint-specific horizontal offsets unless explicitly requested.


## Mobile hero description

At phone widths (under 640px), the hero description uses exactly three centered lines rather than the desktop staircase alignment. Center the quote mark above the centered text block. Keep desktop/tablet line alignment unchanged.


## Mobile-only hero description variant

At phone widths, use a separate two-line centered version of the hero description and hide the quote mark. Keep the desktop/tablet three-line staircase version and quote mark visible. Do not change approved typography or copy beyond the line arrangement.


## Homepage section heading scale

Use one shared responsive typography scale for these five homepage section headings: **Frequently Asked Questions**, **Latest Resources**, **What Learners Say About Skill Foundry**, **Trending Resources**, and **Explore Skills**.

- Phone: 20px font size with 27px line height.
- Tablet (640–767px): 28px font size with 36px line height.
- Desktop (768px and wider): 40px font size with 48px line height.
- Keep the shared section-heading font family, 700 weight and -0.02em letter spacing.
- Keep each section's existing foreground and orange-accent colour treatment for contrast; this rule standardises size and line height, not colour.
- When a new homepage section heading is added, use this scale unless a different hierarchy is explicitly approved.


## 17. Homepage FAQ accordion touch and hover states

- Apply hover-only feedback to FAQ accordion cards and their plus/minus icon only when the primary pointer supports hover and is fine (mouse/trackpad): `@media (hover: hover) and (pointer: fine)`.
- Do not use hover colour changes as a touch interaction state. Touch browsers may preserve a synthetic `:hover` after tapping, including after the user closes an answer.
- The orange border and orange filled toggle icon indicate the actual open state only (`.rp-faq-item.is-open`). When the answer closes, both return to their normal closed appearance.
- Preserve the orange `:focus-visible` outline for keyboard navigation. Do not remove visible keyboard focus to solve touch hover behaviour.
- Keep accordion click/toggle logic, accessible state attributes, text, spacing, and animation unchanged.


## 18. Homepage Learner Reviews & 3-Card carousels

- Keep the shared homepage section heading scale (`20px` phone, `28px` tablet `640–767px`, `40px` desktop `768px+`), the approved rotated paired curly-quote SVG watermark (`44px` below `768px`, `48px` at `768px+`, white at `15%` opacity), and the global text-selection rule (only `.rp-testimonial-quote` selectable).
- **Phone (`<= 639px`):** Preserve the original compact phone carousel geometry (`mobileCardRatio: 0.62`, `12px` card gap, `14px` card padding, `10px` top/bottom viewport padding, `-16px` edge-to-edge bleed) with `44px` closing quote watermark; `Explore Skills` (`0.54`) and `Latest Resources` (`0.56`) keep matching `-16px` edge-to-edge bleed.
- **Tablet (`640–1023px`):** Extend `-16px` (`640–767px`) and `-32px` (`768–1023px`) viewport bleed so sliding and peeking cards glide directly from tablet page edges across all carousels while keeping each section's existing card counts and proportions unchanged (`Explore Skills`, `Latest Resources`, and Author Channel keep `desktopVisibleCount: 3` at `768px+` sized off `.rp-carousel-stage` via `desktopUseStageWidth: true`; Learner Reviews keeps `tabletCardRatio: 0.56`, `tabletMaxCardWidth: 380px`, `20px` gap across `640–1023px`, scaling card padding `20px` → `24px`, avatar `36px` → `40px`, stars `17px` → `18px`, and `22px`/`24px` vertical viewport clearance).
- **Desktop (`>= 1024px`):** Keep 3-card carousels (`Explore Skills`, `Latest Resources`, `What Learners Say`, Author Channel) with `28px` gap sized from `.rp-carousel-stage` (`desktopUseStageWidth: true`) while applying `-30px` horizontal bleed and a `30px` edge feather mask so active cards stay crisp and centered without hard mid-air clipping during slide animations.
- Scope `.rp-testimonials-inline-link:hover` to `@media (hover: hover) and (pointer: fine)` and use the descriptive carousel label `Skill Foundry learner reviews carousel`.


## 19. Layout stability, unified whole-card loading & shimmer skeletons (Site-Wide)

- **Shared shimmer tokens (`src/styles/shell.css`, `src/styles/shared-components.css`):** Use `.rp-skeleton-shimmer` (`#F2F4F7` base with soft white highlight sweep) on light cards and `.rp-skeleton-shimmer-dark` (`#202329` base with `rgba(255, 255, 255, 0.08)` sweep) on dark bands and dark media stages. Pause all shimmer animations cleanly under `@media (prefers-reduced-motion: reduce)` and exclude all skeleton overlays (`.rp-detail-ig-skeleton`, `.rp-portfolio-skeleton`, `.rp-card-sk-overlay`, `.rp-lib-skeleton-list`, `.author-loading-grid`) from manual text selection and clipboard sanitization. Never use Brand Orange (`#FD5623`) inside loading skeletons.
- **Unified whole-card loading & simultaneous reveal (`src/lib/unified-card-loading.ts`, `html.sf-js`):** Every resource card across the site (`Latest Resources`, `Trending Resources`, `/resources/` horizontal search rows, `/resources/[slug]/` Related Resources, Author Channel carousels and grids, plus `/guides/` skill area cards) loads and reveals **as one cohesive element** via `data-rp-card` and an exact-footprint `.rp-card-sk-overlay` (cutout media box + neutral `#E9EDF2` corner circle + matched category pill, 2-line title, optional summary, and author/date bars). A synchronous `sf-js` head class prevents any pre-hydration text flash while leaving no-JS / SEO crawlers 100% readable; real card children stay in normal flow (`opacity: 0; visibility: hidden; pointer-events: none;`) to guarantee zero layout shift until thumbnail decode completes (`img.decode()` capped at `180ms`, synchronous `.is-card-instant` for cached images, `IntersectionObserver`-gated `4500ms` lazy fallback), then media, corner arrow, pill, title, summary, and metadata reveal simultaneously in one `240ms` transition.
- **Instagram embeds (`.rp-detail-ig-frame` + `.rp-detail-ig-shell`):** Wrap `.rp-detail-ig-shell` inside `.rp-detail-ig-frame` (`width: 100%; max-width: 540px; container-type: inline-size`) and reserve container-proportional Instagram embed card height immediately via `--rp-ig-height` defaulting to `calc(100cqi + 210px)` (`~540px` mobile step card, `~568px` 390px phone tutorial, `~748px` tablet/desktop at `538px` breadth — matching real `54px` header + full-bleed edge-to-edge `1:1` media stage + `42px` watch bar + `42px` actions + `22px` likes + `50px` comment footer, with `width: 100%` / `min-width: 0` on both `<blockquote>` and `<iframe>`). Keep the mounting `<iframe>` out of flow (`position: absolute; inset: 0 0 auto 0; opacity: 0; pointer-events: none`) and ignore premature `LOADING` / `MOUNTED` heights so the full-bleed white card skeleton stays locked at full height until Instagram sends its real `MEASURE` height (debounced `150ms` before fading in). Never collapse the shell on a timer or script error: if loading takes longer than `6s`, add `.is-slow` to fade in a subtle, clickable `"Still loading… Open on Instagram"` pill inside `.rp-detail-ig-sk-media` without changing card height, and keep `.is-fallback` at the exact same full reserved height if `embed.js` fails to load. Defer hidden step-card embeds (`data-deferred-ig-permalink`) until their step is activated and cache measured per-post heights per breadth (`sf_ig_h_v3`) synchronously before first paint for zero-shift repeat loads.
- **Step output media & video embeds (`.rp-detail-media-stage`, `.rp-detail-embed-box`):** Reserve a consistent `16:9` framed stage across mobile, tablet, and desktop (`max-height: 460px` mobile / `520px` tablet+desktop) with dark shimmer overlays until image `load`, video `loadedmetadata`, or iframe `load` completes, plus explicit `width`/`height` attributes on all card and step thumbnails.
- **Homepage Trending Resources (`.rp-portfolio-skeleton`):** Render an exact-footprint 3-card `16:9` shimmer stage + caption bar skeleton matching the live carousel dimensions while `/api/trending-resources` fetches **and** the lead card thumbnail preloads (`preloadImageWithCap`, `2500ms` cap), cross-fading active image, corner arrow, and caption together in one frame—or revealing the honest `.rp-portfolio-status` panel if rolling 7-day activity is empty or unavailable.
- **CSS-first carousel slots & fixed-box icons:** Mirror each carousel's responsive slot width and gap in CSS before JavaScript mounts (`Explore Skills`, `Testimonials`, `Latest Resources`, `Tools Used`, `Author Channel`), and lock every `.material-symbols-outlined` icon to `width: 1em; height: 1em; overflow: hidden;` so ligatures never flicker or shift surrounding layouts.


## 20. Resources & Search page (`/resources/`) & Site-Wide Ranking Accuracy

- **All-White Search Canvas & Hidden Accessible Heading:** Render `/resources/` directly on a continuous **Pure White (`#FFFFFF`)** canvas beneath the floating Charcoal navbar with **zero visible page title or description** above the search bar (keep a visually hidden `.rp-lib-sr-only` `<h1>` for SEO and screen readers).
- **Slimmer Rounded-Rectangle Search Form, Blank Input & Symmetrical Left/Right Buttons:** Use a sleek **curved-corner rectangle** `<form>` search bar (`.rp-lib-bar`, `max-width: 760px`, `1.5px solid var(--rp-outline-variant)`: `46px` height / `12px` radius on phones, `48px` / `13px` on tablet, `50px` / `14px` on desktop) with **no visible placeholder text** (`enterkeyhint="search"`, `aria-label="Search resources"`). Balance both ends symmetrically:
  - **Left Filter Button (`.rp-lib-filter-btn`, `38px` phone / `40px` tablet+, `8px–9px` radius, icon-only `tune`):** Stays calm **Soft Grey (`#F2F4F7`)** with `#171717` icon at default (`Latest`, `All Categories`, `All Tools`) with **no orange glow** so unfiltered users are never misled; turns solid **Brand Orange (`#FD5623`)** with `#FFFFFF` icon only when the popover is open or when a non-default filter/sort is active (`#D73B03` hover), adding a `#171717` white-ringed confirmation dot when custom filters/sort are applied.
  - **Right Functional Search Submit Button (`.rp-lib-search-btn`, `38px` phone / `40px` tablet+, `8px–9px` radius, icon-only `search`):** Solid **Charcoal (`#171717`)** at rest (`#FFFFFF` icon), shifting to **Brand Orange (`#FD5623`)** on hover, press, or whenever a search query is typed (`.has-query`). Clicking focuses the input if blank, or submits the query (closing the popover and dismissing the touch keyboard on mobile). A quiet transparent `30px` Clear (`×`) button appears immediately left of the Search button only while typing.
- **Contained Left-Aligned Filter Popover (`2×2` Sort Grid, Neutral Defaults vs. Custom Orange):** Anchor `.rp-lib-popover` (`16px` radius, `left: -5px`, `width: min(332px, calc(100vw - 32px))`) directly beneath the Filter button with zero outside filter chips and zero total counts. Display the four sort modes (`Latest`, `Trending`, `Popular`, `Oldest`) in a balanced `2×2` grid (`repeat(2, minmax(0, 1fr))`). Default selections (`Latest`, `All Categories`, `All Tools`) use calm **Charcoal (`#171717`) / Soft Grey (`#F2F4F7`)** styling, whereas custom active selections (`Trending`, `Popular`, `Oldest`, or a specific Category/Tool) glow in **Brand Orange (`#FD5623` / `#FFEDE8`)** — keeping visual state 100% honest alongside Brand Orange `Reset` and Charcoal `Done`.
- **Accurate Composable Ranking & Live Analytics (`/resources/`, Author Channel, Homepage):**
  - **Trending (`sort=trending`):** Strictly ranks resources with rolling 7-day daily activity (`recentViews > 0`) via batched `no-store` queries to `/api/trending-resources?slugs=...` scoped to the active Category/Tool/Search/Author subset. When zero matching items have 7-day activity, show an honest empty state with a `Show Latest` recovery button—never substituting lifetime Popular or Latest items.
  - **Popular (`sort=popular`):** Ranks resources strictly by cumulative all-time views via batched `no-store` queries to `/api/resource-views?slugs=...`, composed accurately inside any active Category, Tool, Search query, or Author filter, scaling cleanly beyond 100 resources (`<= 80` slugs per chunk) and refreshing on `pageshow` / `visibilitychange`.
  - **Analytics Loading Skeletons & Search Forwarding:** While `Trending` or `Popular` rankings fetch, display matched neutral whole-card shimmer skeletons (`#lib-skeleton-list` horizontal rows on `/resources/`, `.author-loading-grid` vertical cards on Author Channel) instead of stale cards or blank flashes; forward `q`, `category`, `tool`, and `sort` cleanly from `/search/` to `/resources/`.
- **Divider-Free All-Device Horizontal Left-Media / Right-Information Cut-Out Rows:** Inside a centered `960px` column (`.rp-lib-list` with **no divider lines**, separated strictly by intentional vertical whitespace gaps of `20px` phone / `24px` small tablet / `28px` tablet / `32px` desktop), render horizontal left-media / right-info rows on **every screen size** — Mobile Phones (`clamp(136px, 38vw, 160px)` media with proportionally scaled `28px` arrow inside `19px` radial cutout, right side showing **Category, 2-line Title, Author & Date**), Small Tablet (`244px` media, `38px` arrow), Tablet (`288px` media, `42px` arrow), and Desktop (`344px` media, `46px` arrow) — with Tablet & Desktop displaying all four layers (**Category**, 2-line bold **Title**, 2-line muted **Short Summary** `.rp-lib-card-desc`, and **Author & Date**). Align each row via `align-items: center` and keep the right-side info stack vertically compressed (`margin-top: 0` on `.rp-blog-meta`, tighter line heights and margins) so it sits cleanly shorter than the `16:9` left thumbnail with clear top/bottom breathing room that separates every row naturally without lines.
- **Corner Arrow Hover & Touch-Tap Parity + Search UX:** Keep `.rp-blog-arrow-btn` Charcoal (`#171717`) at rest and transition crisply (`180ms`) to **Brand Orange (`#FD5623`)** with a subtle diagonal nudge on desktop fine-pointer hover (`@media (hover: hover) and (pointer: fine)`), keyboard `:focus-visible`, and immediate touch press (`.is-pressed` / `:active`, cleared cleanly on scroll, cancel, visibility change, and bfcache `pageshow`). Use rounded-rectangle (`12px` radius) `Load More` and Empty-State buttons, preserve `/search/?q=...` (with `category`, `tool`, `sort`) and `?focus=search` handoffs, silent `/` shortcut + `Escape` dismissal, `16px` phone input font size, and global text-selection boundaries.


## 21. Guides & Skill Areas page (`/guides/`)

- **Three-Zone Editorial Layout & Unified `1088px` Grid:** Render `/guides/` inside `max-width: 1088px` across `16px` phone, `24px` small tablet, and `32px` tablet/desktop gutters using clean alternating rhythm:
  1. **Editorial Opening (Pure White `#FFFFFF`):** Compact `Practical Guides & Skill Areas` `<h1>` (`Skill Areas` in Brand Orange `#FD5623`) with a 1-line lead paragraph and zero competing buttons, counters, or pills.
  2. **Borderless Live Guided Tracks (Pure White `#FFFFFF`):** Each live skill area opens directly on `#FFFFFF` with a crisp `1px solid var(--rp-outline-subtle)` top separator, an orange numbered index (`01 /`), track title + description paired with a quiet right-aligned `Explore [Area] ↗` text link, and a responsive multi-column grid (`1` col phone, `2` cols `640px+`, `3` cols `1024px+`) reusing Skill Foundry's signature `.rp-blog-card` 16:9 cutout cards (`data-rp-card` + `.rp-card-sk-overlay` unified whole-card loading, zero SaaS box wrappers).
  3. **Full-Bleed Soft Grey (`#F2F4F7`) Numbered Skill Areas Directory:** Conclude with `All Skill Areas` (`Areas` in Brand Orange `#FD5623`) listing all core tracks (`01`–`04`) cleanly separated by `1px solid var(--rp-outline)` hairlines — clickable `Live · N Workflows ↗` rows vs. calm `In Preparation` rows — followed by quiet editorial footer links (`Browse All Resources ↗` and `Request a Guide ↗`, zero heavy boxed banners before the Charcoal footer).
- **Touch Parity, Hover Discipline & Selection Policy:** Scope `:hover` accents strictly to `@media (hover: hover) and (pointer: fine)` with `.is-pressed` tap feedback on `[data-guides-press]`, `:focus-visible` outlines, and `selection-policy.ts` integration for track indexes, directory numerals, status labels, and links.

## 22. Shared Footer Social & Legal/404 Header Cleanliness

- **Footer Social Links (`RedesignFooter.astro`):** Render the approved 5 social icons (`Facebook`, `Instagram`, `YouTube`, `LinkedIn`, `X` — Pinterest and GitHub excluded), linking `Instagram` to `https://www.instagram.com/skillfoundary/` and keeping consistent `.rp-footer-social-btn` icon sizing and spacing.
- **Hero Headers on `/privacy/`, `/terms/`, and `/404`:** Render clean page headings (`<h1>`) without legacy `.rp-page-pill` eyebrows above the title.







