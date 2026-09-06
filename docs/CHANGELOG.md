# Changelog — Persona New Tab

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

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
- **Automated Verification Suite:**
  - Authored 11 unit tests across `platform.test.ts`, `storage.test.ts`, and `validation.test.ts` (100% passing).
  - Confirmed production build: total bundle size ~234 KB uncompressed (~71 KB gzip), well within the 350 KB budget.

---

## [0.2.0] - 2026-09-06 — Product Architecture & Specification (Phase 1)

### Added
- **User Journey Specification:** Defined complete first-time onboarding, active daily session, and returning user streak validation workflows.
- **Strict MVP Boundaries:** Documented ruthless classification into MUST HAVE, SHOULD HAVE, LATER, and FUTURE categories with rationale.
- **Persona & Theme Engine Models:** Formalized TypeScript schemas for Personas, Traits, Principles, Greetings, and dynamic OKLCH theme tokens.
- **Mission & Quest Domain:** Specified mission CRUD schema, completion mechanics, and daily reset rules.
- **Progression & RPG Engine:** Formulated quadratic leveling formula ($\text{Level} = \lfloor \sqrt{\text{Total XP} / 100} \rfloor + 1$), XP values, and consecutive streak validation algorithm.
- **Storage Strategy:** Dual-mode abstraction layer (`IStorageService`) targeting `chrome.storage.local` with browser `localStorage` fallback.
- **Design System Blueprint:** Detailed token scales for Spacing, Radius, Glassmorphism, Typography, Buttons, Cards, Search Pill, and Quest Board.
- **Extension Architecture:** Zero-background-worker Manifest V3 configuration prioritizing instant startup (<80ms) and local privacy.
- **Architecture Decision Records:** Added ADR-007 through ADR-011.

---

## [0.1.0] - 2026-09-06 — Project Initialization (Phase 0)

### Added
- **Repository Setup:** Initialized isolated Git repository in `C:\Users\premchand das\OneDrive\Desktop\persona` with standard `.gitignore`.
- **Multi-AI Project Memory:**
  - Created master operational guide in [`/AGENTS.md`](../AGENTS.md).
  - Created platform-specific references in [`/CLAUDE.md`](../CLAUDE.md) and [`/GEMINI.md`](../GEMINI.md).
- **Core Architecture & Philosophy Documentation:**
  - Created initial documentation suite (`PROJECT_CONTEXT.md`, `PRODUCT_VISION.md`, `ARCHITECTURE.md`, `DESIGN_SYSTEM.md`, `ROADMAP.md`, `DECISIONS.md`, `CHANGELOG.md`).
  - Added ADR-001 through ADR-006.
