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

## 3. Current Project State (Phase 2: Foundation Scaffolding Complete)
- **Phase 0 (Initialization):** Completed. Git repository isolated, master rules (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`) and persistent project memory established.
- **Phase 1 (Specification):** Completed. Full functional specification, user journey, strict MVP boundary, data schemas, theme engine design, extension lifecycle, and design tokens fully defined.
- **Phase 2 (Extension Foundation & Toolchain Scaffolding):** Completed.
  - Manifest V3 configuration (`public/manifest.json`) targeting `newtab` override with only `"storage"` permission.
  - Build pipeline verified with Vite 6 + React 19 + TypeScript (strict) + Tailwind CSS v4.
  - Dual-mode storage service (`IStorageService`) with `ChromeStorageAdapter` and `LocalStorageAdapter`.
  - Design token foundation with OKLCH CSS variables, dark baseline, and glassmorphism utility classes.
  - ErrorBoundary and dynamic ThemeProvider operational.
  - Test suite (Vitest) and type checker passing with 0 errors.
- **Implementation Status:** Foundational shell verified. Ready for Phase 3 (Persona Registry & Dynamic Theme Engine) upon user approval.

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
│   │   ├── types/             # TypeScript interfaces (storage, persona, mission, progression)
│   │   └── utils/             # Platform detection, safe JSON parsing, validation
│   ├── features/              # Domain-specific feature modules
│   │   └── theme/             # Dynamic ThemeProvider & OKLCH token manager
│   ├── newtab/                # New Tab application entrypoint
│   │   ├── App.tsx            # Foundation verification shell
│   │   ├── ErrorBoundary.tsx  # Graceful UI error boundary
│   │   └── main.tsx           # React 19 root mount
│   └── styles/                # Tailwind CSS v4 and OKLCH CSS variables (index.css)
├── tests/                     # Unit test suites (Vitest)
│   ├── platform.test.ts
│   ├── storage.test.ts
│   └── validation.test.ts
├── dist/                      # Production extension build (loadable into Chrome)
│   ├── assets/                # Minified and bundled JS/CSS
│   ├── icons/                 # Extension icons
│   ├── index.html             # New Tab entrypoint
│   └── manifest.json          # Manifest V3
├── eslint.config.js           # ESLint flat configuration
├── index.html                 # Root development HTML template
├── package.json               # Dependencies and scripts
├── postcss.config.mjs         # Isolated PostCSS boundary
├── tsconfig.json              # Strict TypeScript configuration
└── vite.config.ts             # Vite 6 configuration with Tailwind v4 and relative paths
```

---

## 5. Development Commands
- `npm run dev` — Launch Vite local development server with HMR
- `npm run build` — Typecheck and build production extension bundle to `dist/`
- `npm run typecheck` — Run TypeScript compiler check (`tsc --noEmit`)
- `npm run lint` — Run ESLint check
- `npm test` — Run Vitest unit test suite
