# Product Roadmap — Persona New Tab

---

## Roadmap Overview & Phases

```
[Phase 0: Initialization] ──▶ [Phase 1: Architecture & Specification] ──▶ [Phase 2: Foundation Scaffolding]
                                                                                      │
                                                                                      ▼
[Phase 4: Dashboard Core] ◀── [Phase 3: Persona & Theme Engine] ◀─────────────────────┘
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

## Phase 2: Core Foundation & Toolchain Scaffolding (Proposed Next)
- [ ] Initialize project configuration files: `package.json`, `tsconfig.json`, `vite.config.ts`.
- [ ] Install lean production dependencies: `react`, `react-dom`, `lucide-react`, `tailwindcss@4`, `@tailwindcss/vite`.
- [ ] Implement Chrome Extension Manifest V3 configuration (`public/manifest.json`).
- [ ] Implement typed dual-mode storage service (`src/core/storage/storageService.ts`).
- [ ] Implement base TypeScript domain models (`src/core/types/`).
- [ ] Verify clean builds (`npm run build`), dev server (`npm run dev`), and type checking (`npm run typecheck`).

---

## Phase 3: Persona Registry & Dynamic Theme Engine
- [ ] Author initial 4 built-in archetype definitions (The Vigilante, The Stoic, The Strategist, The Ronin).
- [ ] Build dynamic `ThemeProvider` applying OKLCH CSS variables to the document root.
- [ ] Implement `PersonaContext` and `usePersona` hook for active persona state.
- [ ] Build Persona Switcher modal previewing visual atmosphere and core philosophies.

---

## Phase 4: Core Dashboard & Productivity Features
- [ ] High-precision digital clock HUD with Apple-inspired light typography.
- [ ] Contextual greeting engine dynamic to active persona and time of day.
- [ ] Omnibox search bar with `/` keyboard activation and multi-engine routing (Google, DuckDuckGo, Brave).
- [ ] Persona Principle & Quote banner with refresh action.
- [ ] Quick links launcher dock with URL addition and favicon integration.

---

## Phase 5: Daily Mission & Retro RPG Progression Engine
- [ ] Daily Quest Board: Create, toggle complete, edit, and delete directives.
- [ ] XP calculation engine (+50 to +100 XP per mission).
- [ ] RPG leveling formula and progress bar telemetry HUD.
- [ ] Consecutive streak tracking engine with `lastActiveDate` validation.
- [ ] Micro-interactions: XP floating animation and toggleable retro sound tick.

---

## Phase 6: Settings Drawer, Customization & Micro-Polish
- [ ] Settings slide-over panel (search engine picker, clock format, sound toggle).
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
