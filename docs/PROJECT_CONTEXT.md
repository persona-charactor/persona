# Project Context — Persona New Tab

## 1. Project Overview
**Persona New Tab** is a high-performance, premium Google Chrome New Tab extension (Manifest V3) centered around personality-, archetype-, and character-inspired mindset experiences.

When a user opens a new browser tab, rather than seeing a generic search page or distracting feed, they enter an alter-ego command center. The environment actively reinforces the user's desired identity traits through atmospheric design, persona principles, actionable daily quests, and subtle retro RPG progression.

---

## 2. Environment & Tooling
- **Operating System:** Windows (PowerShell)
- **Node.js Runtime:** `v22.21.1`
- **Package Manager:** `npm 10.3.0`
- **Version Control:** `git version 2.39.0.windows.2`
- **Repository Location:** `C:\Users\premchand das\OneDrive\Desktop\persona`
- **Target Platform:** Chromium-based browsers (Chrome, Edge, Brave) via Manifest V3

---

## 3. Current Project State (Phase 3: Persona Registry & Theme Engine Complete)
- **Phase 0 (Initialization):** Completed.
- **Phase 1 (Specification):** Completed.
- **Phase 2 (Extension Foundation & Toolchain Scaffolding):** Completed.
- **Phase 3 (Persona Registry & Dynamic Theme Engine):** Completed.
  - Reusable `PersonaDefinition` model with `PersonaCategory` classification (`ORIGINAL_ARCHETYPE`, `FICTIONAL_CHARACTER`, `ANIME_CHARACTER`, `GAME_CHARACTER`, `LICENSED_CHARACTER`, `USER_CREATED`).
  - Centralized `PersonaRegistry` initialized with 4 built-in original archetypes (*The Vigilante*, *The Stoic*, *The Strategist*, *The Ronin*), extensible for future packs and custom personas.
  - `PersonaContext` and `usePersona` hook for reactive state management.
  - Connected persona selection to `IStorageService` (`activePersonaId` persisted and synced across tabs).
  - Dynamic `themeEngine` applying OKLCH design tokens to `document.documentElement.style` without page reload.
  - Apple-inspired `PersonaSwitcherModal` and `PersonaCard` with telemetry trait meters and keyboard navigation (`Esc`).
  - 18 automated unit tests passing across 5 test suites.
- **Implementation Status:** Persona Engine and Theme Engine fully operational. Ready for Phase 4 (Core Dashboard & Productivity Features) upon user approval.

---

## 4. Current Repository File Structure
```
persona/
├── .git/
├── .gitignore
├── AGENTS.md                  # Master multi-agent protocol and rules
├── CLAUDE.md                  # Claude-specific CLI references
├── GEMINI.md                  # Gemini / Antigravity CLI references
├── docs/                      # Persistent project memory
│   ├── PROJECT_CONTEXT.md     # Current state, environment, onboarding
│   ├── PRODUCT_VISION.md      # Philosophy, psychology, target users, features
│   ├── ARCHITECTURE.md        # Technical architecture, MV3, data schemas
│   ├── DESIGN_SYSTEM.md       # Apple-like UI + Retro RPG design tokens
│   ├── ROADMAP.md             # Phased execution plan & milestones
│   ├── DECISIONS.md           # Architecture Decision Records (ADRs)
│   └── CHANGELOG.md           # Chronological log of changes
├── public/                    # Extension static assets
│   ├── icons/                 # Extension PNG icons (16px, 48px, 128px)
│   └── manifest.json          # Chrome Extension Manifest V3
├── src/
│   ├── core/                  # Foundational cross-cutting infrastructure
│   │   ├── constants/         # App storage keys, default state (defaults.ts)
│   │   ├── storage/           # Dual-mode IStorageService (storageService.ts)
│   │   ├── types/             # TypeScript schemas (persona, storage, mission, progression)
│   │   └── utils/             # Platform detection, safe JSON parsing, validation
│   ├── features/              # Domain-specific feature modules
│   │   ├── persona/           # Persona domain module
│   │   │   ├── components/    # PersonaCard.tsx, PersonaSwitcherModal.tsx
│   │   │   ├── context/       # PersonaContext.tsx, usePersona hook
│   │   │   ├── data/          # Built-in archetype definitions (builtInPersonas.ts)
│   │   │   ├── services/      # PersonaRegistry.ts (centralized registry)
│   │   │   └── index.ts       # Module barrel export
│   │   └── theme/             # Theme domain module
│   │       ├── themeEngine.ts # Dynamic OKLCH CSS token applicator
│   │       ├── ThemeProvider.tsx # Base theme context
│   │       └── index.ts       # Module barrel export
│   ├── newtab/                # New Tab application entrypoint
│   │   ├── App.tsx            # Alter ego command center demonstration
│   │   ├── ErrorBoundary.tsx  # Graceful UI error boundary
│   │   └── main.tsx           # React 19 root mount with PersonaProvider
│   └── styles/                # Tailwind CSS v4 and OKLCH CSS variables (index.css)
├── tests/                     # Unit test suites (Vitest)
│   ├── personaRegistry.test.ts
│   ├── platform.test.ts
│   ├── storage.test.ts
│   ├── themeEngine.test.ts
│   └── validation.test.ts
├── dist/                      # Production extension build (loadable into Chrome)
├── eslint.config.js           # ESLint flat configuration
├── index.html                 # Root development HTML template
├── package.json               # Dependencies and scripts
├── postcss.config.mjs         # Isolated PostCSS boundary
├── tsconfig.json              # Strict TypeScript configuration
└── vite.config.ts             # Vite 6 configuration with Tailwind v4
```

---

## 5. Development Commands
- `npm run dev` — Launch Vite local development server with HMR
- `npm run build` — Typecheck and build production extension bundle to `dist/`
- `npm run typecheck` — Run TypeScript compiler check (`tsc --noEmit`)
- `npm run lint` — Run ESLint check
- `npm test` — Run Vitest unit test suite (18 tests passing)
