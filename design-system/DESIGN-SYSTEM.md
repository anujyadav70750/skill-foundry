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

- Keep ordinary reading content selectable so visitors can select and copy useful page text.
- Prevent accidental selection of shared navigation and footer UI, buttons and button-like controls, SVG/icon artwork, images, video and embedded media.
- Prompt text inside designated prompt blocks is copy-button-only: disable manual text selection while preserving the existing Copy action and its clipboard behaviour.
- Do not apply `user-select: none` to the entire page or general content containers.
- Ensure decorative/app/tool icons remain non-selectable whether rendered as SVG or image assets.


## 6. Text selection boundaries

- Disable manual selection outside the main reading area, including shared navigation, back controls and footer UI.
- Inside `main`, keep ordinary reading text selectable so visitors can select and copy it.
- Explicitly exclude buttons, button-like controls, SVGs, images, videos, embedded media, canvases and prompt blocks from manual selection.
- Prompt blocks remain copy-button-only; preserve their existing Copy action.
- Do not disable selection on the whole page or on normal reading content.
