# Design System — Persona New Tab

---

## 1. Aesthetic Foundation: Apple Polish + Retro RPG

The design language reconciles two complementary aesthetics:
1. **Apple-Inspired Foundation:** Generous whitespace, refined typographic scale, subtle glassmorphism, hairline borders, restrained visual hierarchy, and 60fps physics-based transitions.
2. **Retro RPG Telemetry Layer:** Clean monospace statistics, segmented XP bars, rank badges, streak indicators, and micro-gamified completion cues.
3. **Persona Atmosphere:** Perceptually uniform OKLCH color palettes, subtle ambient glows, and contextual principles.

---

## 2. Design Tokens

### 2.1 Spacing Scale
| Token | Value | Rem | Typical Usage |
| :--- | :--- | :--- | :--- |
| `space-1` | 4px | 0.25rem | Micro-gap between badge and icon |
| `space-2` | 8px | 0.5rem | Inline tag padding, icon button padding |
| `space-3` | 12px | 0.75rem | Mission row vertical padding |
| `space-4` | 16px | 1.0rem | Standard card internal padding |
| `space-5` | 20px | 1.25rem | Input horizontal padding |
| `space-6` | 24px | 1.5rem | Grid gap between modules |
| `space-8` | 32px | 2.0rem | Section spacing |
| `space-12`| 48px | 3.0rem | Hero clock to search bar margin |
| `space-16`| 64px | 4.0rem | Top/bottom viewport padding |

### 2.2 Border Radius Scale
| Token | Value | Usage |
| :--- | :--- | :--- |
| `radius-sm` | 8px | Small buttons, status badges, tooltips |
| `radius-md` | 14px | Mission items, quick link pills |
| `radius-lg` | 20px | Module cards, modals, search pill |
| `radius-full`| 9999px | Circular avatars, streak counter pill |

### 2.3 Glassmorphism & Elevation
- **Canvas Base:** `var(--bg-primary)` — deepest background layer.
- **Glass Surface:** `backdrop-filter: blur(24px) saturate(180%); background-color: var(--card-bg); border: 1px solid var(--border-subtle);`
- **Glass Surface Hover:** `background-color: var(--bg-hover); border-color: oklch(1 0 0 / 0.15); box-shadow: 0 8px 32px -8px var(--accent-glow);`
- **Focus Ring:** `outline: none; box-shadow: 0 0 0 2px var(--border-focus), 0 0 16px var(--accent-glow);`

---

## 3. Typography Hierarchy

| Level | Font Stack | Size | Weight | Tracking | Purpose |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | System Sans (SF Pro / Inter) | 72px | 200 (Light) | -0.035em | Main Digital Clock |
| **Heading 1** | System Sans | 24px | 600 (Semibold) | -0.02em | Section Titles, Modal Headers |
| **Heading 2** | System Sans | 18px | 500 (Medium) | -0.01em | Card Titles, Drawer Titles |
| **Body Large** | System Sans / Serif Accent | 16px | 400 (Regular) | 0.0em | Persona Quotes & Principles |
| **Body Base** | System Sans | 14px | 400 (Regular) | 0.0em | Mission Text, Search Input |
| **Telemetry / Mono**| System Mono (SF Mono / JetBrains) | 12px | 500 (Medium) | +0.05em | XP Counters, Level Tags, Dates |
| **Micro Caption** | System Mono | 10px | 600 (Semibold) | +0.08em | Category Badges (`[FOCUS]`) |

---

## 4. UI Component Specifications

### 4.1 Digital Clock & Contextual Greeting
- **Clock:** Clean 12h/24h readout with ultra-light typography (`font-weight: 200`). Colon pulse is subtle or static.
- **Greeting:** Elegant secondary text below the clock:
  - Format: `[TIME OF DAY GREETING], [PERSONA TITLE]. [CONTEXTUAL DIRECTIVE].`
  - Example: *"Good morning, Ronin. Focus your blade."*

### 4.2 Omnibox Search Bar
- **Dimensions:** Width: `min(100%, 540px)`, Height: `48px`.
- **Styling:** Floating glass pill with 1px border.
- **Micro-Interaction:** Pressing `/` anywhere on the page instantly activates focus and selects existing text.
- **Placeholder:** Dynamic indicator showing active engine: *"Search Google or enter URL (Press / to focus)..."*

### 4.3 Daily Quest Board (Mission Component)
- **Container:** Glass card with header: `ACTIVE DIRECTIVES` + count indicator `(3/5)`.
- **Mission Row:**
  - Left: Interactive checkbox with subtle retro checkmark and tactile click.
  - Middle: Mission title (crosses out with smooth opacity reduction when completed).
  - Right: Category badge (`[FOCUS]`, `[DISCIPLINE]`) + XP reward tag (`+50 XP`).
  - Hover: Reveals quick delete button (`×`).
- **Quick-Add Input:** Inline bottom input: *"Enter new directive and press Enter..."* (+ category selector).

### 4.4 Retro RPG HUD (Top Header)
- **Persona Indicator:** Glass badge on the left: `[ THE VIGILANTE ]` with click handler to open Persona Switcher.
- **Progression Bar (Center):**
  - Level badge: `LVL 04`
  - Segmented/smooth progress bar: 140px width, 6px height, rounded ends.
  - XP readout: `450 / 900 XP` in monospace font.
- **Streak Flame (Right):** Orange-amber flame icon with consecutive day counter: `🔥 7 DAYS`.
- **Settings Trigger:** Minimal gear icon button.

### 4.5 Persona Switcher Modal
- **Overlay:** Backdrop blur with dark scrim.
- **Cards Grid:** 4 archetypes rendered side-by-side:
  - Atmospheric preview swatch.
  - Persona title and archetype subtitle.
  - Core philosophy tagline.
  - "Embody Mindset" primary action button.

### 4.6 Settings Slide-Over Drawer
- **Position:** Slides in smoothly from right viewport edge (380px width).
- **Controls:**
  - Search engine dropdown (Google, DuckDuckGo, Brave, Bing).
  - Clock format toggle (12-hour vs 24-hour, show seconds).
  - Sound effects toggle (tactile mission audio cues).
  - Data management: Export JSON, Import JSON, Reset Data.

---

## 5. Responsiveness & Scaling

- **Target Breakpoints:**
  - Standard Laptops: 1280×800 to 1440×900
  - Desktop 1080p: 1920×1080
  - Widescreen 1440p / 4K: 2560×1440, 3840×2160
- **Windows Display Scaling:** Tested and optimized for 125%, 150%, and 175% system DPI scaling.
- **Centering Strategy:** Main command hub is centered vertically (`min-h-screen flex flex-col justify-between`) with a constrained max width (`max-w-5xl mx-auto px-6`). Content never requires vertical scrolling on standard laptop displays.

---

## 6. Accessibility & Usability Standards

- **Contrast Ratios:** All body text meets or exceeds WCAG AA standard (minimum 4.5:1 against dark backgrounds).
- **Full Keyboard Navigation:**
  - `Tab` / `Shift+Tab`: Logical flow through all interactive elements.
  - `/`: Focus search input.
  - `Space` / `Enter`: Toggle mission completion.
  - `Escape`: Close modals and drawers.
- **Reduced Motion:** Fully honors `@media (prefers-reduced-motion: reduce)` by disabling ambient glows and animated transitions.
- **Semantic ARIA:** Proper labels for icon buttons (`aria-label="Settings"`), quest checkboxes (`role="checkbox" aria-checked="true"`), and modals (`role="dialog"`).
