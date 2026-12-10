# Skill Foundry Design System

**Purpose:** The working rulebook for designing, improving, and building every Skill Foundry page consistently across mobile, tablet, and desktop.

This folder is the shared reference for future design and implementation work. It explains not only *what* a component is, but **when it should be used, why it is used, and how it should behave**. A future contributor or AI coding tool must be able to read these files and make a well-reasoned, consistent decision without guessing.

## Read these files in this order

1. `/AGENTS.md` — repository workflow and approval rules.
2. `/design-system/README.md` — how this rulebook is organised and maintained.
3. `/design-system/DESIGN-SYSTEM.md` — rules that apply to every screen size and page.
4. The relevant device guide:
   - `MOBILE-GUIDELINES.md`
   - `TABLET-GUIDELINES.md`
   - `DESKTOP-GUIDELINES.md`
5. `/design-system/COMPONENT-STANDARDS.md` — when and how to use each interface component.
6. Any existing page-specific specification and the actual source files for the page being changed.

Read all three device guides when changing shared components, breakpoints, or responsive behaviour.

## What each file controls

| File | Responsibility |
| --- | --- |
| `DESIGN-SYSTEM.md` | Shared identity, content/function rules, colour and typography governance, consistency and accessibility |
| `MOBILE-GUIDELINES.md` | Phone layouts, touch use, mobile typography, spacing, sections and navigation |
| `TABLET-GUIDELINES.md` | Tablet layouts, portrait/landscape behaviour and intermediate widths |
| `DESKTOP-GUIDELINES.md` | Desktop layout, content width, navigation, grids and larger-screen hierarchy |
| `COMPONENT-STANDARDS.md` | Contextual rules for buttons, tabs, selectors, labels, cards, filters, forms, icons and other reusable patterns |
| `CHANGELOG.md` | Chronological record of approved rule changes |

## Status labels: do not confuse evidence with approval

Every rule or value must be treated according to its status:

- **APPROVED PRINCIPLE** — a direction explicitly agreed for Skill Foundry. Follow it.
- **CURRENT IMPLEMENTATION** — something found in the current source code. It describes what exists; it is not automatically the approved future standard.
- **PENDING APPROVAL** — a decision or exact value that has not yet been agreed. Do not silently choose it.
- **PROPOSED** — a recommendation awaiting approval. Do not implement it as a final decision without approval.

Exact font sizes, line heights, spacing scales, section dimensions, breakpoints, button dimensions, radii, shadows and final colour values remain pending until they are reviewed and approved. Do not fill gaps with arbitrary values.

## Important repository context

The repository currently contains more than one visual system:

- The main site's `src/styles/global.css` currently defines a dark navy-based theme, teal/cyan accents and Plus Jakarta Sans (with JetBrains Mono for code-like text).
- `src/styles/tokens.css` defines orange/charcoal tokens and Urbanist/Montserrat font roles, but its own header says it is an **isolated homepage redesign preview** scoped under `html.sf-redesign-root`.
- `redesign-reference/new-homepage/HOMEPAGE-DESIGN-SPEC.md` is inside a separate reference/prototype folder and identifies a Jenny portfolio project. It is not automatically the final site-wide Skill Foundry specification.

These are **CURRENT IMPLEMENTATION** observations, not a decision that either palette or font setup is the final global standard. The canonical Skill Foundry palette, theme treatment and font system must be audited and approved before being applied globally. Do not mix the systems or copy preview-only tokens into legacy pages without an approved migration plan.

## Mandatory rules for every future page

1. Read the relevant rulebook files before designing or editing a page.
2. Inspect the current page, shared components, tokens and responsive CSS. Do not assume the code already follows this rulebook.
3. Preserve existing page content, wording, information, links and working functionality unless the user explicitly approves a content or functional change.
4. Keep the same Skill Foundry identity, content meaning, action meaning and component roles on every screen size. Adapt layout and dimensions to the available space; do not create a different website for each device.
5. Apply component rules according to their context. For example, when two actions appear together in the same section and one is the main intended action, style one as primary and the other as secondary. Do not style both as equally prominent primary actions.
6. Reuse existing approved tokens and shared components. Do not create a one-off colour, font, button style or spacing value when an approved equivalent exists.
7. If a necessary rule is still pending, identify the exact decision and ask for approval before making an irreversible design choice. Do not present an assumption as an approved standard.
8. Test the actual rendered page at the affected viewport sizes. A successful build or a CSS change alone does not prove the design is visually correct.
9. After an approved design change, update every affected rule file and add a dated entry to `CHANGELOG.md` in the same task. Documentation must describe the approved result and actual implementation, not an intention that was never built.
10. Do not make unrelated page changes while working on one page.

## Required page review before completion

- Content and functionality are preserved.
- Hierarchy is clear; primary actions, secondary actions, navigation and selection controls are not confused.
- Layout works without horizontal overflow or clipped content.
- Text remains readable and controls remain usable at the tested sizes.
- Theme states remain consistent wherever light/dark themes are supported.
- Mobile, tablet and desktop behaviours are checked where affected.
- The documentation and changelog match the approved implementation.

**Current documentation phase:** establish the shared rules first. Exact responsive measurements and the final global colour/font system are intentionally left pending review. No page redesign is authorised by the creation of this documentation alone.
