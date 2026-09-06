# Technical Architecture & Engineering Specification — Persona New Tab

---

## 1. High-Level Architecture Overview

Persona New Tab is packaged as a **Google Chrome Extension (Manifest V3)** that overrides the browser new tab page (`chrome_url_overrides.newtab`).

```
+─────────────────────────────────────────────────────────────────────────+
|                       Chrome Browser (Tab Open)                         |
+─────────────────────────────────────────────────────────────────────────+
                                    │
                                    ▼
+─────────────────────────────────────────────────────────────────────────+
|                        newtab.html / index.html                         |
|                    Static HTML Shell (Zero Remote Scripts)              |
+─────────────────────────────────────────────────────────────────────────+
                                    │
                                    ▼
+─────────────────────────────────────────────────────────────────────────+
|                        React 19 Application Root                        |
|                                                                         |
|   ┌─────────────────────────────────────────────────────────────────┐   |
|   │                         Theme Engine                            │   |
|   │   (Dynamic OKLCH CSS Custom Properties on documentElement)      │   |
|   └─────────────────────────────────────────────────────────────────┘   |
|                                    │                                    |
|   ┌────────────────────────────────┴────────────────────────────────┐   |
|   │                       Feature UI Modules                        │   |
|   │  ┌───────────────┐  ┌──────────────┐  ┌──────────────────────┐  │   |
|   │  │ HUD & Status  │  │ Command Hub  │  │ Quest Board (Missions│  │   |
|   │  └───────────────┘  └──────────────┘  └──────────────────────┘  │   |
|   │  ┌───────────────┐  ┌──────────────┐  ┌──────────────────────┐  │   |
|   │  │ Quote Banner  │  │ Quick Links  │  │ Settings & Persona   │  │   |
|   │  └───────────────┘  └──────────────┘  └──────────────────────┘  │   |
|   └─────────────────────────────────────────────────────────────────┘   |
|                                    │                                    |
|   ┌────────────────────────────────┴────────────────────────────────┐   |
|   │                      Core Domain Engines                        │   |
|   │  • Persona Registry Engine     • Mission & Quest Service        │   |
|   │  • XP & Progression Engine     • Streak Calculation Engine      │   |
|   └─────────────────────────────────────────────────────────────────┘   |
|                                    │                                    |
|   ┌────────────────────────────────┴────────────────────────────────┐   |
|   │                  Storage Abstraction Layer                      │   |
|   │    IStorageService -> chrome.storage.local / localStorage       │   |
|   └─────────────────────────────────────────────────────────────────┘   |
+─────────────────────────────────────────────────────────────────────────+
```

---

## 2. Technology Stack Evaluation

| Layer | Selection | Status | Justification & Architecture Impact |
| :--- | :--- | :--- | :--- |
| **Platform** | Chrome Extension MV3 | Implemented | Standard Chromium environment. Native OS/browser shortcut integration (`Ctrl+T` / `Cmd+T`). |
| **Bundler** | Vite 6 | Implemented | Sub-second HMR during development, optimized static tree-shaken output. Generates clean static relative paths compatible with strict MV3 CSP. |
| **UI Framework** | React 19 + TypeScript (strict) | Implemented | Maximum component reusability, compile-time type safety, lightweight modern JSX transform, concurrent rendering. |
| **Styling** | Tailwind CSS v4 | Implemented | CSS-first compiler via `@tailwindcss/vite`; zero runtime style calculation; native OKLCH variable support; instant theme switching. |
| **Icons** | Lucide React | Implemented | Lightweight SVG icons with customizable stroke width and color, matching Apple's SF Symbols aesthetic. |
| **State Management**| React Context + Custom Hooks | Implemented | Lightweight, local-first domain contexts. Synchronized reactively with `chrome.storage.local`. |
| **Testing** | Vitest 3 | Implemented | High-speed in-process unit testing integrated directly with Vite configuration. |

---

## 3. Strict MVP Scope Definition

