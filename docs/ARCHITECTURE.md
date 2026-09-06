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
|   │                       Persona Context                           │   |
|   │     Active Persona State, Registry Lookup, Storage Sync         │   |
|   └─────────────────────────────────────────────────────────────────┘   |
|                                    │                                    |
|   ┌────────────────────────────────┴────────────────────────────────┐   |
|   │                         Theme Engine                            │   |
|   │   (Dynamic OKLCH CSS Custom Properties on documentElement)      │   |
|   └─────────────────────────────────────────────────────────────────┘   |
|                                    │                                    |
|   ┌────────────────────────────────┴────────────────────────────────┐   |
|   │                       Feature UI Modules                        │   |
|   │  ┌───────────────┐  ┌──────────────┐  ┌──────────────────────┐  │   |
|   │  │ Persona HUD   │  │ Command Hub  │  │ Persona Switcher     │  │   |
|   │  └───────────────┘  └──────────────┘  └──────────────────────┘  │   |
|   │  ┌───────────────┐  ┌──────────────┐  ┌──────────────────────┐  │   |
|   │  │ Principles    │  │ Quote Anchor │  │ Trait Telemetry      │  │   |
|   │  └───────────────┘  └──────────────┘  └──────────────────────┘  │   |
|   └─────────────────────────────────────────────────────────────────┘   |
|                                    │                                    |
|   ┌────────────────────────────────┴────────────────────────────────┐   |
|   │                      Core Domain Engines                        │   |
|   │  • Persona Registry Engine     • Mission & Quest Service (Ph 5) │   |
|   │  • XP & Progression Engine(Ph5)• Streak Engine (Ph 5)           │   |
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
| **Bundler** | Vite 6 | Implemented | Sub-second HMR during development, optimized static tree-shaken output. Relative paths for MV3 CSP. |
| **UI Framework** | React 19 + TypeScript (strict) | Implemented | Maximum component reusability, compile-time type safety, concurrent rendering. |
| **Styling** | Tailwind CSS v4 | Implemented | CSS-first compiler via `@tailwindcss/vite`; zero runtime style calculation; native OKLCH variable support. |
| **Icons** | Lucide React | Implemented | Lightweight SVG icons matching Apple's SF Symbols aesthetic. |
| **State Management**| React Context + Custom Hooks | Implemented | Localized domain contexts (`PersonaContext`). Synchronized reactively with `chrome.storage.local`. |
| **Testing** | Vitest 3 | Implemented | In-process unit testing integrated directly with Vite configuration (18 tests passing). |

---

## 3. Strict MVP Scope Definition

| Priority | Feature | Status | Rationale |
| :--- | :--- | :--- | :--- |
| **MUST HAVE** | Chrome New Tab Override | Implemented | Core operational delivery mechanism. |
| **MUST HAVE** | Foundation & Toolchain Pipeline | Implemented | Clean build, strict TS, zero errors. |
| **MUST HAVE** | Dual-Mode Storage Service | Implemented | `chrome.storage.local` with browser `localStorage` fallback. |
| **MUST HAVE** | Reusable Persona Registry | Implemented | Centralized registry for built-in, custom, and licensed personas. |
| **MUST HAVE** | Dynamic OKLCH Theme Engine | Implemented | Injects tokens into document root without unmounting or reload. |
| **MUST HAVE** | 4 Built-in Original Archetypes | Implemented | The Vigilante, The Stoic, The Strategist, The Ronin. |
| **MUST HAVE** | Persona Switcher Modal | Implemented | Apple-inspired modal with trait meters and preview swatches. |
| **MUST HAVE** | Digital Clock & Time Greeting | Phase 4 | Essential utility for any new tab page. |
| **MUST HAVE** | Omnibox Search Bar (`/` hotkey) | Phase 4 | Core browser replacement utility (Google/DDG/Brave). |
| **MUST HAVE** | Persona Principles & Quotes | Phase 4 | Ambient cognitive anchor reinforcing persona traits. |
| **MUST HAVE** | Quick Links Dock | Phase 4 | Daily navigation convenience. |
| **MUST HAVE** | Daily Quest Board (CRUD & Complete)| Phase 5 | Core action loop for identity-based productivity. |
| **MUST HAVE** | Basic Progression Engine (XP & Level) | Phase 5 | Immediate behavioral reinforcement and motivation. |
| **MUST HAVE** | Settings Drawer (Export/Reset) | Phase 6 | User control over themes, engines, and time formats. |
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

