# Desktop Design Guidelines

**Scope:** Larger laptop and desktop viewports, including wide screens.

## 1. Desktop objective

Use the available width to create a balanced, readable and professionally structured layout. More screen space is not a reason to stretch every element or make every section larger.

The desktop page must remain the same Skill Foundry page as mobile: same content, identity, action meanings and functionality.

## 2. Content width and alignment

- Use a consistent content container so paragraphs and page sections do not become excessively wide.
- Align section headings, dividers, cards and content to a predictable page grid.
- Use wider layouts only when they improve comparison, scanning or use of the content.
- Keep comfortable whitespace around content; do not confuse whitespace with oversized empty section padding.
- Reuse the same container and alignment rules across pages with equivalent structure.

**PENDING APPROVAL:** desktop max-widths, side gutters, column grid, section padding and spacing values.

## 3. Grids and page structure

- Choose card column counts according to the available content width and the minimum readable card size.
- Keep repeated cards equal in their component structure and visual alignment.
- Use multi-column layouts for content that benefits from comparison or parallel scanning.
- Avoid very long text lines; constrain reading width where needed.
- Keep page sections visually balanced and consistent in vertical rhythm.
- Use intentional alignment and whitespace rather than adding decorative borders or boxes to every element.

## 4. Desktop navigation and actions

- Keep navigation labels and destinations consistent with mobile.
- Use desktop space to improve clarity, not to introduce extra destinations or unrelated controls.
- Preserve the same primary/secondary action hierarchy used on mobile and tablet.
- Keep action buttons distinct from tabs, filter selectors and identity labels.
- Ensure hover, focus, active and disabled states are visible and consistent.

## 5. Typography and media

- Use the same approved font families and semantic type scale as other screen sizes, with responsive size adjustments where approved.
- Maintain readable body line length and clear contrast between page titles, section headings, card titles, body copy and metadata.
- Maintain consistent aspect ratios within each image/card family.
- Do not stretch images or change the subject/crop in a way that removes important information.

**PENDING APPROVAL:** desktop typography matrix, content widths, image ratios and card dimensions.

## 6. Wide-screen behaviour

- Do not allow content to expand indefinitely on ultrawide screens.
- Keep the main content within the approved container and use outer space deliberately.
- Do not enlarge buttons, headings or section heights solely because the viewport is wide.
- Check that columns and cards remain balanced and do not create excessively long scan paths.

## 7. Desktop verification

Review at representative laptop, standard desktop and wide desktop widths. Confirm:

- Content alignment and container widths are consistent.
- No stretched paragraphs or oversized empty areas.
- Grids and card proportions remain balanced.
- Navigation and action hierarchy remain clear.
- Hover and keyboard focus states work.
- Mobile/tablet behaviour has not regressed due to a desktop change.
- Global text-selection and copy boundaries hold across desktop viewports (`Ctrl+A` / `Cmd+A` and pointer drag): ordinary reading text is selectable and copyable, while header/navigation/footer, buttons, action links, tabs, filters, icons, media, metadata, complete app/tool tiles and copy-button-only prompt blocks remain excluded.

**PENDING APPROVAL:** exact desktop test widths and breakpoint matrix.

## 8. Homepage hero portrait and section connection

- At desktop-width viewports (900px and wider), the hero portrait may grow beyond its normal center-column width by a controlled amount, while staying centered and preserving the source image's aspect ratio.
- The hero's bottom padding must be zero when the portrait is intended to meet the next section. The image frame's bottom edge should align directly with the top edge of the following section; do not leave a white spacer or overlap the next section.
- Keep this desktop treatment out of phone layouts and verify it at both desktop-mode mobile browser widths and standard desktop widths.

### Desktop title/portrait layering

- When the homepage portrait overlaps the headline, keep the headline on a lower stacking layer and the portrait on a higher layer so the portrait naturally covers part of the lower headline line.
- The desktop portrait's upward visual offset must be balanced by an equal negative bottom margin so the portrait's lower edge remains flush with the following Explore Skills section.
- Keep this layering refinement scoped to desktop widths; preserve the phone/tablet implementation unless separately approved.

