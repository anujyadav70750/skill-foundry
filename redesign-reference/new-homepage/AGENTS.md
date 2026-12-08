# AGENTS.md — Permanent Project Instructions

This file defines mandatory documentation and engineering governance rules for every future AI coding session working in this repository (**Jenny — Product Designer Portfolio**).

---

## 1. Mandatory Pre-Edit Reading

Before modifying any homepage component, stylesheet, data file, HTML entry point, or asset:

1. **Read `/AGENTS.md`** (this file) in full.
2. **Read `/HOMEPAGE-DESIGN-SPEC.md`** to understand the current approved design system, responsive rules, section layouts, interactions, and media registry.

Do not rely on assumptions or stale memory—verify current values against the live source files (`/src/**`, `/index.html`, `/vite.config.ts`).

---

## 2. Synchronous Specification Maintenance

Whenever **any** design-related code changes (including layout, typography, colours, spacing, borders, shadows, radii, responsive rules, icons/SVGs, animations, transitions, interactions, copy/data displayed on the homepage, or media assets):

1. **Update `/HOMEPAGE-DESIGN-SPEC.md` in the same task** before finishing—never defer documentation updates to a later task or commit.
2. **Update every affected section** of `/HOMEPAGE-DESIGN-SPEC.md` (Sections A through E as applicable), not just the section for one component. For example, changing a colour token, shadow, icon size, or responsive padding in a component requires updating Section A and Section B matrices in addition to Section C.
3. **Record every change in Section F (`Change Log & Maintenance Ledger`)** with:
   - The date (`YYYY-MM-DD`).
   - Every affected component and file path (e.g., `/src/components/...`, `/src/index.css`, `/src/data/portfolioData.ts`).
   - A clear summary containing the **exact design values** updated (CSS tokens, hex codes, pixel/Tailwind dimensions, typography scales, breakpoints, asset specs, or behavioural rules) and which specification sections were updated.

---

## 3. Accuracy, Consistency & Anti-Drift Rules

1. **Keep all documentation strictly consistent with the actual source code.** Every CSS variable, class name, pixel value, line reference, prop, interaction, and asset entry in `/HOMEPAGE-DESIGN-SPEC.md` must match the live codebase.
2. **Remove outdated information immediately when a design changes.** Do not leave superseded classes, old token usages, removed elements, or stale descriptions behind in Sections A–E. (Historical context belongs only in Section F's chronological Change Log.)
3. **Never invent values or document features that are not implemented.** Do not document aspirational behaviour, placeholder API calls, unbuilt pages, or estimated measurements. Inspect the exact code and files on disk first.
4. **Never make design or code changes merely to update documentation.** Documentation must always follow and describe the real implementation—never alter UI styling, layout, copy, or functionality solely to satisfy or simplify a spec.

---

## 4. Pre-Completion Verification Checklist

Before concluding any task that touches the homepage or its documentation, verify all of the following:

- [ ] `/HOMEPAGE-DESIGN-SPEC.md` reflects every design, styling, layout, data, interaction, and asset change made in the task.
- [ ] All affected sections (Sections A, B, C, D, and E) have been checked for stale or contradictory references and updated accordingly.
- [ ] Section F (`Change Log & Maintenance Ledger`) contains a new entry listing the date, all affected files, and exact updated values.
- [ ] No unimplemented features or invented values were added to the specification.
- [ ] All documentation changes are saved to the repository before reporting completion.
