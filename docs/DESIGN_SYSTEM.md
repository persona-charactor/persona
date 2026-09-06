# Design System — Persona New Tab

---

## 1. Aesthetic Philosophy: "Apple Elegance Meets Retro RPG"

Persona New Tab fuses two distinct design disciplines into a unified visual language:

```
+───────────────────────────────────────────────────────────+
│                 APPLE-INSPIRED FOUNDATION                 │
│   • Generous whitespace         • Restrained hierarchy    │
│   • Flawless typography         • Subtle glassmorphism    │
│   • Ultra-smooth 60fps springs  • Minimalist chrome       │
+───────────────────────────────────────────────────────────+
                              +
+───────────────────────────────────────────────────────────+
│                   RETRO RPG STATUS LAYER                  │
│   • XP progress bars            • Level badges & ranks    │
│   • Daily quest cards           • Streak indicators       │
│   • Monospace stat readouts     • Micro-gamified feedback │
+───────────────────────────────────────────────────────────+
                              +
+───────────────────────────────────────────────────────────+
│                PERSONA-SPECIFIC ATMOSPHERE                │
│   • Contextual color tokens     • Ambient lighting/glows  │
│   • Dynamic quotes & principles • Mindset-shifting mood   │
+───────────────────────────────────────────────────────────+
```

---

## 2. Core Tokens & Color System

To achieve maximum visual fidelity across both light and dark displays, colors are defined using the **OKLCH** color space. Dark mode is the primary baseline.

### 2.1 Universal Base Tokens
- **Surface Elevation:**
  - `bg-canvas`: The deepest atmospheric background layer.
  - `surface-glass`: `rgba(var(--card-rgb), 0.60)` with `backdrop-filter: blur(24px) saturate(180%)`.
  - `surface-glass-hover`: `rgba(var(--card-rgb), 0.75)` with enhanced border luminance.
  - `border-subtle`: `oklch(1 0 0 / 0.08)` (hairline 1px border for high-precision division).
  - `border-focus`: `oklch(var(--accent-lch) / 0.5)` with `box-shadow: 0 0 16px var(--accent-glow)`.

---

## 3. Archetype Atmospheric Presets

Each persona delivers a tailored visual atmosphere via CSS tokens:

### 1. The Vigilante (Tactical Night)
- **Mood:** Tactical nocturnal focus, shadows, high-tech command center.
- **Background:** Deep obsidian / carbon (`oklch(0.10 0.01 260)`).
- **Surface:** Translucent tactical charcoal (`oklch(0.15 0.01 260 / 0.70)`).
- **Accent:** Tactical Amber HUD (`oklch(0.75 0.16 65)`).
- **Glow:** Subdued amber radiance (`oklch(0.75 0.16 65 / 0.18)`).
- **Typography:** Sleek, sharp sans-serif with monospace telemetry.

### 2. The Stoic (Marble & Stone)
- **Mood:** Serenity, contemplation, timeless classical clarity.
- **Background:** Warm basalt & Roman marble (`oklch(0.14 0.01 60)`).
- **Surface:** Smooth stone glass (`oklch(0.20 0.01 60 / 0.65)`).
- **Accent:** Imperial Bronze (`oklch(0.72 0.11 75)`).
- **Glow:** Subtle warm bronze halo (`oklch(0.72 0.11 75 / 0.15)`).
- **Typography:** Elegant editorial serif for principles, clean neutral sans for tasks.

### 3. The Strategist (Deep Ocean & Gold)
- **Mood:** Cold calculation, grand vision, quiet psychological supremacy.
- **Background:** Midnight navy (`oklch(0.11 0.03 250)`).
- **Surface:** Frosted navy crystal (`oklch(0.17 0.03 250 / 0.70)`).
- **Accent:** Refined Royal Gold (`oklch(0.80 0.14 85)`).
- **Glow:** Soft golden luminescence (`oklch(0.80 0.14 85 / 0.16)`).
- **Typography:** High-legibility precision sans-serif.

### 4. The Ronin (Ink & Vermilion)
- **Mood:** Solitary discipline, martial focus, iron willpower.
- **Background:** Japanese sumi-e ink charcoal (`oklch(0.12 0.005 0)`).
- **Surface:** Textured ink glass (`oklch(0.18 0.005 0 / 0.75)`).
- **Accent:** Temple Vermilion (`oklch(0.60 0.22 25)`).
- **Glow:** Striking crimson-vermilion pulse (`oklch(0.60 0.22 25 / 0.20)`).
- **Typography:** Stark, disciplined typography with deliberate spacing.

---

## 4. Typography Hierarchy

| Level | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | 64px–80px | 200 (Ultralight) / 300 (Light) | 1.05 | -0.03em | Central Time / Clock |
| **Heading 1** | 24px–28px | 600 (Semibold) | 1.2 | -0.02em | Section titles, Persona Name |
| **Heading 2** | 18px–20px | 500 (Medium) | 1.3 | -0.01em | Card headers, Modal titles |
| **Body Large** | 16px | 400 (Regular) / 500 | 1.5 | 0 | Persona Quotes & Principles |
| **Body Base** | 14px | 400 (Regular) | 1.4 | 0 | Quest titles, search input, quick links |
| **Caption / Mono** | 11px–12px | 500 (Mono) | 1.2 | +0.05em | XP metrics, streak count, level tags |

---

## 5. Component Blueprints

### 5.1 Persona HUD & Progression Bar (Top Bar)
- **Position:** Fixed or floating at top header.
- **Left:** Active Persona Badge (e.g., `[ THE VIGILANTE ]`) with subtle click-to-switch modal trigger.
- **Center:** Level & XP Indicator (e.g., `LVL 04` • `[======----] 450/1000 XP`).
- **Right:** Streak Flame (e.g., `🔥 7 DAYS`) and Settings Gear.

### 5.2 Central Command Hub (Middle Section)
- **Digital Clock:** Large, Apple-style minimalist typography with optional seconds and date format.
- **Contextual Greeting:** Mindset statement tailored to time of day and active persona.
- **Omnibox Search Bar:** Minimal pill with glassmorphism, instant focus on `/` keypress, switchable engines (Google, DuckDuckGo, Brave).

### 5.3 Daily Quests / Mission Board (Interactive Grid)
- Structured as daily missions rather than mundane to-dos.
- Categorized by tag: `[DISCIPLINE]`, `[FOCUS]`, `[PHYSICAL]`, `[CRAFT]`.
- Interactive completion checkbox triggers a subtle retro audio tick and an animated `+50 XP` floating pill.
- Clean input field to quickly dispatch new missions.

### 5.4 Identity Principle & Quote Banner (Bottom Section)
- Displays an impactful thought, principle, or quote associated with the active persona.
- Subtle fade-in animation on mount.
- Option to refresh quote or view the underlying core principle.

### 5.5 Quick Links Launcher (Dock)
- Minimalist icon pills with favicon integration and subtle hover elevation.
- Clean "+ Add" modal for frequently accessed URLs.
- Fully keyboard accessible (1-9 numeric shortcuts optional).

---

## 6. Micro-Interactions & Animation Guidelines

- **Duration:** All transitions must complete within `150ms–250ms` to prevent sluggishness.
- **Easing:** Standard Apple ease-out cubic-bezier: `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Haptic / Sound (Optional):** Crisp, subtle 8-bit or tactile mechanical clicks on mission completion (always toggleable in Settings).
