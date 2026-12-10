# Author Page Redesign & Homepage Design Alignment

This plan brings the Author pages (`Home`, `Resources`, `Category`, and `About` views) into complete visual and interactive alignment with the Skill Foundry Homepage and Resources Library—adopting the exact corner arrow cut-out resource cards, auto-sliding carousel behavior, orange pill action buttons, dual `Admin` and `Author` role capsules, and the Homepage center-dotted-line timeline for Areas of Expertise.

### User Review & Critical Decisions

> [!IMPORTANT]
> All core visual and interaction choices below reflect your confirmed selections and requirements.

- **Confirmed Decision 1 — Role Capsules (`Admin` + `Author`)**: Replace the plain text role label with two fixed-color role capsules side-by-side: an **Orange capsule (`#FD5623`)** for `Admin` and a **Charcoal capsule (`#171717`)** for `Author`.
- **Confirmed Decision 2 — Clean Author Profile Header**: Keep only the essential identity elements in the top author header: **DP (Profile photo)**, **Author Name**, **Blue Verification Mark (`#1D9BF0`)**, **`Admin` + `Author` capsules**, and **Bio / Description** (plus the `Home`, `Resources`, and `About` navigation tabs). Remove `@skillfoundary`, workflow count, and skill area count from the top header.
- **Confirmed Decision 3 — Resource Cards & Auto-Sliding Carousel on Author Home Tab**: Use the exact Homepage resource card design (`.rp-blog-card` with the circular bottom-right corner cut-out around the arrow `.rp-blog-card-cutout`, category pill, title hover animation, and author/date meta) inside auto-sliding carousels (`.rp-carousel-root`) with orange `See All` / `View All` buttons (`.rp-section-cta-pill`).
- **Confirmed Decision 4 — Areas of Expertise & Connect Section on Author About Tab**: Remove the redundant "Publisher Profile" box, render **Areas of Expertise** using the **Homepage timeline style with the center dotted line and alternating orange/charcoal nodes**, and style the **Connect** section as a clean **Soft Grey (`#F2F4F7`) rounded band** with short button labels (`Instagram` and `Contact`).

---

### 1. Overview & Core Concept

- **What It Does**: Transforms the Author profile experience into a seamless extension of the redesigned Skill Foundry website across all four views (`Home`, `Resources`, `Category`, and `About`).
- **Target Audience / Persona**: Visitors exploring the creator behind Skill Foundry's workflows who expect the same typography, card mechanics, motion, and clarity found on the Homepage.
- **Key Value**: Eliminates visual mismatch between the Author channel and the rest of the website by reusing the exact Homepage card cut-out geometry, carousel engine, section header typography, and timeline patterns.

---

### 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Author Profile Header**: Users immediately see the circular profile photograph (DP), the author name paired with the blue verified tick (`#1D9BF0`), the `Admin` (orange) and `Author` (charcoal) access-level capsules, the clean bio description, and the three navigation tabs (`Home`, `Resources`, `About`—without numeric badge clutter).
  2. **Author `Home` Tab**: Each section (`Latest Resources` and each category section such as `AI Video`) uses the Homepage section header typography (`21px → 28px → 40px` bold Montserrat with `<span class="rp-accent-text">` orange highlight) paired with the solid orange `See All` pill button (`.rp-section-cta-pill`). Resource cards glide in the Homepage auto-sliding carousel (`mountRedesignCarousel`), pausing on touch/drag and resuming automatically, with the signature circular cut-out mask around the bottom-right `north_east` arrow button.
  3. **Author `Resources` & `Category` Tabs**: Features the unified pill-shaped search and filter bar modeled directly after the Resources Library page (`.rp-lib-bar` surface, subtle outline, orange focus ring, integrated sort/category pills) followed by a responsive 3-column desktop / 2-column tablet / 1-column mobile grid of corner-cutout resource cards (`.rp-blog-card`).
  4. **Author `About` Tab**:
     - **About the Author**: Clean full-width editorial section (no "Publisher Profile" sidebar clutter) with balanced Montserrat prose.
     - **Areas of Expertise**: Uses the Homepage 3-column timeline (`Area 01` … `Area 05` on the left, precision SVG dotted ring with alternating orange `#FD5623` and charcoal `#262626` inner circles + vertical dotted connector line in the center, and expertise title + description on the right).
     - **Connect Section**: A soft-grey (`#F2F4F7`) rounded band with concise, single-word action buttons: **Instagram** (primary orange pill with `north_east` icon) and **Contact** (clean secondary white pill with `east` icon).
- **Visual Identity & Theme**:
  - *Aesthetic Direction*: Crisp editorial light-and-charcoal system matching the Skill Foundry Homepage.
  - *Color Palette & Mood*: Pure white canvas (`--rp-surface: #FFFFFF`), soft cool-grey structural bands (`--rp-surface-subtle: #F2F4F7`), deep charcoal accents (`--rp-charcoal: #171717`), focal orange (`--rp-orange: #FD5623`), and verified badge blue (`#1D9BF0`).
  - *Typography & Hierarchy*: `Montserrat` (`--rp-font-section`) across all headings, cards, capsules, and body copy with subpixel antialiasing, `700` display weights, and `500` readable prose weights.
  - *Component Styling & Layout*: `1152px` max container alignment (`--rp-container-max`), `14px` mobile / `24px` desktop card media border radius with radial-gradient corner cut-outs (`25px` mobile / `34px` desktop) around `36px` mobile / `48px` desktop circular arrow buttons.
