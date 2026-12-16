# Skill Foundry — Shared Design System

**Applies to:** Every public Skill Foundry page and reusable interface component, on mobile, tablet and desktop.

## 1. Core design principle

Skill Foundry must feel like **one professionally designed website at every screen size**.

The same page must retain the same information, identity, visual meaning, actions and functionality across devices. The layout may adapt to the available screen space, but the experience must not become a different design or behave like a different product.

### Approved cross-device principles

- Keep the same page content, wording, facts, labels, links and information meaning.
- Keep the same brand identity and the same semantic meaning for colours, typography roles, icons and component types.
- Keep the same functionality and expected result of every action.
- Keep the same content hierarchy and intended user journey. Responsive rearrangement must not make the information confusing or change its meaning.
- Allow layout, alignment, columns, component dimensions, typography sizes, spacing, image crops and navigation arrangement to adapt to the viewport.
- Maintain consistent design patterns between pages. A component that performs the same job should look and behave consistently wherever it appears.

Do not delete, shorten, rewrite or replace content just to make a layout fit a smaller screen. Solve the layout problem responsively first. Any content change requires separate approval.

## 2. Shared identity versus responsive layout

| Must remain consistent across devices | May adapt to the available screen |
| --- | --- |
| Brand identity and approved colour meanings | Section width and height |
| Content, wording and information meaning | Padding, margins and gaps |
| Font families and typography roles | Font size and line height within the approved type scale |
| Component purpose and interaction result | Button dimensions and arrangement |
| Primary/secondary action hierarchy | Number of columns and card width |
| Icon meaning and component states | Image dimensions and crop, without changing the subject |
| Page functionality and navigation destinations | Navigation presentation and menu arrangement |
| Consistent treatment of equivalent components | Alignment and responsive ordering where reading order remains clear |

Responsive adaptation is not permission to invent another style. Every change must preserve the same design language.

## 3. Colour and theme governance

### Approved Public Website Palette (`src/styles/tokens.css` & `src/styles/shell.css`)

All public Skill Foundry pages (`/`, `/resources/`, `/resources/[slug]/`, `/guides/`, `/author/`, `/about/`, `/faq/`, `/contact/`, `/privacy/`, `/terms/`, `/404`) run on the unified **Public Redesign Light Palette**:

- **Canvas & Surfaces:** Pure White (`#FFFFFF` / `--rp-surface`), Soft Grey bands & pills (`#F2F4F7` / `--rp-surface-subtle`), Light Divider Outlines (`#E4E7EC` / `--rp-outline` and `#D0D5DD` / `--rp-outline-variant`).
- **Dark Bands & Chrome:** Charcoal (`#171717` / `--rp-ink`) for the floating navigation pill, dark feature/tool showcase bands, Prompt terminal windows, corner arrow indicators at rest, and rounded-top site footer.
- **Brand Accent:** Brand Orange (`#FD5623` / `--rp-orange`, hover `#AC2D00` / `--rp-orange-hover`, subtle tint `#FFEDE8` / `--rp-orange-tint`) matching the approved public reference across primary actions, active navigation pills, `SF` brand badges, the center Explore Skills card, section CTAs, and highlighted heading keywords. Deeper orange tokens (`#D73B03` / `--rp-orange-dark` at 4.65:1 on white and `#AC2D00` / `--rp-orange-hover` at 6.47:1 on Soft Grey / 7.12:1 on white) are used for button hover states and readable small inline links, metadata indices, and filter markers on light backgrounds.
- **Admin Scope (`/admin/`):** Protected `/admin/` routes continue to use `src/layouts/BaseLayout.astro` and `src/styles/global.css` dark/light admin tokens separately from public visitor pages.

- Do not introduce extra accent colours for decoration.
- Do not copy `/admin/` dark-navy tokens onto public pages or bypass semantic tokens in `src/styles/tokens.css`.
- Do not change the global palette while making a page-level spacing or layout improvement.
- Do not use colour alone to communicate selected, disabled, success, warning or error states; pair colour with a visible shape, label, icon or other cue.

## 4. Typography governance

Use a consistent hierarchy for page titles, section headings, card titles, body text, helper text, metadata and labels. Equivalent content roles must not receive unrelated typography on different pages.

**Public Site Font System (`src/styles/tokens.css`):**
- **Navigation & Footer Chrome (`--rp-font-display`):** `Urbanist` (with clean sans-serif fallback).
- **Editorial Headings, Cards & Reading Copy (`--rp-font-section`):** `Montserrat` (weights `500`, `600`, `700`).
- **Monospace Code / Prompts:** `ui-monospace` / monospace stack reserved strictly for copyable AI prompt blocks and `/admin/` technical inputs. (`src/layouts/BaseLayout.astro` Plus Jakarta Sans / JetBrains Mono remains scoped to `/admin/`.)

Rules:

