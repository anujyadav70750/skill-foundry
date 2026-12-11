# Tablet Design Guidelines

**Scope:** Intermediate touch-capable viewports, including portrait and landscape tablet use.

## 1. Tablet objective

Tablet layouts must bridge mobile and desktop without looking like a stretched phone page or a squeezed desktop page. They must retain the same Skill Foundry identity, content, meaning and functionality as every other version.

## 2. Layout decisions

- Select the layout based on the actual available content width, not device names alone.
- Use more than one column only when each column has enough room for readable text and usable controls.
- Do not force a desktop grid onto a narrow tablet viewport.
- Do not keep a single mobile column when the available width would support a clearer, balanced multi-column layout.
- Maintain consistent outer gutters, section alignment and spacing rhythm.
- Keep related headings, descriptions, cards and actions visually grouped.
- Preserve the intended reading order when columns rearrange.

**PENDING APPROVAL:** tablet breakpoint boundaries, content max-width, grid column counts, gutters and section spacing.

## 3. Portrait and landscape

- Check both portrait and landscape orientations where the layout changes materially.
- Re-evaluate card widths, media crops, navigation and section height after rotation.
- Do not assume landscape automatically means the full desktop layout should be used.
- Prevent large unused gaps in portrait and prevent overly wide text lines in landscape.
- Keep menus, popovers, filters and dialogs within the visible viewport.

## 4. Typography and controls

- Use the same approved font family and type roles as mobile and desktop.
- Scale typography smoothly for the available width; do not jump to desktop-sized headings too early.
- Keep body text readable and metadata subordinate.
- Preserve the same primary/secondary action hierarchy and selection-control appearance.
- Ensure touch controls remain easy to use even if the layout becomes more compact.

**PENDING APPROVAL:** tablet typography scale, line heights, control dimensions and minimum tap-target values.

## 5. Tablet verification

Test portrait and landscape at representative widths around every approved breakpoint. Confirm:

- No horizontal overflow or clipped content.
- No awkward one-card slivers or unbalanced grids.
- Buttons and tabs remain distinct and usable.
- Navigation remains discoverable.
- Reading order remains logical.
- Theme and component states remain consistent.
- The same content and functionality are available as on mobile and desktop.
- Global text-selection boundaries hold across portrait and landscape tablet layouts: ordinary reading content remains selectable, while header/navigation/footer, buttons, controls, tabs, filters, icons, media, metadata, complete app/tool tiles and prompt text remain excluded, and the Copy Prompt control works normally.

**PENDING APPROVAL:** exact tablet test widths and breakpoint matrix.

### Quotation marks
- Use the same approved paired curly-quote SVG path as phone and desktop. In the hero description the 28px dark symbol sits above the copy, not inline.
- Testimonial cards use the same mark rotated 180 degrees as a subtle footer watermark: 44px square below 768px; 48px from 768px upward; white at 15% opacity.


## Email CTA supporting points

- Show “Made for beginners”, “Tested workflows” and “Practical digital skills” in one evenly spaced horizontal row below the email form.
- Use the exact orange 16×16px checkmark SVG from the approved reference, with muted semibold labels (12px/16px from 640px to 767px; 13px/18px from 768px upward).
- Keep the group inset 16px from both sides of the email form at tablet widths (640–767px), within the same 640px maximum-width wrapper. Distribute all three points evenly in one horizontal row without wrapping.
- Preserve the email form, its validation and destination, heading, navigation and following marquee.


## Hero quote mark alignment

- Keep the quotation symbol directly above the first description line, with its visible left edge aligned to the first word.
- Use the same stacked quote-over-copy arrangement as desktop; do not position the icon beside the paragraph.
- Preserve tablet typography and icon dimensions.


## Hero CTA arrow removal

- Do not show the decorative black curved arrow pointing toward the hero CTA buttons.
- Keep the CTA capsule and both buttons unchanged.


## Tablet hero portrait-to-headline gap correction
- Preserve the approved tablet headline exactly: wording, line breaks, alignment and typography do not change.
- The portrait is positioned 12px lower than its previous tablet placement to reduce its overlap with the headline.
- This is a gap-only adjustment. Portrait size, CTA capsule, grid layout and all other tablet styling remain unchanged.
