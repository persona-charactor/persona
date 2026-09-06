# Product Roadmap — Persona New Tab

---

## Roadmap Overview & Phases

This roadmap guides the incremental, architectural development of **Persona New Tab**. Each phase delivers a stable, testable milestone without introducing premature complexity.

```
[Phase 0: Architecture & Memory] ──▶ [Phase 1: Extension Foundation]
                                                    │
                                                    ▼
[Phase 3: Core Dashboard Features] ◀── [Phase 2: Persona & Theme Engine]
         │
         ▼
[Phase 4: Mission & Progression RPG] ──▶ [Phase 5: Settings & Polish]
                                                    │
                                                    ▼
                                       [Phase 6: Verification & Release]
```

---

## Phase 0: Project Initialization & Persistent Memory (Current)
- [x] Inspect workspace and initialize isolated Git repository.
- [x] Create multi-AI persistent documentation framework (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`).
- [x] Author comprehensive project architecture, product vision, and design system documents.
- [x] Formulate initial Architecture Decision Records (ADRs).
- [ ] Align with user and secure explicit approval on initialization and Phase 1 roadmap.

---

## Phase 1: Core Extension Foundation & Scaffolding
- [ ] Initialize modern build toolchain: `Vite 6` + `React 19` + `TypeScript (strict)` + `Tailwind CSS v4`.
- [ ] Configure Chrome Extension Manifest V3 (`public/manifest.json`) targeting `newtab` override.
- [ ] Set up clean development scripts: `npm run dev`, `npm run build`, `npm run typecheck`, `npm run lint`.
- [ ] Build storage abstraction layer (`IStorageService`) supporting both `chrome.storage.local` and local browser `localStorage` fallback.
- [ ] Verify hot reloading and instant bundle compilation.

---

## Phase 2: Persona & Theme Engine
- [ ] Implement TypeScript interfaces for Personas, Themes, Principles, and Quotes.
- [ ] Build core registry of 4 initial built-in archetypes:
  1. **The Vigilante** (Discipline, tactical obsidian, amber HUD)
  2. **The Stoic** (Clarity, marble stone, bronze accent)
  3. **The Strategist** (Cold calculation, midnight navy, gold accent)
  4. **The Ronin** (Mastery, sumi ink, vermilion accent)
- [ ] Create dynamic `ThemeProvider` applying OKLCH CSS variables seamlessly to the root DOM.
- [ ] Test instant theme switching with zero layout recalculation.

---

## Phase 3: Core Dashboard & Productivity Experience
- [ ] **Minimalist Time & Date HUD:** High-precision digital clock with Apple-inspired typography, customizable 12h/24h format, and contextual greeting.
- [ ] **Omnibox Search Bar:** Centered glassmorphic search input, keyboard shortcut activation (`/`), multi-engine support (Google, DuckDuckGo, Brave).
- [ ] **Quick Links Launcher:** Minimalist dock with favicon fetching, custom URL addition, deletion, and local persistence.
- [ ] **Persona Principle / Quote Banner:** Dynamic daily/hourly principle display from active persona with manual refresh option.
- [ ] Performance check: Verify first paint < 80ms on tab open.

---

## Phase 4: Mission & Retro RPG Progression Engine
- [ ] **Daily Quest Board:** Refactored task list organized as actionable persona missions (Focus, Discipline, Physical, Craft).
- [ ] **XP Engine:** Automatic XP calculation upon mission completion (+25 to +100 XP depending on category).
- [ ] **Leveling Curve:** Exponential RPG leveling formula (`Level = floor(sqrt(totalXP / 100)) + 1`).
- [ ] **Streak Tracker:** Consecutive day tracking with automated daily resets and streak freeze logic.
- [ ] **HUD Telemetry:** Compact top bar showing Level, XP progress bar, and active streak flame.

---

## Phase 5: Persona Selector, Settings & Micro-Polish
- [ ] **Persona Switcher Modal:** Visual carousel displaying archetypes, their core philosophy, visual aesthetic, and mission style.
- [ ] **Settings Drawer:** Clean slide-over panel for search engine preference, clock options, data export/import (JSON backup), and audio toggles.
- [ ] **Micro-Interactions & Audio FX:** Subtle optional sound triggers for quest completion and level up; polished spring animations.
- [ ] Responsive testing across various screen dimensions (13" laptop up to 4K widescreen).

---

## Phase 6: Packaging, Verification & Chrome Store Readiness
- [ ] End-to-end performance benchmarking (< 100ms FCP, < 35MB memory).
- [ ] Chrome Web Store asset preparation (128x128 icons, promotional tiles, privacy policy).
- [ ] Production build verification and zip packaging.

---

## Post-MVP Horizons (Future Phases)
- **Phase 7: Custom Persona Studio:** Interface allowing users to create custom personas, upload custom wallpapers, and author custom mission trees.
- **Phase 8: AI Persona Coach (Local / Private):** Offline or user-keyed LLM integration delivering contextual advice in the voice of the active persona.
- **Phase 9: Encrypted Cloud Sync:** Cross-browser sync of progress, levels, and custom personas.
- **Phase 10: Persona Community Marketplace:** Open sharing of user-created archetype packs.
