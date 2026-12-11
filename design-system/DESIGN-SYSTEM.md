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

### Current implementation — not yet a global approval

The main site's `src/styles/global.css` currently contains dark navy surfaces, light text, teal/cyan accents and additional blue accent tokens. The isolated redesign preview in `src/styles/tokens.css` contains orange/charcoal and light-surface tokens. These systems are not yet reconciled as one canonical global palette.

**PENDING APPROVAL:** the final site-wide palette, the permitted use of each accent, and whether/how the redesign palette replaces or coexists with the current palette.

Until that decision is approved:

- Do not introduce extra accent colours for decoration.
- Do not copy preview-only colour tokens into unrelated pages.
- Do not change the global palette while making a page-level spacing or layout improvement.
- Use existing source tokens for a scoped change only after verifying which page/theme actually uses them.
- Do not use colour alone to communicate selected, disabled, success, warning or error states; pair colour with a visible shape, label, icon or other cue.

### Theme behaviour

Where a page supports light and dark themes, both themes must represent the same semantic roles. For example, a page background remains the page background, body text remains readable body text, and a border remains a separation cue in either theme. The actual hex values may differ by theme.

When a new component is added, define and verify its appearance in every supported theme. Never leave hard-coded text, borders, popovers, menus, inputs or surfaces unreadable in one theme. Do not add a new theme or remove an existing theme without approval.

## 4. Typography governance

Use a consistent hierarchy for page titles, section headings, card titles, body text, helper text, metadata and labels. Equivalent content roles must not receive unrelated typography on different pages.

**CURRENT IMPLEMENTATION:** the main global stylesheet references Plus Jakarta Sans and JetBrains Mono. The isolated redesign preview defines Urbanist and Montserrat.  
**PENDING APPROVAL:** the canonical global font family/families and the final type scale.

Rules:

- Use the approved font family for the role; do not mix unrelated families for decoration.
- Font size may scale by viewport, but the semantic hierarchy must remain clear.
- Body copy must remain comfortable to read; do not shrink it excessively to fit.
- Use weight, size and spacing consistently to communicate hierarchy.
- Keep line lengths and line wrapping readable. Avoid awkward single-word lines, clipped text and forced horizontal scrolling.
- Reserve monospaced type for genuinely code-like or technical content if approved.

## 5. Layout and spacing governance

- Build a predictable spacing rhythm. Equivalent gaps should use the same approved spacing token.
- Keep section alignment and outer page gutters consistent across the same viewport class.
- Use section padding to create separation; do not create large empty areas without a content or layout reason.
- Keep headings, descriptions, dividers and content groups aligned consistently.
- Use dividers only when they clarify a real separation. Do not add decorative lines to every heading or section.
- Keep card edges, image ratios and repeated grids consistent within a component family.
- Use content containers to keep long lines from becoming difficult to scan.
- Prevent overlapping text, clipped controls, unintended horizontal scrolling and layout shifts.

**PENDING APPROVAL:** the shared spacing scale, content-container widths, section-spacing scale, image-ratio standards and border/radius/shadow tokens.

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

### Explore Skills categories with no published resources

- Keep empty categories visible and clickable in the homepage carousel; the category card remains a route to its filtered resource-library view.
- For a category with zero published resources, use three coordinated visual planes: a restrained dark back layer, a slightly brighter middle layer, and a distinct category-specific illustration in the front 16:9 layer.
- The illustrations are decorative category artwork, not previews of published resources. Do not present them as real projects or imply resources are already available.
- Preserve the existing card title, link, dimensions, layer offsets, carousel behaviour and orange selected-card treatment. Categories with published resources keep their real thumbnails and current fallback behaviour for any missing preview slot.
- Apply the same composition on phone, tablet and desktop; fit the front artwork inside its existing media frame without changing card geometry.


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

- Ordinary reading content remains selectable and copyable by default, including: normal paragraphs, headings and subheadings, the homepage `Welcome!` greeting text (`.rp-hero-greeting-pill`), step sub-points under timeline steps (`.rp-experience-phase`, `.rp-detail-timeline-phase`), resource descriptions and explanations, step-by-step instructional text, learner review quotes only (`.rp-testimonial-quote`), the moving category names (`.rp-marquee-item`), every FAQ question (`.rp-faq-question`) and expanded FAQ answer (`.rp-faq-answer`), list items and legal copy.
- Nothing above `Welcome!` on the homepage (the shared header and navigation bar `.rp-header`, `.rp-nav`, `.rp-mobile-menu`, `.site-header`, `.site-back-bar`, `nav`) may be selected or copied.
- The site footer (`.rp-footer`, `.site-footer`), buttons and their labels (except `.rp-faq-question` text inside `.rp-faq-trigger`), button-like links and action controls, tabs, filters, review author/rating metadata (`.rp-testimonial-top`, `.rp-testimonial-stars`, `.rp-testimonial-rating`, `.rp-testimonial-footer`, `.rp-testimonial-avatar-wrap`, `.rp-testimonial-name`, `.rp-testimonial-role`), icon artwork, logos, decorative symbols, images, videos, thumbnails, embedded media, non-reading interface labels/metadata and app/tool tiles are not manually selectable (`user-select: none`).
- Form text inputs and textareas (`input`, `textarea`, `[contenteditable="true"]`) remain editable and selectable so users can type, edit and copy their own input text.
- Treat an app/tool tile (`.rp-detail-tool-tile`, `.rp-detail-tools-carousel`, `.rp-detail-spec-val.is-tool`, `.tool-grid-card`, `.tool-logo-box`, `.step-tool-logo-box`, `.step-tool-logo-link`) as one complete interface component, including both its icon/logo and its visible tool name; neither may become selectable.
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
