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

## 3. Current Project State (Phase 4: Core Dashboard Experience Complete)
- **Phase 0 (Initialization):** Completed.
- **Phase 1 (Specification):** Completed.
- **Phase 2 (Extension Foundation & Toolchain Scaffolding):** Completed.
- **Phase 3 (Persona Registry & Dynamic Theme Engine):** Completed.
- **Phase 4 (Core Dashboard & Premium New Tab Experience):** Completed.
  - Apple-inspired ultralight digital clock with isolated 1-second interval rendering.
  - Contextual mindset greeting aware of time of day and active persona archetype.
  - Command Search Bar with `/` shortcut focus, multi-engine routing (Google, DuckDuckGo, Brave, Bing, Ecosia), and direct URL detection.
  - Quick Links launcher dock with automated favicon resolution and CRUD modal.
  - Persona Principle & Quote Card with cycling and tabbed reflection modes.
  - Dynamic ambient lighting backdrop radiating the active persona's accent color.
  - Dashboard Settings Modal allowing customization of search engine, clock format (12h/24h), seconds toggle, and audio preferences.
  - 33 automated unit tests passing across 8 test suites.
- **Implementation Status:** Full interactive dashboard operational. Ready for Phase 5 (Daily Mission & Retro RPG Progression Engine) upon user approval.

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
│   │   ├── constants/         # Storage keys, default schema state (defaults.ts)
│   │   ├── storage/           # Dual-mode IStorageService (storageService.ts)
│   │   ├── types/             # TypeScript schemas (persona, storage, mission, progression)
│   │   └── utils/             # Platform detection, safe parsing, validation
│   ├── features/              # Domain-specific feature modules
│   │   ├── dashboard/         # Dashboard domain module
│   │   │   ├── components/    # Clock, Greeting, SearchBar, PersonaPrincipleCard, Header, Settings
│   │   │   ├── hooks/         # useClock hook (isolated re-rendering)
│   │   │   ├── types.ts       # Search engines, clock types
│   │   │   └── index.ts       # Module barrel export
│   │   ├── quicklinks/        # Quick links domain module
│   │   │   ├── components/    # QuickLinksDock, AddQuickLinkModal
│   │   │   ├── hooks/         # useQuickLinks hook with storage persistence
│   │   │   ├── utils/         # Favicon and domain extraction
│   │   │   └── index.ts       # Module barrel export
│   │   ├── persona/           # Persona domain module
│   │   │   ├── components/    # PersonaCard, PersonaSwitcherModal
│   │   │   ├── context/       # PersonaContext, usePersona hook
│   │   │   ├── data/          # Built-in archetype definitions (builtInPersonas.ts)
│   │   │   ├── services/      # PersonaRegistry (centralized registry)
│   │   │   └── index.ts       # Module barrel export
│   │   └── theme/             # Theme domain module
│   │       ├── themeEngine.ts # Dynamic OKLCH CSS token applicator
│   │       ├── ThemeProvider.tsx # Base theme context
│   │       └── index.ts       # Module barrel export
│   ├── newtab/                # New Tab application entrypoint
│   │   ├── App.tsx            # Complete alter ego command center dashboard
│   │   ├── ErrorBoundary.tsx  # Graceful UI error boundary
│   │   └── main.tsx           # React 19 root mount with PersonaProvider
│   └── styles/                # Tailwind CSS v4 and OKLCH CSS variables (index.css)
├── tests/                     # Unit test suites (Vitest)
│   ├── clock.test.ts
│   ├── personaRegistry.test.ts
│   ├── platform.test.ts
│   ├── quicklinks.test.ts
│   ├── search.test.ts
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
- `npm test` — Run Vitest unit test suite (33 tests passing)
