# Design System — Persona New Tab

---

## 1. Aesthetic Foundation: Apple Polish + Retro RPG

The design language reconciles two complementary aesthetics:
1. **Apple-Inspired Foundation:** Generous whitespace, refined typographic scale, subtle glassmorphism, hairline borders, restrained visual hierarchy, and 60fps physics-based transitions.
2. **Retro RPG Telemetry Layer:** Clean monospace statistics, segmented trait meters, XP bars, rank badges, streak indicators, and micro-gamified completion cues.
3. **Persona Atmosphere:** Perceptually uniform OKLCH color palettes, subtle ambient glows, and contextual principles.

---

## 2. Core Archetype Atmospheric Presets

Each persona delivers an immediate atmospheric shift via dynamic CSS tokens on `:root`:

### 1. The Vigilante (Tactical Night)
- **Mood:** Tactical nocturnal focus, shadows, high-tech command center.
- **Background:** Deep obsidian / carbon (`oklch(0.105 0.012 260)`).
- **Surface:** Translucent tactical charcoal (`oklch(0.145 0.015 260 / 0.65)`).
- **Surface Hover:** Elevated obsidian (`oklch(0.19 0.018 260 / 0.80)`).
- **Accent:** Tactical Amber HUD (`oklch(0.75 0.16 65)`).
- **Accent Contrast:** Dark obsidian (`oklch(0.12 0.01 260)`).
- **Glow:** Subdued amber radiance (`oklch(0.75 0.16 65 / 0.22)`).
- **Border Radius:** `lg` (16px).
- **Typography:** Sleek, sharp sans-serif with monospace telemetry.

### 2. The Stoic (Basalt & Bronze)
- **Mood:** Serenity, contemplation, timeless classical clarity.
- **Background:** Warm basalt & Roman marble (`oklch(0.135 0.01 60)`).
- **Surface:** Smooth stone glass (`oklch(0.18 0.012 60 / 0.70)`).
- **Surface Hover:** Elevated basalt (`oklch(0.23 0.015 60 / 0.85)`).
- **Accent:** Imperial Bronze (`oklch(0.72 0.12 75)`).
- **Accent Contrast:** Warm charcoal (`oklch(0.14 0.01 60)`).
- **Glow:** Subtle warm bronze halo (`oklch(0.72 0.12 75 / 0.18)`).
- **Border Radius:** `md` (14px).
- **Typography:** Editorial serif headings, clean neutral sans body.

### 3. The Strategist (Deep Navy & Royal Gold)
- **Mood:** Cold calculation, grand vision, quiet psychological supremacy.
- **Background:** Midnight navy (`oklch(0.115 0.035 250)`).
- **Surface:** Frosted navy crystal (`oklch(0.16 0.04 250 / 0.65)`).
- **Surface Hover:** Elevated navy (`oklch(0.21 0.045 250 / 0.80)`).
- **Accent:** Refined Royal Gold (`oklch(0.80 0.14 85)`).
- **Accent Contrast:** Deep midnight (`oklch(0.12 0.03 250)`).
- **Glow:** Soft golden luminescence (`oklch(0.80 0.14 85 / 0.20)`).
- **Border Radius:** `lg` (16px).
- **Typography:** High-legibility precision sans-serif with monospace data.

### 4. The Ronin (Sumi Ink & Vermilion)
- **Mood:** Solitary discipline, martial focus, iron willpower.
- **Background:** Japanese sumi-e ink charcoal (`oklch(0.11 0.005 0)`).
- **Surface:** Textured ink glass (`oklch(0.155 0.008 0 / 0.70)`).
- **Surface Hover:** Elevated ink charcoal (`oklch(0.20 0.01 0 / 0.85)`).
- **Accent:** Temple Vermilion (`oklch(0.60 0.22 25)`).
- **Accent Contrast:** Pure white (`oklch(0.98 0 0)`).
- **Glow:** Striking crimson-vermilion pulse (`oklch(0.60 0.22 25 / 0.22)`).
- **Border Radius:** `sm` (8px).
- **Typography:** Stark, disciplined typography with deliberate spacing.

---

## 3. UI Component Blueprint: Dashboard Components

### 3.1 Digital Clock & Typography Scale
- **Display Size:** `text-6xl sm:text-7xl md:text-8xl` (64px to 96px).
- **Weight:** Ultralight (`font-weight: 200`), tracking `-0.04em`.
- **Text Shadow:** `0 4px 24px rgba(0, 0, 0, 0.4)` to maintain contrast against any dynamic background.
- **Period Pill (12h):** Monospace 12px uppercase tag styled with muted secondary text.

