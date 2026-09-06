# Product Roadmap — Persona New Tab

---

## Roadmap Overview & Phases

```
[Phase 0: Initialization] ──▶ [Phase 1: Architecture & Specs] ──▶ [Phase 2: Foundation Scaffolding]
                                                                                │
                                                                                ▼
[Phase 4: Dashboard Core] ◀── [Phase 3: Persona & Theme Engine] ◀───────────────┘
         │
         ▼
[Phase 5: Mission & Progression RPG] ──▶ [Phase 6: Settings & Polish] ──▶ [Phase 7: Store Release]
```

---

## Phase 0: Project Initialization (Completed)
- [x] Inspect workspace and initialize isolated Git repository.
- [x] Create multi-AI persistent documentation framework (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`).
- [x] Author initial architecture, product vision, and design guidelines.
- [x] Establish ADR-001 through ADR-006.

---

## Phase 1: Product Architecture & Engineering Specification (Completed)
- [x] Specify end-to-end user journeys (first-time onboarding, active day, returning user).
- [x] Define strict MVP boundary (Must Have, Should Have, Later, Future).
- [x] Design reusable Persona Model (identity, traits, principles, quotes, theme tokens).
- [x] Design Dynamic Theme Engine (OKLCH CSS variables, user overrides).
- [x] Design Mission & Quest System schema and operations.
- [x] Design Progression & RPG level curves, XP formulas, and streak algorithm.
- [x] Establish dual-mode storage strategy (`chrome.storage.local` with `localStorage` dev fallback).
- [x] Formulate Chrome Extension MV3 architecture (zero background worker overhead).
- [x] Formulate feature-oriented frontend architecture.
- [x] Define comprehensive design tokens, accessibility standards, and performance budgets.
- [x] Record ADR-007 through ADR-011.

---

## Phase 2: Core Extension Foundation & Scaffolding (Completed)
- [x] Initialize project configuration files: `package.json`, `tsconfig.json`, `vite.config.ts`.
- [x] Install lean production dependencies: `react 19`, `react-dom 19`, `lucide-react`, `tailwindcss@4`, `@tailwindcss/vite`.
- [x] Implement Chrome Extension Manifest V3 configuration (`public/manifest.json`).
- [x] Implement typed dual-mode storage service (`src/core/storage/storageService.ts`).
- [x] Implement base TypeScript domain models (`src/core/types/`).
- [x] Create design token baseline, CSS custom variables, and ErrorBoundary.
- [x] Create foundation verification shell (`src/newtab/App.tsx`).
- [x] Set up Vitest test suite with 11 passing tests.
- [x] Record ADR-012 (Isolated PostCSS Boundary).

---

## Phase 3: Persona Registry & Dynamic Theme Engine (Completed)
- [x] Refined `PersonaDefinition` with `PersonaCategory` classification.
- [x] Implemented definition registry for the 4 core archetypes (Vigilante, Stoic, Strategist, Ronin).
- [x] Built centralized `PersonaRegistry` singleton with dynamic registration support.
- [x] Implemented `PersonaContext` and `usePersona` hook for reactive state management.
- [x] Connected persona selection to `IStorageService` (`activePersonaId` saved & multi-tab synced).
- [x] Built dynamic `themeEngine` applying OKLCH CSS custom properties to document root without reload.
- [x] Built Apple-inspired `PersonaSwitcherModal` and `PersonaCard` with telemetry trait meters.
- [x] Recorded ADR-013 (Centralized Registry & ID-Only Persistence).

---

## Phase 4: Core Dashboard & Premium New Tab Experience (Completed)
- [x] **Minimalist Time & Date HUD:** High-precision digital clock with Apple-inspired light typography, 12h/24h format support, and isolated 1-second interval execution ([ADR-014](./DECISIONS.md#adr-014-isolated-clock-tick-lifecycle)).
- [x] **Contextual Mindset Greeting:** Persona-aligned greeting dynamic to time of day and archetype.
- [x] **Omnibox Search Bar:** Centered floating glass pill with instant `/` key focus, multi-engine routing (Google, DuckDuckGo, Brave, Bing, Ecosia), and direct URL detection.
- [x] **Quick Links Launcher Dock:** Minimalist dock with favicon resolution, custom link addition, deletion, and local persistence.
- [x] **Persona Principle & Quote Card:** Dynamic daily wisdom card with tabbed principle/quote modes and cycle trigger.
- [x] **Ambient Lighting Architecture:** Diffuse radial glow centered behind the clock stack.
- [x] **Dashboard Settings Modal:** Clean configuration for search engine, clock format, seconds toggle, and sound effects.
- [x] Test suite expanded to 33 unit tests across 8 test suites.
- [x] Production bundle verified: ~285 KB uncompressed (<350 KB budget).

---

## Phase 5: Daily Mission & Retro RPG Progression Engine (Proposed Next)
- [ ] **Daily Quest Board Component:** Create, toggle complete, edit, and delete directives.
- [ ] **XP Engine:** Automatic XP calculation upon mission completion (+50 to +100 XP per mission).
- [ ] **Leveling Curve:** Exponential RPG leveling formula (`Level = floor(sqrt(totalXP / 100)) + 1`).
- [ ] **Streak Tracker:** Consecutive day tracking with automated daily resets and streak freeze logic.
- [ ] **HUD Telemetry:** Compact top bar showing Level, XP progress bar, and active streak flame.
- [ ] **Micro-Interactions:** XP floating toast animation and toggleable retro sound tick.

---

## Phase 6: Settings Drawer, Customization & Micro-Polish
- [ ] Comprehensive settings slide-over panel.
- [ ] Data management: Export JSON backup, import JSON, reset to defaults.
- [ ] Responsive polish across 13" laptops, 1080p, and 4K displays with system DPI scaling.
- [ ] Accessibility audit: Keyboard traps, contrast ratios, `prefers-reduced-motion`.

---

## Phase 7: Packaging, Benchmarking & Chrome Store Readiness
- [ ] Benchmarking cold start performance (< 80ms FCP, 0 CLS).
- [ ] Extension icon bundle (16px, 48px, 128px) and Chrome Web Store assets.
- [ ] Production build verification and zip packaging.

---

## Post-MVP Horizons (Phase 8+)
- **Custom Persona Studio:** User interface to create custom personas, upload wallpapers, and write custom mission sets.
- **AI Persona Coach:** Optional, local-first LLM integration (`window.ai` or user API key) for mindset reflection and goal breakdown.
- **Encrypted Cloud Sync:** Cross-device synchronization.
- **Community Marketplace:** Sharing and importing user-created persona packs.
