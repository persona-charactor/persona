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

## Phase 5: Daily Mission & Retro RPG Progression Engine (Completed)
- [x] **Daily Quest Board Component:** Create, toggle complete, edit, and delete directives.
- [x] **XP Engine:** Automatic XP calculation upon mission completion (+50 to +100 XP per mission).
- [x] **Leveling Curve:** Exponential RPG leveling formula (`Level = floor(sqrt(totalXP / 100)) + 1`).
- [x] **Streak Tracker:** Consecutive day tracking with automated daily resets and streak freeze logic.
- [x] **HUD Telemetry:** Compact top bar showing Level, XP progress bar, and active streak flame.
- [x] **Micro-Interactions:** XP floating toast animation and toggleable retro sound tick.

---

## Phase 6: Personalization, Customization, Settings & Premium Polish (Completed)
- [x] **User Preferences Domain Architecture:** Strongly typed `UserPreferences` and `PreferencesService`.
- [x] **Local Profile Abstraction:** Stable local UUID profile model (`LocalProfile`) with future multi-client tier support.
- [x] **Deterministic Theme Precedence Engine:** System Baseline $\rightarrow$ Persona Theme $\rightarrow$ User Overrides.
- [x] **Curated Presentation Presets:** Cinematic, Pure, Focus, and Retro instant theme configurations.
- [x] **Centralized Motion & Density System:** Motion tokens (`instant`, `fast`, `normal`, `expressive`) with `prefers-reduced-motion` compliance, and comfortable vs compact density scaling.
- [x] **Apple-Grade Settings Drawer:** Full categorized modal (`SettingsDrawer`) with progressive disclosure.
- [x] **Data Portability & Import Validation:** JSON backup export, security-conscious import validator, and safe preference resets.
- [x] **Expanded Test Suite:** 56 passing unit tests across 12 test suites.
- [x] **Production Bundle Verified:** ~327 KB uncompressed (< 350 KB budget), ~92 KB gzip.

---

## Phase 7: Identity, Local Profile, Data Portability & Cloud-Ready Foundation (Completed)
- [x] **User vs Identity vs Profile Separation:** Strict domain hierarchy separating user, identity, profile, preferences, and missions.
- [x] **Anonymous Cryptographic Identity Service:** Secure anonymous UUID generation (`anon_<hex>`) via `IdentityService`.
- [x] **LocalProfile Schema Versioning & Timestamps:** `identityId`, `updatedAt`, `activePersonaId`, and schema versioning.
- [x] **Deterministic Storage Migration Runner:** Idempotent migration (`runStorageMigration`) provisioning missing identities and upgrading legacy state on app mount.
- [x] **Standardized Public Export Contract (`PersonaExportV1`):** Sanitized, versioned JSON backup contract.
- [x] **Interactive Import Preview Modal:** Dry-run payload inspection displaying archetype, level, XP, directives count, and member since timestamp before applying changes.
- [x] **Granular Reset Utilities & Safe Profile Deletion:** Independent directives reset, progression reset, preferences reset, and safe local profile erasure.
- [x] **Comprehensive Test Suite:** 71 passing unit tests across 16 test suites.
- [x] **Production Build Verified:** ~343 KB uncompressed (< 350 KB budget), ~95 KB gzip.

---

## Phase 8: Backend, Authentication, Cloud Profile & Synchronization Foundation (Completed)
- [x] **Application-Owned Authentication Engine:** Node.js native `scryptSync` password hashing and JWT HMAC-SHA256 session token management.
- [x] **Relational SQLite Database & Migrations:** Native `node:sqlite` connection with WAL mode, foreign keys, and version-controlled migration runner (`schema_migrations`).
- [x] **Atomic Anonymous-to-Account Linking:** Frictionless migration uploading existing local directives, XP, and active archetype to cloud account in an atomic transaction.
- [x] **RESTful API Delivery Layer:** Strongly typed router with CORS, sliding-window rate limiting, and endpoints for `/health`, `/auth`, `/profile`, `/progression`, `/sync`.
- [x] **Local-First Bidirectional Sync Engine:** Offline sync queue (`SyncQueue`), background synchronization (`SyncEngine`), and monotonic progression conflict resolution.
- [x] **Settings UI Cloud & Sync Drawer Tab:** Seamless account registration, login, live sync telemetry dot, manual sync button, and explicit deletion modal.
- [x] **Server-Side Progression Integrity:** Mathematical formula validation ($\text{Level} = \lfloor \sqrt{\text{Total XP} / 100} \rfloor + 1$) preventing forged XP gains.
- [x] **Comprehensive Test Coverage:** 99 passing unit tests across 21 test suites.

