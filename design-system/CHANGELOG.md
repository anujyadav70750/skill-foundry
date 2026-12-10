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