- Use the approved font family for the role; do not mix unrelated families for decoration.
- Font size may scale by viewport, but the semantic hierarchy must remain clear.
- Body copy must remain comfortable to read; do not shrink it excessively to fit.
- Use weight, size and spacing consistently to communicate hierarchy.
- Keep line lengths and line wrapping readable. Avoid awkward single-word lines, clipped text and forced horizontal scrolling.
- Reserve monospaced type for genuinely code-like or technical content.

## 5. Layout and spacing governance

- Build a predictable spacing rhythm using `--rp-gutter-md` (`16px` phone), `--rp-gutter-lg` (`24px` small tablet `640–767px`), and `--rp-gutter-xl` (`32px` tablet `768–1023px` and desktop `>=1024px`).
- Align standard public editorial containers to `max-width: 1088px` (matching Header link rails, Hero, Homepage bands, and `/guides/`), `max-width: 960px` for focused reading/search lists (`/resources/`), and `max-width: 1152px` for wide stage headers and `.rp-footer-inner`.
- Use section padding and background alternation (`#FFFFFF`, `#F2F4F7`, `#171717`) to create separation; do not create large empty areas or add unnecessary bordered boxes around every item.
- Keep headings, descriptions, dividers and content groups aligned consistently.
- Use dividers only when they clarify a real separation. Do not add decorative lines to every heading or section.
- Keep card edges (`16:9` aspect ratio with radial bottom-right cutout arrow), image ratios, and repeated grids consistent within each component family.
- Prevent overlapping text, clipped controls, unintended horizontal scrolling and layout shifts.

## 6. Component meaning must stay consistent

A visual treatment communicates a role. Do not use the same treatment for components with different purposes.

- **Action button:** performs an action or takes the user to a destination.
- **Primary action:** the most important next action in the current context.
- **Secondary action:** an alternative or supporting action that should remain available without competing with the primary action.
- **Selection control:** changes a selected value, filter, sort order or displayed step.
- **Tab/navigation item:** moves between sections, pages or content panels.
- **Identity/status label:** identifies a person, role, category or state; it is not automatically clickable.
- **Card:** groups related content; it is clickable only when its interaction is clear.
- **Filter:** narrows a result set; it must not be confused with a navigation link or CTA.

See `COMPONENT-STANDARDS.md` for the exact context in which each pattern should be used.

## 7. Accessibility and interaction basics

- Every interactive element must have a clear purpose and a visible interaction state.
- Provide visible keyboard focus for keyboard users.
- Keep text/background contrast readable in every theme and state.
- Do not rely only on colour to identify the selected item or an error.
- Disabled controls must look disabled and must not behave as active controls.
- Buttons, links and selectors must have clear labels; icons used alone need an accessible name.
- Avoid motion that distracts from content. Respect reduced-motion preferences where animation is used.
- Preserve sensible reading order when elements rearrange responsively.

Exact accessibility dimensions and contrast targets must be checked against the selected standard during the detailed component audit; do not invent a compliance claim.

## 8. Change control

A shared design-system change can affect multiple pages. Before changing a shared token or component, identify every page that uses it and check for regressions.

When a rule is approved or changed:

1. Record the user-approved decision.
2. Update this file and every affected device/component guide.
3. Update the actual implementation to match the approved decision.
4. Add a dated entry to `CHANGELOG.md` naming affected files and the exact approved values or behaviour.
5. Verify the affected pages and themes at relevant viewport sizes.

If the source code and this rulebook disagree, do not silently assume one is correct. Identify the difference, check the latest approved decision, and reconcile the implementation and documentation.

## 9. Text selection and copy behaviour