| Priority | Feature | Status | Rationale |
| :--- | :--- | :--- | :--- |
| **MUST HAVE** | Chrome New Tab Override | Implemented | Core operational delivery mechanism. |
| **MUST HAVE** | Foundation & Toolchain Pipeline | Implemented | Clean build, strict TS, zero errors. |
| **MUST HAVE** | Dual-Mode Storage Service | Implemented | `chrome.storage.local` with browser `localStorage` fallback. |
| **MUST HAVE** | Dynamic OKLCH Theme Engine | Implemented (Base) | Injects tokens into document root without unmounting. |
| **MUST HAVE** | 4 Built-in Original Archetypes | Phase 3 | Provides distinct identity choice without legal copyright exposure. |
| **MUST HAVE** | Digital Clock & Time Greeting | Phase 4 | Essential utility for any new tab page. |
| **MUST HAVE** | Omnibox Search Bar (`/` hotkey) | Phase 4 | Core browser replacement utility (Google/DDG/Brave). |
| **MUST HAVE** | Daily Quest Board (CRUD & Complete)| Phase 5 | Core action loop for identity-based productivity. |
| **MUST HAVE** | Basic Progression Engine (XP & Level) | Phase 5 | Immediate behavioral reinforcement and motivation. |
| **MUST HAVE** | Persona Principles & Quotes | Phase 4 | Ambient cognitive anchor reinforcing persona traits. |
| **MUST HAVE** | Quick Links Dock | Phase 4 | Daily navigation convenience. |
| **MUST HAVE** | Persona Switcher & Settings Drawer | Phase 6 | User control over themes, engines, and time formats. |
| **SHOULD HAVE**| Audio feedback (toggleable retro tick)| Phase 6 | High tactile satisfaction upon mission completion. |
| **SHOULD HAVE**| JSON Data Export / Import | Phase 6 | User data protection and backup safety net. |
| **SHOULD HAVE**| Streak Flame Counter | Phase 5 | Consistency reinforcement across daily logins. |
| **LATER (V2.0)**| Custom Persona Studio | Post-MVP | Allows users to craft custom personas with personal art. |
| **LATER (V2.0)**| Categorized Mission Filters | Post-MVP | Filtering by `[FOCUS]`, `[DISCIPLINE]`, `[CRAFT]`, `[PHYSICAL]`. |
| **LATER (V2.0)**| Ambient Audio Soundscapes | Post-MVP | Rainfall, lo-fi beats, crackling fire audio engine. |
| **FUTURE** | Local / Private AI Persona Coach | Post-MVP | Conversational reflection and AI goal decomposition. |
| **FUTURE** | Encrypted Cloud Sync | Post-MVP | Cross-device progression sync. |
| **FUTURE** | Persona Community Marketplace | Post-MVP | Community archetype sharing. |

---

## 4. Domain Data Models & Schemas

### 4.1 Persona Schema
```typescript
export interface PersonaColors {
  bgPrimary: string;         // OKLCH canvas background
  bgSecondary: string;       // OKLCH card/surface background
  bgHover: string;           // OKLCH elevated surface
  textPrimary: string;       // High-contrast primary text
  textSecondary: string;     // Muted secondary text
  textMuted?: string;        // Dim secondary text
  accent: string;            // Primary identity color
  accentGlow: string;        // Diffuse luminous glow
  border: string;            // Hairline subtle border
  cardBg?: string;           // Glassmorphic translucent surface
}

export interface PersonaTheme {
  id: string;
  name: string;
  mode: 'dark' | 'light';
  colors: PersonaColors;
  typography: {
    fontFamilyHeading: string;
    fontFamilyBody: string;
    fontFamilyMono: string;
  };
  borderRadius: 'sm' | 'md' | 'lg' | 'none';
  ambientGlowIntensity: number; // 0.0 to 1.0
  grainOpacity: number;         // 0.0 to 0.15
}

export interface PersonaPrinciple {
  id: string;
  statement: string;
  category: 'focus' | 'discipline' | 'courage' | 'mastery';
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
  greetings: {
    morning: string[];
    afternoon: string[];
    evening: string[];
    night: string[];
  };
  theme: PersonaTheme;
  defaultMissions: Array<{
    title: string;
    description?: string;
    category: 'focus' | 'discipline' | 'physical' | 'craft';
    xpReward: number;
  }>;
  progressionConfig: {
    rankTitles: string[];
  };
  isCustom?: boolean;
}
```

