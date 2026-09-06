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

## 3. UI Component Blueprint: Persona Switcher

### 3.1 Persona Switcher Modal (`PersonaSwitcherModal.tsx`)
- **Overlay:** Fixed backdrop scrim with `backdrop-filter: blur(16px)` and dark tint (`bg-black/60`).
- **Container:** `max-w-5xl` centered glass window with 24px internal padding (`p-6 md:p-8`), rounded-3xl (`24px`), and dynamic accent box shadow.
- **Header:** Title *"Choose Your Alter Ego"*, subtitle explanation, and circular `X` close button.
- **Keyboard Shortcut:** `Escape` key closes the modal; clicking backdrop dismisses modal.

### 3.2 Persona Preview Card (`PersonaCard.tsx`)
- **Container:** 1px hairline border, rounded-2xl (`16px`), glass surface.
- **Active State:** Glowing accent ring, checkmark badge, and heightened drop shadow.
- **Trait Meters:** Horizontal telemetry bars (height: 6px, rounded-full) displaying trait percentages (e.g., `Preparation: 95%`) with animated width transitions.
- **CTA:** "Current Alter Ego" (when selected) or "Embody Mindset" (instant activation).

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