### 3.2 Command Search Bar (`SearchBar.tsx`)
- **Container:** Floating glass pill (`h-12 rounded-full px-4`).
- **Focus State:** Scale `1.01`, box shadow `0 12px 32px -8px var(--accent-glow)`, border `var(--border-focus)`.
- **Hotkey Indicator:** Subtle `<kbd>/</kbd>` pill inside the search bar.
- **Engine Pill:** Clickable dropdown trigger with icon and label.

### 3.3 Quick Links Dock (`QuickLinksDock.tsx`)
- **Item Pill:** Rounded-xl (`12px`) with 16px favicon image and label.
- **Hover Action:** Subtle scale `1.05`, border brightness elevation, revealing delete trigger (`×`).
- **Add Trigger:** Dashed border glass pill (`+ Add`).

### 3.4 Ambient Lighting Architecture
- **Glow Radius:** Fixed `blur-[140px]` positioned centrally behind the clock stack.
- **Opacity:** Controlled at `15%` to prevent washing out high-contrast text.
- **Color:** Seamlessly binds to `var(--accent)`.

---

## 4. Design Tokens Reference

| Token | CSS Variable | Description |
| :--- | :--- | :--- |
| `bg-primary` | `--bg-primary` | Deepest canvas background |
| `bg-secondary` | `--bg-secondary` | Translucent card glass surface |
| `bg-hover` | `--bg-hover` | Elevated surface on interactive hover |
| `text-primary` | `--text-primary` | High-contrast headline and text color |
| `text-secondary`| `--text-secondary`| Muted secondary body text |
| `text-muted` | `--text-muted` | Subtle telemetry, timestamps, and captions |
| `accent` | `--accent` | Persona identity primary accent |
| `accent-contrast`| `--accent-contrast`| Text color when rendered on top of accent |
| `accent-glow` | `--accent-glow` | Diffuse atmospheric radial glow |
| `border-subtle` | `--border-subtle` | Hairline translucent border (1px) |
| `radius-card` | `--radius-card` | Configurable card corner radius (`8px` to `20px`) |
| `space-stack` | `--space-stack` | Adaptive vertical spacing (`1.0rem` to `1.5rem`) |
| `motion-duration` | `--motion-duration` | System-calibrated transition timing (`0ms` to `350ms`) |
| `vignette-opacity`| `--vignette-opacity` | Edge shadow depth (`0` to `0.35`) |

---

## 5. Centralized Motion Tokens

| Token | Duration | Easing | Primary Purpose |
| :--- | :---: | :--- | :--- |
| `instant` | `0ms` | `linear` | Reduced motion mode, instant accessibility switches |
| `fast` | `120ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | Micro-interactions: checkboxes, button hover, tag clicks |
| `normal` | `200ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | Card expansion, drawer slide, modal reveals |
| `expressive` | `350ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | Persona atmospheric shifts, level up fanfare transitions |

- **Reduced Motion Gate:** Automatically falls back to `0ms` whenever `prefers-reduced-motion: reduce` is detected or user selects `Reduced` motion mode.

---

## 6. Density Tokens & Viewport Adaptation

- **Comfortable Mode (Default):**
  - Card padding: `p-6` ($24\text{px}$).
  - Component spacing: `--space-stack: 1.5rem` ($24\text{px}$).
  - Intended for standard desktop and high-resolution monitors.
- **Compact Mode:**
  - Card padding: `p-4` ($16\text{px}$).
  - Component spacing: `--space-stack: 1.0rem` ($16\text{px}$).
  - Intended for 13" laptops and smaller browser windows.

---

## 7. Curated Presentation Presets

1. **Cinematic (Default):** Immersive ambient lighting glow ($1.6\times$ intensity), cinematic vignette edge shadowing, translucent glass surfaces ($0.65$ alpha), expressive motion.
2. **Pure:** Minimalist flat aesthetic, zero ambient glow ($0.02$), zero vignette, solid surfaces ($0.98$ alpha), reduced motion.
3. **Focus:** Distraction-free setup with Quick Links and Principles hidden; balanced subtle glow, fast transitions.
4. **Retro:** Monospace telemetry emphasis, high-contrast borders, tactile synthesized audio cues enabled.