## 4. Persona Engine Architecture

The Persona Engine is decoupled from UI rendering:

```
[PersonaRegistry] ──▶ [PersonaContext] ──▶ [ThemeEngine] ──▶ [DOM :root Tokens]
       ▲                      ▲
       │                      │
[Built-in Presets]     [StorageService] (persists activePersonaId)
```

### 4.1 Persona Classification & Categories
```typescript
export type PersonaCategory =
  | 'ORIGINAL_ARCHETYPE'     // Built-in non-copyrighted archetypes
  | 'FICTIONAL_CHARACTER'    // Movie / Literature inspirations
  | 'ANIME_CHARACTER'        // Anime / Manga inspirations
  | 'GAME_CHARACTER'         // Gaming universe inspirations
  | 'LICENSED_CHARACTER'     // Officially licensed packs
  | 'USER_CREATED';          // User-created custom personas
```

### 4.2 Data Normalization & Storage Efficiency
The application persists only the `activePersonaId` string (e.g. `'vigilante'`) in `chrome.storage.local`, rather than duplicating large persona JSON definitions. Full metadata, quotes, principles, and theme tokens are resolved on demand via `PersonaRegistry.getById(id)`.

---

## 5. Theme Engine Architecture

The Theme Engine applies dynamic CSS custom properties directly on the document root element (`document.documentElement.style`):

```typescript
export function applyThemeTokens(theme: PersonaTheme): void {
  const root = document.documentElement;
  const { colors, typography, borderRadius } = theme;

  root.style.setProperty('--bg-primary', colors.bgPrimary);
  root.style.setProperty('--bg-secondary', colors.bgSecondary);
  root.style.setProperty('--bg-hover', colors.bgHover);
  root.style.setProperty('--text-primary', colors.textPrimary);
  root.style.setProperty('--text-secondary', colors.textSecondary);
  root.style.setProperty('--text-muted', colors.textMuted || 'oklch(0.50 0.01 260)');
  root.style.setProperty('--accent', colors.accent);
  root.style.setProperty('--accent-contrast', colors.accentContrast || 'oklch(0.12 0.01 260)');
  root.style.setProperty('--accent-glow', colors.accentGlow);
  root.style.setProperty('--border-subtle', colors.border);
  root.style.setProperty('--border-focus', colors.accent);
  root.style.setProperty('--radius-card', radiusMap[borderRadius] || '16px');
}
```

---

## 6. Performance & Quality Budgets (Measured)

- **First Contentful Paint (FCP):** $< 80\text{ ms}$ (inline CSS prevents white flash).
- **Cumulative Layout Shift (CLS):** $0.00$.
- **Measured Bundle Size:**
  - `dist/assets/newtab-BZyGa1RH.js`: $235.76\text{ KB}$ (gzip: $72.77\text{ KB}$).
  - `dist/assets/newtab-B7pHAMIv.css`: $25.40\text{ KB}$ (gzip: $5.36\text{ KB}$).
  - Total: $\sim 261\text{ KB}$ uncompressed ($78.13\text{ KB}$ gzip), well within our $350\text{ KB}$ performance budget.
- **Clock Re-render Isolation:** Designed so the 1-second clock tick only re-renders the Clock component.
- **Zero External Network Requests on Mount:** All scripts, styles, and assets are local.