- Keep a visible clearance between the portrait's head and the headline. The current approved desktop adjustment uses a 12px upward visual offset with an equal negative bottom margin; this reduces the portrait overlap while keeping its lower edge flush with the following Explore Skills section. Do not increase the overlap without screenshot review.

- When the desktop hero CTA capsule appears too high on the portrait backdrop, move the entire `.rp-hero-cta-anchor` group together. Preserve the capsule-to-pointer-arrow relationship; do not reposition the white capsule and arrow independently.

- If the desktop hero CTA capsule and pointer arrow sit too low, move the complete `.rp-hero-cta-anchor` group upward together. Preserve the capsule-to-pointer-arrow relationship; do not reposition the white capsule and arrow independently.

- The latest desktop hero CTA placement uses a 20px upward offset for the complete capsule-and-arrow group. Keep the arrow attached to the capsule as one visual unit.

- The desktop homepage hero CTA uses a slightly larger capsule, buttons and pointer arrow for clearer visibility. Keep the capsule and arrow scaled as one group; this sizing adjustment is desktop-only and must not alter mobile/tablet layouts.

- Desktop hero CTA buttons should be visibly larger than the tablet treatment: 52px minimum height, 17px type, generous horizontal padding, with a 60px pointer arrow. Do not reduce the established 768px button typography/padding when adding desktop overrides.
- Latest approved desktop CTA placement uses a 28px upward offset for the complete capsule-and-arrow group; preserve their relative alignment.
- For the desktop hero CTA, visually center the white capsule over the orange portrait backdrop, not the combined capsule-plus-arrow bounding box. Offset the full group left by approximately half the arrow width while keeping the arrow attached.
- Desktop hero supporting description should sit with clear breathing room below the headline, use compact readable typography, and stay visually secondary to the portrait/title. The decorative curved pointer should remain subtle and not compete with the CTA; keep these refinements desktop-only unless separately approved.

### Quotation marks
- Use the exact approved paired curly-quote SVG silhouette used by the mobile design; do not substitute font glyphs or Material Symbols.
- The hero description uses a 28px dark symbol above the supporting copy.
- Testimonial cards use the same symbol rotated 180 degrees at the footer's far edge, 48px square and white at 15% opacity.


## Email CTA supporting points

- Show “Made for beginners”, “Tested workflows” and “Practical digital skills” in one evenly spaced horizontal row below the email form. Inset the row 22px from both sides of the email form's 640px maximum-width wrapper so the outer points clear the pill's rounded ends.
- Use the exact orange 16×16px checkmark SVG from the approved reference. Labels are muted, semibold, 13px with an 18px line height.
- Keep the points on one line without decorative cards or borders. Do not add ratings, awards, certifications or other unsupported trust claims.
- Preserve the email form, its validation and destination, heading, navigation and following marquee.


## Responsive quote-copy visibility

- The desktop three-line description and the single continuous mobile description are separate text spans. At tablet and desktop widths (640px and above), the mobile span must remain hidden even when `.rp-hero-quote-line` receives shared block/nowrap styling. Use a selector with sufficient specificity, such as `.rp-hero-quote-line.rp-hero-quote-mobile`, to prevent the mobile copy from appearing as an extra desktop line.
- At phone widths (below 640px), explicitly show the mobile span with the same specific selector. Do not change desktop copy or its approved line treatment when adjusting mobile wording or wrapping.

## Homepage hero left description block (desktop)

- Keep the left-side quote and description beside the portrait, vertically lowered to align with the portrait rather than sitting close to the headline.
- Keep the quote mark visually smaller than the description text (20px on desktop).
- Constrain the description to a compact reading width (190px) so it wraps into short lines like the reference instead of reading as a wide paragraph.
- Preserve the existing description copy, text font family, size, line height, weight and color.
- This refinement applies only at 900px and wider. Do not change phone or tablet positioning or typography.


## Desktop hero description: descending line treatment

- Keep the left-side description beside the portrait and at its approved lowered vertical position.
- Use manually controlled, left-aligned line breaks where the reference calls for a descending/stair-step right edge: each successive line should be shorter than the line above it.
- Keep the quote mark visually prominent and larger than the body text (28px desktop).
- Preserve the approved body font, size, line height, weight and color. Do not shrink the quote icon or body copy to force the line shape.
- Keep this treatment scoped to desktop widths (900px and wider); phone layout remains unchanged.


