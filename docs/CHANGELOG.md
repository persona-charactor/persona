# Changelog — Persona New Tab

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [0.4.0] - 2026-09-06 — Persona Registry & Dynamic Theme Engine (Phase 3)

### Added
- **Persona Domain Model:**
  - Extended `PersonaDefinition` with `PersonaCategory` classification (`ORIGINAL_ARCHETYPE`, `FICTIONAL_CHARACTER`, `ANIME_CHARACTER`, `GAME_CHARACTER`, `LICENSED_CHARACTER`, `USER_CREATED`).
  - Added structured `PersonaTrait` objects supporting percentage metrics (0-100%) for UI telemetry.
  - Implemented the 4 built-in original archetypes in [`src/features/persona/data/builtInPersonas.ts`](../src/features/persona/data/builtInPersonas.ts):
    1. *The Vigilante* (Tactical Obsidian & Amber)
    2. *The Stoic* (Roman Basalt & Imperial Bronze)
    3. *The Strategist* (Midnight Navy & Royal Gold)
    4. *The Ronin* (Sumi Ink & Temple Vermilion)
- **Centralized Persona Registry:**
  - Implemented [`PersonaRegistry`](../src/features/persona/services/personaRegistry.ts) class and singleton `getPersonaRegistry()`.
  - Supports dynamic registration of external/custom persona packs via `register()` and `registerMany()`.
  - Category filtering via `getByCategory()`.
- **Persona Context & Reactive Storage Sync:**
  - Built [`PersonaContext`](../src/features/persona/context/PersonaContext.tsx) and [`usePersona`](../src/features/persona/context/PersonaContext.tsx) hook.
  - Integrated with `IStorageService`: persists `activePersonaId` and automatically reflects multi-tab changes via `storage.subscribe()`.
  - Recorded [ADR-013](./DECISIONS.md#adr-013-centralized-registry--id-only-persistence-strategy).
- **Dynamic OKLCH Theme Engine:**
  - Implemented [`applyThemeTokens`](../src/features/theme/themeEngine.ts) setting CSS custom variables directly on `document.documentElement.style`.
  - Smooth 250ms transitions between color spaces and border radii without component remounting or layout thrashing.
- **Apple-Inspired Persona Switcher:**
  - Built [`PersonaSwitcherModal`](../src/features/persona/components/PersonaSwitcherModal.tsx) with backdrop blur and `Escape` key support.
  - Built [`PersonaCard`](../src/features/persona/components/PersonaCard.tsx) with live trait telemetry meters, category badges, and active glowing indicators.
  - Updated [`App.tsx`](../src/newtab/App.tsx) to showcase the active alter ego command center.
- **Automated Test Suite Expansion:**
  - Added unit tests for PersonaRegistry (`personaRegistry.test.ts`) and ThemeEngine (`themeEngine.test.ts`).
  - Total test count expanded to 18 unit tests across 5 test suites (100% passing).
  - Verified bundle size: ~261 KB uncompressed (~78 KB gzip).

---

## [0.3.0] - 2026-09-06 — Extension Foundation & Scaffolding (Phase 2)

### Added
- **Core Toolchain & Pipeline:**
  - Configured `package.json`, `tsconfig.json` (strict mode), and `vite.config.ts`.
  - Installed `react 19`, `react-dom 19`, `lucide-react`, `tailwindcss@4`, `@tailwindcss/vite`, and `vitest`.
  - Added hermetic build boundary via `postcss.config.mjs` and `css.postcss: {}` ([ADR-012](./DECISIONS.md#adr-012-isolated-postcss-boundary-for-build-stability)).
- **Chrome Extension Manifest V3:**
  - Created `public/manifest.json` overriding `chrome_url_overrides.newtab`.
  - Configured strictly minimal permissions (`"storage"` only) and CSP (`script-src 'self'`).
  - Generated valid extension icons (16px, 48px, 128px) via `scripts/generate-icons.mjs`.
- **Storage Abstraction Service:**
  - Implemented `IStorageService` with `ChromeStorageAdapter` (using `chrome.storage.local`) and `LocalStorageAdapter` (using `window.localStorage` with in-memory fallback).
  - Implemented safe parsing and data validation normalizer (`src/core/utils/validation.ts`).
  - Implemented platform detection utility (`src/core/utils/platform.ts`).
- **Design Tokens & Theme Foundation:**
  - Defined OKLCH CSS variables on `:root` in `src/styles/index.css`.
  - Created base `ThemeProvider` with dynamic token application to `document.documentElement.style`.
  - Created `ErrorBoundary` with graceful reload and error display.
  - Implemented foundational verification shell (`src/newtab/App.tsx`).

---

## [0.2.0] - 2026-09-06 — Product Architecture & Specification (Phase 1)

### Added
- **User Journey Specification:** Defined complete first-time onboarding, active daily session, and returning user streak validation workflows.
- **Strict MVP Boundaries:** Documented ruthless classification into MUST HAVE, SHOULD HAVE, LATER, and FUTURE categories with rationale.
- **Persona & Theme Engine Models:** Formalized TypeScript schemas for Personas, Traits, Principles, Greetings, and dynamic OKLCH theme tokens.
- **Architecture Decision Records:** Added ADR-007 through ADR-011.

---

## [0.1.0] - 2026-09-06 — Project Initialization (Phase 0)

### Added
- **Repository Setup:** Initialized isolated Git repository in `C:\Users\premchand das\OneDrive\Desktop\persona` with standard `.gitignore`.
- **Multi-AI Project Memory:** Created master operational guides and core documentation suite.