---

## Phase 10: Persona AI Intelligence & Personal AI Companion (Completed)
- [x] **Layered AI Architecture ABOVE Application Domain:** AI model acts as an intelligent reasoning interface, never directly accessing SQLite or generating raw SQL.
- [x] **Multi-Provider Abstraction:** `AIProvider` supporting deterministic `MockAIProvider` (zero-latency, testable offline) and `GeminiAIProvider` (Gemini 2.0 / 1.5 Flash function calling).
- [x] **Strict Tool Registry (20 Tools):** Read vs write separation, parameter schema validation, verified `accountId` scoping, and loop breaker (max 5 iterations).
- [x] **Structured Goal & Habit Domain:** Goals with milestones (`GoalService`), recurring habits with streak tracking (`HabitService`), and Version 2 SQLite schema migrations (`002_goals_habits_ai_memory.sql`).
- [x] **User AI Memory Subsystem:** Inspectable, editable, clearable memory panel in Settings. Deleting memories never purges goals or habits. Sensitive input sanitization.
- [x] **Prompt Injection Hardening:** Sandboxing untrusted user text in `<user_data>` delimiters with anti-tamper system prompts.
- [x] **Interactive Plan Confirmation:** `ProposedPlan` artifact generation rendered via `AIPlanPreviewCard` with user approval requirement.
- [x] **Voice Interaction Pipeline:** Web Speech API integration (`SpeechService`) with speech-to-text, persona acoustic pitch/rate modulation, and deterministic voice command shortcuts.
- [x] **Frontend AI Companion Interface:** `AIAssistantDrawer` (Omnipresent `Cmd+K` / `Ctrl+J`), `AIChatMessageList`, `AIVoiceButton`, and `AIMemorySettingsPanel`.
- [x] **Comprehensive Test Coverage:** 141 passing unit & integration tests across 25 test suites (100% pass rate).

---

## Phase 9: Packaging, Benchmarking & Chrome Store Readiness (Upcoming)
- [ ] Cold start latency benchmarking (< 80ms FCP, 0 CLS).
- [ ] Extension icon bundle (16px, 48px, 128px) and Chrome Web Store marketing assets.
- [ ] Production build verification, automated zip packaging, and release checksums.

---


---

## Phase 11: Adaptive Intelligence & Personal Growth Engine (Completed)
- [x] **Closed-Loop Adaptive Feedback Cycle:** `OBSERVE → UNDERSTAND → GENERATE INSIGHT → RECOMMEND → USER DECIDES → ADAPT → LEARN FROM RESULT`.
- [x] **Activity Telemetry Engine:** Idempotent event capture (`ActivityService`), batch recording, safe replay, and full user purge control.
- [x] **Deterministic Analytics Subsystem:** Pure arithmetic metrics (completion rate, weekday vs weekend adherence, streak averages, overcommitment risk).
- [x] **Explainable Insight Architecture:** Tripartite taxonomy strictly distinguishing **FACT**, **INFERENCE**, and **SUGGESTION** with basis evidence.
- [x] **Actionable Recommendation Lifecycle:** Status machine (`PENDING`, `ACCEPTED`, `REJECTED`, `DISMISSED`) with verified user mutation execution.
- [x] **Strict Precedence Hierarchy:** `EXPLICIT USER PREFERENCE > USER-APPROVED ADAPTATION > OBSERVED PATTERN > DEFAULT`.
- [x] **Adaptive Planning Engine:** Single Next Move determination from active goals, Daily Top Priority locking, and factual weekly reviews.
- [x] **AI Tool Registry Expansion:** 11 new tools (total 31 tools) enabling the AI companion to read signals, review patterns, and accept recommendations.
- [x] **Adaptive UI & Settings Integration:** `AdaptiveSettingsPanel` with granular toggles, frequency controls, and activity purge, plus `AdaptiveGrowthView` in Mission Panel.
- [x] **Comprehensive Test Verification:** 155 unit & integration tests passing across 26 test suites (100% pass rate).