- **Interactive Feedback & Motion**:
  - Carousel cards scale smoothly at the center slot (`1.04`), turning the bottom-right cut-out arrow button from charcoal to orange (`#FD5623`), and pause/resume smoothly on pointer interaction.
  - Card titles transition to `--rp-orange` on hover (`150ms ease-out`).

---

### 3. Key Product Decisions & Trade-Offs

- **Decision 1 — Exact Homepage `.rp-blog-card` Cut-Out Geometry Everywhere on Author Pages**
  - *Chosen Approach*: Use the Homepage `.rp-blog-card` structure (`.rp-blog-media-wrap`, `.rp-blog-card-cutout`, `.rp-blog-arrow-btn`, `.rp-blog-category-pill`, `.rp-blog-card-title`, `.rp-blog-meta`) for both the Home tab carousels and the Resources/Category tab grids.
  - *Why*: Ensures resource cards look and animate identically whether a user views them on the Homepage or on the Author page.
  - *Alternatives Considered*: Boxed bordered cards without the radial-gradient corner cut-out were rejected because they clash with the Homepage card design.
- **Decision 2 — Fixed Role Capsule System (`Admin` + `Author`)**
  - *Chosen Approach*: Define reusable `.author-role-capsule` styles with fixed role variants: `.is-admin` (`background: var(--rp-orange); color: #FFFFFF`) and `.is-author` (`background: var(--rp-charcoal); color: #FFFFFF`).
  - *Why*: Clearly communicates audience access/authority level at a glance using the brand's core orange and charcoal tokens without noisy social links or metric counters in the header.
- **Decision 3 — Homepage Timeline Architecture for Areas of Expertise**
  - *Chosen Approach*: Render the 5 Areas of Expertise using the Homepage `.rp-experience` timeline layout (left label column, center SVG dotted-ring node + vertical dotted line, right title and description column).
  - *Why*: Directly reuses a signature visual motif from the Homepage instead of introducing an unfamiliar card grid.

---

### 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Architecture & Component Diagram**:

```
┌───────────────────────────────────────────────────────────────────────────┐
│                         Author Channel Experience                         │
│                                                                           │
│  ┌─────────────────────────────────────────────────────────────────────┐  │
│  │ 1. Author Profile Header (Soft-Grey Rounded Band)                   │  │
│  │  • Circular DP Photo                                                │  │
│  │  • Author Name + Verified Blue Badge (#1D9BF0)                      │  │
│  │  • Role Capsules: [Admin (#FD5623)] [Author (#171717)]              │  │
│  │  • Clean Bio Description (No @handle / No workflow counters)        │  │
│  │  • Section Tabs: Home | Resources | About                           │  │
│  └──────────────────────────────────┬──────────────────────────────────┘  │
│                                     │                                     │
│         ┌───────────────────────────┼───────────────────────────┐         │
│         ▼                           ▼                           ▼         │
│  ┌─────────────────────┐   ┌─────────────────────┐   ┌─────────────────┐  │
│  │ 2A. Home View       │   │ 2B. Resources / Cat │   │ 2C. About View  │  │
│  │ • Homepage Section  │   │ • Unified Pill Bar  │   │ • Full-Width    │  │
│  │   Titles + Orange   │   │   (Search + Sort +  │   │   Author Story  │  │
│  │   "See All" Pill    │   │   Category Pills)   │   │   (No Sidebar)  │  │
│  │ • Auto-Sliding      │   │ • 3-Col Grid of     │   │ • Homepage      │  │
│  │   Carousels         │   │   Cut-Out Cards     │   │   Dotted-Line   │  │
│  │ • Corner Cut-Out    │   │   (.rp-blog-card)   │   │   Timeline for  │  │
│  │   Resource Cards    │   │                     │   │   Expertise     │  │
│  │   (.rp-blog-card)   │   │                     │   │ • Soft-Grey     │  │
│  │                     │   │                     │   │   Connect Band  │  │
│  │                     │   │                     │   │   [Instagram]   │  │
│  │                     │   │                     │   │   [Contact]     │  │
│  └─────────────────────┘   └─────────────────────┘   └─────────────────┘  │
└───────────────────────────────────────────────────────────────────────────┘
```

- **Data Model & State**:
  - **Author Profile Roles**: Supports multiple role badges (`roles: ['Admin', 'Author']`) mapped to fixed capsule classes (`.is-admin` and `.is-author`).
  - **Carousel Virtual Slots**: Each shelf on the Author `Home` tab (`Latest Resources` and each category shelf) initializes `mountRedesignCarousel` with virtual slots (`[-3..3]`) and hidden blueprints for infinite looping, touch dragging, and automatic resume after interaction.
  - **Resources Tab Filter State**: Client-side state tracks `activeSort` (`newest`, `popular`, `oldest`), `activeCategory`, and `activeQuery`, filtering and sorting the corner-cutout resource cards in real time.
- **Interactive Component & State Mapping**:
  - **Home Carousels**: Pointer drag/tap focuses a card or navigates when centered; auto-glide resumes automatically after the interaction pause window.
  - **Resources Search & Filter Bar**: Unified pill bar with integrated search input, clear button, sort pills, and category pills; updates visible cards and empty-state feedback immediately.
  - **Connect Actions**: Short, single-word buttons (`Instagram` opening the author's Instagram profile in a new tab, and `Contact` routing to `/contact/`).