## Desktop hero quote spacing and four-line copy

- The left hero description uses four manually controlled lines, preserving the descending stair-step right edge.
- Keep a small, clear vertical gap between the quote mark and the description (8px).
- The quote mark remains 28px. The desktop description is 15px with 22px line height.
- Keep the description beside the portrait at its approved 82px lower offset.
- Keep these refinements scoped to desktop widths (900px and wider); do not change phone/tablet styles.


### Stair-step line widths: desktop hero description

- Use four explicit lines with a clearly descending right edge: first line longest, then each following line shorter.
- Approved wording order: “Practical guides to help you learn new” / “skills, create useful things,” / “and put your knowledge” / “into practice.”
- Do not let automatic wrapping determine the shape; keep each line as its own block.


## Desktop hero quote: prevent automatic wrapping

- The description must form four visible single lines with a progressively shorter right edge.
- Use explicit line lengths and prevent each line from wrapping; automatic wrapping inside a line span breaks the staircase treatment.
- Keep the first line longest, then shorten each following line.
- Preserve the full description wording, approved 15px desktop type, 22px line height, 28px quote mark, 8px quote-to-copy gap, and 82px lowered position.
- Scope the line-locking behaviour to desktop widths (900px and wider). Mobile/tablet copy remains naturally wrapped.


## Desktop hero quote mark scale

- The desktop left quote mark is 56px by 56px (double the previous 28px size), as explicitly requested.
- Keep the quote mark's existing color and icon artwork; change dimensions only.
- Keep the 15px description, 22px line height, four-line descending layout, 8px gap and 82px vertical offset unchanged.
- This 2× sizing applies only at the desktop breakpoint (900px and wider); tablet and mobile sizes remain unchanged.


## Desktop hero quote mark adjustment

- Current desktop quote mark size: 42px × 42px, reduced from 56px after visual review.
- Preserve all other approved quote layout values unless specifically changed.


## Desktop hero description — approved three-line copy

Use these exact three lines for the desktop left-side hero description:
1. Practical guides to help you learn new
2. skills, create useful things, and put
3. your knowledge into practice.

Keep each line on one row to preserve the user's chosen line arrangement. Do not add or remove words or create a fourth line. Preserve the approved quote mark size, description typography, gap and vertical position.


## Desktop hero quote mark alignment

- Align the visible left edge of the quote glyph with the first character of the description, not merely the SVG element box.
- The current desktop SVG has internal left padding, so use a small desktop-only negative left margin to align the visible mark with the text.
- Preserve the 42px icon box, 8px vertical gap and all description typography/content.


## Hero CTA arrow removal

- Do not show the decorative black curved arrow pointing toward the hero CTA buttons.
- Keep the CTA capsule and both buttons unchanged.


## Hero CTA centering

- Center the complete Explore/Guides capsule on the horizontal centerline of the portrait/hero stage.
- Use `left: 50%` with `translateX(-50%)`; vertical offsets may be applied independently.
- Do not retain the previous 30px left shift, which was only associated with the removed pointer arrow.


## Desktop hero portrait-to-headline gap correction
- Preserve the approved desktop headline exactly: wording, line breaks, alignment and typography do not change.
- The portrait is positioned 12px lower than its previous desktop placement to reduce its overlap with the headline.
- Preserve the portrait size, existing desktop visual transform, CTA placement and connection to the following section. No other desktop hero styling changes.


### Small desktop portrait size refinement

- The approved desktop-only portrait width caps are 490px from 900px viewport width and 530px from 1200px viewport width (reduced by 10px from the previous caps).
- Preserve the existing `aspect-ratio: 1 / 1`, centered position, upward 24px visual offset and matching negative bottom margin. The portrait's lower edge must remain flush with the next section (Explore Skills), with no added gap or overlap.
- Keep the existing `calc(100% + 56px)` and `calc(100% + 64px)` responsive constraints. Phone and tablet widths remain unchanged.
