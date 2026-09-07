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

## 3. Current Project State (Phase 12: Adaptive Intelligence & Personal Growth Engine Complete)
- **Phase 0 to 10:** Completed.
- **Phase 12 (Adaptive Intelligence & Personal Growth Engine):** Completed.
  - Closed-loop adaptive architecture: `OBSERVE → UNDERSTAND → GENERATE INSIGHT → RECOMMEND → USER DECIDES → ADAPT → LEARN FROM RESULT`.
  - Immutable, idempotent activity telemetry logging (`ActivityService`) with deduplication index on `(account_id, event_type, entity_id, timestamp)`.
  - Pure deterministic analytics (`AnalyticsService`) evaluating mission completion rates, habit adherence, weekday vs weekend drop-offs, and overcommitment risk.
  - Heuristic signal detection (`SignalDetectionService`) for `MISSION_COMPLETION_STRONG`, `WEEKEND_SLUMP`, `MISSION_OVERLOAD`, `GOAL_MOMENTUM_HIGH`.
  - Explainable Insights (`InsightService`) strictly partitioned into **FACT**, **INFERENCE**, and **SUGGESTION** with verifiable evidence.
  - Actionable recommendations lifecycle (`RecommendationService`) with explicit user acceptance/rejection (no silent mutations).
  - User preference hierarchy (`PersonalizationService`): `EXPLICIT USER PREFERENCE > USER-APPROVED ADAPTATION > OBSERVED PATTERN > DEFAULT`.
  - Adaptive Planning (`AdaptivePlanningService`): single Next Move resolution, daily top priority planning, and factual weekly reviews.
  - AI Orchestrator integration: 11 new domain tools (total 31 tools) and prompt injection-protected context injection (`<user_data context="adaptive_insights">`).
  - Frontend interfaces: `AdaptiveSettingsPanel` in Settings Drawer, and `AdaptiveGrowthView` with Today Focus, Explainable Insights, and Rhythm tabs in the floating Mission Panel.
  - Total test suite: 155 automated unit & integration tests passing across 26 test suites (100% pass rate).
- **Phase 0 (Initialization):** Completed.
- **Phase 1 (Specification):** Completed.
- **Phase 2 (Extension Foundation & Toolchain Scaffolding):** Completed.
- **Phase 3 (Persona Registry & Dynamic Theme Engine):** Completed.
- **Phase 4 (Core Dashboard & Premium New Tab Experience):** Completed.
- **Phase 5 (Mission, XP, Streak & Retro RPG Progression Engine):** Completed.
- **Phase 6 (Personalization, Customization, Settings & Premium Polish):** Completed.
- **Phase 7 (Identity, Local Profile, Data Portability & Cloud-Ready Foundation):** Completed.
- **Phase 8 (Backend, Authentication, Cloud Profile & Synchronization Foundation):** Completed.
- **Phase 10 (Persona AI Intelligence & Personal AI Companion):** Completed.
  - Multi-layered AI intelligence architecture positioned strictly above domain and application services.
  - Provider abstraction with `MockAIProvider` (deterministic, testable offline) and `GeminiAIProvider` (Gemini 2.0 / 1.5 Flash function calling).
  - Centralized `ToolRegistry` with 20 strongly typed domain tools, account-scoping sanitization, and 5-iteration loop breaker.
  - Goal decomposition with milestones (`GoalService`) and recurring habits with streak tracking (`HabitService`).
  - SQLite Schema Migration `002_goals_habits_ai_memory.sql` adding `goals`, `milestones`, `habits`, `habit_logs`, `ai_memories`.
  - User AI Memory subsystem with full UI inspection/editing in Settings and total isolation from product entities.
  - Prompt injection defense using `<user_data>` delimiters and anti-tamper system prompts.
  - Interactive `ProposedPlan` synthesis with `AIPlanPreviewCard` confirmation before applying changes.
  - Web Speech API speech-to-text, persona-tailored pitch/rate acoustics, and deterministic voice command parsing.
  - Frontend AI Companion UI: `AIAssistantDrawer` (Omnipresent `Cmd+K` / `Ctrl+J`), `AIChatMessageList`, `AIVoiceButton`, and `AIMemorySettingsPanel`.
  - 141 automated unit & integration tests passing across 25 test suites (100% pass rate).
  - Production build: 361.63 KB uncompressed (101.96 KB gzip) (< 380 KB budget), compiling in ~14s.
- **Implementation Status:** Personal AI companion fully operational both in offline local mode and connected cloud API mode with zero-hallucination factual grounding.

---