### 4.2 Mission & Quest Model
```typescript
export type MissionCategory = 'focus' | 'discipline' | 'physical' | 'craft' | 'daily';

export interface Mission {
  id: string;
  title: string;
  description?: string;
  category: MissionCategory;
  completed: boolean;
  completedAt?: string;      // ISO 8601
  createdAt: string;         // ISO 8601
  xpReward: number;          // Typically 50, 75, or 100
  personaId: string;         // Originating archetype
  isDailyPreset?: boolean;   // Automatically renewed daily
}
```

### 4.3 Progression & Streak Model
```typescript
export interface UserProgression {
  totalXp: number;
  level: number;
  currentLevelFloorXp: number;
  nextLevelFloorXp: number;
  progressPercent: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;    // 'YYYY-MM-DD'
  completedMissionsCount: number;
}
```

### 4.4 App Storage Schema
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

## 5. Theme Engine Implementation

The Theme Engine applies persona styling via dynamic CSS custom properties directly on the document root element (`document.documentElement.style`):

```typescript
function applyCssTokens(theme: PersonaTheme) {
  const root = document.documentElement;
  root.style.setProperty('--bg-primary', theme.colors.bgPrimary);
  root.style.setProperty('--bg-secondary', theme.colors.bgSecondary);
  root.style.setProperty('--bg-hover', theme.colors.bgHover);
  root.style.setProperty('--text-primary', theme.colors.textPrimary);
  root.style.setProperty('--text-secondary', theme.colors.textSecondary);
  if (theme.colors.textMuted) root.style.setProperty('--text-muted', theme.colors.textMuted);
  root.style.setProperty('--accent', theme.colors.accent);
  root.style.setProperty('--accent-glow', theme.colors.accentGlow);
  root.style.setProperty('--border-subtle', theme.colors.border);
  root.style.setProperty('--border-focus', theme.colors.accent);
}
```

---

## 6. Storage Implementation & Verification

The storage layer is implemented in [`src/core/storage/storageService.ts`](file:///C:/Users/premchand%20das/OneDrive/Desktop/persona/src/core/storage/storageService.ts):
- **`ChromeStorageAdapter`:** Utilizes `chrome.storage.local`, wraps callbacks in Promises, and subscribes to `chrome.storage.onChanged`.
- **`LocalStorageAdapter`:** Utilizes `window.localStorage` with an in-memory cache and event-driven subscriber pattern.
- **`getStorageService()`:** Singleton factory auto-selecting the adapter based on `isChromeExtension()`.
- **`validateStorageData()`:** Normalizes stored payloads, backfilling defaults for missing or corrupted keys.

---

## 7. Performance & Quality Budgets (Measured)

- **First Contentful Paint (FCP):** $< 80\text{ ms}$ (inline CSS prevents white flash).
- **Cumulative Layout Shift (CLS):** $0.00$.
- **Measured Bundle Size:**
  - `dist/assets/newtab-Bd7pfRUX.js`: $215.43\text{ KB}$ (gzip: $66.81\text{ KB}$).
  - `dist/assets/newtab-D97iYNN8.css`: $18.82\text{ KB}$ (gzip: $4.48\text{ KB}$).
  - Total: $\sim 234\text{ KB}$ uncompressed ($71.29\text{ KB}$ gzip), well within our $350\text{ KB}$ performance budget.
- **Clock Re-render Isolation:** Designed so the 1-second clock tick only re-renders the Clock component.
- **Zero External Network Requests on Mount:** All scripts, styles, and assets are local.
