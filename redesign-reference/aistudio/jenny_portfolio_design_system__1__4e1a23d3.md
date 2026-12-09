---
name: "Jenny Portfolio - Design System"
description: "High-contrast light-and-charcoal personal portfolio design system with vibrant orange accents for a product designer."
---

## Overview

A crisp, confident personal portfolio design system built for a senior product designer. It pairs clean white editorial sections with deep charcoal showcase bands (`#171717`) and energetic vibrant orange (`#FD5623`) focal moments. The aesthetic balances approachable warmth—rounded pill navigation, circular portrait frames, and playful directional accents—with disciplined typographic hierarchy and structured case-study presentation.

## Colors

The palette contrasts pure white (`#FFFFFF`) and soft cool gray (`#F2F4F7`) light sections against rich charcoal (`#171717`) dark showcase bands, punctuated by vibrant orange (`#FD5623`) for brand identity, active states, and primary calls to action. Accessible `primary` (`#AC2D00`) ensures body-sized text on orange meets WCAG AA contrast, while `brand-orange` (`#FD5623`) carries large display highlights, geometric backdrops, and interactive badges.

```yaml
colors:
  brand-orange: "#FD5623"
  brand-orange-dark: "#D73B03"
  brand-orange-tint: "#FFEDE8"
  charcoal: "#171717"
  on-charcoal: "#FFFFFF"
  charcoal-card: "#262626"
  on-charcoal-card: "#FFFFFF"
  charcoal-muted: "#98A2B3"
  charcoal-border: "#343434"
  surface-subtle: "#F2F4F7"
  on-surface-muted: "#667085"
  light:
    primary: "#AC2D00"
    on-primary: "#FFFFFF"
    primary-container: "#D73B03"
    on-primary-container: "#FFFBFF"
    secondary: "#9E4126"
    on-secondary: "#FFFFFF"
    background: "#FFFFFF"
    on-background: "#171717"
    surface: "#FFFFFF"
    on-surface: "#171717"
    surface-variant: "#F2F4F7"
    on-surface-variant: "#667085"
    outline: "#E4E7EC"
    outline-variant: "#D0D5DD"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
  dark:
    primary: "#FFB5A0"
    on-primary: "#601500"
    primary-container: "#FF5724"
    on-primary-container: "#521000"
    secondary: "#FFB5A0"
    on-secondary: "#601500"
    background: "#171717"
    on-background: "#FFFFFF"
    surface: "#171717"
    on-surface: "#FFFFFF"
    surface-variant: "#262626"
    on-surface-variant: "#98A2B3"
    outline: "#343434"
    outline-variant: "#475467"
    error: "#FFB4AB"
    on-error: "#690005"
```

## Typography

**Plus Jakarta Sans** drives both display headlines and body copy, delivering geometric clarity, open counters, and strong weight contrast between bold 700-weight headings and 400/500-weight descriptions. **Source Code Pro** is reserved for technical metadata if needed. Every level above `32px` includes a `-mobile` counterpart.

```yaml
typography:
  display-xl:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 72px
    letterSpacing: -1.5px
  display-xl-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

The page uses a centered `1200px` max-width container with generous horizontal padding (`24px` on mobile, `48px` on desktop) and full-bleed or wide rounded-3xl section bands (`#171717` charcoal and `#F2F4F7` subtle gray) to create unmistakable rhythm between light and dark content blocks.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 72px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved primarily through alternating surface polarity—pure white, soft cool gray (`#F2F4F7`), and deep charcoal (`#171717` / `#262626`)—paired with crisp hairline borders (`1px solid`) and soft ambient shadows only on floating pill controls and overlapping action buttons.

## Shapes

Generous pill and rounded-rectangle geometry unifies the interface: full-pill (`9999px`) navigation bars, badges, and buttons; `24px`–`32px` rounded corners on dark section bands and showcase cards; and circular (`9999px`) icon action buttons.

```yaml
rounded:
  sm: 8px
  DEFAULT: 16px
  md: 20px
  lg: 24px
  xl: 32px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are snappy and tactile: `150ms` ease-out on button fills, link colors, and circular arrow rotations, and `250ms` cubic-bezier transitions on carousel slides and card hover lifts. Respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, confident, and direct. First-person portfolio voice ("I'm Jenny", "My Services", "Let's Discuss") without buzzword fluff.
- **Capitalisation:** Title Case for section headings, navigation items, and primary CTAs; Sentence case for descriptions and testimonial quotes.
- **Numbers & metrics:** Crisp, scannable proof points (`450+`, `10 Years`, `600+`, `50+`, `5.0`, `4.9/5`) styled with `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