## Phase 12: Focus Mode Foundation (Completed)
- [x] **Timestamp-Based Resilient Timer Engine:** Immutable target completion math (`remainingMs = endAt - Date.now()`) resilient to browser throttling, background tabs, and reloads.
- [x] **Zero-Thrash Storage Architecture:** State transitions only (`startSession`, `pauseSession`, `resumeSession`, `endSession`, `resetSession`, `complete`) persisted to `IStorageService` (`chrome.storage.local` / `localStorage`). Zero storage writes on 1s tick.
- [x] **Discrete Session State Machine:** Full support for `IDLE`, `RUNNING`, `PAUSED`, `COMPLETED`, `ENDED` lifecycles.
- [x] **Apple-Like Glassmorphic Modal UI:** Zero-scroll viewport layout, duration presets (25m, 45m, 60m, custom), optional prime objective input, and large digital countdown telemetry.
- [x] **Dynamic Character Identity & Motivation:** Persona tagline, focus/discipline principles, and quotes surfaced contextually across all session states.
- [x] **Header Navigation & Shortcuts:** Header `[ 🎯 Focus ]` button with live time remaining badge, global `F` keyboard shortcut, and footer shortcut hint.
- [x] **Comprehensive Test Verification:** 166 unit & integration tests passing across 27 test suites (100% pass rate).

## Phase 13: Focus Mode Website Distraction Blocking (Completed)
- [x] **Browser/Network-Level DNR Dynamic Interception Engine:** Background service worker using Chrome MV3 `declarativeNetRequest.updateDynamicRules` with `webNavigation.onBeforeNavigate` telemetry fallback. Zero network leak, pre-rendering and PWA service-worker resilient.
- [x] **Strict Active-State Gating:** Blocking triggers strictly when a Focus Session is running or paused. All sites accessible normally when idle, ended, or completed.
- [x] **Safe Domain Normalization & Matching:** Robust normalization handling URLs, paths, query strings, and `www.` prefixes. Exact and subdomain matching with 0% false positive rate on unrelated domains.
- [x] **Cinematic Character-Driven Blocking Page:** Minimal, focused, Apple-grade interface themed to the active character with live synchronized countdown, active goal display, Go Back navigation, and deliberate End Focus confirmation.
- [x] **Distraction Management UI:** Configurable blocked websites list with validation, duplicate prevention, quick-add chips, and master on/off switch integrated in Settings Drawer and Focus Modal.
- [x] **Comprehensive Test Verification:** 188 unit & integration tests passing across 28 test suites (100% pass rate).

## Phase 14: Sticky Notes Fix & Premium Clock Redesign (Completed)
- [x] **Deterministic Left-Side Sticky Note Position:** Primary persona directive sticky note defaults cleanly to the LEFT SIDE of the dashboard (`xPercent: 4`, `yPercent: 42`), comfortably below Search and Quick Links without covering the hero artwork.
- [x] **Rock-Solid Position Persistence:** User-chosen dragged position is persisted completely to `chrome.storage.local`. New tabs, reloads, and browser restarts restore the exact position.
- [x] **Pointer-Capture Drag & Relative Offset:** Accurate cursor offset calculation preserves the relative grab point, eliminates starting jumps, prevents text selection, and maintains stable rotation.
- [x] **Safe Drag Boundaries & Resize Clamping:** Window resize and drag listeners clamp coordinates to safe margins (`SAFE_MARGIN = 12`) so notes never disappear outside the viewport.
- [x] **Apple-Inspired Minimal Clock Redesign:** Large tabular-figure typography (`tabular-nums`), secondary AM/PM with persona accent color, tertiary clean date, subtle dark glassmorphic surface (`backdrop-blur-2xl`), and dynamic contrast text shadow for 100% legibility across all character backdrops.
- [x] **Clutter Removal & Real-Time Wake Sync:** Removed "Weather unavailable" placeholder. Added `visibilitychange` and `window.focus` synchronization to prevent timer drift after background suspension.
- [x] **Comprehensive Test Verification:** 198 unit & integration tests passing across 29 test suites (100% pass rate).

## Post-MVP Horizons (Phase 15+)
- **Custom Persona Studio:** User interface to create custom personas, upload wallpapers, and write custom mission sets.
- **Multi-Client Desktop & Mobile:** Standalone Electron/Tauri desktop app and mobile companion clients using the Phase 8 REST API.
- **Community Marketplace:** Sharing and importing user-created persona packs.

