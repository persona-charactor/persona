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

| Layer | Selection | Justification & Architecture Impact |
| :--- | :--- | :--- |
| **Platform** | Chrome Extension MV3 | Standard Chrome/Chromium environment. Native OS/browser shortcut integration (`Ctrl+T` / `Cmd+T`). |
| **Bundler** | Vite 6 | Sub-second HMR during development, optimized static tree-shaken output. Generates clean static relative paths compatible with strict MV3 CSP. |
| **UI Framework** | React 19 + TypeScript (strict) | Maximum component reusability, compile-time type safety, lightweight modern JSX transform, concurrent rendering. |
| **Styling** | Tailwind CSS v4 | CSS-first compiler; zero runtime style calculation; native OKLCH variable support; instant theme switching. |
| **Icons** | Lucide React | Lightweight SVG icons with customizable stroke width and color, matching Apple's SF Symbols aesthetic. |
| **State Management**| React Context + Custom Hooks | No heavy third-party state managers (Redux/MobX) required. State is localized by feature domain and synchronized with `chrome.storage.local`. |

---

## 3. Strict MVP Scope Definition

| Priority | Feature | Rationale |
| :--- | :--- | :--- |
| **MUST HAVE** | Chrome New Tab Override | Core operational delivery mechanism. |
| **MUST HAVE** | 4 Built-in Original Archetypes | Provides distinct identity choice without legal copyright exposure. |
| **MUST HAVE** | Dynamic OKLCH Theme Engine | Foundation of persona atmospheric immersion. |
| **MUST HAVE** | Digital Clock & Time Greeting | Essential utility for any new tab page. |
| **MUST HAVE** | Omnibox Search Bar (`/` hotkey) | Core browser replacement utility (Google/DDG/Brave). |
| **MUST HAVE** | Daily Quest Board (CRUD & Complete)| Core action loop for identity-based productivity. |
| **MUST HAVE** | Basic Progression Engine (XP & Level) | Immediate behavioral reinforcement and motivation. |
| **MUST HAVE** | Persona Principles & Quotes | Ambient cognitive anchor reinforcing persona traits. |
| **MUST HAVE** | Quick Links Dock | Daily navigation convenience. |
| **MUST HAVE** | Local-First Storage (`chrome.storage`)| Zero account friction, 100% privacy, offline reliability. |
| **MUST HAVE** | Persona Switcher & Settings Drawer | User control over themes, engines, and time formats. |
| **SHOULD HAVE**| Audio feedback (toggleable retro tick)| High tactile satisfaction upon mission completion. |
| **SHOULD HAVE**| JSON Data Export / Import | User data protection and backup safety net. |
| **SHOULD HAVE**| Streak Flame Counter | Consistency reinforcement across daily logins. |
| **LATER (V2.0)**| Custom Persona Studio | Allows users to craft custom personas with personal art. |
| **LATER (V2.0)**| Categorized Mission Filters | Filtering by `[FOCUS]`, `[DISCIPLINE]`, `[CRAFT]`, `[PHYSICAL]`. |
| **LATER (V2.0)**| Ambient Audio Soundscapes | Rainfall, lo-fi beats, crackling fire audio engine. |
| **FUTURE** | Local / Private AI Persona Coach | Conversational reflection and AI goal decomposition. |
| **FUTURE** | Encrypted Cloud Sync | Cross-device progression sync. |
| **FUTURE** | Persona Community Marketplace | Community archetype sharing. |

---

## 4. Domain Data Models & Schemas

### 4.1 Persona Schema
The system treats personas as dynamic data definitions, ensuring adding a new persona requires **zero UI code modification**:

