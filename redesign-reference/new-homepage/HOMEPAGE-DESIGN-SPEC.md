# HOMEPAGE-DESIGN-SPEC.md

> **Single Source of Truth — Permanent Homepage Design & Engineering Specification**  
> **Project:** Jenny — Product Designer Portfolio (`metadata.json`)  
> **Framework & Styling:** React 19 + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`) + Vite  
> **Primary Authority Rule:** Every value in this document is derived directly from the live source code (`/src/**`, `/index.html`, `/vite.config.ts`). Whenever any design, layout, typography, colour, spacing, asset, animation, or interaction change is made to the homepage, this file **must** be updated in the same task in accordance with `/AGENTS.md`.

---

## Table of Contents

- [Section A: Design System](#section-a-design-system)
  - [A.1 Colour Palette & Tokens](#a1-colour-palette--tokens)
  - [A.2 Font Families & Font-Loading Configuration](#a2-font-families--font-loading-configuration)
  - [A.3 Typography Scale (Theme Tokens & Component-Level Scales)](#a3-typography-scale-theme-tokens--component-level-scales)
  - [A.4 Spacing System (Tokens, Margins, Padding & Gaps)](#a4-spacing-system-tokens-margins-padding--gaps)
  - [A.5 Container Widths & Maximum Widths](#a5-container-widths--maximum-widths)
  - [A.6 Border Radius, Border Thickness, Masks & Shadows](#a6-border-radius-border-thickness-masks--shadows)
  - [A.7 Icons & Custom SVGs](#a7-icons--custom-svgs)
  - [A.8 Animation, Transition Durations & Easing Functions](#a8-animation-transition-durations--easing-functions)
- [Section B: Responsive Design Architecture](#section-b-responsive-design-architecture)
  - [B.1 Breakpoint System](#b1-breakpoint-system)
  - [B.2 Cross-Breakpoint Typography Matrix](#b2-cross-breakpoint-typography-matrix)
  - [B.3 Cross-Breakpoint Section Spacing & Geometry Matrix](#b3-cross-breakpoint-section-spacing--geometry-matrix)
  - [B.4 Responsive Visibility, Reordering & Layout Shifts](#b4-responsive-visibility-reordering--layout-shifts)
- [Section C: Individual Homepage Sections](#section-c-individual-homepage-sections)
  - [C.1 Header and Navigation (`src/components/Header.tsx`)](#c1-header-and-navigation-srccomponentsheadertsx)
  - [C.2 Hero Section (`src/components/HeroSection.tsx`)](#c2-hero-section-srccomponentsherosectiontsx)
  - [C.3 Services Section (`src/components/ServicesSection.tsx`)](#c3-services-section-srccomponentsservicessectiontsx)
  - [C.4 Work Experience Section (`src/components/ExperienceSection.tsx`)](#c4-work-experience-section-srccomponentsexperiencesectiontsx)
  - [C.5 About / Why Hire Me Section (`src/components/WhyHireMeSection.tsx`)](#c5-about--why-hire-me-section-srccomponentswhyhiremesectiontsx)
  - [C.6 Portfolio Section (`src/components/PortfolioSection.tsx`)](#c6-portfolio-section-srccomponentsportfoliosectiontsx)
  - [C.7 Testimonials Section (`src/components/TestimonialsSection.tsx`)](#c7-testimonials-section-srccomponentstestimonialssectiontsx)
  - [C.8 Project Discussion CTA Section (`src/components/ProjectDiscussSection.tsx`)](#c8-project-discussion-cta-section-srccomponentsprojectdiscusssectiontsx)
  - [C.9 Tilted Skills Marquee Banner (`src/components/ProjectDiscussSection.tsx`)](#c9-tilted-skills-marquee-banner-srccomponentsprojectdiscusssectiontsx)
  - [C.10 Blog Section (`src/components/BlogSection.tsx`)](#c10-blog-section-srccomponentsblogsectiontsx)
  - [C.11 Footer Section (`src/components/Footer.tsx`)](#c11-footer-section-srccomponentsfootertsx)
- [Section D: Interaction and Behaviour Specification](#section-d-interaction-and-behaviour-specification)
  - [D.1 Navigation & Mobile Menu State Machine](#d1-navigation--mobile-menu-state-machine)
  - [D.2 Buttons, Anchor Links & Scroll Offsets](#d2-buttons-anchor-links--scroll-offsets)
  - [D.3 Infinite Carousel Engine (`src/components/InfiniteCarousel.tsx`)](#d3-infinite-carousel-engine-srccomponentsinfinitecarouseltsx)
  - [D.4 Progressive Image Loading & Error Fallback (`src/components/OptimizedImage.tsx`)](#d4-progressive-image-loading--error-fallback-srccomponentsoptimizedimagetsx)
  - [D.5 Forms & Implemented vs. Demonstration Functionality](#d5-forms--implemented-vs-demonstration-functionality)
- [Section E: Assets & Media Registry](#section-e-assets--media-registry)
  - [E.1 Active Production WebP Image Assets (`/src/assets/images/`)](#e1-active-production-webp-image-assets-srcassetsimages)
  - [E.2 Reference Screenshots & Historical Archives (`/public/assets/aistudio/`)](#e2-reference-screenshots--historical-archives-publicassetsaistudio)
  - [E.3 Build Pipeline & Asset Replacement Rules](#e3-build-pipeline--asset-replacement-rules)
  - [E.4 External Skill Foundry Resource Previews](#e4-external-skill-foundry-resource-previews)
- [Section F: Change Log & Maintenance Ledger](#section-f-change-log--maintenance-ledger)

---

## Section A: Design System

### A.1 Colour Palette & Tokens

Defined in `/src/index.css` inside `@theme` (lines 3–50) and applied across components via semantic utility classes or arbitrary hex classes.

#### 1. Core Brand & Surface Tokens (`@theme` in `/src/index.css`)

| CSS Variable / Tailwind Token | HEX | RGB | Usage in Implementation |
| :--- | :--- | :--- | :--- |
| `2026-12-06` | `/src/components/ServicesSection.tsx`, `/src/data/portfolioData.ts`, `/HOMEPAGE-DESIGN-SPEC.md` | Replaced the four unrelated portfolio demo service cards with the approved Skill Foundry category cards (`AI Video`, `AI Images`, `Automation`, `Video Editing`); made each full card a native link to its matching filtered resource-library URL; centered `AI Video` on first load; changed the header to `Explore Skills` with a concise Skill Foundry description; bound the two published AI Video thumbnails (car transition and medieval knight), using the existing Skill Foundry placeholder only for the missing third preview and categories without published resources; preserved the existing card stack, carousel dimensions, responsive layout, colours, typography, and spacing. Updated Sections C.3, D.2, D.3, E.3, E.4, and F. |
| `--color-brand-orange` | `#FD5623` | `rgb(253, 86, 35)` | Primary brand accent: active nav pills, logo circle badges, highlighted words (`Jenny`, `Services`, `Hire Me`, `Portfolio`, `My Results`, `Let’s Discuss`, `Connect`, Footer copyright `Jenny`), 5-star icons, center Service card fill, active Portfolio & Blog card corner arrow buttons, Blog author/date dots, Experience orange timeline nodes, Project Discuss filled envelope badge & trust checkmark SVGs & `focus-within:border-brand-orange`, tilted marquee background & stars, primary CTA buttons, Footer column headings, and Footer `focus-visible` outlines. |
| `--color-brand-orange-dark` | `#D73B03` | `rgb(215, 59, 3)` | Secondary dark orange token (also mapped to `--color-light-primary-container`). |
| `--color-brand-orange-tint` | `#FFEDE8` | `rgb(255, 237, 232)` | Soft peach tint token defined in `@theme`. |
| `--color-charcoal` | `#171717` | `rgb(23, 23, 23)` | Primary dark background for Header nav pill, mobile menu dropdown, Services section, Testimonials section, non-center Portfolio & Blog card corner arrow buttons, and Footer section. |
| `--color-on-charcoal` | `#FFFFFF` | `rgb(255, 255, 255)` | Pure white foreground text and icons on charcoal and brand-orange surfaces (including Footer newsletter input text). |
| `--color-charcoal-card` | `#262626` | `rgb(38, 38, 38)` | Elevated dark card surface: mobile hamburger button, non-center Service cards, Service image inner frame, Testimonial cards, Footer social icon circles, Footer newsletter pill input container, and dark-mode image shimmer skeleton. |
| `--color-on-charcoal-card` | `#FFFFFF` | `rgb(255, 255, 255)` | Foreground text on `--color-charcoal-card`. |
| `--color-charcoal-muted` | `#D0D5DD` | `rgb(208, 213, 221)` | Muted light grey text on dark surfaces (Footer newsletter placeholder at `80%`, Footer copyright bar, dark-mode `OptimizedImage` fallback text, and Testimonial quote watermark icon at `40%` opacity `text-charcoal-muted/40`). |
| `--color-charcoal-border` | `#343434` | `rgb(52, 52, 52)` | Hairline borders on dark charcoal surfaces: Services header horizontal divider, non-center Service cards, all Testimonial cards, Footer social circles, Footer newsletter pill border, and Footer horizontal section dividers. |
| `--color-surface-subtle` | `#F2F4F7` | `rgb(242, 244, 247)` | Light cool grey surface: Why Hire Me section background, Portfolio card image frames, Portfolio tag pills, Blog image frames, Blog category pills, Hero `Hire Me` button hover fill, and light-mode image shimmer/fallback surface. |
| `--color-on-surface-muted` | `#475467` | `rgb(71, 84, 103)` | Muted text on light surfaces (`OptimizedImage` fallback text/icon for `light` and `transparent` tones). |

#### 2. Extended Light & Dark Theme Tokens (`@theme` in `/src/index.css`)

| CSS Variable / Tailwind Token | HEX | RGB | Usage in Implementation |
| :--- | :--- | :--- | :--- |
| `--color-light-primary` | `#AC2D00` | `rgb(172, 45, 0)` | Hover state background (`hover:bg-light-primary` / `group-hover:bg-light-primary`) for all `bg-brand-orange` primary buttons (`Hero Portfolio`, `Why Hire Me CTA`, `Portfolio See More`, `Portfolio center corner arrow`, `Project Discuss Book Call`, `Blog View All`, `Blog center corner arrow`, `Footer Hire me`, `Footer newsletter send`). |
| `--color-light-on-primary` | `#FFFFFF` | `rgb(255, 255, 255)` | Text on `--color-light-primary`. |
| `--color-light-primary-container` | `#D73B03` | `rgb(215, 59, 3)` | Theme token defined in `@theme`. |
| `--color-light-on-primary-container` | `#FFFBFF` | `rgb(255, 251, 255)` | Theme token defined in `@theme`. |
| `--color-light-secondary` | `#9E4126` | `rgb(158, 65, 38)` | Theme token defined in `@theme`. |
| `--color-light-on-secondary` | `#FFFFFF` | `rgb(255, 255, 255)` | Theme token defined in `@theme`. |
| `--color-light-background` | `#FFFFFF` | `rgb(255, 255, 255)` | Page background token. |
| `--color-light-on-background` | `#171717` | `rgb(23, 23, 23)` | Primary dark text token. |
| `--color-light-surface` | `#FFFFFF` | `rgb(255, 255, 255)` | Pure white background used on `<body>`, Hero `"Hello!"` badge, Hero CTA pill container, Why Hire Me portrait ring (`ring-light-surface`), Project Discuss email pill bar, and Tilted Marquee inner ribbon. |
| `--color-light-on-surface` | `#171717` | `rgb(23, 23, 23)` | Primary dark text/stroke on light surfaces (`<body>`, Why Hire Me decorative spark SVG). |
| `--color-light-surface-variant` | `#F2F4F7` | `rgb(242, 244, 247)` | Theme token defined in `@theme`. |
| `--color-light-on-surface-variant` | `#475467` | `rgb(71, 84, 103)` | Theme token defined in `@theme`. |
| `--color-light-outline` | `#E4E7EC` | `rgb(228, 231, 236)` | Subtle light border token used on Hero CTA pill wrapper and Portfolio showcase image cards. |
| `--color-light-outline-variant` | `#D0D5DD` | `rgb(208, 213, 221)` | Border token used on Why Hire Me metrics vertical divider (`border-l border-light-outline-variant`). |
| `--color-light-error` | `#BA1A1A` | `rgb(186, 26, 26)` | Theme token defined in `@theme`. |
| `--color-light-on-error` | `#FFFFFF` | `rgb(255, 255, 255)` | Theme token defined in `@theme`. |
| `--color-dark-primary` | `#FFB5A0` | `rgb(255, 181, 160)` | Theme token defined in `@theme`. |
| `--color-dark-on-primary` | `#601500` | `rgb(96, 21, 0)` | Theme token defined in `@theme`. |
| `--color-dark-primary-container` | `#FF5724` | `rgb(255, 87, 36)` | Theme token defined in `@theme`. |
| `--color-dark-on-primary-container` | `#521000` | `rgb(82, 16, 0)` | Theme token defined in `@theme`. |
| `--color-dark-secondary` | `#FFB5A0` | `rgb(255, 181, 160)` | Theme token defined in `@theme`. |
| `--color-dark-on-secondary` | `#601500` | `rgb(96, 21, 0)` | Theme token defined in `@theme`. |
| `--color-dark-background` | `#171717` | `rgb(23, 23, 23)` | Theme token defined in `@theme`. |
| `--color-dark-on-background` | `#FFFFFF` | `rgb(255, 255, 255)` | Theme token defined in `@theme`. |
| `--color-dark-surface` | `#171717` | `rgb(23, 23, 23)` | Theme token defined in `@theme`. |
| `--color-dark-on-surface` | `#FFFFFF` | `rgb(255, 255, 255)` | Theme token defined in `@theme`. |
| `--color-dark-surface-variant` | `#262626` | `rgb(38, 38, 38)` | Theme token defined in `@theme`. |
| `--color-dark-on-surface-variant` | `#D0D5DD` | `rgb(208, 213, 221)` | Theme token defined in `@theme`. |
| `--color-dark-outline` | `#343434` | `rgb(52, 52, 52)` | Theme token defined in `@theme`. |
| `--color-dark-outline-variant` | `#475467` | `rgb(71, 84, 103)` | Theme token defined in `@theme`. |
| `--color-dark-error` | `#FFB4AB` | `rgb(255, 180, 171)` | Theme token defined in `@theme`. |
| `--color-dark-on-error` | `#690005` | `rgb(105, 0, 5)` | Theme token defined in `@theme`. |

#### 3. Component-Specific Direct HEX & Opacity Values Used in Code

| Direct Class / Property | HEX / RGBA | RGB / Opacity | Exact Component Location |
| :--- | :--- | :--- | :--- |
| `text-[#171717]` / `border-[#171717]` | `#171717` | `rgb(23, 23, 23)` | Primary headings, stat counters, labels, Hero `"Hello!"` pill `border-[1.25px]`, Hero shoulder star & curved arrow SVGs, Hero `Hire Me` button `border-[1.5px]`, and Hero `Expert` underline `border-b-[1.5px]` across `HeroSection`, `ExperienceSection`, `WhyHireMeSection`, `PortfolioSection`, `ProjectDiscussSection`, `BlogSection`. |
| `text-[#1D2939]` | `#1D2939` | `rgb(29, 41, 57)` | Deep slate used on Hero quote text, Portfolio tag pills, Project Discuss trust labels, Blog category pills. |
| `text-[#262626]` / `placeholder:text-[#262626]` | `#262626` | `rgb(38, 38, 38)` | Crisp high-contrast neutral charcoal used on Experience descriptions (`ExperienceSection.tsx`), Why Hire Me body description (`13.6:1` contrast on `#F2F4F7`, optical mirror of `#E4E7EC` `14.5:1` on `#171717` in Services), and Project Discuss email input placeholder (`#project-email-input`). |
| `text-[#3F4756]` | `#3F4756` | `rgb(63, 71, 86)` | Muted slate used on Hero `"Client Served"` & `"Expert"` labels, Experience date periods, Why Hire Me stat labels, Portfolio description, and Blog author/date metadata. |
| `text-[#D0D5DD]` | `#D0D5DD` | `rgb(208, 213, 221)` | Testimonial role subtitle (`TestimonialsSection.tsx`). |
| `text-[#E4E7EC]` | `#E4E7EC` | `rgb(228, 231, 236)` | Services subtitle (`ServicesSection.tsx`), Testimonials subtitle & non-center quote text (`TestimonialsSection.tsx`), and Footer bio, nav links, and contact links (`Footer.tsx`). |
| `border-[#98A2B3]` | `#98A2B3` | `rgb(152, 162, 179)` | Visible medium-slate `1.25px` stadium outline around the Project Discuss email pill form (`#project-cta-form` in `ProjectDiscussSection.tsx`). |
| `bg-[#FFE2D9]` | `#FFE2D9` | `rgb(255, 226, 217)` | Warm soft peach circular badge surrounding the filled orange envelope SVG inside `#project-cta-form` (`ProjectDiscussSection.tsx`). |
| `stroke="#525252"` | `#525252` | `rgb(82, 82, 82)` | Outer dashed ring of Work Experience timeline nodes (`ExperienceSection.tsx`). |
| `#667085` | `#667085` | `rgb(102, 112, 133)` | Vertical dotted connector line radial-gradient dot color in `.experience-dotted-line` (`/src/index.css` line 246). |
| `border-on-charcoal/25` | `rgba(255, 255, 255, 0.25)` | White at `25%` opacity | Center Service card header bottom border (`ServicesSection.tsx`). |
| `ring-black/25` / `ring-black/20` | `rgba(0, 0, 0, 0.25)` / `0.20` | Black at `25%` / `20%` opacity | Crisp hairline separation rings around the 3 stacked `16:9` Service resource thumbnail cards (`ServicesSection.tsx`). |
| `text-charcoal-muted/40` | `rgba(208, 213, 221, 0.40)` | `#D0D5DD` at `40%` opacity | Large decorative `format_quote` icon in Testimonial cards (`TestimonialsSection.tsx`). |
| `placeholder:text-charcoal-muted/80` | `rgba(208, 213, 221, 0.80)` | `#D0D5DD` at `80%` opacity | Footer newsletter email input placeholder (`Footer.tsx`). |
| `bg-surface-subtle/60` | `rgba(242, 244, 247, 0.60)` | `#F2F4F7` at `60%` opacity | `shimmerClass` mapping in `OptimizedImage.tsx` for `tone="transparent"` (unused when shimmer is suppressed on transparent cutouts). |

---

### A.2 Font Families & Font-Loading Configuration

#### 1. Google Fonts Stylesheets (`/index.html` lines 18–27)
- **Preconnects:**
  - `<link rel="preconnect" href="https://fonts.googleapis.com" />`
  - `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />`
- **Text Fonts Stylesheet:**
  - `https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700&family=Urbanist:wght@400;500;600;700&display=swap`
  - Loads **Montserrat** (weights `500`, `600`, `700`) and **Urbanist** (weights `400`, `500`, `600`, `700`) with `font-display: swap`.
- **Icon Font Stylesheet:**
  - `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block`

#### 2. Font Family Theme Tokens (`/src/index.css` lines 69–75)

| Tailwind Class | CSS Variable | Value | Actual Usage Across Components |
| :--- | :--- | :--- | :--- |
| `font-display` | `--font-display` | `"Urbanist", sans-serif` | Theme token defined in `@theme`. |
| `font-headline` | `--font-headline` | `"Urbanist", sans-serif` | Header `"J"` badge and `"Jenny"` brand wordmark (`Header.tsx`). |
| `font-title` | `--font-title` | `"Urbanist", sans-serif` | Theme token defined in `@theme`. |
| `font-body` | `--font-body` | `"Urbanist", sans-serif` | `<body>` default font (`/index.html`). |
| `font-label` | `--font-label` | `"Urbanist", sans-serif` | Header nav links (`Header.tsx`). |
| `font-experience` | `--font-experience` | `"Montserrat", sans-serif` | Applied with `subpixel-antialiased` as the root section font on `HeroSection`, `ServicesSection`, `ExperienceSection`, `WhyHireMeSection`, `PortfolioSection`, `TestimonialsSection`, `ProjectDiscussSection` (both CTA and Marquee), `BlogSection`, and `Footer`. |

---

### A.3 Typography Scale (Theme Tokens & Component-Level Scales)

Defined in `/src/index.css` (lines 77–147):

| Token Utility Class | Font Size | Line Height | Letter Spacing | Font Weight |
| :--- | :--- | :--- | :--- | :--- |
| `text-display-xl` | `64px` | `72px` | `-1.25px` | `700` |
| `text-display-xl-mobile` | `32px` | `38px` | `-0.5px` | `700` |
| `text-display-lg` | `44px` | `52px` | `-0.75px` | `700` |
| `text-display-lg-mobile` | `28px` | `34px` | `-0.5px` | `700` |
| `text-headline-lg` | `36px` | `44px` | `-0.5px` | `700` |
| `text-headline-lg-mobile` | `24px` | `32px` | `-0.25px` | `700` |
| `text-headline-md` | `28px` | `36px` | `-0.25px` | `700` |
| `text-headline-sm` | `22px` | `30px` | `0px` | `600` |
| `text-title-md` | `18px` | `26px` | `0px` | `600` |
| `text-body-lg` | `16px` | `24px` | `0px` | `500` |
| `text-body-md` | `15px` | `23px` | `0px` | `500` |
| `text-label-lg` | `15px` | `20px` | `0px` | `600` |
| `text-label-md` | `13px` | `18px` | `0px` | `600` |
| `text-label-sm` | `12px` | `16px` | `0.2px` | `500` |

*(Note: Components inside `<main>` use precision responsive arbitrary typography classes such as `text-[20px] leading-[27px] md:text-[40px] md:leading-[48px]` to fine-tune mobile, tablet, and desktop proportions. Every exact component-level value is catalogued in Section B.2 and Section C.)*

---

### A.4 Spacing System (Tokens, Margins, Padding & Gaps)

Defined in `/src/index.css` (lines 59–67):

| Spacing Token | CSS Variable | Pixel Value | Common Tailwind Utilities |
| :--- | :--- | :--- | :--- |
| `gutter-xs` | `--spacing-gutter-xs` | `4px` | `gap-gutter-xs`, `p-gutter-xs`, `mb-gutter-xs`, `pt-gutter-xs` |
| `gutter-sm` | `--spacing-gutter-sm` | `8px` | `mx-gutter-sm`, `gap-gutter-sm`, `mb-gutter-sm` |
| `gutter-md` | `--spacing-gutter-md` | `16px` | `px-gutter-md`, `pt-gutter-md`, `gap-gutter-md`, `mb-gutter-md`, `py-gutter-md` |
| `gutter-lg` | `--spacing-gutter-lg` | `24px` | `mx-gutter-lg`, `px-gutter-lg`, `p-gutter-lg`, `gap-gutter-lg`, `mt-gutter-lg`, `pt-gutter-lg` |
| `gutter-xl` | `--spacing-gutter-xl` | `32px` | `px-gutter-xl`, `pt-gutter-xl`, `pb-gutter-xl`, `py-gutter-xl`, `gap-gutter-xl`, `mb-gutter-xl`, `mt-gutter-xl` |
| `section-sm` | `--spacing-section-sm` | `48px` | `pt-section-sm` |
| `section-lg` | `--spacing-section-lg` | `72px` | `py-section-lg`, `pt-section-lg` |
| `page-margin` | `--spacing-page-margin` | `24px` | Defined in `@theme` |

---

### A.5 Container Widths & Maximum Widths

| Container Class | Max Width | Applied In |
| :--- | :--- | :--- |
| `max-w-6xl` | `1152px` (`72rem`) | `Header` nav pill & mobile dropdown, `HeroSection`, `ServicesSection` inner container, `ExperienceSection` inner container, `PortfolioSection`, `TestimonialsSection` inner container, `BlogSection`, `Footer` inner container. |
| `max-w-5xl` | `1024px` (`64rem`) | `WhyHireMeSection` inner 12-column grid container. |
| `max-w-4xl` | `896px` (`56rem`) | `HeroSection` `<h1>` headline constraint, `ProjectDiscussSection` outer section container. |
| `max-w-2xl` | `672px` (`42rem`) | `PortfolioSection` `#portfolio-desc` paragraph constraint. |
| `max-w-[640px]` | `640px` | `ProjectDiscussSection` shared width wrapper (`w-full max-w-[640px] mx-auto`) containing `#project-cta-form` email pill bar and the 3 trust signals below it. |
| `max-w-xl` | `576px` (`36rem`) | `PortfolioSection` title row constraint. |
| `max-w-lg` | `512px` (`32rem`) | `TestimonialsSection` header subtitle paragraph. |
| `max-w-md` | `448px` (`28rem`) | `ServicesSection` desktop subtitle (`md:max-w-md`), `WhyHireMeSection` description paragraph. |
| `max-w-sm` | `384px` (`24rem`) | `WhyHireMeSection` 2-column metrics grid, `Footer` brand bio paragraph. |
| `max-w-xs` | `320px` (`20rem`) | `HeroSection` quote text (`sm:max-w-xs`). |

---

### A.6 Border Radius, Border Thickness, Masks & Shadows

#### 1. Theme Border Radius Tokens (`/src/index.css` lines 51–57)
> **Important Note on Tailwind v3 Stitch Mapping:** In `/src/index.css`, `--radius-xl` (`32px`) is intentionally larger than `--radius-2xl` (`16px`).

| Utility Class | CSS Variable / Arbitrary | Exact Radius | Applied In |
| :--- | :--- | :--- | :--- |
| `rounded-xs` | Tailwind v4 default (`0.125rem`) | `2px` | Keyboard `focus-visible` outline rounding on Footer navigation links, contact links, and bottom copyright/legal links (`Footer.tsx`). |
| `rounded-sm` | `--radius-sm` | `8px` | Defined in `@theme`. |
| `rounded-[14px]` | Arbitrary | `14px` | Mobile Blog post thumbnail container (`rounded-[14px] md:rounded-lg`). |
| `rounded-2xl` / `rounded-t-2xl` | `--radius-2xl` | `16px` | Service card stacked decorative top layers & image container (`rounded-t-2xl`). |
| `rounded-[16px]` | Arbitrary | `16px` | Mobile Testimonial card (`rounded-[16px] md:rounded-lg`). |
| `rounded-[18px]` | Arbitrary | `18px` | Mobile Service card body (`rounded-[18px] md:rounded-xl`), Mobile Portfolio showcase card (`rounded-[18px] md:rounded-xl`). |
| `rounded-md` | `--radius-md` | `20px` | Defined in `@theme`. |
| `rounded-[22px]` / `rounded-t-[22px]` | Arbitrary | `22px` | Mobile dark/tinted section containers: `ServicesSection`, `WhyHireMeSection`, `TestimonialsSection`, and `Footer` (`rounded-t-[22px]`). |
| `rounded-lg` | `--radius-lg` | `24px` | Mobile dropdown menu (`Header`), desktop Testimonial cards (`md:rounded-lg`), desktop Blog image thumbnails (`md:rounded-lg`). |
| `rounded-xl` / `rounded-t-xl` | `--radius-xl` | `32px` | Desktop section & card containers: `ServicesSection` (`md:rounded-xl`), Service card bodies (`md:rounded-xl`), `WhyHireMeSection` (`md:rounded-xl`), Portfolio showcase cards (`md:rounded-xl`), `TestimonialsSection` (`md:rounded-xl`), and `Footer` (`md:rounded-t-xl`). |
| `rounded-full` | `--radius-full` | `9999px` | All pills, circular badges, avatars, and action buttons. |

#### 2. Custom CSS Masks & Dotted Patterns (`/src/index.css` lines 190–250)
- **`.service-card-cutout` (Bottom-Right Inverted Circular Corner Cutout — Shared by `ServicesSection` & `PortfolioSection`):**
  - **Mobile (`< 768px`):**
    ```css
    radial-gradient(circle 28px at calc(100% - 20px) calc(100% - 20px), transparent 27px, black 28px)
    ```
    Carves a `28px`-radius transparent circular notch centered at `(100% - 20px, 100% - 20px)` to frame the `40px × 40px` (`w-10 h-10`) mobile corner arrow button with an `8px` gap ring.
  - **Tablet & Desktop (`>= 768px`):**
    ```css
    radial-gradient(circle 46px at calc(100% - 32px) calc(100% - 32px), transparent 45px, black 46px)
    ```
    Carves a `46px`-radius transparent circular notch centered at `(100% - 32px, 100% - 32px)` to frame the `64px × 64px` (`md:w-16 md:h-16`) desktop corner arrow button with a `14px` gap ring.
- **`.blog-card-cutout` (Proportional Bottom-Right Inverted Circular Corner Cutout — Used by `BlogSection`):**
  - **Mobile (`< 768px`):**
    ```css
    radial-gradient(circle 25px at calc(100% - 18px) calc(100% - 18px), transparent 24px, black 25px)
    ```
    Carves a `25px`-radius transparent circular notch centered at `(100% - 18px, 100% - 18px)` to frame the `36px × 36px` (`w-9 h-9`) mobile blog corner arrow button with a `7px` gap ring.
  - **Tablet & Desktop (`>= 768px`):**
    ```css
    radial-gradient(circle 34px at calc(100% - 24px) calc(100% - 24px), transparent 33px, black 34px)
    ```
    Carves a `34px`-radius transparent circular notch centered at `(100% - 24px, 100% - 24px)` to frame the `48px × 48px` (`md:w-12 md:h-12`) desktop blog corner arrow button with a `10px` gap ring.
- **`.experience-dotted-line` (Timeline Vertical Connector):**
  - `width: 4px;`
  - `background-image: radial-gradient(circle, #667085 1.15px, transparent 1.25px);`
  - `background-size: 4px 6px; background-repeat: repeat-y; background-position: center top;`

#### 3. Shadows
- `shadow-lg`: Header desktop/mobile nav bar, mobile dropdown menu, Hero floating white CTA pill container, active center Testimonial card.
- `shadow-[0_12px_28px_rgba(23,23,23,0.12)]`: Elevated circular portrait frame in `WhyHireMeSection`.
- `shadow-[0_6px_16px_rgba(253,86,35,0.24)]`: Bold brand-orange CTA pills in `WhyHireMeSection` (`Hire Me`) and `Footer` (`Hire me`).
- `drop-shadow-[0_2px_6px_rgba(23,23,23,0.04)]`: Subtle contour drop-shadow on the alpha-transparent Hero portrait cutout (`HeroSection.tsx`).
- `drop-shadow-[0_6px_14px_rgba(23,23,23,0.10)]`: Active center Portfolio showcase card wrapper (`isCenter ? 'drop-shadow-[0_6px_14px_rgba(23,23,23,0.10)]' : 'drop-shadow-none cursor-pointer'`) — uses CSS `filter: drop-shadow` instead of `box-shadow` so elevation traces cleanly around both the `.service-card-cutout` contour and the flush circular corner arrow button.
- `shadow-[0_-2px_10px_rgba(0,0,0,0.32)]` / `shadow-[0_-3px_12px_rgba(0,0,0,0.36)]`: Upward depth shadows separating the middle and front stacked `16:9` resource thumbnail cards in `ServicesSection`.
- `shadow-sm`: Tilted Marquee white inner ribbon.

---

### A.7 Icons & Custom SVGs

#### 1. Material Symbols Outlined (`/src/index.css` lines 161–174, 186–188)
- Base styling: `display: inline-block; width: 1em; height: 1em; line-height: 1 !important; vertical-align: middle; overflow: hidden;`
- Filled variant (`.material-icon-filled`): `font-variation-settings: 'FILL' 1;`
- **Icon Inventory Across Sections:**
  - `menu` / `close`: Mobile header hamburger button (`16px` / `text-body-lg`).
  - `north_east`: Primary directional arrow in Hero `Portfolio` CTA (`15px` / `sm:17px` / `md:18px`), Service card corner buttons (`16px` / `md:22px`), Why Hire Me `Hire Me` CTA (`15px` / `sm:17px` / `md:18px`), Portfolio `See More` CTA (`15px` / `sm:18px`), Portfolio card corner buttons (`16px` / `md:22px`), Blog `View All` CTA (`15px` / `sm:18px`), Blog card corner buttons (`16px` / `md:20px`), and Footer `Hire me` CTA (`15px` / `sm:17px` / `md:18px`).
  - `star` (with `.material-icon-filled`): 5-star ratings in Hero (`15px` / `sm:17.5px` / `md:20px`) and Testimonials (`15px` / `md:18px`).
  - `format_quote`: Decorative quote watermark in Testimonial cards (`24px` / `md:36px`).
  - `public`, `palette`, `play_arrow`, `share`, `photo_camera`: Footer social links (`15px` / `md:16px`).
  - `send`: Footer newsletter submit button (`16px` / `md:18px`).
  - `image`: Fallback icon inside `OptimizedImage` on load failure (`24px` / `text-2xl opacity-50`).

#### 2. Custom Inline SVGs
1. **Hero `"Hello!"` Spark Lines (`HeroSection.tsx` lines 16–26):** `viewBox="0 0 24 24"`, `w-5 h-5` (`20px`) on mobile, `md:w-6 md:h-6` (`24px`) on desktop, `text-brand-orange`, `strokeWidth="2"`, path `M5 12L9 5M11 14L17 9M13 19L20 17`.
2. **Hero Right-Shoulder Hand-Drawn Star Outline (`HeroSection.tsx` lines 79–90):** `viewBox="0 0 24 24"`, `w-4 h-4` (`16px`) mobile, `sm:w-5 sm:h-5` (`20px`), `md:w-6 md:h-6` (`24px`) desktop, `text-[#171717]`, `absolute top-[57%] right-[21%] pointer-events-none select-none`, `strokeWidth="1.8"`, path `M12 3.2L14.3 8.4L19.9 9.1L15.7 12.9L16.9 18.4L12 15.6L7.1 18.4L8.3 12.9L4.1 9.1L9.7 8.4L12 3.2Z`.
3. **Hero Curved Pointer Arrow (`HeroSection.tsx` lines 95–107):** `viewBox="0 0 44 44"`, `w-8 h-8` (`32px`) mobile, `sm:w-10 sm:h-10` (`40px`), `md:w-12 md:h-12` (`48px`) desktop, `text-[#171717]`, `-mr-1.5 -mt-6 sm:-mt-8 md:-mt-10 shrink-0 pointer-events-none select-none`, `strokeWidth="2.1"`, paths `M10 6C4 18 9 31 32 31` and `M26 25.5L33 31L26 36.5`.
4. **Work Experience Timeline Node (`ExperienceSection.tsx` lines 37–58):** `viewBox="0 0 36 36"`, `w-6 h-6` (`24px`) mobile, `sm:w-7 sm:h-7` (`28px`), `md:w-9 md:h-9` (`36px`) desktop. Outer dashed circle (`r="16"`, `fill="#FFFFFF"`, `stroke="#525252"`, `strokeWidth="1.8"`, `strokeDasharray="1.4 2.8"`) + inner solid circle (`r="11.2"`, `fill="#FD5623"` for indices 0 and 2, `fill="#262626"` for index 1).
5. **Why Hire Me Portrait Burst Lines (`WhyHireMeSection.tsx` lines 94–104):** `viewBox="0 0 64 64"`, `w-7 h-7` (`28px`) mobile, `sm:w-12 sm:h-12` (`48px`), `md:w-16 md:h-16` (`64px`) desktop, positioned `absolute -top-1.5 -right-1.5 md:-top-2 md:-right-2`.
6. **Testimonials Heading Spark Lines (`TestimonialsSection.tsx` lines 17–27):** `viewBox="0 0 28 28"`, `w-7 h-7` (`28px`), `text-on-charcoal`, `absolute -top-2 -right-8 hidden sm:block`.
7. **Project Discuss Filled Orange Envelope Icon (`ProjectDiscussSection.tsx` lines 41–55):** `viewBox="0 0 24 24"`, `w-4 h-4` (`16px`) mobile, `sm:w-[18px] sm:h-[18px]` (`18px`), `md:w-5 md:h-5` (`20px`) desktop; solid orange rounded envelope rect (`x="2" y="4" width="20" height="16" rx="4" fill="#FD5623"`) + white V-flap path (`d="M5.5 7.5L12 12.25L18.5 7.5"`, `stroke="#FFFFFF"`, `strokeWidth="1.8"`).
8. **Project Discuss Trust Checkmark Icons (`ProjectDiscussSection.tsx` lines 94–107, 113–126, 132–145):** 3 identical checkmark SVGs (`viewBox="0 0 16 16"`, `w-3.5 h-3.5` `14px` mobile & `sm`, `md:w-4 md:h-4` `16px` desktop, `text-brand-orange`, path `d="M3 8.2L6.3 11.5L13 4.5"`, `strokeWidth="2.3"`).

---

### A.8 Animation, Transition Durations & Easing Functions

| Animation / Transition | Duration | Easing Curve | Trigger & Implementation Location |
| :--- | :--- | :--- | :--- |
| `duration-state-change` | `150ms` | `--ease-state-change: ease-out` | Button, link, `#project-cta-form` & Footer newsletter pill `focus-within:border-brand-orange`, and Footer social icon hover (`background-color`, `border-color`, `hover:-translate-y-0.5` transform) transitions (`/src/index.css` line 153). |
| `duration-surface-enter` | `250ms` | `--ease-surface-enter: cubic-bezier(0.2, 0, 0, 1)` | Defined utility in `/src/index.css` line 157. |
| Image Fade-In (`OptimizedImage`) | `300ms` (`duration-300`) | `ease-out` | Opacity transition (`opacity-0` → `opacity-100`) when image finishes decoding (`OptimizedImage.tsx` line 97). |
| Card Active State Transition | `500ms` (`duration-500`) | `ease-in-out` | Service card color/cutout (`ServicesSection.tsx`), Portfolio card `transition-[filter]` drop-shadow & corner arrow `transition-colors` (`PortfolioSection.tsx`), Testimonial `transition-shadow` (`TestimonialsSection.tsx`), Blog corner arrow `transition-colors` (`BlogSection.tsx`). |
| Why Hire Me Metrics Count-Up | `1600ms` | `easeOutCubic(t) = 1 - (1 - t)^3` | Triggered once via `IntersectionObserver` (`threshold: 0.35`, disconnects on first intersection) using `requestAnimationFrame` in `WhyHireMeSection.tsx` to count from `0` to each `HIRE_STATS[i].value` (`600` and `50`). Immediately sets target values if `prefers-reduced-motion: reduce` is active. |
| Carousel Autoplay Glide | `1100ms` (`Services`, `Blog`) / `1150ms` (`Portfolio`, `Testimonials`) | `easeInOutSmooth(t)` (50% sine + 50% cubic ease-in-out) | Triggered via `requestAnimationFrame` in `InfiniteCarousel.tsx` after `autoPlayIntervalMs` dwell (`2600ms`–`3000ms`). |
| Carousel Card Click / Keyboard Step | `620ms` | `easeInOutSmooth(t)` | Clicking a non-center card, clicking `See More` / `View All`, or pressing `ArrowLeft` / `ArrowRight`. |
| Carousel Drag / Swipe / Wheel Settle | `420ms` (`360ms`–`380ms` on pinch/axis abort) | `easeOutCubic(t) = 1 - (1 - t)^3` | Momentum-preserving settle animation after touch swipe, mouse drag, or horizontal trackpad scroll (`InfiniteCarousel.tsx`). |
| Tilted Skills Marquee Scroll | `28s` (`28000ms`) | `linear infinite` | `@keyframes marquee-scroll-left` (`translate3d(0,0,0)` → `translate3d(-50%,0,0)`) in `/src/index.css` lines 252–269. Pauses on desktop mouse hover (`@media (hover: hover)`). |

---

## Section B: Responsive Design Architecture

### B.1 Breakpoint System

The project uses Tailwind CSS v4 standard min-width breakpoints plus a JavaScript viewport listener in `InfiniteCarousel.tsx`:

| Breakpoint Tier | Viewport Range | Tailwind Prefix | JS Carousel Detection (`InfiniteCarousel.tsx`) |
| :--- | :--- | :--- | :--- |
| **Mobile (Base)** | `< 640px` (`360px–639px` phones) | *(unprefixed)* | `isDesktop = false` (`window.innerWidth < 768`) |
| **Small Tablet / Large Phone (`sm`)** | `640px – 767px` | `sm:` | `isDesktop = false` (`window.innerWidth < 768`) |
| **Tablet / Small Laptop (`md`)** | `768px – 1023px` | `md:` | `isDesktop = true` (`window.innerWidth >= 768`) |
| **Desktop (`lg` & up)** | `>= 1024px` (`1024px–1440px+`) | `lg:` (inherits `md:` where `lg:` is omitted) | `isDesktop = true` (`window.innerWidth >= 768`) |

- **HTML Scroll Offset (`scroll-padding-top` in `/src/index.css` lines 176–184):**
  - Mobile (`< 768px`): `68px`
  - Tablet & Desktop (`>= 768px`): `88px`
- **Main Content Top Offset (`<main>` in `/src/App.tsx` line 16):**
  - Mobile (`< 768px`): `pt-[60px]`
  - Tablet & Desktop (`>= 768px`): `md:pt-[72px]`

---

### B.2 Cross-Breakpoint Typography Matrix

| Element | Mobile (`< 640px`) | Small Tablet (`sm: 640px–767px`) | Tablet & Desktop (`md: >= 768px`) | Font Weight & Tracking |
| :--- | :--- | :--- | :--- | :--- |
| **Header Brand `"Jenny"`** | `16px / 24px` (`text-body-lg`) | `16px / 24px` | `18px / 26px` (`md:text-title-md`) | `600` (`font-headline`) |
| **Header Nav Links** | `13px / 18px` (`text-label-md`) | `13px / 18px` | `13px / 18px` (`text-label-md`) | `600` (`font-label`) |
| **Hero `"Hello!"` Badge** | `12.5px / 16px` | `12.5px / 16px` | `14px / 18px` | `600` (`font-semibold`) |
| **Hero `<h1>` Headline** | `clamp(30px, 8.5vw, 35px)` / `1.12` | `46px / 52px` | `58px / 66px` (`lg: 66px / 74px`) | `700`, `-0.025em` (`md:-0.02em`) |
| **Hero Quote Copy** | `11.5px / 16px` | `13px / 19px` | `14.5px / 22px` | `500` (`font-medium`) |
| **Hero `450+` Counter** | `20px / 24px` | `24px / 29px` | `28px / 34px` | `700`, `tabular-nums` |
| **Hero `10 Years` Counter** | `20px / 24px` | `24px / 30px` | `30px / 36px` | `700`, `tabular-nums` |
| **Hero Stat Sublabels** | `11px–11.5px / 15px–16px` | `12.5px–13px / 17px–18px` | `13.5px–14.5px / 18px–20px` | `600` (`font-semibold`) |
| **Hero CTA Buttons** | `12.5px / 18px` | `14px / 20px` | `15.5px / 22px` | `600` (`font-semibold`) |
| **Services `<h2>` Title** | `19px / 24px` | `26px / 32px` | `40px / 48px` | `700`, `-0.02em` |
| **Services Subtitle** | `11.5px / 16.5px` | `13px / 19.5px` | `15px / 23px` | `500` (`font-medium`) |
| **Services Card `<h3>`** | `13.5px / 18px` | `15.5px / 21px` | `20px / 28px` | `600` (`font-semibold`) |
| **Experience `<h2>` Title** | `19px / 24px` | `26px / 32px` | `40px / 48px` | `700`, `-0.02em` |
| **Experience Company & Role** | `13.5px / 19px` | `16px / 23px` | `20px / 28px` | `700`, `-0.015em` |
| **Experience Period** | `11px / 15.5px` | `12.5px / 18px` | `14px / 20px` | `500`, `tabular-nums` |
| **Experience Description** | `11.5px / 16.5px` | `13px / 19.5px` | `15px / 23px` | `500` (`font-medium`) |
| **Why Hire Me `<h2>` Title** | `19px / 24px` | `26px / 32px` | `40px / 48px` | `700`, `-0.02em` |
| **Why Hire Me Body** | `11.5px / 16.5px` | `13px / 19.5px` | `15px / 23px` | `500` (`font-medium`) |
| **Why Hire Me `600+`/`50+`** | `20px / 24px` | `26px / 32px` | `32px / 38px` | `700`, `-0.02em`, `tabular-nums` |
| **Why Hire Me Stat Labels** | `10.5px / 14.5px` | `12px / 17px` | `13.5px / 19px` | `600` (`font-semibold`) |
| **Portfolio `<h2>` Title** | `20px / 27px` | `28px / 36px` | `40px / 48px` | `700`, `-0.02em` |
| **Portfolio Project `<h3>`** | `16px / 24px` | `19px / 28px` | `22px / 30px` | `700` (`truncate`) |
| **Portfolio Project Desc** | `12px / 18.5px` (`h-[37px]`) | `13.5px / 21px` (`sm:h-[42px]`) | `14.5px / 22px` (`md:h-[44px]`) | `500` (`line-clamp-2`) |
| **Testimonials `<h2>` Title** | `21px / 27px` | `26px / 34px` | `40px / 48px` | `700`, `-0.02em` |
| **Testimonials Quote** | `12px / 18.5px` | `13.5px / 21px` | `14.5px / 22px` | `500` (`font-medium`) |
| **Project CTA `<h2>` Title** | `21px / 28px` | `26px / 34px` | `40px / 48px` | `700`, `-0.02em` |
| **Marquee Ribbon Items** | `15px / 21px` | `17px / 24px` | `21px / 28px` | `700` (`font-bold`) |
| **Blog `<h2>` Title** | `21px / 27px` | `28px / 36px` | `40px / 48px` | `700`, `-0.02em` |
| **Blog Card `<h3>` Title** | `14px / 20px` | `15.5px / 22px` | `17px / 24px` | `700` (`font-bold`) |
| **Footer Connect `<h2>`** | `19px / 24px` | `26px / 32px` | `40px / 48px` | `700`, `-0.02em` (`font-experience`) |
| **Footer Column Headings** | `13px / 18px` | `14px / 20px` | `15px / 20px` | `700`, `-0.01em` (`font-experience`) |
| **Footer Links & Bio** | `11.5px–12px / 17px–18px` | `13px / 19px–19.5px` | `14.5px / 21px–22px` | `500` (`font-experience`) |
| **Footer Copyright Row** | `11px / 16px` | `11px / 16px` | `12.5px / 18px` | `500` (`font-experience`) |

---

### B.3 Cross-Breakpoint Section Spacing & Geometry Matrix

| Section | Mobile Padding & Margins (`< 640px`) | Small Tablet (`sm: 640px–767px`) | Tablet & Desktop (`md: >= 768px`) |
| :--- | :--- | :--- | :--- |
| **1. Header** | `pt-gutter-md` (`16px`), `px-gutter-md` (`16px`); nav pill `px-gutter-md` (`16px`) `py-1.5` (`6px`) | Same as mobile | `md:px-gutter-xl` (`32px`); nav pill `md:px-gutter-lg` (`24px`) `md:py-2.5` (`10px`) |
| **2. Hero** | `pt-2.5` (`10px`) `pb-4` (`16px`) `px-4` (`16px`) | `sm:pt-5` (`20px`) `pb-4` (`16px`) `px-4` | `md:pt-gutter-xl` (`32px`) `md:pb-0` `md:px-gutter-xl` (`32px`) |
| **3. Services** | `py-5` (`20px`), `px-4` (`16px`), `rounded-[22px]` (full-bleed, `0px` side margin) | `sm:py-6` (`24px`) | `md:py-9` (`36px`), `md:px-gutter-xl` (`32px`), `md:rounded-xl` (`32px`) (full-bleed, `0px` side margin) |
| **4. Experience** | `mx-gutter-sm` (`8px`), `py-9` (`36px`), `px-3.5` (`14px`) | Same padding, wider timeline columns | `md:mx-gutter-lg` (`24px`), `md:py-section-lg` (`72px`), `md:px-gutter-xl` (`32px`) |
| **5. Why Hire Me** | `py-7` (`28px`), `px-4` (`16px`), `rounded-[22px]` (full-bleed, `0px` side margin) | `sm:py-8` (`32px`), larger portrait (`sm:w-52`) | `md:py-11` (`44px`), `md:px-gutter-xl` (`32px`), `md:rounded-xl` (`32px`) (full-bleed, `0px` side margin) |
| **6. Portfolio** | `py-9` (`36px`), `px-4` (`16px`) | Same padding | `md:py-section-lg` (`72px`), `md:px-gutter-xl` (`32px`) |
| **7. Testimonials** | `py-6` (`24px`), `px-4` (`16px`), `rounded-[22px]` (full-bleed, `0px` side margin) | Same padding | `md:py-9` (`36px`), `md:px-gutter-xl` (`32px`), `md:rounded-xl` (`32px`) (full-bleed, `0px` side margin) |
| **8. Project CTA** | `py-8` (`32px`), `px-4` (`16px`) | `sm:py-9` (`36px`) | `md:py-section-lg` (`72px`), `md:px-gutter-xl` (`32px`) |
| **9. Marquee** | Outer `py-3` (`12px`), orange band `py-2.5` (`10px`), white ribbon `py-2.5` (`10px`) | Same padding | Outer `md:py-gutter-lg` (`24px`), orange band `md:py-gutter-md` (`16px`), white ribbon `md:py-gutter-md` (`16px`) |
| **10. Blog** | `pt-9` (`36px`) `pb-6` (`24px`), `px-4` (`16px`) | Same padding | `md:pt-section-lg` (`72px`) `md:pb-gutter-xl` (`32px`), `md:px-gutter-xl` (`32px`) |
| **11. Footer** | `mt-4` (`16px`), `pt-7` (`28px`) `pb-6` (`24px`), `px-4` (`16px`), `rounded-t-[22px]` | `sm:pt-9` (`36px`), copyright row horizontal (`sm:flex-row`) | `md:mt-gutter-xl` (`32px`), `md:pt-14` (`56px`) `md:pb-8` (`32px`), `md:px-gutter-xl` (`32px`), `md:rounded-t-xl` (`32px`) |

---

### B.4 Responsive Visibility, Reordering & Layout Shifts

1. **Header Navigation Links vs. Hamburger Button (`Header.tsx`):**
   - Left 3 nav links and Right 3 nav links use `hidden md:flex` (hidden `< 768px`, visible `>= 768px`).
   - Mobile hamburger button (`#mobile-menu-btn`) and dropdown (`#mobile-menu`) use `md:hidden` (visible `< 768px`, hidden `>= 768px`).
2. **Hero 3-Block Reordering & Layered Portrait Overlap (`HeroSection.tsx`):**
   - Uses a single 12-column CSS grid (`grid grid-cols-12 items-start md:items-center gap-x-3 gap-y-4 md:gap-gutter-lg`) across all breakpoints with responsive column spans, CSS `order`, and foreground/background `z-index` layering (`z-20` portrait over `z-10` headline):
     - **Mobile & Small Tablet (`< 768px`):**
       - Row 1 Full-Width Center: Portrait & Floating CTA Pill (`col-span-12 order-1 relative z-20 -mt-7 sm:-mt-9`), pulled directly over the lower edge of the `Product Designer` headline (`z-10`).
       - Row 2 Left: Quote & `450+` (`col-span-7 order-2`).
       - Row 2 Right: 5 Stars & `10 Years Expert` (`col-span-5 order-3`).
     - **Tablet & Desktop (`>= 768px`):**
       - Column 1 Left: Quote & `450+` (`md:col-span-3 md:order-1 md:pb-8`).
       - Column 2 Center: Portrait & Floating CTA Pill (`md:col-span-6 md:order-2 relative z-20 md:-mt-10 lg:-mt-12`), pulled over the lower edge of `Product Designer` above and anchored flush (`md:pb-0`) against the top of `ServicesSection` below.
       - Column 3 Right: 5 Stars & `10 Years Expert` (`md:col-span-3 md:order-3 md:pb-8`).
3. **Decorative Hand-Drawn SVGs:**
   - Hero right-shoulder star outline and curved pointer arrow next to the CTA pill are visible across all breakpoints (`HeroSection.tsx`).
   - Testimonials spark lines next to heading: `hidden sm:block` (hidden `< 640px`, visible `>= 640px`).
4. **Services Section Header (`ServicesSection.tsx`):**
   - Uses a consistent vertically centered side-by-side split row (`flex-row items-center justify-between`) across all breakpoints, separated from the carousel slides below by a full-width horizontal divider (`border-b border-charcoal-border`).
5. **Why Hire Me Portrait Scaling (`WhyHireMeSection.tsx`):**
   - Keeps side-by-side 5/7 column split (`col-span-5` portrait / `col-span-7` content) across all viewports.
   - Portrait scales cleanly per breakpoint to prevent column overflow: `w-[126px] h-[126px]` (`< 640px`) → `sm:w-52 sm:h-52` (`208px` at `640px–767px`) → `md:w-68 md:h-68` (`272px` at `768px–1023px`) → `lg:w-80 lg:h-80` (`320px` at `>= 1024px`).
6. **Footer Main Grid (`Footer.tsx`):**
   - Mobile (`< 768px`): 2-column grid (`grid-cols-2`) where Brand Bio (`col-span-2`) and Newsletter (`col-span-2`) span full width while Navigation (`col-span-1`) and Contact (`col-span-1`) sit side-by-side.
   - Desktop (`>= 768px`): 12-column grid (`md:grid-cols-12`) with Brand Bio (`md:col-span-4`), Navigation (`md:col-span-2`), Contact (`md:col-span-3`), and Newsletter (`md:col-span-3`) in a single 4-column row.
7. **Project Discuss 3 Trust Signals Layout (`ProjectDiscussSection.tsx`):**
   - Mobile (`< 640px`): 2-line balanced pyramid (`grid grid-cols-2 gap-x-3 gap-y-2 w-full px-1`) inside the shared `max-w-[640px]` email wrapper — Row 1 places `"4.9/5 Average Ratings"` on the left (`justify-self-start`) and `"25+ Winning Awards"` on the right (`justify-self-end`); Row 2 centers `"Certified Product Designer"` underneath (`col-span-2 justify-self-center`).
   - Small Tablet & Desktop (`sm: >= 640px`): Single horizontal row (`sm:flex sm:items-center sm:justify-between sm:gap-3 w-full sm:px-1.5`) strictly parallel to and bounded within the left and right edges of `#project-cta-form`.

---

## Section C: Individual Homepage Sections

### C.1 Header and Navigation (`src/components/Header.tsx`)

- **Component & File:** `Header` in `/src/components/Header.tsx`
- **Structure & Content Hierarchy:**
  - Fixed outer `<header>` wrapper (`fixed top-0 inset-x-0 z-40 pt-gutter-md px-gutter-md md:px-gutter-xl pointer-events-none`).
  - Inner pill `<nav aria-label="Primary Navigation">` (`pointer-events-auto max-w-6xl mx-auto bg-charcoal text-on-charcoal rounded-full px-gutter-md md:px-gutter-lg py-1.5 md:py-2.5 flex items-center justify-between shadow-lg`).
  - **Left Desktop Links (`LEFT_LINKS`):** `Home` (`#home`), `About` (`#about`), `Service` (`#services`).
  - **Center Brand Mark:** Orange circle `"J"` badge (`w-7 h-7 md:w-9 md:h-9 rounded-full bg-brand-orange text-on-charcoal font-headline text-body-md md:text-title-md`) + `"Jenny"` wordmark (`font-headline text-body-lg md:text-title-md text-on-charcoal`).
  - **Right Desktop Links (`RIGHT_LINKS`):** `Resume` (`#experience`), `Project` (`#portfolio`), `Contact Us` (`#contact`).
  - **Mobile Menu Trigger (`#mobile-menu-btn`):** Circular button (`md:hidden w-8 h-8 rounded-full bg-charcoal-card text-on-charcoal`) toggling `menu` / `close` Material icon.
  - **Mobile Dropdown (`#mobile-menu`):** Conditional panel (`mt-2 bg-charcoal text-on-charcoal rounded-lg p-gutter-md shadow-lg`) rendering all 6 links vertically (`flex flex-col gap-gutter-xs`).
- **Buttons & Links Styling:**
  - Active desktop link (`activeId === link.id`, default `'home'`): `px-gutter-md py-2 rounded-full bg-brand-orange text-on-charcoal font-label text-label-md transition-colors duration-state-change` (mobile dropdown links omit the transition classes).
  - Inactive desktop link: `px-gutter-md py-2 rounded-full text-on-charcoal hover:text-brand-orange font-label text-label-md transition-colors duration-state-change` (mobile dropdown links omit the transition classes).

---

### C.2 Hero Section (`src/components/HeroSection.tsx`)

- **Component & File:** `HeroSection` in `/src/components/HeroSection.tsx`
- **Section Container:** `<section id="home" className="font-experience subpixel-antialiased pt-2.5 sm:pt-5 md:pt-gutter-xl pb-4 md:pb-0 px-4 md:px-gutter-xl max-w-6xl mx-auto">`
- **Structure & Content Hierarchy:**
  1. **Greeting & Layered Display Headline Block (`relative z-10 flex flex-col items-center text-center`):**
     - `"Hello!"` pill wrapper (`relative inline-flex items-center mb-1.5 sm:mb-2 md:mb-3`):
       - Pill (`px-4 py-1 md:px-5 md:py-1.5 rounded-full border-[1.25px] border-[#171717] bg-light-surface text-[12.5px] leading-[16px] md:text-[14px] md:leading-[18px] font-semibold text-[#171717]`).
       - Spark SVG (`w-5 h-5 -mt-4 -ml-0.5 md:w-6 md:h-6 text-brand-orange md:-mt-5 md:-ml-1`).
     - `<h1>` Headline: `"I’m Jenny, Product Designer"` (`"Jenny,"` including comma in `text-brand-orange`, `"Product Designer"` wrapped in `whitespace-nowrap`), `text-[clamp(30px,8.5vw,35px)] leading-[1.12] sm:text-[46px] sm:leading-[52px] md:text-[58px] md:leading-[66px] lg:text-[66px] lg:leading-[74px] font-bold tracking-[-0.025em] md:tracking-[-0.02em] text-[#171717] max-w-4xl`. Layered at `z-10` so the alpha-transparent portrait crown (`z-20`) overlaps in front of the lower edge (~25%) of `Product Designer` on both mobile and desktop.
  2. **12-Column Responsive Stage (`grid grid-cols-12 items-start md:items-center gap-x-3 gap-y-4 md:gap-gutter-lg`):**
     - **Left Proof Block (`col-span-7 order-2 md:col-span-3 md:order-1 md:pb-8 flex flex-col gap-2.5 sm:gap-3.5 md:gap-gutter-lg text-left`):**
       - Opening quote mark `“` (`text-[24px] sm:text-[28px] md:text-[36px] font-bold text-[#171717] leading-none -mb-0.5 md:mb-0.5 select-none`).
       - Testimonial quote: `"Jenny's exceptional product design ensured our website's success. Highly recommended!"` (`text-[11.5px] leading-[16px] sm:text-[13px] sm:leading-[19px] md:text-[14.5px] md:leading-[22px] font-medium text-[#1D2939] text-pretty max-w-[215px] sm:max-w-xs`).
       - Stacked Client Counter: `450+` (`text-[20px] leading-[24px] sm:text-[24px] sm:leading-[29px] md:text-[28px] md:leading-[34px] font-bold text-[#171717] tabular-nums`) above `Client Served` (`text-[11px] leading-[15px] sm:text-[12.5px] sm:leading-[17px] md:text-[13.5px] md:leading-[18px] font-semibold text-[#3F4756]`).
     - **Center Portrait & Floating CTA Pill (`col-span-12 order-1 relative z-20 -mt-7 sm:-mt-9 md:col-span-6 md:order-2 md:-mt-10 lg:-mt-12 flex flex-col items-center`):**
       - Outer sizing wrapper: `relative w-[min(324px,88vw)] sm:w-[372px] md:w-[410px] lg:w-[468px] flex flex-col items-center`.
       - Image frame: `w-full aspect-square overflow-visible flex items-end justify-center relative`.
       - Portrait image (`OptimizedImage`): `src={HERO_PORTRAIT_URL}` (Vite-bundled content-hashed ES import of `/src/assets/images/hero_jenny_portrait.webp`, alpha-transparent exterior cutout), `priority={true}`, `tone="transparent"`, `wrapperClassName="w-full h-full"`, `className="w-full h-full object-contain object-bottom drop-shadow-[0_2px_6px_rgba(23,23,23,0.04)]"`.
       - Decorative Hand-Drawn Star Outline SVG (`w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-[#171717] absolute top-[57%] right-[21%] pointer-events-none select-none`).
       - Floating CTA Pill Container (`absolute bottom-2.5 sm:bottom-3.5 md:bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center`):
         - Curved hand-drawn SVG arrow (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-[#171717] -mr-1.5 -mt-6 sm:-mt-8 md:-mt-10 shrink-0 pointer-events-none select-none`).
         - White pill shell (`bg-light-surface border border-light-outline rounded-full p-1 sm:p-1.5 flex items-center gap-1.5 sm:gap-2 shadow-lg whitespace-nowrap`).
         - Primary CTA (`href="#portfolio"`): `"Portfolio"` + `north_east` icon, `inline-flex items-center justify-center gap-1 md:gap-1.5 min-h-[38px] md:min-h-[44px] px-4 py-1.5 sm:px-5 sm:py-2 md:px-6 md:py-2.5 rounded-full bg-brand-orange text-on-charcoal text-[12.5px] leading-[18px] sm:text-[14px] sm:leading-[20px] md:text-[15.5px] md:leading-[22px] font-semibold hover:bg-light-primary transition-colors duration-state-change`.
         - Secondary CTA (`href="#contact"`): `"Hire Me"`, `inline-flex items-center justify-center min-h-[38px] md:min-h-[44px] px-5 py-1.5 sm:px-6 sm:py-2 md:px-7 md:py-2.5 rounded-full bg-transparent text-[#171717] border-[1.5px] border-[#171717] text-[12.5px] leading-[18px] sm:text-[14px] sm:leading-[20px] md:text-[15.5px] md:leading-[22px] font-semibold hover:bg-surface-subtle transition-colors duration-state-change`.
     - **Right Proof Block (`col-span-5 order-3 md:col-span-3 md:order-3 md:pb-8 pt-0.5 md:pt-0 flex flex-col items-end gap-0.5 md:gap-1 text-right`):**
       - 5 filled orange stars (`flex items-center flex-nowrap gap-0.5 text-brand-orange`, each `star` at `text-[15px] sm:text-[17.5px] md:text-[20px]`).
       - `10 Years` (`mt-0.5 text-[20px] leading-[24px] sm:text-[24px] sm:leading-[30px] md:text-[30px] md:leading-[36px] font-bold text-[#171717] tabular-nums whitespace-nowrap`).
       - `Expert` (`text-[11.5px] leading-[16px] sm:text-[13px] sm:leading-[18px] md:text-[14.5px] md:leading-[20px] font-semibold text-[#3F4756]`).
       - Extended dark horizontal underline bar (`block w-20 sm:w-28 md:w-36 border-b-[1.5px] border-[#171717] mt-1 md:mt-1.5`).

---

### C.3 Skill Categories Section (`src/components/ServicesSection.tsx`)

- **Component & File:** `ServicesSection` in `/src/components/ServicesSection.tsx`
- **Section Container:** `<section id="services" className="font-experience subpixel-antialiased bg-charcoal text-on-charcoal rounded-[22px] md:rounded-xl py-5 sm:py-6 md:py-9 px-4 md:px-gutter-xl">` (full edge-to-edge width matching `Footer`, `0px` horizontal margins; styling unchanged)
- **Inner Container:** `<div className="max-w-6xl mx-auto">`
- **Header Row:**
  - Layout: `flex flex-row items-center justify-between gap-3.5 sm:gap-6 md:gap-gutter-xl pb-3.5 sm:pb-4 md:pb-5 mb-3.5 sm:mb-4 md:mb-5 border-b border-charcoal-border` (existing side-by-side title and description row, with the existing `1px` `#343434` divider).
  - `<h2>`: `"Explore Skills"` (`"Skills"` in `text-brand-orange`), existing `19px/24px` mobile, `26px/32px` `sm`, `40px/48px` `md` typography.
  - Subtitle `<p>`: `"Practical, step-by-step resources for AI creation, automation, and video editing."`, existing responsive subtitle typography and widths unchanged.
- **Category Data (`SERVICES` in `/src/data/portfolioData.ts`):**
  1. `AI Video` — filter key `AI Video`; two published resources, ordered newest first: *Create a Viral Car Transition Video with Your Own Car Using AI* and *Create a Trending Cinematic Medieval Knight Video*. The third, back-most thumbnail uses the Skill Foundry placeholder because only two matching resources are currently published.
  2. `AI Images` — filter key `AI Images`; no currently published matching resources, so all three preview layers use the Skill Foundry placeholder.
  3. `Automation` — filter key `Automation`; no currently published matching resources, so all three preview layers use the Skill Foundry placeholder.
  4. `Video Editing` — filter key `Video Editing`; no currently published matching resources, so all three preview layers use the Skill Foundry placeholder.
  - Empty categories remain present in the four-item carousel. Placeholder thumbnails are visual fallbacks only and are not represented as published resources.
  - Each item has an `href` built from `https://hub.skillfoundry-web.workers.dev/resources/?category=` plus its URL-encoded filter key.
  - The AI Video card uses the existing public car thumbnail at `/images/car-transition-hero.svg` and the optimized `640px` knight thumbnail at `/media/images/resting-medieval-knight-hero.jpg?w=640`. Empty slots use `/images/placeholder.svg`.
- **Carousel Configuration (`InfiniteCarousel`):**
  - `items={SERVICES}` (4 items: *AI Video*, *AI Images*, *Automation*, *Video Editing*), `initialIndex={0}` (*AI Video* starts centered).
  - `mobileCardRatio={0.54}`, `mobileGap={12}`, `desktopVisibleCount={3}`, `desktopGap={28}` (default).
  - `centerScale={1.04}`, `desktopCenterScale={1.05}`, `sideScale={0.9}`, `desktopSideScale={0.93}`, `sideOpacity={0.82}`.
  - `autoPlayIntervalMs={2600}`, `autoPlayGlideMs={1100}`.
  - `trackPaddingClassName="py-2.5 md:py-3.5"`, `viewportClassName="-mx-4 md:mx-0"`.
  - `ariaLabel="Skill Categories Carousel"`.
- **Card Link & Anatomy (`<a href={service.href} className="service-card relative block h-full cursor-pointer">`):**
  - The complete card is a native anchor to its matching filtered Skill Foundry resource-library view; keyboard activation is provided by the anchor. The existing carousel layout and card dimensions are unchanged.
  - **Main Card Body (`.service-card-body.service-card-cutout`):**
    - `rounded-[18px] md:rounded-xl pt-3 md:pt-gutter-lg overflow-hidden transition-colors duration-500 ease-in-out`.
    - Center card (`isCenter === true`): `bg-brand-orange text-on-charcoal`, header divider `border-on-charcoal/25`.
    - Side cards (`isCenter === false`): `bg-charcoal-card border border-charcoal-border`, header divider `border-charcoal-border`.
  - **Card Header:** `px-3 md:px-gutter-lg pb-2 md:pb-gutter-md border-b mb-2 md:mb-gutter-md`, title `<h3>` at `13.5px/18px` mobile, `15.5px/21px` `sm`, `20px/28px` `md`.
  - **3-Tier Stacked `16:9` Resource Thumbnail Stage:** Existing three-layer `aspect-video` stack, `bg-charcoal-card` surfaces, `ring-1 ring-black/25`, existing `opacity-40` back layer and `opacity-65` middle layer; all image elements remain absolute within their fixed-ratio wrappers.
  - **Bottom-Right Corner Action Circle (`.service-arrow-btn`):** Existing `w-10 h-10 md:w-16 md:h-16` round arrow, center `bg-brand-orange`, side `bg-charcoal-card border border-charcoal-border`; the arrow remains decorative inside the clickable card link.
- **Resource Library Empty State:** The linked resource library reads the `category` query parameter. When a selected category has no matching published resources, its existing message is `"New resources are on the way"` with category-specific supporting text. The cards themselves are not hidden or removed.

### C.4 Work Experience Section (`src/components/ExperienceSection.tsx`)

- **Component & File:** `ExperienceSection` in `/src/components/ExperienceSection.tsx`
- **Section Container:** `<section id="experience" className="font-experience subpixel-antialiased mx-gutter-sm md:mx-gutter-lg py-9 md:py-section-lg px-3.5 md:px-gutter-xl">`
- **Inner Container:** `<div className="max-w-6xl mx-auto">`
- **Heading `<h2>`:** `"My Work Experience"`, `text-[19px] leading-[24px] sm:text-[26px] sm:leading-[32px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.02em] text-center text-[#171717] mb-5 md:mb-10` (exact 1:1 scale match with `ServicesSection` and `WhyHireMeSection`).
- **Timeline Grid Structure (3 Rows from `EXPERIENCES` in `/src/data/portfolioData.ts` lines 171–196):**
  - Each row is a 3-column asymmetrical grid with `items-stretch` on non-last rows and `items-start` on the last row:
    - Mobile (`< 640px`): `grid-cols-[minmax(0,0.84fr)_24px_minmax(0,1.16fr)]`
    - Small Tablet (`sm: 640px–767px`): `sm:grid-cols-[minmax(0,0.84fr)_28px_minmax(0,1.16fr)]`
    - Desktop (`md: >= 768px`): `md:grid-cols-[minmax(0,0.84fr)_36px_minmax(0,1.16fr)]`
  - **Left Column (Company & Period):** `text-left pr-2.5 sm:pr-5 md:pr-8`, bottom padding on non-last rows `pb-4 sm:pb-5 md:pb-8`.
    - Company `<h3>`: `text-[13.5px] leading-[19px] sm:text-[16px] sm:leading-[23px] md:text-[20px] md:leading-[28px] font-bold tracking-[-0.015em] text-[#171717]`.
    - Period `<p>`: `mt-0.5 md:mt-1 text-[11px] leading-[15.5px] sm:text-[12.5px] sm:leading-[18px] md:text-[14px] md:leading-[20px] font-medium text-[#3F4756] tabular-nums`.
  - **Center Column (Node & Dotted Line):** `flex flex-col items-center`.
    - SVG node (`w-6 h-6 sm:w-7 sm:h-7 md:w-9 md:h-9`): outer dashed circle + inner fill (`#FD5623` for row 0 *Self-Employed, NYC* and row 2 *KG Design Studio*; `#262626` for row 1 *Insightancer*).
    - Vertical connector (`!isLast`): `<span className="experience-dotted-line flex-1 my-0.5" />`.
  - **Right Column (Role & Description):** `text-left pl-5 sm:pl-8 md:pl-14` (`20px` mobile / `32px` `sm` / `56px` `md` breathing room from center dots while keeping outer edge flush with the symmetric `mx-gutter-sm md:mx-gutter-lg` + `px-3.5 md:px-gutter-xl` section boundary matching the left column), bottom padding on non-last rows `pb-4 sm:pb-5 md:pb-8`.
    - Role `<h3>`: Same typography as Company `<h3>`.
    - Description `<p>`: `mt-0.5 md:mt-1.5 text-[11.5px] leading-[16.5px] sm:text-[13px] sm:leading-[19.5px] md:text-[15px] md:leading-[23px] font-medium text-[#262626]` (exact 1:1 readability match with `ServicesSection` and `WhyHireMeSection` body copy, wrapping cleanly to the right column edge).
- **Live Data Entries (`EXPERIENCES` in `/src/data/portfolioData.ts`):**
  1. `Self-Employed, NYC` | `Sep 2020 – July 2023` (en-dash) | `Visual Designer` (`dotColor: 'orange'`): *"Partnered with seed-to-Series B startups to ship cohesive brand systems, high-converting marketing sites, and scalable UI libraries."*
  2. `Insightancer` | `Aug 2016 – Sep 2020` (en-dash) | `UI/UX Designer` (`dotColor: 'charcoal'`): *"Led research, wireframing, and end-to-end interface design for B2B analytics dashboards and consumer mobile apps across 15+ launches."*
  3. `KG Design Studio` | `Sep 2015 – Aug 2016` (en-dash) | `Web Designer` (`dotColor: 'orange'`): *"Crafted responsive web experiences, interactive landing pages, and clean front-end handoff specs for lifestyle and fintech clients."*

---

### C.5 About / Why Hire Me Section (`src/components/WhyHireMeSection.tsx`)

- **Component & File:** `WhyHireMeSection` in `/src/components/WhyHireMeSection.tsx`
- **Section Container:** `<section id="about" className="font-experience subpixel-antialiased bg-surface-subtle rounded-[22px] md:rounded-xl py-7 sm:py-8 md:py-11 px-4 md:px-gutter-xl">` (full edge-to-edge width matching `Footer`, `0px` horizontal margins)
- **Inner Grid Container:** `<div className="max-w-5xl mx-auto grid grid-cols-12 items-center gap-3.5 sm:gap-6 md:gap-gutter-xl">`
- **Left Column — Circular Portrait (`col-span-5 flex justify-center relative`):**
  - Outer square wrapper: `relative w-[126px] h-[126px] sm:w-52 sm:h-52 md:w-68 md:h-68 lg:w-80 lg:h-80 shrink-0`.
  - Circular mask, white rim & elevated orange backdrop: `w-full h-full rounded-full bg-brand-orange overflow-hidden ring-4 md:ring-[6px] ring-light-surface shadow-[0_12px_28px_rgba(23,23,23,0.12)]` containing `OptimizedImage` (`src={HIRE_PORTRAIT_URL}`, Vite-bundled content-hashed ES import of `/src/assets/images/hire_jenny_portrait.webp`, `tone="transparent"`, `className="w-full h-full object-cover object-top"`).
  - Top-Right Decorative Spark SVG: `w-7 h-7 sm:w-12 sm:h-12 md:w-16 md:h-16 text-light-on-surface absolute -top-1.5 -right-1.5 md:-top-2 md:-right-2` (`strokeWidth="2.4"`).
- **Right Column — Copy, Metrics & CTA (`col-span-7 flex flex-col gap-2.5 sm:gap-3.5 md:gap-gutter-md items-start min-w-0`):**
  - Heading `<h2>`: `"Why You Hire Me for Your Next Projects?"` (`"Hire Me"` in `text-brand-orange`), `text-[19px] leading-[24px] sm:text-[26px] sm:leading-[32px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.02em] text-[#171717] text-balance` (exact 1:1 typographic match with `ServicesSection` `<h2>`).
  - Body `<p>`: `"I combine strategic product thinking with high-craft visual execution so your users move effortlessly from first impression to conversion—backed by clean, developer-ready design systems."`, `font-experience subpixel-antialiased text-[11.5px] leading-[16.5px] sm:text-[13px] sm:leading-[19.5px] md:text-[15px] md:leading-[23px] font-medium text-[#262626] max-w-md min-w-0 text-left text-pretty` (exact 1:1 typographic match with `ServicesSection` `<p>`, paired with crisp neutral charcoal `#262626` for matching high-contrast clarity on `#F2F4F7`).
  - 2-Column Metrics Row (`grid grid-cols-2 w-full max-w-sm pt-1 md:pt-gutter-xs`, driven by `HIRE_STATS` in `/src/data/portfolioData.ts` lines 198–209):
    - Data-driven counters: Observed by an `IntersectionObserver` (`threshold: 0.35`) that fires once the first time the user scrolls the metrics into view (`observer.disconnect()`), animating each counter from `0` to `stat.value` over `1600ms` using `requestAnimationFrame` and `easeOutCubic(t) = 1 - (1 - t)^3` (or setting final values immediately when `prefers-reduced-motion: reduce` is enabled). Updating `value` in `HIRE_STATS` automatically updates the animation target and `aria-label={`${stat.value}${stat.suffix}`}`.
    - Stat 1 (`pr-3 sm:pr-5 md:pr-6`): `600+` (`value: 600, suffix: '+'`, `text-[20px] leading-[24px] sm:text-[26px] sm:leading-[32px] md:text-[32px] md:leading-[38px] font-bold tracking-[-0.02em] text-[#171717] tabular-nums`, uniform `#171717` including `+`) + `Project Completed` (`mt-0.5 md:mt-1 text-[10.5px] leading-[14.5px] sm:text-[12px] sm:leading-[17px] md:text-[13.5px] md:leading-[19px] font-semibold text-[#3F4756]`).
    - Stat 2 (`border-l border-light-outline-variant pl-3 sm:pl-5 md:pl-6`): `50+` (`value: 50, suffix: '+'`, uniform `#171717` including `+`) + `Industry Covered` (identical typography, separated from Stat 1 by a `1px` `#D0D5DD` vertical divider).
  - Primary CTA Button (`href="#contact"`): `"Hire Me"` + `north_east` icon (`text-[15px] sm:text-[17px] md:text-title-md`), `mt-1 md:mt-gutter-sm inline-flex items-center justify-center gap-1.5 md:gap-2 px-5 py-2 sm:px-7 sm:py-2.5 md:px-8 md:py-3 rounded-full bg-brand-orange text-on-charcoal text-[12.5px] leading-[18px] sm:text-[14px] sm:leading-[20px] md:text-[15px] md:leading-[20px] font-bold tracking-[0.01em] shadow-[0_6px_16px_rgba(253,86,35,0.24)] hover:bg-light-primary transition-colors duration-state-change`.

---

### C.6 Portfolio Section (`src/components/PortfolioSection.tsx`)

- **Component & File:** `PortfolioSection` in `/src/components/PortfolioSection.tsx`
- **Section Container:** `<section id="portfolio" className="font-experience subpixel-antialiased py-9 md:py-section-lg px-4 md:px-gutter-xl max-w-6xl mx-auto">`
- **Header Row (`renderHeader` inside `InfiniteCarousel`):**
  - Layout: `flex items-center justify-between gap-gutter-sm sm:gap-gutter-md mb-4 md:mb-gutter-xl` (single horizontal row on both mobile and desktop).
  - Heading `<h2>`: `"Let's Have a Look at my Portfolio"` (`"Portfolio"` in `text-brand-orange`), `text-[20px] leading-[27px] sm:text-[28px] sm:leading-[36px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.02em] text-[#171717] text-balance min-w-0`.
  - Right CTA Button (`href="#portfolio"`, calls `next()` on click): `"See More"` + `north_east` icon, `inline-flex items-center justify-center gap-gutter-xs px-3.5 py-1.5 sm:px-gutter-lg sm:py-2.5 rounded-full bg-brand-orange text-on-charcoal text-[12.5px] leading-[18px] sm:text-[14.5px] sm:leading-[20px] font-semibold hover:bg-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0`.
- **Carousel Configuration (`InfiniteCarousel`):**
  - `items={PORTFOLIO_PROJECTS}` (4 projects: *Food Express*, *PulsePay*, *VoltGo*, *FinFlow*), `initialIndex={0}`.
  - Single-slide motion across all breakpoints: `mobileCardRatio={0.62}`, `desktopVisibleCount={1}`, `desktopCardRatio={0.56}`, `mobileGap={12}`, `desktopGap={28}`.
  - `centerScale={1.03}`, `desktopCenterScale={1.03}`, `sideScale={0.9}`, `desktopSideScale={0.91}`, `sideOpacity={0.72}`.
  - `autoPlayIntervalMs={2900}`, `autoPlayGlideMs={1150}`.
  - `trackPaddingClassName="py-2 md:py-5"`, `viewportClassName="-mx-4 md:mx-0"`.
  - `onActiveIndexChange={setActiveIndex}` synchronizes the caption block below with the currently centered slide.
- **Showcase Slide Card (`renderItem`):**
  - **Outer Card Wrapper:** `group relative w-full aspect-video transition-[filter] duration-500 ease-in-out` (strict `16:9` aspect ratio across all breakpoints).
    - Center card (`isCenter`): `drop-shadow-[0_6px_14px_rgba(23,23,23,0.10)]`.
    - Side card (`!isCenter`): `drop-shadow-none cursor-pointer`.
  - **Masked Image Frame (`.service-card-cutout`):** `service-card-cutout absolute inset-0 rounded-[18px] md:rounded-xl overflow-hidden bg-surface-subtle border border-light-outline` displaying `OptimizedImage` (`src={item.img1}`, `alt={item.alt1}`, `tone="light"`, `className="w-full h-full object-cover pointer-events-none"`). Positioned `absolute inset-0` inside the `aspect-video` wrapper so `4:3` image intrinsic height cannot expand the box beyond `16:9`. Carves the exact same bottom-right curved circular notch as `ServicesSection` (`28px` radius mobile / `46px` radius `>= 768px`).
  - **Bottom-Right Corner Action Circle:** `absolute bottom-0 right-0 z-10 inline-flex items-center justify-center w-10 h-10 md:w-16 md:h-16 rounded-full text-on-charcoal transition-colors duration-500 ease-in-out`.
    - Center card (`isCenter`): `bg-brand-orange group-hover:bg-light-primary`.
    - Side card (`!isCenter`): `bg-charcoal group-hover:bg-brand-orange`.
    - Icon: `north_east` at `text-[16px] md:text-headline-sm` (`22px`).
- **Fixed-Height Zero-CLS Caption Block (`mt-3.5 md:mt-gutter-xl gap-2 md:gap-gutter-md`):**
  1. **Locked 1-Line Tags Row (`#portfolio-tags`):** `flex items-center justify-center flex-nowrap gap-1.5 md:gap-gutter-sm h-[24px] md:h-[30px] max-w-full overflow-hidden`. Each tag pill: `px-3 py-1 md:px-gutter-md md:py-1.5 rounded-full bg-surface-subtle text-[#1D2939] text-[11px] leading-[16px] md:text-[12.5px] md:leading-[18px] font-semibold whitespace-nowrap shrink-0`.
  2. **Locked 1-Line Title Row:** `flex items-center justify-center w-full max-w-xl h-[24px] sm:h-[28px] md:h-[30px] px-2`.
     - Title `<h3 id="portfolio-title">`: `text-[16px] leading-[24px] sm:text-[19px] sm:leading-[28px] md:text-[22px] md:leading-[30px] font-bold text-[#171717] truncate min-w-0`.
  3. **Locked 2-Line Description (`<p id="portfolio-desc">`):** `text-[12px] leading-[18.5px] sm:text-[13.5px] sm:leading-[21px] md:text-[14.5px] md:leading-[22px] font-medium text-[#3F4756] max-w-2xl line-clamp-2 overflow-hidden text-ellipsis h-[37px] sm:h-[42px] md:h-[44px]`.

---

### C.7 Testimonials Section (`src/components/TestimonialsSection.tsx`)

- **Component & File:** `TestimonialsSection` in `/src/components/TestimonialsSection.tsx`
- **Section Container:** `<section className="font-experience subpixel-antialiased bg-charcoal text-on-charcoal rounded-[22px] md:rounded-xl py-6 md:py-9 px-4 md:px-gutter-xl">` (full edge-to-edge width matching `Footer`, `0px` horizontal margins)
- **Inner Container:** `<div className="max-w-6xl mx-auto">`
- **Centered Header (`flex flex-col items-center text-center mb-3.5 md:mb-6 gap-1.5 md:gap-3`):**
  - Heading `<h2>`: `"Testimonials that Speak to My Results"` (`"My Results"` in `text-brand-orange`), `text-[21px] leading-[27px] sm:text-[26px] sm:leading-[34px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.02em] text-on-charcoal text-balance`.
  - Decorative white spark SVG (`w-7 h-7 text-on-charcoal absolute -top-2 -right-8 hidden sm:block`).
  - Subtitle `<p>`: `"Real feedback from founders and product leaders who partnered with me to launch sharper digital experiences."`, `text-[12px] leading-[18px] sm:text-[13.5px] sm:leading-[21px] md:text-[14.5px] md:leading-[22px] font-medium text-[#E4E7EC] max-w-lg text-pretty`.
- **Carousel Configuration (`InfiniteCarousel`):**
  - `items={TESTIMONIALS}` (4 items: *Henry Arthur*, *Joshua Arthur*, *Marcus Vance*, *Sophia Lin*), `initialIndex={1}` (*Joshua Arthur* starts centered).
  - `mobileCardRatio={0.62}`, `mobileGap={12}`, `desktopVisibleCount={3}`, `desktopGap={28}` (default).
  - `centerScale={1.04}`, `desktopCenterScale={1.04}`, `sideScale={0.9}`, `desktopSideScale={0.93}`, `sideOpacity={0.76}`.
  - `autoPlayIntervalMs={3000}`, `autoPlayGlideMs={1150}`.
  - `trackPaddingClassName="py-2.5 md:py-3.5"`, `viewportClassName="-mx-4 md:mx-0"`.
- **Testimonial Card Anatomy (`<article>`):**
  - Container: `bg-charcoal-card border border-charcoal-border rounded-[16px] md:rounded-lg p-3.5 md:p-gutter-lg flex flex-col justify-between h-full relative transition-shadow duration-500 ease-in-out` (uniform `#343434` neutral dark hairline border on all cards — no orange center border).
  - Center state (`isCenter`): `shadow-lg`, quote text `text-on-charcoal`.
  - Side state (`!isCenter`): `cursor-pointer`, quote text `text-[#E4E7EC]`.
  - Top Rating Row (`flex items-center gap-gutter-xs mb-2.5 md:mb-gutter-md`): 5 filled orange stars (`text-[15px] md:text-title-md`) + numeric rating `5.0` (`text-[12px] leading-[16px] md:text-[13px] md:leading-[18px] font-semibold text-on-charcoal tabular-nums ml-1`).
  - Quote `<p>`: `text-[12px] leading-[18.5px] sm:text-[13.5px] sm:leading-[21px] md:text-[14.5px] md:leading-[22px] font-medium mb-4 md:mb-gutter-lg text-pretty`.
  - Card Footer (`flex items-center justify-between gap-2 md:gap-gutter-sm`):
    - Avatar (`OptimizedImage`): `w-8 h-8 md:w-10 md:h-10 rounded-full shrink-0`, `tone="dark"`, `fallbackLabel={item.name}`.
    - Name `<h3>`: `text-[13px] leading-[18px] md:text-[14.5px] md:leading-[20px] font-bold text-on-charcoal truncate`.
    - Role `<p>`: `text-[10.5px] leading-[14px] md:text-[12px] md:leading-[16px] font-medium text-[#D0D5DD] truncate`.
    - Quote Watermark Icon: `format_quote` at `text-[24px] md:text-headline-lg text-charcoal-muted/40 select-none shrink-0`.

---

### C.8 Project Discussion CTA Section (`src/components/ProjectDiscussSection.tsx`)

- **Component & File:** `ProjectDiscussSection` (part 1 of fragment) in `/src/components/ProjectDiscussSection.tsx`
- **Section Container:** `<section className="font-experience subpixel-antialiased py-8 sm:py-9 md:py-section-lg px-4 md:px-gutter-xl max-w-4xl mx-auto text-center">`
- **Heading `<h2>`:** `"Have An Awesome Project Idea? Let’s Discuss"` (`"Let’s Discuss"` in `text-brand-orange`), `text-[21px] leading-[28px] sm:text-[26px] sm:leading-[34px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.02em] text-[#171717] text-balance mb-4 sm:mb-5 md:mb-7`.
- **Shared Width Wrapper:** `<div className="w-full max-w-[640px] mx-auto">` wraps both `#project-cta-form` and the 3 trust signals container so the trust points remain strictly parallel to and within the left and right boundaries of the email pill box.
- **Email Pill Bar (`<form id="project-cta-form">`):**
  - Container: `flex items-center justify-between gap-1.5 sm:gap-2 md:gap-gutter-sm bg-light-surface border-[1.25px] border-[#98A2B3] focus-within:border-brand-orange rounded-full p-1 md:p-1.5 w-full transition-colors duration-state-change` (crisp visible `#98A2B3` stadium outline matching the reference design, framing both ends with an even inner gap).
  - Mail Icon Circle: `w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-[#FFE2D9] text-brand-orange shrink-0` containing the custom filled orange envelope SVG (`w-4 h-4 sm:w-[18px] sm:h-[18px] md:w-5 md:h-5`, solid `#FD5623` rounded body with `#FFFFFF` V-flap).
  - Email Input (`#project-email-input`): `type="email" required inputMode="email" placeholder="Enter Email Address"`, `w-full border-0 bg-transparent px-1 md:px-1.5 py-1 md:py-1.5 text-[12px] leading-[18px] sm:text-[13.5px] sm:leading-[20px] md:text-[14.5px] md:leading-[22px] font-semibold text-[#171717] placeholder:text-[#262626] focus:outline-none focus:ring-0` (clears `feedback` state when edited).
  - Submit Button (`type="submit"`): `"Book Call"`, `inline-flex items-center justify-center h-8 sm:h-9 md:h-10 px-4 sm:px-5 md:px-7 rounded-full bg-brand-orange text-on-charcoal text-[11.5px] leading-[16px] sm:text-[13px] sm:leading-[18px] md:text-[14px] md:leading-[20px] font-semibold hover:bg-light-primary transition-colors duration-state-change shrink-0 cursor-pointer` (matches the exact height of the left mail circle).
- **Confirmation Message (`#project-cta-feedback`):** Conditional `<p role="status">` rendered when `feedback` state is non-empty: `text-[12px] md:text-[13px] leading-[18px] font-semibold text-brand-orange mt-2.5 md:mt-gutter-sm`.
- **3 Trust Signals Container (`grid grid-cols-2 gap-x-3 gap-y-2 sm:flex sm:items-center sm:justify-between sm:gap-3 w-full px-1 sm:px-1.5 mt-3 sm:mt-3.5 md:mt-4`):**
  - **Mobile (`< 640px`):** 2-line pyramid strictly under the email box — Item 1 (`justify-self-start shrink-0`) sits under the left side of the email box, Item 2 (`justify-self-end sm:justify-self-auto shrink-0`) sits under the right side of the email box, and Item 3 (`col-span-2 justify-self-center sm:col-span-1 sm:justify-self-auto shrink-0`) is centered on the second line underneath the top two points.
  - **Small Tablet & Desktop (`sm: >= 640px`):** Single horizontal row (`sm:flex sm:items-center sm:justify-between sm:gap-3`) strictly parallel to the email box left and right boundaries without crossing outside the email box width.
  - Items: 3 identical orange checkmark SVGs (`w-3.5 h-3.5 md:w-4 md:h-4 text-brand-orange shrink-0`) paired with `"4.9/5 Average Ratings"` (`tabular-nums whitespace-nowrap`), `"25+ Winning Awards"` (`tabular-nums whitespace-nowrap`), and `"Certified Product Designer"` (`whitespace-nowrap`).
  - Labels: `text-[11.5px] leading-[16px] sm:text-[12px] sm:leading-[16px] md:text-[13px] md:leading-[18px] font-semibold text-[#1D2939]`.

---

### C.9 Tilted Skills Marquee Banner (`src/components/ProjectDiscussSection.tsx`)

- **Component & File:** `ProjectDiscussSection` (part 2 of fragment, lines 155–185) in `/src/components/ProjectDiscussSection.tsx` + CSS keyframes in `/src/index.css` (lines 252–269).
- **Structure & Layering:**
  - Outer Wrapper (`.marquee-banner`): `font-experience subpixel-antialiased py-3 md:py-gutter-lg overflow-hidden`.
  - Orange Backing Band: `bg-brand-orange py-2.5 md:py-gutter-md`.
  - Tilted White Ribbon: `bg-light-surface py-2.5 md:py-gutter-md -rotate-2 scale-105 shadow-sm overflow-hidden` (`-2deg` tilt with `1.05` scale to prevent corner gaps).
  - Moving Track (`.marquee-track`): `flex w-max will-change-transform` animated via `marquee-scroll-left 28s linear infinite`.
- **Content & Seamless Loop Geometry:**
  - Renders 2 identical copy groups (`[0, 1]`, second copy `aria-hidden="true"`), each repeating `MARQUEE_ITEMS` (`['UX Design', 'App Design', 'Dashboard', 'Wireframe', 'User Research']`) 3 times (`[0, 1, 2]`).
  - Group spacing: `flex items-center shrink-0 gap-5 pr-5 md:gap-gutter-xl md:pr-gutter-xl whitespace-nowrap`.
  - Skill Label Typography: `text-[15px] leading-[21px] sm:text-[17px] sm:leading-[24px] md:text-[21px] md:leading-[28px] font-bold text-[#171717]`.
  - Star Separator (`✦`): `text-brand-orange` at matching font size and weight.

---

### C.10 Blog Section (`src/components/BlogSection.tsx`)

- **Component & File:** `BlogSection` in `/src/components/BlogSection.tsx`
- **Section Container:** `<section id="blog" className="font-experience subpixel-antialiased pt-9 pb-6 md:pt-section-lg md:pb-gutter-xl px-4 md:px-gutter-xl max-w-6xl mx-auto">`
- **Header Row (`renderHeader` inside `InfiniteCarousel`):**
  - Layout: `flex items-center justify-between gap-gutter-sm sm:gap-gutter-md mb-4 md:mb-gutter-xl` (single horizontal row on mobile and desktop).
  - Heading `<h2>`: `"From my blog post"`, `text-[21px] leading-[27px] sm:text-[28px] sm:leading-[36px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.02em] text-[#171717] min-w-0`.
  - Right CTA Button (`href="#blog"`, calls `next()` on click): `"View All"` + `north_east` icon, `inline-flex items-center justify-center gap-gutter-xs px-3.5 py-1.5 sm:px-gutter-lg sm:py-2.5 rounded-full bg-brand-orange text-on-charcoal text-[12.5px] leading-[18px] sm:text-[14.5px] sm:leading-[20px] font-semibold hover:bg-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0`.
- **Carousel Configuration (`InfiniteCarousel`):**
  - `items={BLOG_POSTS}` (4 posts), `initialIndex={1}` (*Beyond Aesthetics: Crafting Intuitive UX* starts centered).
  - `mobileCardRatio={0.56}`, `mobileGap={12}`, `desktopVisibleCount={3}`, `desktopGap={28}` (default).
  - `centerScale={1.04}`, `desktopCenterScale={1.04}`, `sideScale={0.9}`, `desktopSideScale={0.93}`, `sideOpacity={0.78}`.
  - `autoPlayIntervalMs={2800}`, `autoPlayGlideMs={1100}`.
  - `trackPaddingClassName="py-2.5 md:py-6"`, `viewportClassName="-mx-4 md:mx-0"`.
- **Blog Card Anatomy (`<a href="#blog" className="group flex flex-col justify-between h-full">`):**
  - **Thumbnail Outer Wrapper:** `relative w-full aspect-video mb-2 md:mb-gutter-md` (strict `16:9` aspect ratio across all breakpoints).
  - **Masked Image Thumbnail Frame (`.blog-card-cutout`):** `blog-card-cutout absolute inset-0 rounded-[14px] md:rounded-lg overflow-hidden bg-surface-subtle` with `OptimizedImage` (`tone="light"`). Positioned `absolute inset-0` inside the `aspect-video` wrapper so `4:3` image intrinsic height cannot expand the box beyond `16:9`. Carves a proportional Services-style bottom-right curved circular notch (`25px` radius at `18px` offset mobile / `34px` radius at `24px` offset `>= 768px`).
  - **Bottom-Right Corner Action Circle:** `absolute bottom-0 right-0 z-10 inline-flex items-center justify-center w-9 h-9 md:w-12 md:h-12 rounded-full text-on-charcoal transition-colors duration-500 ease-in-out` (flush with the bottom-right corner inside the curved cutout with `7px` mobile / `10px` desktop gap ring).
    - Center card (`isCenter`): `bg-brand-orange group-hover:bg-light-primary`.
    - Side card (`!isCenter`): `bg-charcoal group-hover:bg-brand-orange`.
    - Icon: `north_east` at `text-[16px] md:text-[20px]`.
  - **Category Pill:** `inline-block px-3 py-0.5 md:px-gutter-md md:py-1 rounded-full bg-surface-subtle text-[#1D2939] text-[11px] leading-[15px] md:text-[12px] md:leading-[16px] font-semibold mb-1.5 md:mb-gutter-sm`.
  - **Post Title `<h3>`:** `text-[14px] leading-[20px] sm:text-[15.5px] sm:leading-[22px] md:text-[17px] md:leading-[24px] font-bold text-[#171717] text-balance group-hover:text-brand-orange transition-colors duration-state-change mb-2 md:mb-gutter-sm`.
  - **Author & Date Metadata Row:** `text-[11px] leading-[15px] md:text-[12px] md:leading-[17px] font-medium text-[#3F4756] flex items-center gap-1 md:gap-gutter-xs` with two `6px × 6px` (`w-1.5 h-1.5 rounded-full bg-brand-orange`) bullet dots before author and date (`tabular-nums`).

---

### C.11 Footer Section (`src/components/Footer.tsx`)

- **Component & File:** `Footer` in `/src/components/Footer.tsx`
- **Section Container:** `<footer id="contact" className="font-experience subpixel-antialiased bg-charcoal text-on-charcoal rounded-t-[22px] md:rounded-t-xl pt-7 pb-6 sm:pt-9 md:pt-14 md:pb-8 px-4 md:px-gutter-xl mt-4 md:mt-gutter-xl">`
- **Inner Container:** `<div className="max-w-6xl mx-auto">`
- **1. Top Connect CTA Row (`flex items-center justify-between gap-3 md:gap-gutter-md pb-5 sm:pb-6 md:pb-10 border-b border-charcoal-border`):**
  - Heading `<h2>`: `"Let's Connect there"` (`"Connect"` highlighted in `text-brand-orange`), `text-[19px] leading-[24px] sm:text-[26px] sm:leading-[32px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.02em] text-on-charcoal min-w-0 text-balance` (exact 1:1 typographic match with `ServicesSection` and `WhyHireMeSection` headings).
  - Right CTA Button (`href="#project-cta-form"`): `"Hire me"` + `north_east` icon (`text-[15px] sm:text-[17px] md:text-title-md`), `inline-flex items-center justify-center gap-1.5 md:gap-2 px-4 py-2 sm:px-6 sm:py-2.5 md:px-7 md:py-3 rounded-full bg-brand-orange text-on-charcoal text-[12.5px] leading-[18px] sm:text-[14px] sm:leading-[20px] md:text-[15px] md:leading-[20px] font-bold tracking-[0.01em] shadow-[0_6px_16px_rgba(253,86,35,0.24)] hover:bg-light-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange transition-colors duration-state-change whitespace-nowrap shrink-0`.
- **2. Main Footer Grid (`grid grid-cols-2 md:grid-cols-12 gap-x-5 gap-y-7 md:gap-gutter-xl py-6 sm:py-7 md:py-10 border-b border-charcoal-border`):**
  - **Block A — Brand Bio & Socials (`col-span-2 md:col-span-4 flex flex-col gap-3 md:gap-4`):**
    - Brand lockup (`href="#home"`, `rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange`): Orange circle `"J"` (`w-9 h-9 md:w-10 md:h-10 rounded-full bg-brand-orange text-on-charcoal font-bold text-[15px] md:text-[17px]`) + `"Jenny"` (`text-[17px] leading-[22px] md:text-[19px] md:leading-[24px] font-bold tracking-[-0.015em] text-on-charcoal group-hover:text-brand-orange`).
    - Bio `<p>`: `"Senior Product Designer helping ambitious teams turn complex workflows into clear, delightful web and mobile products."`, `text-[11.5px] leading-[17px] sm:text-[13px] sm:leading-[19.5px] md:text-[14.5px] md:leading-[22px] font-medium text-[#E4E7EC] max-w-sm text-pretty`.
    - 5 Social Icon Buttons (`SOCIAL_LINKS`: Dribbble `public`, Behance `palette`, YouTube `play_arrow`, LinkedIn `share`, Instagram `photo_camera` — original Material Symbols at `text-[15px] md:text-body-lg`) inside `w-9 h-9 md:w-10 md:h-10 rounded-full bg-charcoal-card border border-charcoal-border text-on-charcoal hover:bg-brand-orange hover:border-brand-orange hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange transition-[background-color,border-color,transform] duration-state-change`.
  - **Block B — Navigation Links (`<nav aria-label="Footer navigation" className="col-span-1 md:col-span-2 flex flex-col gap-2 md:gap-2.5">`):**
    - Heading `<h3>`: `"Navigation"`, `text-[13px] leading-[18px] sm:text-[14px] sm:leading-[20px] md:text-[15px] md:leading-[20px] font-bold tracking-[-0.01em] text-brand-orange mb-0.5`.
    - 5 Links (`Home` `#home`, `About Us` `#about`, `Service` `#services`, `Resume` `#experience`, `Project` `#portfolio`): `w-fit text-[12px] leading-[18px] sm:text-[13px] sm:leading-[19px] md:text-[14.5px] md:leading-[21px] font-medium text-[#E4E7EC] hover:text-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange rounded-xs transition-colors duration-state-change`.
  - **Block C — Contact Details (`col-span-1 md:col-span-3 flex flex-col gap-2 md:gap-2.5 min-w-0`):**
    - Heading `<h3>`: `"Contact"` (same heading style).
    - 3 Interactive Links: `tel:+0123456789` (`+0123-456-789`, `tabular-nums`), `#home` (`jennydesign.studio`, `truncate`), `mailto:hello@jennydesign.com` (`hello@jennydesign.com`, `truncate`) in `text-[#E4E7EC] hover:text-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange rounded-xs`.
  - **Block D — Newsletter (`col-span-2 md:col-span-3 flex flex-col gap-2.5 md:gap-3`):**
    - Heading `<h3>`: `"Get the latest information"`.
    - Dark Pill Form (`flex items-center bg-charcoal-card border border-charcoal-border focus-within:border-brand-orange rounded-full p-1 pl-3.5 md:pl-4 transition-colors duration-state-change`):
      - Input (`#footer-email`, `type="email" required`): `w-full min-w-0 border-0 bg-transparent py-1.5 pr-2 text-[12.5px] leading-[18px] md:text-[14px] md:leading-[20px] font-medium text-on-charcoal placeholder:text-charcoal-muted/80 focus:outline-none focus:ring-0` (clears `subscribed` state when edited).
      - Circular Submit Button (`aria-label="Subscribe"`): `w-9 h-9 md:w-10 md:h-10 rounded-full bg-brand-orange text-on-charcoal hover:bg-light-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange shrink-0 cursor-pointer` with `send` icon (`text-[16px] md:text-[18px]`).
    - Feedback message (`subscribed === true`, `<p role="status">`): `"Subscribed! Thanks for joining."` (`text-[11.5px] leading-[16px] md:text-[12.5px] md:leading-[18px] font-semibold text-brand-orange`).
- **3. Bottom Copyright Bar (`flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-gutter-md pt-5 md:pt-6 text-charcoal-muted text-[11px] leading-[16px] md:text-[12.5px] md:leading-[18px] font-medium`):**
  - Left: `Copyright © 2023 Jenny. All Rights Reserved.` (`"Jenny"` in `text-brand-orange font-semibold`).
  - Right: `User Terms & Conditions | Privacy Policy` (`hover:text-on-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange rounded-xs whitespace-nowrap`).

---

## Section D: Interaction and Behaviour Specification

### D.1 Navigation & Mobile Menu State Machine
- **State (`Header.tsx`):**
  - `activeId` (`useState('home')`): Updates when any desktop nav link, mobile menu link, or the center `"J Jenny"` brand mark is clicked, moving the solid `bg-brand-orange` highlight pill to the clicked link. *(Note: `activeId` is click-driven and does not automatically change on window scroll.)*
  - `mobileMenuOpen` (`useState(false)`): Toggled by `#mobile-menu-btn` (`aria-expanded={mobileMenuOpen}`). Clicking any link inside `#mobile-menu` sets `activeId` and closes the dropdown (`setMobileMenuOpen(false)`).

### D.2 Buttons, Anchor Links & Scroll Offsets
- **Smooth Anchor Scrolling:** `<html>` has `class="scroll-smooth"` (`/index.html` line 2) and responsive `scroll-padding-top` (`68px` on mobile, `88px` on `>= 768px` in `/src/index.css`) so fixed header never overlaps scrolled-to section titles.
- **Carousel-Advancing Header Buttons:**
  - Portfolio `"See More ↗"` (`PortfolioSection.tsx` lines 41–53) and Blog `"View All ↗"` (`BlogSection.tsx` lines 34–46) intercept default anchor jump (`e.preventDefault()`) and invoke `next()` from `InfiniteCarousel` to glide smoothly to the next slide.
- **Footer `"Hire me ↗"` Button:** Scrolls smoothly to `#project-cta-form` (the email input bar in `ProjectDiscussSection`).
- **Skill Category Cards:** Each full card is a native anchor to the existing Skill Foundry library at `https://hub.skillfoundry-web.workers.dev/resources/?category=...`; the four query values are `AI Video`, `AI Images`, `Automation`, and `Video Editing`. The resource-library filter maps plural `AI Images` to legacy `AI Image` / `AI Image Creation` values and `Video Editing` to `Video Editing & Motion` as well as the exact category.

### D.3 Infinite Carousel Engine (`src/components/InfiniteCarousel.tsx`)
Used by all 4 carousel sections (`ServicesSection`, `PortfolioSection`, `TestimonialsSection`, `BlogSection`):
1. **7-Slot Virtual Window & GPU-Composited Direct DOM Transforms:**
   - Renders 7 virtual slots (`SLOT_OFFSETS = [-3, -2, -1, 0, 1, 2, 3]`) around `centerSlot` and wraps item indices infinitely using `wrapIndex(index, length)`.
   - High-frequency 60/120fps motion writes `translate3d(...)` directly to `trackRef.current.style.transform` and progressive `scale(...)` / `opacity` / `zIndex` directly to each slot DOM node (`slotRefs.current`), triggering React state (`setCenterSlot`) **only** when crossing an integer slot boundary.
   - `useLayoutEffect` synchronizes DOM transforms atomically before browser paint whenever `centerSlot` or viewport dimensions update.
2. **Progressive Focus Interpolation (`computeSlotMetrics`):**
   - Uses smoothstep interpolation `focus = rawFocus^2 * (3 - 2 * rawFocus)` where `rawFocus = Math.max(0, 1 - Math.abs(vSlot - pos))` so the centered card smoothly scales up to `centerScale` / `desktopCenterScale` at `opacity: 1, zIndex: 30` while neighboring cards scale down to `sideScale` / `desktopSideScale` at `sideOpacity, zIndex: 10`.
3. **Autoplay Lifecycle:**
   - Dwells for `autoPlayIntervalMs` (`2600ms` Services, `2800ms` Blog, `2900ms` Portfolio, `3000ms` Testimonials), then glides `+1` slot over `autoPlayGlideMs` (`1100ms`–`1150ms`) using `easeInOutSmooth`.
   - Automatically pauses when:
     - Desktop mouse pointer hovers over the carousel (`onPointerEnter` with `event.pointerType === 'mouse'`); resumes on `onPointerLeave`.
     - User initiates touch drag, mouse drag, or trackpad wheel scrolling.
     - Carousel scrolls out of viewport (`IntersectionObserver` with `threshold: 0.15`).
     - Browser tab is hidden (`document.addEventListener('visibilitychange')`).
4. **Touch Swipe, Mouse Drag, Trackpad Wheel & Unobstructed Pinch-to-Zoom:**
   - **CSS Touch Surface:** `.carousel-touch-surface { touch-action: pan-y pinch-zoom; }` (`/src/index.css` line 271).
   - **Multi-Touch Pinch-to-Zoom Yield:** `onTouchStart` and `onTouchMove` check `if (event.touches.length > 1)` and immediately invoke `abortTouchForPinch()`, yielding full pinch-to-zoom control to the browser. When already zoomed (`window.visualViewport.scale > 1.05`), single-finger panning is also yielded to native browser pan.
   - **Axis Locking:** Single-finger touch locks to `'y'` (vertical page scroll) if `Math.abs(dy) > Math.abs(dx) * 1.15`, or locks to `'x'` (horizontal carousel drag) and calls `event.preventDefault()`.
   - **Momentum Settle (`settleAfterDrag`):** Computes release velocity (`velocityPxPerMs`); advances to next/prev slot if `|velSlotsPerSec| > 0.35` or displacement `>= 0.16` slots, settling over `420ms` with `easeOutCubic`.
   - **Trackpad Horizontal Wheel (`onWheel`):** Ignores `ctrlKey`/`metaKey` zoom gestures; intercepts horizontal trackpad swipes (`|deltaX| > |deltaY|`) and settles after `120ms` idle.
   - **Card Activation:** The carousel still supports click-to-focus for renderers that call the supplied `onFocusCard` callback. The Services/category renderer instead uses full-card native anchors to open the matching resource-library filter; the card is no longer a focus-only button. The carousel horizontal keyboard handling remains available when its track is focused.

### D.4 Progressive Image Loading & Error Fallback (`src/components/OptimizedImage.tsx`)
- **Priority vs. Lazy Strategy:**
  - Only the Hero portrait (`HeroSection.tsx`) sets `priority={true}` (`loading="eager"`, `decoding="sync"`, `fetchPriority="high"`), referencing the Vite content-hashed module import `HERO_PORTRAIT_URL` so browser and CDN caches invalidate cleanly on every image update without stale unhashed preloads in `/index.html`.
  - Every other image on the homepage defaults to `priority={false}` (`loading="lazy"`, `decoding="async"`, `fetchPriority="auto"`).
- **Theme-Matched Shimmer & Fade-In:**
  - When `tone !== 'transparent'` and `!loaded && !failed`, renders an `animate-pulse` shimmer overlay (`bg-charcoal-card` for `tone="dark"`, `bg-surface-subtle` for `tone="light"`). For `tone="transparent"`, the rectangular shimmer box is omitted so layered text behind transparent cutouts is never masked while loading.
  - If an image is already in browser cache on mount (`el.complete && el.naturalWidth > 0`), `loaded` initializes to `true` immediately so recycled carousel slots never flash a shimmer.
  - On decode (`onLoad`), transitions from `opacity-0` to `opacity-100` over `300ms ease-out`.
- **Error Fallback (`onError`):**
  - If an image ever fails to load, `failed` becomes `true` and renders a styled fallback box displaying either the 2-letter uppercase initials from `fallbackLabel` (e.g., `"JE"` for Jenny, `"HA"` for Henry Arthur) or a subtle `image` Material Symbol icon.

### D.5 Forms & Implemented vs. Demonstration Functionality

| Feature / Element | Status | Exact Behaviour in Code |
| :--- | :--- | :--- |
| **Infinite Carousels (All 4 Sections)** | **Fully Implemented** | Full virtual circular looping, autoplay, mouse hover pause, touch swipe, mouse drag, trackpad scroll, click-to-center, and pinch-to-zoom. |
| **Why Hire Me Metrics Count-Up (`WhyHireMeSection.tsx`)** | **Fully Implemented** | One-time `IntersectionObserver` (`threshold: 0.35`) triggers a `1600ms` `easeOutCubic` `requestAnimationFrame` count-up from `0` to each `HIRE_STATS[i].value` (`600+` and `50+`) on first scroll into view, respecting `prefers-reduced-motion: reduce`. |
| **Portfolio Caption Sync & Zero-CLS Lock** | **Fully Implemented** | Active centered slide dynamically updates `#portfolio-tags`, `#portfolio-title`, and `#portfolio-desc` inside locked pixel-height rows. |
| **Project Discuss Email Form (`#project-cta-form`)** | **Client-Side Demo State** | Validates non-empty email (`type="email" required`), clears input, renders inline confirmation `"Thanks! Call invite details sent to <email>."` (`role="status"`), and clears the confirmation message when the user types again (`ProjectDiscussSection.tsx`). No backend API call is made. |
| **Footer Newsletter Form (`#footer-email`)** | **Client-Side Demo State** | Validates non-empty email (`type="email" required`), clears input, renders `"Subscribed! Thanks for joining."` (`role="status"`), and clears the confirmation message when the user types again (`Footer.tsx`). No backend API call is made. |
| **Footer Contact Links (`tel:` / `mailto:`)** | **Native Protocol / Anchor Links** | Phone (`tel:+0123456789`) and email (`mailto:hello@jennydesign.com`) open the OS dialer/mail client; website domain (`jennydesign.studio`) points to `#home`. |
| **Service Cards, Blog Cards, Social & Legal Links** | **Visual / In-Page Anchor Demo** | Clicking a non-center Service, Portfolio, Testimonial, or Blog card centers that slide. Clicking a centered Blog card or Footer social/legal link points to `#blog` or `#home` without navigating to a separate subpage. |

---

## Section E: Assets & Media Registry

### E.1 Active Production WebP Image Assets (`/src/assets/images/`)

All 12 active production images are self-hosted local **WebP** files stored in `/src/assets/images/` (`427,994 B` / ~`418 KB` combined total weight) and imported via static ES module imports in `/src/data/portfolioData.ts` so Vite bundles every image with a content-hashed filename (`/assets/<name>-<hash>.webp`). Zero external image URLs exist in the codebase.

| Filename (`/src/assets/images/...`) | Constant in `portfolioData.ts` | Format | Exact Dimensions (`W × H`) | Aspect Ratio | File Size | Associated Section(s) & Purpose |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `hero_jenny_portrait.webp` | `HERO_PORTRAIT_URL` | `WEBP` | `840 × 840 px` | `1:1` (`1.00`) | `49,940 B` (~49 KB) | **Hero (`HeroSection.tsx`)**: Jenny waist-up portrait in white shirt rising above orange semicircle with an alpha-transparent exterior background so her hair crown cleanly overlaps in front of the `Product Designer` headline. Eagerly loaded via `priority={true}`. |
| `hire_jenny_portrait.webp` | `HIRE_PORTRAIT_URL` | `WEBP` | `640 × 640 px` | `1:1` (`1.00`) | `26,888 B` (~27 KB) | **About / Why Hire Me (`WhyHireMeSection.tsx`)**: Jenny chest-up portrait inside circular orange frame. |
| `service_web_design.webp` | `SERVICE_WEB_DESIGN_URL` | `WEBP` | `880 × 657 px` | `~4:3` (`1.339`) | `32,912 B` (~33 KB) | **Services** (*Web Design* front, *Landing Page* middle), **Portfolio** (*PulsePay* `img1`), **Blog** (*Design Systems at Scale*). |
| `service_app_mockup.webp` | `SERVICE_APP_MOCKUP_URL` | `WEBP` | `840 × 627 px` | `~4:3` (`1.340`) | `44,368 B` (~44 KB) | **Services** (*App Design* front), **Portfolio** (*Food Express* `img2` & *FinFlow* `img2`). |
| `portfolio_food_express.webp` | `PORTFOLIO_FOOD_EXPRESS_URL` | `WEBP` | `960 × 717 px` | `~4:3` (`1.339`) | `48,040 B` (~48 KB) | **Services** (*UI/UX Design* front, *App Design* back), **Portfolio** (*Food Express* `img1`). |
| `portfolio_finflow_web.webp` | `PORTFOLIO_FINFLOW_WEB_URL` | `WEBP` | `960 × 717 px` | `~4:3` (`1.339`) | `47,906 B` (~48 KB) | **Services** (*Landing Page* front, *Web Design* middle), **Portfolio** (*FinFlow* `img1` & *PulsePay* `img2`). |
| `portfolio_ev_web.webp` | `PORTFOLIO_EV_WEB_URL` | `WEBP` | `960 × 717 px` | `~4:3` (`1.339`) | `47,718 B` (~48 KB) | **Services** (*Web Design* back), **Portfolio** (*VoltGo* `img1`), **Blog** (*Pixels & Insights: Unveiling the Art of UI/UX*). |
| `portfolio_ev_mobile.webp` | `PORTFOLIO_EV_MOBILE_URL` | `WEBP` | `960 × 717 px` | `~4:3` (`1.339`) | `45,864 B` (~46 KB) | **Services** (*UI/UX Design* back, *App Design* middle), **Portfolio** (*VoltGo* `img2` in `portfolioData.ts`). |
| `blog_ux_sketching.webp` | `BLOG_UX_SKETCHING_URL` | `WEBP` | `800 × 597 px` | `~4:3` (`1.340`) | `48,150 B` (~48 KB) | **Services** (*UI/UX Design* middle), **Blog** (*Beyond Aesthetics: Crafting Intuitive UX*). |
| `blog_thumb_4.webp` | `BLOG_THUMB_4_URL` | `WEBP` | `800 × 597 px` | `~4:3` (`1.340`) | `29,616 B` (~30 KB) | **Services** (*Landing Page* back), **Blog** (*Design Unraveled: Behind the Scenes of UI/UX Magic*). |
| `avatar_founder_male.webp` | `AVATAR_FOUNDER_MALE_URL` | `WEBP` | `160 × 160 px` | `1:1` (`1.00`) | `3,210 B` (~3.2 KB) | **Testimonials**: Circular avatar for *Henry Arthur*, *Joshua Arthur*, and *Marcus Vance*. |
| `avatar_sophia.webp` | `AVATAR_SOPHIA_URL` | `WEBP` | `160 × 160 px` | `1:1` (`1.00`) | `3,382 B` (~3.4 KB) | **Testimonials**: Circular avatar for *Sophia Lin*. |

### E.2 Reference Screenshots & Historical Archives (`/public/assets/aistudio/`)
Stored in `/public/assets/aistudio/` for design reference and comparison (not imported by application runtime code):
- `Personal_Portfolio_Website___Freelancer___Landing_Page_72da2816.jpg`: Original full-page desktop reference mockup.
- `Personal_Portfolio_Website___Freelancer___Landing_Page_75a7af35.jpg`: User-uploaded desktop Hero section reference screenshot showing the text-behind-portrait overlap, `"Hello!"` badge, hand-drawn star and arrow accents, CTA capsule, and side proof blocks.
- `jenny_product_designer_portfolio__1__f784f5f1.html`: Initial static HTML reference export.
- 16 PNG review screenshots (`8× Screenshot_20261129-*.png`, `Screenshot_20261130-205711_c496d72c.png`, `Screenshot_20261202-230520_2b2c317d.png`, `Screenshot_20261205-070850_80ba6858.png`, `Screenshot_20261205-115056_b3cb2399.png`, `Screenshot_20261205-115109_17a18077.png`, plus the 3 `2026-12-06` comparison screenshots below): User-uploaded mobile, desktop, and live-deploy comparison screenshots used during iterative mobile hierarchy, Hero spacing, Project Discuss email CTA & trust points alignment, and live CDN cache-busting refinements:
  - `Screenshot_20261206-083841_63c0d048.png` (`2026-12-06`, `127,387 B`): AI Studio publish panel showing `"Jenny — Product Designer Portfolio is published!"` (`Last published Dec 6, 2026, 8:32:13 AM`, URL `jenny-product-designer-portfolio-1.ai.studio`) with pending unpublished changes.
  - `Screenshot_20261206-083853_7b8a057d.png` (`2026-12-06`, `343,635 B`): AI Studio preview showing the alpha-transparent Hero portrait cleanly overlapping the lower edge of `"Product Designer"`.
  - `Screenshot_20261206-083821_1d1224bd.png` (`2026-12-06`, `352,997 B`): Live published URL showing the stale cached opaque white `hero_jenny_portrait.webp` bounding box obscuring `"Product Designer"` prior to adopting Vite content-hashed ES asset imports.

### E.3 Build Pipeline & Asset Replacement Rules
1. **Content-Hashed ES Asset Imports + Vite Fallback Copy (`portfolioData.ts`, `vite.config.ts` lines 15–29):**
   - Active images in `/src/data/portfolioData.ts` use static ES module imports (`import ... from '../assets/images/*.webp'`) so Vite bundles them into `/dist/assets/<name>-<hash>.webp` with immutable cache-busting URLs.
   - The custom Vite plugin `copy-unbundled-src-assets` remains in `/vite.config.ts` to copy `/src/assets` to `/dist/src/assets` as a compatibility fallback for any static `/src/assets/...` paths.
2. **Asset Replacement Requirements:**
   - Never use external `lh3.googleusercontent.com`, `unsplash.com`, or `picsum.photos` URLs (they expire or return `HTTP 403`).
   - All new or replacement images must be converted to **WebP** (`quality 80–82`), stripped of EXIF metadata, resized to exact display bounds (`<= 960px` wide for cards/showcases, `840×840` for Hero, `640×640` for Why Hire Me, `160×160` for avatars), saved in `/src/assets/images/`, imported via ES module imports in `/src/data/portfolioData.ts`, and recorded in Section E.1 of this specification.

---

### E.4 External Skill Foundry Resource Previews
- **Host:** `https://hub.skillfoundry-web.workers.dev` (the existing Skill Foundry resource-library host).
- **Car transition resource preview:** `/images/car-transition-hero.svg` (existing 16:9 thumbnail for the published AI Video car-transition resource).
- **Medieval knight resource preview:** `/media/images/resting-medieval-knight-hero.jpg?w=640` (existing thumbnail routed through Skill Foundry's `/media` image-delivery path at `640px` width).
- **Empty-category / unused preview slots:** `/images/placeholder.svg` (brand placeholder; never counted as a published resource).
- These URLs are referenced from `/src/data/portfolioData.ts` and loaded by `OptimizedImage` with existing lazy-loading, asynchronous decoding, shimmer, and error-fallback behaviour. They are not part of the local Vite-bundled WebP asset inventory in E.1.


## Section F: Change Log & Maintenance Ledger

| Date | Affected Component(s) & File(s) | Summary of Changes & Exact Values Updated |
| :--- | :--- | :--- |
| `2026-12-03` | `/HOMEPAGE-DESIGN-SPEC.md` (Initial Baseline) | Created complete single-source-of-truth homepage design and engineering specification documenting all current tokens, responsive matrices, 11 sections, interactive behaviours, and 12 compressed WebP assets. |
| `2026-12-03` | `/src/index.css`, `/src/components/PortfolioSection.tsx`, `/src/components/BlogSection.tsx` | Added Services-style curved circular bottom-right corner cutouts and flush corner `north_east` arrow buttons to Portfolio and Blog cards without changing card shapes or dimensions. Applied `.service-card-cutout` (`28px`/`46px` radius) + `w-10 h-10 md:w-16 md:h-16` button + `drop-shadow-[0_6px_14px_rgba(23,23,23,0.10)]` to `PortfolioSection`; added `.blog-card-cutout` (`25px`/`34px` radius) + flush `bottom-0 right-0` `w-9 h-9 md:w-12 md:h-12` button (`16px`/`20px` icon) to `BlogSection`. Updated Sections A.1, A.6, A.7, A.8, C.6, C.9, C.10, D.3, and F. |
| `2026-12-03` | `/src/components/PortfolioSection.tsx` | Permanently removed the inline orange circular `north_east` arrow badge (`w-6 h-6 md:w-7 md:h-7`) beside `#portfolio-title` in the Portfolio caption block while preserving the fixed-height `h-[24px] sm:h-[28px] md:h-[30px]` title row. Updated Sections A.7, C.6, and F. |
| `2026-12-03` | `/src/components/ServicesSection.tsx`, `/src/components/WhyHireMeSection.tsx`, `/src/components/TestimonialsSection.tsx` | Removed horizontal side margins (`mx-gutter-sm md:mx-gutter-lg`, previously `8px` mobile / `24px` desktop) from `ServicesSection`, `WhyHireMeSection`, and `TestimonialsSection` so all three full-width surface containers touch the left and right page edges flush like `Footer`, while retaining `rounded-[22px] md:rounded-xl` corners and internal padding. Updated Sections B.3, C.3, C.5, C.7, and F. |
| `2026-12-03` | `/src/components/ServicesSection.tsx`, `/src/data/portfolioData.ts` | Replaced the orange-tinted decorative stacked layers inside `ServicesSection` with 3 real stacked `aspect-video` (`16:9`) curved-corner resource thumbnail cards (`service.thumbnails[0..2]`) on clean `bg-charcoal-card` surfaces (`ring-1 ring-black/25`, subtle upward separation shadows) so the center `bg-brand-orange` slide highlight never tints or obscures thumbnails, while preserving `.service-card-cutout` and the bottom-right circular `north_east` arrow button. Updated Sections A.1, A.6, C.3, E.1, and F. |
| `2026-12-03` | `/src/components/PortfolioSection.tsx`, `/src/components/BlogSection.tsx` | Converted Portfolio showcase cards (previously `h-40 sm:h-48 md:h-80`) and Blog post thumbnail cards (previously `h-32 sm:h-40 md:h-56`) to strict `16:9` (`w-full aspect-video`) proportions across all breakpoints, matching the `16:9` cards in `ServicesSection` while preserving curved corners and bottom-right circular cutouts. Updated Sections C.6, C.10, and F. |
| `2026-12-03` | `/src/components/PortfolioSection.tsx`, `/src/components/BlogSection.tsx`, `/src/components/ServicesSection.tsx` | Changed inner image frames inside `aspect-video` card wrappers to `absolute inset-0` across Portfolio, Blog, and Services so the intrinsic `4:3` image dimensions cannot expand flex/block `aspect-video` containers past exact `16:9` (`1.7778:1`). Updated Sections C.3, C.6, C.10, and F. |
| `2026-12-03` | `/src/components/ServicesSection.tsx` | Added a progressive neutral dark depth fade to the two background stacked cards (`opacity-40` on back-most `.service-layer-1` thumbnail, `opacity-65` on middle `.service-layer-2` thumbnail over opaque `#262626` `bg-charcoal-card` backing) so the front `100%` thumbnail remains the primary focal point without any orange bleed-through. Updated Sections C.3 and F. |
| `2026-12-03` | `/src/components/ServicesSection.tsx` | Changed mobile Services section header from a vertical stack to the same side-by-side horizontal split row as desktop (`flex-row items-start md:items-end justify-between gap-3 sm:gap-5 md:gap-gutter-md mb-3.5 md:mb-gutter-xl`), scaling mobile `<h2>` to `18px/23px` and subtitle to `10.5px/15px` (`sm:12.5px/18.5px`) in unified `text-[#E4E7EC]` (`max-w-[220px] sm:max-w-[320px] md:max-w-md`) while keeping desktop identical. Updated Sections A.1, A.5, B.2, B.4, C.3, and F. |
| `2026-12-03` | `/src/components/ServicesSection.tsx` | Added a single full-width horizontal divider (`border-b border-charcoal-border`, `#343434`) separating the My Services header info band from the carousel slides (`pb-3.5 sm:pb-4 md:pb-gutter-lg mb-3.5 sm:mb-4 md:mb-gutter-lg`), vertically centered the left title and right description (`items-center justify-between gap-3.5 sm:gap-6 md:gap-gutter-xl`), and upgraded readable typography (`<h2>` `19px/24px` mobile, `26px/32px` `sm`, `40px/48px` `md`; `<p>` `11.5px/16.5px` mobile, `13px/19.5px` `sm`, `15px/23px` `md` in `#E4E7EC`). Updated Sections A.1, B.2, B.4, C.3, and F. |
| `2026-12-03` | `/src/components/TestimonialsSection.tsx` | Removed the orange outline (`border-brand-orange/50`) from centered Testimonial cards so every Testimonial card uses the consistent neutral dark `border-charcoal-border` (`#343434`) with `transition-shadow`, keeping `shadow-lg` and crisp `text-on-charcoal` quote focus on the centered card. Updated Sections A.1, A.8, C.7, and F. |
| `2026-12-03` | `/src/components/WhyHireMeSection.tsx` | Strengthened visual hierarchy in Why Hire Me: upgraded `Hire Me` CTA from thin outline to bold solid `bg-brand-orange text-on-charcoal font-bold` pill with `north_east` icon and warm shadow (`shadow-[0_6px_16px_rgba(253,86,35,0.24)]`), added crisp white portrait ring (`ring-4 md:ring-[6px] ring-light-surface`) and soft elevation (`shadow-[0_12px_28px_rgba(23,23,23,0.12)]`), enlarged heading (`18.5px` / `sm:25px` / `md:40px`) and body (`11.5px` / `sm:13px` / `md:15px`), and upgraded `600+` / `50+` metrics (`20px` / `sm:26px` / `md:32px` in `#171717` with orange `+` accent and `border-l border-light-outline-variant` vertical divider). Updated Sections A.1, A.6, A.7, B.2, B.3, B.4, C.5, and F. |
| `2026-12-03` | `/src/components/WhyHireMeSection.tsx` | Changed the `+` symbols on `600+` and `50+` from `text-brand-orange` (`#FD5623`) to uniform `text-[#171717]` black matching the numerals. Updated Sections C.5 and F. |
| `2026-12-03` | `/src/components/WhyHireMeSection.tsx` | Matched `WhyHireMeSection` heading (`19px/24px` mobile, `26px/32px` `sm`, `40px/48px` `md`, `font-bold`, `tracking-[-0.02em]`) and description (`11.5px/16.5px` mobile, `13px/19.5px` `sm`, `15px/23px` `md`, `font-medium`) typography 1:1 with `ServicesSection` while preserving black (`#171717`), muted slate (`#3F4756`), and brand orange (`#FD5623`) colors. Updated Sections B.2, C.5, and F. |
| `2026-12-03` | `/src/components/WhyHireMeSection.tsx` | Deepened `WhyHireMeSection` body description color from faded slate `text-[#3F4756]` (`8.4:1`) to crisp high-contrast neutral charcoal `text-[#262626]` (`13.6:1`, optical mirror of `#E4E7EC` `14.5:1` on dark `#171717` in `ServicesSection`) and added explicit `font-experience subpixel-antialiased min-w-0 text-left` so both descriptions render with matching crispness and style. Updated Sections A.1, C.5, and F. |
| `2026-12-03` | `/src/components/Footer.tsx` | Upgraded Footer visual cohesion and polish: unified font family to `font-experience subpixel-antialiased` (`Montserrat`), matched top CTA heading (`19px/24px` / `sm:26px/32px` / `md:40px/48px`, `font-bold`, `tracking-[-0.02em]`) with orange `"Connect"` highlight and bold `"Hire Me"` CTA button (`shadow-[0_6px_16px_rgba(253,86,35,0.24)]`), replaced generic Material social icons with custom SVG icons for Dribbble/Behance/YouTube/LinkedIn/Instagram inside bordered `bg-charcoal-card` circles, converted Contact items to interactive `tel:`/`mailto:` links plus location line, expanded Navigation to 6 section links in high-contrast `#E4E7EC`, redesigned newsletter form into a sleek dark rounded-full pill (`bg-charcoal-card border border-charcoal-border focus-within:border-brand-orange`) with circular orange send button, updated copyright year to `2026`, and added a `"Back to top"` anchor. Updated Sections A.1, A.2, A.6, B.2, B.3, C.11, and F. |
| `2026-12-03` | `/src/components/Footer.tsx` | Restored the exact original Footer elements and Material Symbols social icons (`public`, `palette`, `play_arrow`, `share`, `photo_camera`), original 5 nav links (`Home`, `About Us`, `Service`, `Resume`, `Project`), original 3 contact items, original `"Get the latest information"` newsletter heading without helper text, and original copyright/legal bar while keeping all visual upgrades (Montserrat typography, contrast, orange `"Connect"` highlight, bold CTA, bordered social circles, and dark rounded-full newsletter pill). Updated Sections A.1, C.11, and F. |
| `2026-12-04` | `/src/components/ExperienceSection.tsx` | Preserved the exact original 3-column Experience timeline structure while upgrading typography readability and contrast to match `ServicesSection` and `WhyHireMeSection`: `<h2>` (`19px/24px` / `sm:26px/32px` / `md:40px/48px`, `font-bold`, `tracking-[-0.02em]`), Company & Role `<h3>` (`13.5px/19px` / `sm:16px/23px` / `md:20px/28px`, `font-bold`, `text-[#171717]`), Period (`11px/15.5px` / `sm:12.5px/18px` / `md:14px/20px`), and Description (`11.5px/16.5px` / `sm:13px/19.5px` / `md:15px/23px`, `font-medium`, crisp `text-[#262626]`, `text-pretty`). Updated Sections A.1, B.2, C.4, and F. |
| `2026-12-04` | `/src/components/ExperienceSection.tsx` | Increased breathing space between the center dot spine and the right-side Role/Description points (`pl-5 sm:pl-8 md:pl-14`, up from `pl-3 sm:pl-6 md:pl-10`) and removed `text-pretty` line-pulling so descriptions wrap cleanly to the right edge, keeping equal outer spacing from both the left (`Self-Employed, NYC`) and right (`Visual Designer`) sides to the left and right website borders. Updated Sections C.4 and F. |
| `2026-12-04` | `/src/data/portfolioData.ts` (Audited from Latest Commit) | Replaced `EXPERIENCES` placeholder `Lorem ipsum` copy and ASCII hyphens (lines 152–177) with real product-design role descriptions and en-dash (`–`) date ranges (`Sep 2020 – July 2023`, `Aug 2016 – Sep 2020`, `Sep 2015 – Aug 2016`) for *Self-Employed, NYC* (`Visual Designer`), *Insightancer* (`UI/UX Designer`), and *KG Design Studio* (`Web Designer`). Documented in Sections C.4 and F. |
| `2026-12-04` | `/AGENTS.md`, `/HOMEPAGE-DESIGN-SPEC.md` (Documentation Consistency Audit — Zero Code/Design Changes) | Created permanent repository-root `/AGENTS.md` governance instructions and audited `/HOMEPAGE-DESIGN-SPEC.md` line-by-line against all live source files. Removed stale Footer token usages from `--color-on-surface-muted`, `--color-light-surface`, and `--color-light-on-surface` (Section A.1); added `placeholder:text-charcoal-muted/80` (A.1), `rounded-xs` (A.6.1), Footer CTA shadow (A.6.3), Footer CTA `north_east` `sm:17px` sizing (A.7.1), Footer social hover transform & newsletter focus-within transitions (A.8), exact `EXPERIENCES` live copy & row alignment (C.4), Footer `focus-visible` outlines & newsletter reset behaviour (C.11, D.5), `ServicesSection` keyboard activation (C.3, D.3), exact file line references (A.2, A.7, B.1 `App.tsx` line 16, D.2 `PortfolioSection.tsx`/`BlogSection.tsx`), and verified exact combined WebP asset size (`420,436 B` / ~`411 KB`, E.1). |
| `2026-12-04` | `/src/data/portfolioData.ts`, `/src/components/WhyHireMeSection.tsx`, `/HOMEPAGE-DESIGN-SPEC.md` | Extracted configurable `HIRE_STATS` (`HireStatItem[]`: `{ value: 600, suffix: '+', label: 'Project Completed' }` and `{ value: 50, suffix: '+', label: 'Industry Covered' }`) into `/src/data/portfolioData.ts` and added a one-time first-scroll count-up animation in `WhyHireMeSection.tsx` (`IntersectionObserver` at `threshold: 0.35`, `COUNT_DURATION_MS = 1600`, `easeOutCubic(t) = 1 - (1 - t)^3`, `requestAnimationFrame` from `0` to `stat.value`, `aria-label={`${stat.value}${stat.suffix}`}`, and `prefers-reduced-motion: reduce` support) while preserving all existing typography, `tabular-nums`, colors, and layout. Updated Sections A.7.2, A.8, C.5, D.5, and F. |
| `2026-12-04` | `/src/components/ProjectDiscussSection.tsx`, `/HOMEPAGE-DESIGN-SPEC.md` | Refined the Project Discussion CTA section to match the uploaded reference screenshot (`Screenshot_20261205-070850_80ba6858.png`): replaced the faint `#E4E7EC` border on `#project-cta-form` with a crisp visible `1.25px` `#98A2B3` stadium outline (`focus-within:border-brand-orange`, no drop shadow), updated the left circular mail badge (`w-8 h-8 sm:w-9 sm:h-9 md:w-11 md:h-11 rounded-full bg-[#FFE2D9]`) to house a custom filled orange envelope SVG (`#FD5623` rounded rect + white V-flap), matched the `"Book Call"` pill height (`h-8 sm:h-9 md:h-11`) symmetrically to the mail circle, deepened the email input placeholder to crisp `font-semibold placeholder:text-[#262626]`, and aligned the 3 trust signals below into a single balanced horizontal row (`justify-between w-full max-w-xl`) using 3 matching orange checkmark SVGs (`9.5px/13px` mobile, `12px/16px` `sm`, `13.5px/18px` `md`). Updated Sections A.1, A.6.3, A.7, A.8, B.3, C.8, C.9, D.5, E.2, and F. |
| `2026-12-04` | `/src/components/ServicesSection.tsx`, `/HOMEPAGE-DESIGN-SPEC.md` | Eliminated excessive desktop top and bottom empty space in `ServicesSection` while preserving mobile spacing unchanged: reduced desktop section vertical padding from `md:py-section-lg` (`72px`) to `md:py-9` (`36px`), tightened desktop header divider spacing from `md:pb-gutter-lg md:mb-gutter-lg` (`24px`) to `md:pb-5 md:mb-5` (`20px`), and reduced desktop carousel track padding from `md:py-7` (`28px`) to `md:py-3.5` (`14px`). Updated Sections B.3, C.3, and F. |
| `2026-12-04` | `/src/components/TestimonialsSection.tsx`, `/src/components/WhyHireMeSection.tsx`, `/HOMEPAGE-DESIGN-SPEC.md` | Reduced excessive desktop top and bottom vertical padding in `TestimonialsSection` and `WhyHireMeSection` while keeping mobile spacing untouched: in `TestimonialsSection`, reduced desktop section padding from `md:py-section-lg` (`72px`) to `md:py-9` (`36px`), header bottom margin/gap from `md:mb-gutter-xl md:gap-gutter-md` (`32px`/`16px`) to `md:mb-6 md:gap-3` (`24px`/`12px`), and carousel track padding from `md:py-6` (`24px`) to `md:py-3.5` (`14px`); in `WhyHireMeSection`, reduced desktop section padding from `md:py-section-lg` (`72px`) to `md:py-11` (`44px`). Updated Sections B.3, C.5, C.7, and F. |
| `2026-12-04` | `/src/components/ProjectDiscussSection.tsx`, `/HOMEPAGE-DESIGN-SPEC.md` | Fixed mobile text and checkmark icon collision in the 3 trust signals row beneath `#project-cta-form`: replaced `min-w-0` on each item wrapper with `shrink-0` (preventing flex items from shrinking smaller than their `whitespace-nowrap` text and overflowing onto neighboring tick icons), scaled mobile checkmark SVGs to `w-2.5 h-2.5` (`10px`) and mobile label typography to `text-[clamp(7.8px,2.3vw,10.5px)] leading-[13px] tracking-[-0.015em]`, and added `flex-wrap sm:flex-nowrap gap-x-2 gap-y-1.5` so all 3 items sit cleanly separated on mobile viewports without overlapping. Updated Sections A.7.2, C.8, and F. |
| `2026-12-04` | `/src/components/ProjectDiscussSection.tsx`, `/HOMEPAGE-DESIGN-SPEC.md` | Aligned the 3 trust points strictly parallel under `#project-cta-form` on desktop (`Screenshot_20261205-115056_b3cb2399.png` vs. `Screenshot_20261205-115109_17a18077.png`) and structured mobile (`< 640px`) into a professional 2-line pyramid: wrapped both `#project-cta-form` (`w-full`) and the trust signals container (`w-full px-1 sm:px-1.5`) inside a shared `w-full max-w-[640px] mx-auto` wrapper so the trust points never cross outside the left or right boundary of the email pill box, proportioned the desktop pill height (`md:w-10 md:h-10` mail badge, `md:w-5 md:h-5` envelope SVG, `md:h-10` button, `md:text-[14.5px]` input), arranged mobile (`< 640px`) as `grid grid-cols-2 gap-x-3 gap-y-2` with Item 1 (`4.9/5 Average Ratings`) left-aligned (`justify-self-start`), Item 2 (`25+ Winning Awards`) right-aligned (`justify-self-end`), and Item 3 (`Certified Product Designer`) centered on the second line (`col-span-2 justify-self-center`), and switched at `sm:` (`>= 640px`) to `sm:flex sm:items-center sm:justify-between sm:gap-3` with `w-3.5 h-3.5 md:w-4 md:h-4` checkmarks and `text-[11.5px] leading-[16px] sm:text-[12px] md:text-[13px] md:leading-[18px]` labels. Updated Sections A.5, A.7.2, B.4, C.8, C.9, E.2, and F. |
| `2026-12-05` | `/src/components/ServicesSection.tsx`, `/src/components/WhyHireMeSection.tsx`, `/src/components/TestimonialsSection.tsx` (Commit `e9efbfaa08019765471e99e8f1b37e19432d428b`) | Spacing-normalization commit verified against the live source code on disk (raw commit diff unavailable offline because `.git` history is not present in the runtime container; relates to earlier container-clock entries dated `2026-12-04` above). Normalized vertical section padding, header divider spacing, and carousel track padding while keeping mobile spacing preserved: `ServicesSection.tsx` uses `py-5 sm:py-6 md:py-9` (`20px`/`24px`/`36px`), header `pb-3.5 sm:pb-4 md:pb-5 mb-3.5 sm:mb-4 md:mb-5` (`14px`/`16px`/`20px`), and track `py-2.5 md:py-3.5` (`10px`/`14px`); `WhyHireMeSection.tsx` uses `py-7 sm:py-8 md:py-11` (`28px`/`32px`/`44px`); `TestimonialsSection.tsx` uses `py-6 md:py-9` (`24px`/`36px`), header `mb-3.5 md:mb-6 gap-1.5 md:gap-3` (`14px`/`24px`, `6px`/`12px`), and track `py-2.5 md:py-3.5` (`10px`/`14px`). All values match Section B.3 and Sections C.3, C.5, and C.7. |
| `2026-12-05` | `/src/components/HeroSection.tsx`, `/src/assets/images/hero_jenny_portrait.webp`, `/HOMEPAGE-DESIGN-SPEC.md` | Restyled `HeroSection` to match the uploaded reference screenshot (`Personal_Portfolio_Website___Freelancer___Landing_Page_75a7af35.jpg`) on desktop and mobile: converted the exterior white background of `hero_jenny_portrait.webp` (`840×840`, `49,940 B`) to alpha transparency while keeping Jenny's white shirt and orange semicircle opaque; layered the portrait stage at `relative z-20` with negative top margins (`-mt-9 sm:-mt-11 md:-mt-13 lg:-mt-15`) over the `relative z-10` `<h1>` (`clamp(30px,8.5vw,35px)` / `sm:46px` / `md:58px` / `lg:66px`, orange `"Jenny,"`) so her hair crown cleanly overlaps in front of `"Product Designer"` across all viewports; enlarged the portrait stage (`w-[min(324px,88vw)] sm:w-[372px] md:w-[410px] lg:w-[468px] aspect-square`); added the hand-drawn 5-point star outline SVG on the right shoulder arc (`top-[57%] right-[21%]`); made the curved pointer arrow (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12`) visible across all breakpoints pointing at the floating CTA capsule (`Portfolio ↗` + `border-[1.5px] border-[#171717]` `Hire Me`); placed the portrait directly under `Product Designer` on mobile (`order-1`) with the 2-column proof row (`order-2` left quote/`450+`, `order-3` right 5 stars/`10 Years`/`Expert` with `w-20 sm:w-28 md:w-36 border-b-[1.5px] border-[#171717]` underline) cleanly underneath on mobile and flanking left/right on `>= 768px`. Updated Sections A.1, A.5, A.6.3, A.7, B.2, B.3, B.4, C.2, E.1, E.2, and F. |
| `2026-12-06` | `/src/data/portfolioData.ts`, `/index.html`, `/src/components/OptimizedImage.tsx`, `/src/components/HeroSection.tsx`, `/src/components/WhyHireMeSection.tsx`, `/public/assets/aistudio/Screenshot_20261206-083821_1d1224bd.png`, `/public/assets/aistudio/Screenshot_20261206-083841_63c0d048.png`, `/public/assets/aistudio/Screenshot_20261206-083853_7b8a057d.png`, `/HOMEPAGE-DESIGN-SPEC.md` | Resolved live-deploy cache mismatch documented across the 3 `2026-12-06` comparison screenshots (`Screenshot_20261206-083821_1d1224bd.png` live cached opaque portrait, `Screenshot_20261206-083841_63c0d048.png` AI Studio publish panel with pending changes, `Screenshot_20261206-083853_7b8a057d.png` clean AI Studio preview): converted all 12 WebP assets in `/src/data/portfolioData.ts` from unhashed `/src/assets/images/*.webp` string literals to static ES module imports (`HERO_PORTRAIT_URL`, `HIRE_PORTRAIT_URL`, and module constants) so Vite emits content-hashed filenames (`/assets/<name>-<hash>.webp`) that bypass stale CDN/browser caches on every publish; updated `HeroSection.tsx` to use `HERO_PORTRAIT_URL` and `WhyHireMeSection.tsx` to use `HIRE_PORTRAIT_URL`; removed the stale unhashed `<link rel="preload" href="/src/assets/images/hero_jenny_portrait.webp" />` tag from `/index.html`; skipped the `animate-pulse` shimmer rectangle overlay for `tone="transparent"` in `OptimizedImage.tsx` so loading states never obscure background text; and tuned `HeroSection.tsx` negative overlap margins from `-mt-9 sm:-mt-11 md:-mt-13 lg:-mt-15` to `-mt-7 sm:-mt-9 md:-mt-10 lg:-mt-12` so only the top edge of Jenny's hair crown overlaps the lower bottom ~25% of `"Product Designer"` cleanly on both mobile and desktop. Updated Sections A.1, B.4, C.2, C.5, D.4, E.1, E.2, E.3, and F. |
| `2026-12-06` | `/HOMEPAGE-DESIGN-SPEC.md` (Documentation-Only Audit & Correction — Zero Code/CSS/Asset Changes) | Audited Sections A–E line-by-line against all live source files (`/src/**`, `/index.html`, `/vite.config.ts`, `/metadata.json`, `/src/assets/images/`, `/public/assets/aistudio/`). Fixed stale references in Sections A.2 (`/index.html` Google Fonts `lines 18–27`), A.7.2 (`HeroSection.tsx` shoulder star SVG `lines 79–90`), C.2 (Hero headline lower-edge overlap `~25%` and explicit `wrapperClassName="w-full h-full"`), C.4 (`EXPERIENCES` shifted to `lines 171–196` in `portfolioData.ts`), C.5 (`HIRE_PORTRAIT_URL` ES import in `WhyHireMeSection.tsx` and `HIRE_STATS` shifted to `lines 198–209` in `portfolioData.ts`), and E.2 (explicitly catalogued `Screenshot_20261206-083821_1d1224bd.png`, `Screenshot_20261206-083841_63c0d048.png`, and `Screenshot_20261206-083853_7b8a057d.png`); added separate `2026-12-05` Section F entry for spacing-normalization commit `e9efbfaa08019765471e99e8f1b37e19432d428b`; and corrected the `2026-12-06` date and affected-file list (`WhyHireMeSection.tsx` and the 3 `2026-12-06` screenshots) on the asset-import & Hero refinement entry. (Commit-level git diffs could not be fetched from inside the runtime container because no `.git` directory or GitHub remote exists on disk.) |


