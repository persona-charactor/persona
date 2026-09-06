# Changelog — Persona New Tab

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [0.5.0] - 2026-09-06 — Core Dashboard & Premium New Tab Experience (Phase 4)

### Added
- **Apple-Inspired Digital Clock & Date HUD:**
  - Implemented [`Clock.tsx`](../src/features/dashboard/components/Clock.tsx) with ultralight 72–96px typography (`font-weight: 200`, tracking `-0.04em`).
  - Isolated 1-second interval execution inside [`useClock.ts`](../src/features/dashboard/hooks/useClock.ts) to prevent root re-renders ([ADR-014](./DECISIONS.md#adr-014-isolated-clock-tick-lifecycle)).
  - Supported 12-hour (with uppercase monospace AM/PM pill) and 24-hour display modes, plus optional seconds.
- **Contextual Mindset Greeting:**
  - Implemented [`Greeting.tsx`](../src/features/dashboard/components/Greeting.tsx) generating persona-aware directives based on time of day (morning, afternoon, evening, night).
- **Command Search Bar:**
  - Implemented [`SearchBar.tsx`](../src/features/dashboard/components/SearchBar.tsx) centered floating glass pill with blur, border focus, and keyboard `/` hotkey activation.
  - Multi-engine search support: Google, DuckDuckGo, Brave, Bing, and Ecosia with quick switcher dropdown.
  - Direct URL navigation (`isDirectUrl()` detection) routing typed domain URLs straight to destination.
- **Quick Links Launcher Dock:**
  - Implemented [`QuickLinksDock.tsx`](../src/features/quicklinks/components/QuickLinksDock.tsx) and [`AddQuickLinkModal.tsx`](../src/features/quicklinks/components/AddQuickLinkModal.tsx).
  - High-res domain favicon resolution using Google Favicon API with fallback Lucide icon.
  - Full CRUD operations with `chrome.storage.local` persistence via [`useQuickLinks.ts`](../src/features/quicklinks/hooks/useQuickLinks.ts).
- **Persona Principle & Quote Wisdom Card:**
  - Implemented [`PersonaPrincipleCard.tsx`](../src/features/dashboard/components/PersonaPrincipleCard.tsx) with tabbed switching between Operating Principles and Quotes, plus a manual cycle trigger.
- **Ambient Lighting Architecture:**
  - Injected an atmospheric radial blur layer (`blur-[140px] opacity-15`) behind the clock stack responding dynamically to `var(--accent)`.
- **Dashboard Settings Modal:**
  - Implemented [`SettingsModalStub.tsx`](../src/features/dashboard/components/SettingsModalStub.tsx) allowing users to configure search engine, 12h/24h clock, show seconds toggle, and sound effects.
- **Expanded Test Suite:**
  - Added unit tests for Clock (`clock.test.ts`), Search Bar (`search.test.ts`), and Quick Links (`quicklinks.test.ts`).
  - Test suite now covers 33 unit tests across 8 test suites (100% passing).
  - Production bundle verified: ~285 KB uncompressed (<350 KB budget), ~83 KB gzip.

---

## [0.4.0] - 2026-09-06 — Persona Registry & Dynamic Theme Engine (Phase 3)

### Added
- Extended `PersonaDefinition` with `PersonaCategory` classification and structured `PersonaTrait` objects.
- Implemented 4 built-in archetypes in [`builtInPersonas.ts`](../src/features/persona/data/builtInPersonas.ts).
- Built centralized `PersonaRegistry` singleton and `PersonaContext` with reactive multi-tab storage sync ([ADR-013](./DECISIONS.md#adr-013-centralized-registry--id-only-persistence-strategy)).
- Built dynamic OKLCH `themeEngine` and Apple-inspired `PersonaSwitcherModal` with trait telemetry meters.

---

## [0.3.0] - 2026-09-06 — Extension Foundation & Scaffolding (Phase 2)

### Added
- Core Toolchain: Vite 6, React 19, TypeScript strict, Tailwind CSS v4, Vitest, Manifest V3.
- Isolated PostCSS boundary ([ADR-012](./DECISIONS.md#adr-012-isolated-postcss-boundary-for-build-stability)).
- Dual-mode `IStorageService` (`ChromeStorageAdapter` and `LocalStorageAdapter`).

---

## [0.2.0] - 2026-09-06 — Product Architecture & Specification (Phase 1)

### Added
- User Journey, strict MVP boundary classification, and ADR-007 through ADR-011.

---

## [0.1.0] - 2026-09-06 — Project Initialization (Phase 0)

### Added
- Isolated Git repository setup and persistent project memory suite.