```typescript
export interface PersonaColors {
  bgPrimary: string;         // OKLCH canvas background
  bgSecondary: string;       // OKLCH card/surface background
  bgHover: string;           // OKLCH elevated surface
  textPrimary: string;       // High-contrast primary text
  textSecondary: string;     // Muted secondary text
  accent: string;            // Primary identity color
  accentGlow: string;        // Diffuse luminous glow
  border: string;            // Hairline subtle border
  cardBg: string;            // Glassmorphic translucent surface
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
    rankTitles: string[]; // Progression titles (e.g. Rank I -> Rank V)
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

## 5. Theme Engine Specification

The Theme Engine dynamically updates CSS custom properties directly on `:root` (`document.documentElement.style`), ensuring 60fps instant transitions without component re-renders:

```css
:root {
  --bg-primary: oklch(0.10 0.01 260);
  --bg-secondary: oklch(0.15 0.01 260 / 0.70);
  --bg-hover: oklch(0.20 0.01 260 / 0.85);
  --text-primary: oklch(0.96 0.005 260);
  --text-secondary: oklch(0.65 0.01 260);
  --text-muted: oklch(0.45 0.01 260);
  --accent: oklch(0.75 0.16 65);
  --accent-glow: oklch(0.75 0.16 65 / 0.20);
  --border-subtle: oklch(1 0 0 / 0.08);
  --border-focus: oklch(0.75 0.16 65 / 0.50);
  --radius-card: 16px;
  --glow-spread: 20px;
}
```

### Layering User Overrides:
When a user personalizes their settings (e.g., toggles high-contrast mode, adjusts corner radius, or modifies background opacity), the Theme Engine layers the user preferences on top of the persona's preset tokens:

$$\text{Active Tokens} = \text{Default Tokens} \oplus \text{Persona Tokens} \oplus \text{User Customizations}$$

---

## 6. Progression & RPG Formula

### 6.1 XP & Level Curve
The level formula balances immediate gratification with long-term retention:

$$\text{Level} = \left\lfloor \sqrt{\frac{\text{Total XP}}{100}} \right\rfloor + 1$$

$$\text{Level Floor XP} = 100 \times (\text{Level} - 1)^2$$

$$\text{Next Level Floor XP} = 100 \times \text{Level}^2$$

$$\text{Progress \%} = \min\left(100, \max\left(0, \frac{\text{Total XP} - \text{Level Floor XP}}{\text{Next Level Floor XP} - \text{Level Floor XP}} \times 100\right)\right)$$

| Level | Total XP Required | Level Title (The Vigilante) |
| :--- | :--- | :--- |
| **Level 1** | 0 XP | Novice Shadow |
| **Level 2** | 100 XP | Street Scout |
| **Level 3** | 400 XP | Urban Sentinel |
| **Level 4** | 900 XP | Night Guardian |
| **Level 5** | 1,600 XP | Master Tactician |
| **Level 10**| 8,100 XP | Legendary Shadow |

### 6.2 Streak Tracking Algorithm
- Evaluates `lastActiveDate` against today's date formatted as `YYYY-MM-DD`.
- Let $\Delta$ be the day difference between today and `lastActiveDate`:
  - If $\Delta = 0$: Active today; maintain streak.
  - If $\Delta = 1$: Consecutive active day; `streak = streak + 1`, update `lastActiveDate = today`.
  - If $\Delta > 1$: Break in streak; reset `streak = 1`, update `lastActiveDate = today`.

---

## 7. Storage Architecture & Evaluation

| Storage Mechanism | Pros | Cons | Decision |
| :--- | :--- | :--- | :--- |
| **`chrome.storage.local`** | Asynchronous, persists across cache wipes, 10MB quota, cross-tab reactive `onChanged` events. | Not available in standard web dev server. | **Primary Production Storage** |
| **`window.localStorage`** | Synchronous, available in all browsers. | 5MB limit, wiped by cache clears, blocks main thread. | **Vite Dev Fallback Only** |
| **`IndexedDB`** | Unlimited storage, indexed queries. | Overly complex transactional API; unnecessary for <1MB state. | **Rejected for MVP** |

### Storage Service Abstraction (`IStorageService`):
A unified storage client detects whether the `chrome?.storage?.local` API exists. If running under `npm run dev` in Chrome/Edge, it seamlessly routes reads/writes to typed `localStorage` without throwing errors.

---

## 8. Chrome Extension Manifest V3 Specification

```json
{
  "manifest_version": 3,
  "name": "Persona New Tab",
  "version": "0.1.0",
  "description": "Your browser. Your alter ego. Enter your mindset every time you open a tab.",
  "chrome_url_overrides": {
    "newtab": "index.html"
  },
  "permissions": [
    "storage"
  ],
  "icons": {
    "16": "icons/icon-16.png",
    "48": "icons/icon-48.png",
    "128": "icons/icon-128.png"
  },
  "content_security_policy": {
    "extension_pages": "script-src 'self'; object-src 'self';"
  }
}
```

### Privacy & Resource Constraints:
- **No Background Service Worker in MVP:** The new tab page runs completely client-side when active. Zero background memory footprint when tabs are closed.
- **Zero Remote Tracking:** No Google Analytics, no external API calls, no third-party tracking pixels.
- **Minimal Permissions:** Only `"storage"` is requested. No `tabs`, no `history`, no `cookies`.

---

## 9. Performance & Quality Budgets

- **First Contentful Paint (FCP):** $< 80\text{ ms}$
- **Cumulative Layout Shift (CLS):** $0.00$
- **Total Bundle Size:** $< 350\text{ KB}$ (uncompressed JS + CSS)
- **Clock Re-render Isolation:** The 1-second clock tick is isolated to a standalone `Clock` component; it does not trigger re-renders across the dashboard or mission board.
- **Zero External Network Requests on Mount:** All presets, typography, icons, and themes are bundled locally.
