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


## Resource detail author/date byline

- At tablet widths (`640–767px` and intermediate landscape widths up to `1023px`), keep the shared resource header order: **title → author/date byline → hero image → description**, with the main `<h1>` title spanning the full content row naturally (`text-wrap: wrap`, `max-width: none`, `clamp(24px, 3.3vw, 31px)`, `1.24` line height, `-0.025em` tracking — avoiding an abrupt jump to desktop heading size at `768px`; balanced wrapping remains on section headings only).
- Use the unified unboxed two-line editorial block directly below the title (`14px` top gap, `20px` gap before the hero image, `18px` hero-to-description gap): `38px × 38px` circular avatar (`11px` column gap), `14px/20px` semibold author name with `15px` blue verified badge on line 1, and `12.5px/17px` medium muted plain date (no calendar icon, no pill border, no far-right stretching) `2px` below on line 2.


## Homepage Learner Reviews carousel

- Across tablet widths (`640–1023px`), keep a balanced centered card with generous side-card peeks (`tabletCardRatio: 0.56`, `tabletMaxCardWidth: 380px`, `20px` gap) instead of squeezing three narrow columns at `768px`.
- Upgrade card proportions smoothly at `640px` (`20px` radius, `20px` padding, `14px` top spacing, `17px` stars, `36px` avatar, `14px/19px` name, `11.5px/15px` role) before reaching full `768px` card tokens (`24px` radius/padding, `40px` avatar, `18px` stars, `48px` quote watermark) and `22px`/`24px` vertical viewport clearance.


## Homepage Hero & Why Learn With Skill Foundry (tablet `640–1023px`)

- **Hero (`#home`):** At `640–767px`, extend the symmetrical portrait-on-top composition (`display: contents` on `.rp-hero-left` through `767px`) with intermediate small-tablet scaling: centered portrait (`364px`, `-30px` top offset matching mobile's exact proportional clearance right under the headline baseline with zero letter overlap, `bottom: 14px` CTA anchor) above a centered description block (`64px × 2px` subtle neutral accent bar, quote icon hidden below `768px`, `14.5px/22px` `Montserrat` medium `#1D2939` copy with `max-width: 440px` and `text-wrap: balance`), followed by a centered symmetrical 2-column interactive live metric bar (`max-width: 240px` per half = `480px` centered, `1px` `#EAECF0` top hairline and `#D0D5DD` center divider, `26px/32px` `Montserrat` bold GPU-rolling counts and `13px/18px` semibold `#3F4756` labels, directional micro-arrows and bottom rule hidden below `768px`): left **02 / Live Resources** (with `7px` brand-orange `#FD5623` breathing pulse dot, linking to `/resources/`) and right **5 stars + 04 Tracks / Categories** (smooth-scrolling to `#services`). At `768–1023px`, switch to the explicit 3-column grid (`minmax(0, 1fr) minmax(0, 2fr) minmax(0, 1fr)`, `padding-bottom: 0` flush into Explore Skills, `width: min(400px, 100%)` portrait, `-30px` top offset at `768–899px` and `-34px` at `900–1023px`, `bottom: 18px` CTA anchor), flanked diagonally by the left `28px` quote mark + 3-line descending staircase description (`12px/18px` at `768px`, `13.5px/20px` at `900px`, `Montserrat` medium `#1D2939`, `28px–36px` vertical gap above the interactive **02 / Live Resources** link with `7px` orange breathing beacon, subtle `north_east` micro-arrow, `24px–28px` bold count and `12.5px–13.5px` semibold label) and the slightly elevated right interactive **5 stars + 04 Tracks / Categories** link (`padding-bottom: 52px–60px`, smooth-scrolls to `#services`, `24px–28px` bold count, subtle `south` micro-arrow, `118px–134px` dark underline with animated orange sweep on pointer-fine hover). Include GPU-only choreographed entrance (`rp-hero-rise`), gentle ambient spark/star float, and tactile CTA capsule feedback (`prefers-reduced-motion` compliant).
- **Why Learn With Skill Foundry (`#about`):** Switch to an explicit 2-column grid (`minmax(0, 5fr) minmax(0, 7fr)`) at `640px` so column gaps never squeeze the portrait track, with smooth intermediate scaling (`min(212px, 100%)` portrait and `28px/35px` heading at `640–767px`; `min(264px, 100%)` portrait and `34px/42px` heading at `768–1023px`, `14px–15px` body copy, `44px–46px` CTA height), displaying **`100%` / `Tested Workflows`** (smooth scroll count-up `0% → 100%`, `prefers-reduced-motion` compliant) and **`Free` / `Practical Guides`**.


## Primary navigation bar (tablet `640–1023px`)

- At `640–767px`, keep the compact floating pill with `24px` outer gutters, `8px 20px` inner padding, `30px` brand badge (`16.5px` brand name), and a `36px × 36px` menu toggle button.
- Starting at `768px`, display all 6 inline navigation links in a centered 3-column grid (`minmax(0, 1fr) auto minmax(0, 1fr)`) so **SF Skill Foundry** stays dead-center above the centered Hero headline despite asymmetric left/right link widths:
  - `768–899px`: `24px` outer gutters, `8px 14px` pill padding, `12px` column gap, `4px` link gap, `7px 11px` link padding (`12.5px` label), `30px` badge + `16px/22px` brand name.
  - `900–1023px`: `28px` outer gutters, `9px 18px` pill padding, `16px` column gap, `6px` link gap, `8px 13px` link padding (`13px` label), `33px` badge + `17px/24px` brand name.
- Scope hover color transitions to `@media (hover: hover) and (pointer: fine)` to prevent sticky hover highlights on touch tablets.


