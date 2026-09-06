# Technical Architecture — Persona New Tab

---

## 1. High-Level Architecture Overview

Persona New Tab is packaged as a **Google Chrome Extension (Manifest V3)** overriding the standard browser new tab page (`chrome_url_overrides.newtab`).

```
+-----------------------------------------------------------------------+
|                       Chrome Browser (Tab Open)                       |
+-----------------------------------------------------------------------+
                                   │
                                   ▼
+-----------------------------------------------------------------------+
|                    index.html / newtab.html Entry                     |
+-----------------------------------------------------------------------+
                                   │
                                   ▼
+-----------------------------------------------------------------------+
|                React 19 Application Root (Vite Bundle)                |
|                                                                       |
|  +─────────────────────────────────────────────────────────────────+  |
|  │                        Theme Engine                             │  |
|  │    (CSS Variables / OKLCH Tokens injected into root element)    │  |
|  +─────────────────────────────────────────────────────────────────+  |
|                                  │                                    |
|  +───────────────────────────────┴───────────────────────────────+  |
|  │                         UI Layer                              │  |
|  │  ┌───────────────┐ ┌──────────────┐ ┌──────────────────────┐  │  |
|  │  │ HUD / Status  │ │ Search & Hub │ │ Quest / Mission Deck │  │  |
|  │  └───────────────┘ └──────────────┘ └──────────────────────┘  │  |
|  │  ┌───────────────┐ ┌──────────────┐ ┌──────────────────────┐  │  |
|  │  │ Persona Banner│ │ Quick Links  │ │ Settings Drawer      │  │  |
|  │  └───────────────┘ └──────────────┘ └──────────────────────┘  │  |
|  +───────────────────────────────────────────────────────────────+  |
|                                  │                                    |
|  +───────────────────────────────┴───────────────────────────────+  |
|  │                  Core State & Logic Layer                     │  |
|  │    • Persona Registry         • Mission & Quest Engine        │  |
|  │    • XP & Progression Engine  • Streak Calculation Service    │  |
|  +───────────────────────────────────────────────────────────────+  |
+-----------------------------------------------------------------------+
                                   │
                                   ▼
+-----------------------------------------------------------------------+
|                       Storage Abstraction Layer                       |
|   (chrome.storage.local with typed schema, fallback to localStorage)   |
+-----------------------------------------------------------------------+
```

---

## 2. Technology Stack Evaluation & Rationale

| Layer | Selection | Rationale |
| :--- | :--- | :--- |
| **Platform** | Chrome Extension MV3 | Industry standard for modern Chrome/Edge extensions with strict privacy and security boundaries. |
| **Bundler** | Vite 6 | Sub-second HMR during development, optimized static bundling, zero overhead compared to SSR frameworks. |
| **UI Framework** | React 19 + TypeScript | High ecosystem maturity, component reusability, strict compile-time safety, seamless concurrent rendering. |
| **Styling** | Tailwind CSS v4 | Cutting-edge performance via CSS-first architecture; natively integrates OKLCH color spaces and CSS custom variables. |
| **Icons** | Lucide React | Clean, scalable, lightweight icon set complementing the Apple-inspired aesthetic. |
| **State & Storage**| Custom Hook / Service Layer | Lightweight, local-first, zero runtime bloat. Wraps `chrome.storage.local` with automatic change listeners and fallback for web preview. |

### Why Vite + React over Next.js for Chrome Extensions
1. **Startup Latency:** Next.js is designed for server-rendered or hybridized web applications. In a Chrome New Tab extension, every millisecond of startup delay creates perceptible lag when opening a tab. A pure Vite bundle compiles to static, pre-rendered HTML/JS/CSS that loads instantly (< 50ms) without server hydration overhead.
2. **CSP Compliance:** Next.js uses internal script loaders and dynamic chunk evaluation that often conflict with Chrome MV3's strict Content Security Policy (`script-src 'self'`). Vite produces clean, standard relative chunks that work out-of-the-box in MV3.
3. **Bundle Footprint:** Vite outputs a minimal footprint, keeping extension package size small and memory consumption negligible.

---

## 3. Data Models & Schemas

### 3.1 Persona Schema
A persona is a structured entity containing identity, atmosphere, visual tokens, principles, and mission templates:

