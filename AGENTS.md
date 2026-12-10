# Skill Foundry — Permanent Workflow & Safety Rules

## Operational Workflow Pipeline
Every user-requested change or feature must follow this strict sequential lifecycle:
1. Make the requested changes in the AI Studio workspace.
2. Test and build the application thoroughly (`compile_applet`).
3. Show the result in the AI Studio preview.
4. Wait for user approval when the change requires approval.
5. After the approved change is complete, commit and synchronize the approved changes to the connected GitHub repository on branch `main`.
6. Verify that the Cloudflare production deployment is triggered and completed.
7. Verify the live website (`https://hub.skillfoundry-web.workers.dev`) to confirm changes are live.
8. Never push or publish changes that have not been approved.
9. Never make unrelated changes, redesign other sections, or modify already-correct areas without approval.

## Intended Production Flow
`AI Studio Workspace` → `Approved Changes` → `GitHub main branch` → `Cloudflare Build & Deploy` → `Live Skill Foundry Production Site`.

## Mandatory Design System Rules — All Skill Foundry Website Pages

Before making any website UI, layout, responsive, typography, colour, spacing or component change:

1. Read `/design-system/README.md`, `/design-system/DESIGN-SYSTEM.md`, the relevant device guide(s), and `/design-system/COMPONENT-STANDARDS.md`.
2. Inspect the current implementation and any page-specific documentation. The rulebook is the approved design direction; source code is evidence of what currently exists. Do not assume an existing style is approved merely because it is present.
3. Apply component rules according to context. For example, when two actions are together in one section and one is clearly the main next step, use one primary button and one secondary button. Do not style both as equally dominant primary buttons. Use tabs/selectors for choosing views, navigation items for moving between pages, and static labels for identifying roles or statuses.
4. Keep page content, wording, facts, destinations and working functionality unchanged unless the user explicitly approves a content or functional change. A visual improvement is not permission to rewrite or remove content.
5. Do not invent exact sizes, colours, breakpoints, spacing values or component states where the rulebook says PENDING APPROVAL. Raise the specific unresolved decision for approval.
6. Do not copy styles from an isolated redesign preview into the main site without confirming that the relevant design system has been approved for that page.
7. After an approved design change, update every affected design-system guide and add a dated entry to `/design-system/CHANGELOG.md` in the same task. Keep documentation consistent with the real, approved implementation.
8. Test the rendered result at the affected mobile, tablet and desktop sizes. A successful build alone does not prove visual correctness.
9. Do not redesign unrelated pages or shared components outside the approved scope.