## 4. Current Repository File Structure
```
persona/
├── .git/
├── .gitignore
├── .env.example               # Backend environment configuration template
├── AGENTS.md                  # Master multi-agent protocol and rules
├── CLAUDE.md                  # Claude-specific CLI references
├── GEMINI.md                  # Gemini / Antigravity CLI references
├── backend/                   # Node.js 22 Backend API & Database
│   ├── src/
│   │   ├── api/               # HTTP router, middleware (cors, rateLimit, auth), and routes
│   │   ├── application/       # AuthService, CloudProfileService, ProgressionService, SyncService
│   │   ├── auth/              # PasswordService (scrypt), TokenService (JWT), authMiddleware
│   │   ├── config/            # constants.ts, env.ts
│   │   ├── database/          # connection.ts, schema.ts, migrations/ (runner + SQL)
│   │   ├── domain/            # Entities: account, cloudProfile, missions, progression, sync, errors
│   │   ├── infrastructure/    # SQL Repositories and structured JSON Logger
│   │   └── index.ts           # Standalone backend entrypoint
├── docs/                      # Persistent project memory
│   ├── API.md                 # REST API v1 endpoint specifications
│   ├── ARCHITECTURE.md        # Technical architecture, MV3, data schemas
│   ├── AUTHENTICATION.md      # Auth provider evaluation, session lifecycle, migration
│   ├── CHANGELOG.md           # Chronological log of changes
│   ├── DATA_MODEL.md          # Identity, profile, schema versioning, export contract, relational DB
│   ├── DECISIONS.md           # Architecture Decision Records (ADRs 001-021)
│   ├── DEPLOYMENT.md          # Production topology, env vars, database backup strategy
│   ├── DESIGN_SYSTEM.md       # Apple-like UI + Retro RPG design tokens
│   ├── PRODUCT_VISION.md      # Philosophy, psychology, target users, features
│   ├── PROJECT_CONTEXT.md     # Current state, environment, onboarding
│   ├── ROADMAP.md             # Phased execution plan & milestones
│   └── SYNC.md                # Local-first sync engine, queue, and conflict resolution
├── public/                    # Extension static assets
│   ├── icons/                 # Extension PNG icons (16px, 48px, 128px)
│   └── manifest.json          # Chrome Extension Manifest V3
├── src/
│   ├── core/                  # Foundational cross-cutting infrastructure
│   │   ├── api/               # Frontend ApiClient (apiClient.ts)
│   │   ├── auth/              # ClientAuthService & AuthContext (authService.ts, AuthContext.tsx)
│   │   ├── constants/         # Storage keys, default schema state (defaults.ts)
│   │   ├── identity/          # Anonymous cryptographic identity service (identityService.ts)
│   │   ├── profile/           # Profile, preferences, migration, importValidator, dataManager
│   │   ├── storage/           # Dual-mode IStorageService (storageService.ts)
│   │   ├── sync/              # SyncQueue and SyncEngine (syncQueue.ts, syncEngine.ts)
│   │   ├── theme/             # Centralized motion and density tokens (motion.ts)
│   │   ├── types/             # TypeScript schemas (identity, profile, preferences, storage, mission, progression)
│   │   └── utils/             # Platform detection, safe parsing, validation
│   ├── features/              # Domain-specific feature modules
│   │   ├── dashboard/         # Clock, Greeting, SearchBar, PersonaPrincipleCard, Header
│   │   ├── missions/          # MissionBoard, MissionItem, HudTelemetry, XpToast
│   │   ├── quicklinks/        # QuickLinksDock, AddQuickLinkModal
│   │   ├── persona/           # PersonaCard, PersonaSwitcherModal, PersonaRegistry
│   │   ├── settings/          # SettingsDrawer, DataManagementPanel, AccountSettingsPanel
│   │   └── theme/             # Dynamic OKLCH ThemeEngine, ThemeProvider
│   ├── newtab/                # New Tab application entrypoint
│   │   ├── App.tsx            # Alter ego command center dashboard
│   │   ├── ErrorBoundary.tsx  # Graceful UI error boundary
│   │   └── main.tsx           # React 19 root mount with AuthProvider & PersonaProvider
│   └── styles/                # Tailwind CSS v4 and OKLCH CSS variables (index.css)
├── tests/                     # Unit test suites (Vitest, 21 suites / 99 tests)
│   ├── api.test.ts
│   ├── applicationServices.test.ts
│   ├── auth.test.ts
│   ├── clientSyncAndAuth.test.ts
│   ├── clock.test.ts
│   ├── database.test.ts
│   ├── dataPortability.test.ts
│   ├── identityService.test.ts
│   ├── importValidator.test.ts
│   ├── migration.test.ts
│   ├── motionTokens.test.ts
│   ├── personaRegistry.test.ts
│   ├── platform.test.ts
│   ├── preferencesService.test.ts
│   ├── profileService.test.ts
│   ├── quicklinks.test.ts
│   ├── search.test.ts
│   ├── storage.test.ts
│   ├── themeEngine.test.ts
│   ├── themePrecedence.test.ts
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
- `npm run typecheck` — Run TypeScript compiler check across frontend & backend (`tsc --noEmit`)
- `npm run lint` — Run ESLint check
- `npm test` — Run Vitest unit & integration test suite (99 tests passing across 21 suites)
- `node --experimental-strip-types backend/src/index.ts` — Launch backend API server on port 3001