```typescript
export interface PersonaTheme {
  id: string;
  name: string;
  mode: 'dark' | 'light';
  colors: {
    bgPrimary: string;       // OKLCH or hex
    bgSecondary: string;
    textPrimary: string;
    textSecondary: string;
    accent: string;
    accentGlow: string;
    border: string;
    cardBg: string;
    cardBorder: string;
  };
  typography: {
    fontFamilyHeading: string;
    fontFamilyBody: string;
    fontFamilyMono: string;
  };
  ambientTexture?: string;   // Subtle gradient, noise, or geometric mesh
}

export interface PersonaPrinciple {
  id: string;
  statement: string;
  context?: string;
}

export interface PersonaQuote {
  id: string;
  quote: string;
  authorOrSource: string;
}

export interface PersonaDefinition {
  id: string;
  name: string;
  archetype: string;
  tagline: string;
  description: string;
  traits: string[];
  principles: PersonaPrinciple[];
  quotes: PersonaQuote[];
  theme: PersonaTheme;
  defaultMissions: Array<{
    title: string;
    description: string;
    category: 'focus' | 'discipline' | 'physical' | 'craft';
    xpReward: number;
  }>;
  isCustom?: boolean;
}
```

### 3.2 Mission & Quest Schema
```typescript
export interface Mission {
  id: string;
  title: string;
  description?: string;
  category: 'focus' | 'discipline' | 'physical' | 'craft' | 'daily';
  completed: boolean;
  completedAt?: string;      // ISO string
  createdAt: string;
  dueDate?: string;
  xpReward: number;
  personaId: string;         // Originating persona
  isRecurring?: boolean;
}

export interface UserProgression {
  totalXp: number;
  level: number;
  currentLevelXp: number;
  xpToNextLevel: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;    // YYYY-MM-DD
  completedMissionsCount: number;
}
```

### 3.3 User Preferences & Storage Schema
```typescript
export interface AppStorageSchema {
  version: number;
  activePersonaId: string;
  customPersonas: PersonaDefinition[];
  missions: Mission[];
  progression: UserProgression;
  quickLinks: Array<{
    id: string;
    title: string;
    url: string;
    icon?: string;
  }>;
  settings: {
    searchEngine: 'google' | 'duckduckgo' | 'brave' | 'bing';
    clockFormat: '12h' | '24h';
    showSeconds: boolean;
    soundEffectsEnabled: boolean;
    ambientEffectsEnabled: boolean;
    quoteRefreshInterval: 'hourly' | 'daily' | 'on_open';
  };
}
```

---

## 4. Theme Engine Architecture

The Theme Engine applies persona styling via **dynamic CSS custom variables** on the root DOM element (`:root` or `<html data-persona="...">`):

```css
:root {
  --bg-primary: oklch(0.12 0.01 260);
  --bg-secondary: oklch(0.16 0.015 260);
  --text-primary: oklch(0.96 0.005 260);
  --text-secondary: oklch(0.65 0.01 260);
  --accent: oklch(0.68 0.18 45);
  --accent-glow: oklch(0.68 0.18 45 / 0.15);
  --border-subtle: oklch(1 0 0 / 0.08);
  --card-bg: oklch(0.18 0.01 260 / 0.65);
}
```

When the user switches personas:
1. The active persona definition is read from memory/storage.
2. The CSS variables are updated dynamically via a centralized React ThemeProvider.
3. Tailwind v4 utility classes seamlessly inherit the active tokens without full component re-mounts.

---

## 5. Storage & Persistence Layer

Chrome Extensions provide `chrome.storage.local`, which is:
- Asynchronous
- Persisted locally on disk
- Immune to browser cache purges
- Capable of storing up to 10MB (or unlimited with permission)

To support both live Chrome extension usage and lightning-fast local web development (`npm run dev`), the storage layer is abstracted:

```typescript
export interface IStorageService {
  get<K extends keyof AppStorageSchema>(key: K): Promise<AppStorageSchema[K]>;
  set<K extends keyof AppStorageSchema>(key: K, value: AppStorageSchema[K]): Promise<void>;
  getAll(): Promise<AppStorageSchema>;
  subscribe(callback: (changes: Partial<AppStorageSchema>) => void): () => void;
}
```
If `chrome?.storage?.local` is detected, it utilizes the Chrome Extension API. If running in a standard Vite browser dev server, it gracefully falls back to `window.localStorage`.

---

## 6. IP Decoupling & Content Separation

To protect intellectual property and allow commercial distribution:
1. **Core Distribution:** Built solely around *Original Archetypes* (The Stoic, The Vigilante, The Ronin, The Strategist, etc.). No copyrighted names, logos, or trademarked assets are bundled in the core release.
2. **Community & User Packs:** Users can build or import custom personas with their own assets via standard JSON schemas stored directly in their local browser storage.
3. **Separation of Concerns:** Persona logic handles archetypal behaviors and trait structures; presentation logic handles aesthetics.

---

## 7. Performance & Quality Budgets

- **First Contentful Paint (FCP):** < 80ms
- **Time to Interactive (TTI):** < 120ms
- **Bundle Size:** < 350KB (uncompressed JS + CSS)
- **Zero External Network Requests on Mount:** All presets, icons, fonts, and defaults are bundled locally.
- **Memory Footprint:** < 35MB RAM in Chrome Task Manager.