- Ordinary reading content remains selectable and copyable by default, including: normal paragraphs, headings and subheadings, the homepage `Welcome!` greeting text (`.rp-hero-greeting-pill`), homepage step explanations (`.rp-experience-phase`), resource Guide points (`.rp-detail-points li`), resource descriptions and explanations, step-by-step instructional text, learner review quotes only (`.rp-testimonial-quote`), the moving category names (`.rp-marquee-item`), every FAQ question (`.rp-faq-question`) and expanded FAQ answer (`.rp-faq-answer`), list items and legal copy.
- Nothing above `Welcome!` on the homepage (the shared header and navigation bar `.rp-header`, `.rp-nav`, `.rp-mobile-menu`, `.site-header`, `.site-back-bar`, `nav`) may be selected or copied.
- The site footer (`.rp-footer`, `.site-footer`), buttons and their labels (except `.rp-faq-question` text inside `.rp-faq-trigger`), button-like links and action controls, tabs, filters, review author/rating metadata (`.rp-testimonial-top`, `.rp-testimonial-stars`, `.rp-testimonial-rating`, `.rp-testimonial-footer`, `.rp-testimonial-avatar-wrap`, `.rp-testimonial-name`, `.rp-testimonial-role`), icon artwork, logos, decorative symbols, images, videos, thumbnails, embedded media, non-reading interface labels/metadata and app/tool tiles are not manually selectable (`user-select: none`).
- Form text inputs and textareas (`input`, `textarea`, `[contenteditable="true"]`) remain editable and selectable so users can type, edit and copy their own input text.
- Treat an app/tool tile (`.rp-detail-tool-tile`, `.rp-detail-tools-grid`, `.rp-detail-tools-carousel`, `.rp-detail-spec-val.is-tool`, `.tool-grid-card`, `.tool-logo-box`, `.step-tool-logo-box`, `.step-tool-logo-link`) as one complete interface component, including both its icon/logo and its visible tool name; neither may become selectable.
- Designated AI prompts, workflow prompts and prompt-pack blocks (`.rp-detail-prompt-wrap`, `.rp-detail-prompt-box`, `.rp-detail-prompt-pre`, `[data-prompt-content]`, `.prompt-shell`, `.workflow-prompt`) are copy-button-only. Preserve all existing Copy Prompt and PDF download controls and clipboard handlers.
- Do not apply a blanket `user-select: text` rule to every descendant of `main`, do not disable selection on the whole `body`, and do not apply a blanket `header, header *` exclusion (because content headers such as `.rp-detail-header`, `.author-channel-header`, `.rp-lib-header` and `.rp-service-card-header` wrap selectable `<h1>`/`<h3>` titles and `<p>` descriptions).
- Central implementation lives in `src/styles/shell.css` (shared by `src/pages/index.astro` and `src/layouts/RedesignLayout.astro`), `src/styles/global.css` (shared by `src/layouts/BaseLayout.astro`), and `src/lib/selection-policy.ts` (loaded by `src/components/redesign/RedesignHeader.astro` and `src/layouts/BaseLayout.astro`), which provides capture-phase `selectstart`, `dragstart` and `copy` sanitization so mobile/Android and desktop **Select all** + **Copy** copies only eligible reading content cleanly without duplicate infinite-carousel or marquee clones.
- Every newly created or redesigned page must inherit this shared selection policy automatically, and every new component must be reviewed against this rule before completion.

## 10. Homepage Trending Resources versus Popular sorting

- The homepage showcase section is **Trending Resources** (`src/components/redesign/RedesignPortfolio.astro`), replacing the previous manually curated Featured Resources list.
- **No manual curation:** Trending Resources must not depend on hardcoded resource slugs. Every published resource is automatically eligible as soon as it receives valid recent views, while draft or unpublished resources are excluded.
- **Strict separation from Popular:** the Resources Library and Author **Popular** sort (`/api/resource-views`, backed by cumulative `resource_views` in Cloudflare D1) continues to rank strictly by all-time lifetime views. **Trending** (`/api/trending-resources`, backed by daily `resource_view_daily` aggregations) ranks strictly by recent 7-day activity. Lifetime views must never be used to rank Trending.
- **Ranking formula:** primary sort is total views over the latest rolling 7 UTC days (`recentViews > 0` required); tie-breaker prefers positive growth over the preceding 7 UTC days (`recentViews - previousViews`), then larger positive change. Never rank solely by percentage growth.
- **Honest insufficient-activity and error handling:** while daily history is accumulating or when recent 7-day activity is insufficient (or if the API is temporarily unavailable), display an honest status notice inside the section rather than labelling lifetime-popular or newest resources as trending.
- **Reliable view recording:** a resource page may mark a view as counted for the current session only after `POST /api/resource-view` succeeds. Failed requests must remain retryable; use a versioned session key when changing this behaviour so old failed markers cannot suppress a retry.
- **Fresh rankings after visits and navigation:** invalidate cached Trending responses after a successful D1 view write; do not cache empty rankings. The homepage must refresh when returning from a resource page through browser Back/Forward and when the tab becomes visible, and must restart its polling timer after a back-forward-cache restore.

## Quotation-mark symbol system
- Use the exact paired curly-quotation SVG path from the approved Jenny desktop/mobile reference files for visual quote marks. Do not substitute a single text glyph or Material Symbols `format_quote`; the double-mark silhouette must remain visually identical wherever used.
- Use the symbol only to frame actual quoted/supporting statements: the homepage hero description and testimonial/review cards are the current approved placements.
- Hero: dark symbol on light surface, 24px on phones and 28px from 640px upward. On phones place it beside the description; on tablet/desktop stack it above the description.
- Testimonial cards: use the same SVG rotated 180 degrees as a closing watermark at the footer's far edge; white at 15% opacity, 44px below 768px and 48px from 768px upward.
- Keep the symbol decorative (`aria-hidden`, non-selectable) and never alter quote copy to accommodate it. Shared responsive CSS must govern phone, tablet and desktop rather than separate competing icon implementations.
