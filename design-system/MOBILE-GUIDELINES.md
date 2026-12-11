# Mobile Design Guidelines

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

## 8. Approved Resource page spacing reference (mobile)

The following values were approved for the Resource detail page at phone widths (up to 639px). Apply these only to the matching Resource page components; do not treat them as global values for other pages until separately reviewed.

- White, soft-grey and dark section bands: 18px top and bottom padding.
- Tutorial soft-grey band: 18px top and bottom padding.
- Tags band: 18px top, 12px bottom.
- Tools carousel top gap: 16px.
- Standard points-list top gap: 13px.
- Step selector: 16px top gap and 10px bottom gap before the step card.
- Step media block top gap: 16px.
- Tags list top gap: 12px.
- Related Resources section: 24px top and bottom padding.

The already-approved resource header spacing remains separate: hero-to-author row 6px and author row-to-description 6px.

These values are mobile-only. Desktop, navigation, typography, card dimensions, touch targets, content and interactions are unchanged by this spacing pass.

## 9. Mobile homepage hero structure (phone widths up to 639px)

The mobile homepage hero follows this reading sequence, based on the approved mobile reference structure while reusing Skill Foundry's existing content and elements:

1. Existing greeting pill.
2. Existing centered headline, with its wording unchanged.
3. Existing centered hero visual.
4. Existing primary and secondary CTA capsule overlapping the lower part of the visual.
5. Existing practical-guides description in a shared, soft-surface information panel directly below the hero visual.
6. Three compact benefit points beneath the description: Practical Skills, Hands-on Projects, and Reusable Workflows.

Implementation rules:
- Apply this stacked order only at phone widths up to 639px.
- Keep the existing tablet and desktop three-column hero composition unchanged.
- Reuse existing Skill Foundry text, image, CTA labels, links, and proof highlights. Do not copy the reference portfolio's identity or content.
- Keep the headline above the image; do not overlap the image with the headline on phone widths.
- Keep the CTA capsule attached to the lower part of the visual and preserve both existing destinations.
- Keep the description and all three benefit points inside one continuous rounded surface panel; do not create separate cards or divider lines.
- Display each benefit as a small orange icon followed by a concise dark label. Use a two-column grid for the first two points and center the third point beneath them.
- Keep the benefit row compact and readable on narrow phones; allow labels to wrap naturally rather than overflow.
- Preserve the current theme tokens, type roles, and existing headline, description, portrait and CTA content/functionality.
- Do not change the navigation bar or any other homepage section as part of this hero treatment.



## 10. Mobile homepage hero — approved visual refinements

After reviewing the first mobile implementation, apply these refinements within the same phone-width scope (up to 639px):

- Restore a small, intentional overlap between the portrait crown and the lower headline line. The headline remains behind the portrait, as in the existing desktop composition; only a small part of the text should be covered.
- Keep the existing hero description wording, but use the darker primary ink token for stronger contrast.
- Keep the practical-guides description and three benefit points in one shared rounded information panel. The benefits use small orange icons with dark labels; no separate cards or divider lines.
- Do not change the headline wording, hero image, CTA labels/destinations, proof wording, navigation, or other homepage sections.
- Preserve the desktop composition and verify it after the mobile-only refinement.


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


## 17. Mobile hero benefit points

- Beneath the practical-guides description, show three concise benefits: Practical Skills, Hands-on Projects, and Reusable Workflows.
- Pair each label with a relevant orange Material Symbol icon: lightbulb, handyman, and account_tree respectively.
- Keep the description and benefits together in the same continuous rounded information panel directly below the hero visual.
- Use a compact two-column arrangement for the first two points and center the third point on the next row. Allow natural wrapping on narrow phones.
- Do not add individual benefit cards, separators or extra decorative backgrounds.
- Keep this benefit row hidden at tablet and desktop widths so the established three-column hero composition remains unchanged.
