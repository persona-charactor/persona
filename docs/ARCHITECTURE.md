# Technical Architecture & Engineering Specification — Persona New Tab

---

## 1. High-Level Architecture Overview

Persona New Tab is packaged as a **Google Chrome Extension (Manifest V3)** that overrides the browser new tab page (`chrome_url_overrides.newtab`).

```
+─────────────────────────────────────────────────────────────────────────+
|                       Chrome Browser (Tab Open)                         |
+─────────────────────────────────────────────────────────────────────────+
                                    │
                                    ▼
+─────────────────────────────────────────────────────────────────────────+
|                        newtab.html / index.html                         |
|                    Static HTML Shell (Zero Remote Scripts)              |
+─────────────────────────────────────────────────────────────────────────+
                                    │
                                    ▼
+─────────────────────────────────────────────────────────────────────────+
|                        React 19 Application Root                        |
|                                                                         |
|   ┌─────────────────────────────────────────────────────────────────┐   |
|   │                       Persona Context                           │   |
|   │     Active Persona State, Registry Lookup, Storage Sync         │   |
|   └─────────────────────────────────────────────────────────────────┘   |
|                                    │                                    |
|   ┌────────────────────────────────┴────────────────────────────────┐   |
|   │                         Theme Engine                            │   |
|   │   (Dynamic OKLCH CSS Custom Properties on documentElement)      │   |
|   └─────────────────────────────────────────────────────────────────┘   |
|                                    │                                    |
|   ┌────────────────────────────────┴────────────────────────────────┐   |
|   │                       Feature UI Modules                        │   |
|   │  ┌───────────────┐  ┌──────────────┐  ┌──────────────────────┐  │   |
|   │  │ Clock & Time  │  │ Command Hub  │  │ Search Bar (Omnibox) │  │   |
|   │  └───────────────┘  └──────────────┘  └──────────────────────┘  │   |
|   │  ┌───────────────┐  ┌──────────────┐  ┌──────────────────────┐  │   |
|   │  │ Quick Links   │  │ Principle HUD│  │ Settings & Switcher  │  │   |
|   │  └───────────────┘  └──────────────┘  └──────────────────────┘  │   |
|   └─────────────────────────────────────────────────────────────────┘   |
|                                    │                                    |
|   ┌────────────────────────────────┴────────────────────────────────┐   |
|   │                      Core Domain Engines                        │   |
|   │  • Persona Registry Engine     • Mission & Quest Service (Ph 5) │   |
|   │  • XP & Progression Engine(Ph5)• Streak Engine (Ph 5)           │   |
|   └─────────────────────────────────────────────────────────────────┘   |
|                                    │                                    |
|   ┌────────────────────────────────┴────────────────────────────────┐   |
|   │                  Storage Abstraction Layer                      │   |
|   │    IStorageService -> chrome.storage.local / localStorage       │   |
|   └─────────────────────────────────────────────────────────────────┘   |
+─────────────────────────────────────────────────────────────────────────+
```

---

## 2. Technology Stack Evaluation

| Layer | Selection | Status | Justification & Architecture Impact |
| :--- | :--- | :--- | :--- |
| **Platform** | Chrome Extension MV3 | Implemented | Standard Chromium environment. Native OS/browser shortcut integration (`Ctrl+T` / `Cmd+T`). |
| **Bundler** | Vite 6 | Implemented | Sub-second HMR during development, optimized static tree-shaken output. Relative paths for MV3 CSP. |
| **UI Framework** | React 19 + TypeScript (strict) | Implemented | Maximum component reusability, compile-time type safety, concurrent rendering. |
| **Styling** | Tailwind CSS v4 | Implemented | CSS-first compiler via `@tailwindcss/vite`; zero runtime style calculation; native OKLCH variable support. |
| **Icons** | Lucide React | Implemented | Lightweight SVG icons matching Apple's SF Symbols aesthetic. |
| **State Management**| React Context + Custom Hooks | Implemented | Localized domain contexts (`PersonaContext`). Synchronized reactively with `chrome.storage.local`. |
| **Testing** | Vitest 3 | Implemented | In-process unit testing integrated directly with Vite configuration (33 tests passing). |

---

## 3. Strict MVP Scope Definition

| Priority | Feature | Status | Rationale |
| :--- | :--- | :--- | :--- |
| **MUST HAVE** | Chrome New Tab Override | Implemented | Core operational delivery mechanism. |
| **MUST HAVE** | Foundation & Toolchain Pipeline | Implemented | Clean build, strict TS, zero errors. |
| **MUST HAVE** | Dual-Mode Storage Service | Implemented | `chrome.storage.local` with browser `localStorage` fallback. |
| **MUST HAVE** | Reusable Persona Registry | Implemented | Centralized registry for built-in, custom, and licensed personas. |
| **MUST HAVE** | Dynamic OKLCH Theme Engine | Implemented | Injects tokens into document root without unmounting or reload. |
| **MUST HAVE** | 4 Built-in Original Archetypes | Implemented | The Vigilante, The Stoic, The Strategist, The Ronin. |
| **MUST HAVE** | Persona Switcher Modal | Implemented | Apple-inspired modal with trait meters and preview swatches. |
| **MUST HAVE** | Digital Clock & Time Greeting | Implemented | Isolated 1s clock updates, 12h/24h toggle, persona greetings. |
| **MUST HAVE** | Omnibox Search Bar (`/` hotkey) | Implemented | Multi-engine search + direct URL detection + keyboard focus. |
| **MUST HAVE** | Quick Links Dock | Implemented | Minimalist shortcut launcher with favicon resolution and CRUD. |
| **MUST HAVE** | Persona Principles & Quotes | Implemented | Dynamic wisdom card with cycling and category badge. |
| **MUST HAVE** | Settings Drawer (Customization) | Implemented | Comprehensive Apple-grade settings panel with 6 categories. |
| **MUST HAVE** | Daily Quest Board (CRUD & Complete)| Phase 5 | Core action loop for identity-based productivity. |
| **MUST HAVE** | Basic Progression Engine (XP & Level) | Phase 5 | Immediate behavioral reinforcement and motivation. |
| **SHOULD HAVE**| Audio feedback (toggleable retro tick)| Implemented | Zero-dependency synthesized audio cues via Web Audio API. |
| **SHOULD HAVE**| JSON Data Export / Import | Implemented | Security-conscious backup export and import validation. |
| **SHOULD HAVE**| Streak Flame Counter | Phase 5 | Consistency reinforcement across daily logins. |
| **LATER (V2.0)**| Custom Persona Studio | Post-MVP | Allows users to craft custom personas with personal art. |
| **LATER (V2.0)**| Categorized Mission Filters | Post-MVP | Filtering by `[FOCUS]`, `[DISCIPLINE]`, `[CRAFT]`, `[PHYSICAL]`. |
| **LATER (V2.0)**| Ambient Audio Soundscapes | Post-MVP | Rainfall, lo-fi beats, crackling fire audio engine. |
| **FUTURE** | Local / Private AI Persona Coach | Post-MVP | Conversational reflection and AI goal decomposition. |
| **FUTURE** | Encrypted Cloud Sync | Post-MVP | Cross-device progression sync. |
| **FUTURE** | Persona Community Marketplace | Post-MVP | Community archetype sharing. |

---

## 4. Dashboard Subsystem Architecture

### 4.1 Clock Re-render Isolation ([ADR-014](./DECISIONS.md#adr-014-isolated-clock-tick-lifecycle))
To prevent main dashboard re-renders every 1,000 milliseconds:
- Clock interval is encapsulated inside the `useClock` hook used exclusively by `<Clock />` and `<Greeting />`.
- Search bar, Quick Links, and Persona cards are completely isolated from timer re-renders.

### 4.2 Command Search Architecture
- `SearchBar.tsx` evaluates input against `isDirectUrl(query)`.
- If a URL pattern or protocol is detected, the browser navigates directly to the target URL.
- Otherwise, queries are URL-encoded and dispatched via the user's selected search engine (`google`, `duckduckgo`, `brave`, `bing`, `ecosia`).
- Accessible keyboard shortcut `/` focuses and selects text automatically.

### 4.3 Quick Links Persistence & Favicon Architecture
- Shortcuts stored in `chrome.storage.local` under `quickLinks: QuickLinkItem[]`.
- Favicon URLs are resolved dynamically via Google's favicon service (`https://www.google.com/s2/favicons?domain=...&sz=64`) with graceful fallback to a generic Lucide `Globe` icon.

### 4.4 Personalization & Theme Precedence Architecture ([ADR-016](./DECISIONS.md#adr-016-local-profile-abstraction-theme-precedence-engine--safe-data-import))
- `UserPreferences` maintains clean category boundaries (`appearance`, `dashboard`, `search`, `clock`, `quickLinks`, `missions`, `progression`, `accessibility`).
- `PreferencesService` encapsulates mutations and provides single-section or all-preference resets without destroying user-earned XP or directives.
- Theme Precedence Pipeline:
  $$\text{System Baseline} \longrightarrow \text{Persona Theme} \longrightarrow \text{User Preferences} \longrightarrow \text{Temporary State}$$
- Dynamic tokens include density spacing (`--space-stack`), surface opacity (`--surface-alpha`), atmosphere glow scaling, and vignette opacity.

### 4.5 Data Portability & Untrusted Import Safety
- `DataManager` generates standardized `PersonaExportV1` JSON backup packages with schema versioning.
- `importValidator.ts` evaluates imported JSON as untrusted input:
  - Whitelists only safe HTTP/HTTPS URL protocols (rejects `javascript:`, `data:`, `file:`).
  - Bounds progression metrics ($0 \le \text{XP} \le 10,000,000$, $\text{Level} \ge 1$).
  - Deduplicates IDs and guarantees zero runtime crashes on corrupt or invalid payloads.

### 4.6 Identity, Profile & Migration Subsystem ([ADR-017](./DECISIONS.md#adr-017-identity-abstraction-public-export-contract--safe-local-migration))
- Clear domain hierarchy separating user, identity, profile, preferences, and missions:
  $$\text{User} \longrightarrow \text{Identity} \longrightarrow \text{Profile} \longrightarrow \text{Preferences / Missions / Progression}$$
- `IdentityService` manages an anonymous cryptographic principal (`anon_<crypto>`) stored in `chrome.storage.local`.
- `ProfileService` manages the user's callsign moniker and links to `UserIdentity.id`.
- `runStorageMigration` runs idempotently on app launch to backfill missing identities and link legacy profiles without data loss.
- `generateImportPreview` enables a two-phase dry-run import verification flow in `DataManagementPanel`.
- Full profile deletion securely cleans storage while re-seeding a default identity so the UI never crashes.

---

## 5. Performance & Quality Budgets (Measured)

- **First Contentful Paint (FCP):** $< 80\text{ ms}$ (inline CSS prevents white flash).
- **Cumulative Layout Shift (CLS):** $0.00$.
- **Measured Bundle Size (Phase 8 Production Build):**
  - `dist/assets/newtab-Db4uXQVY.js`: $326.42\text{ KB}$ (gzip: $93.21\text{ KB}$).
  - `dist/assets/newtab-fJIGupbQ.css`: $42.83\text{ KB}$ (gzip: $7.78\text{ KB}$).
  - Total: $\sim 369.25\text{ KB}$ uncompressed ($100.99\text{ KB}$ gzip), well within our performance budget.
- **Zero External Network Requests on Mount:** All initial scripts, styles, and assets are local. Favicons and cloud sync run asynchronously in the background without blocking main thread paint.
- **Automated Test Coverage:** 99 unit tests passing across 21 test suites (100% pass rate).

---

## 6. Backend, Authentication & Cloud Synchronization Architecture (Phase 8)

Persona v0.8.0 transforms from an isolated local-first Chrome extension into an extensible, multi-client cloud-connected platform.

```
+─────────────────────────────────────────────────────────────────────────────+
|                          Chrome Extension Client                            |
|                                                                             |
|  ┌──────────────────┐    ┌─────────────────┐    ┌────────────────────────┐  |
|  |  React Frontend  |◄──►|   SyncEngine    |◄──►|  chrome.storage.local  |  |
|  |   (AuthContext)  |    | (Offline Queue) |    |  (Local-First Cache)   |  |
|  └──────────────────┘    └─────────────────┘    └────────────────────────┘  |
+───────────────────────────────────┬─────────────────────────────────────────+
                                    │ HTTPS / REST (Bearer JWT)
                                    ▼
+─────────────────────────────────────────────────────────────────────────────+
|                         Persona Cloud Backend API                           |
|                                                                             |
|  ┌──────────────────┐    ┌─────────────────┐    ┌────────────────────────┐  |
|  |  CORS & Limits   |───►| Auth Middleware |───►| Application Services   |  |
|  | (Chrome Ext CSP) |    |  (HMAC-SHA256)  |    | (Auth, Sync, Progress) |  |
|  └──────────────────┘    └─────────────────┘    └────────────────────────┘  |
|                                                              │              |
|                                                              ▼              |
|  ┌───────────────────────────────────────────────────────────────────────┐  |
|  |                      Database Abstraction Layer                       |  |
|  |        Node 22 native `node:sqlite` DatabaseSync (WAL Mode, FKs)      |  |
|  └───────────────────────────────────────────────────────────────────────┘  |
+─────────────────────────────────────────────────────────────────────────────+
```

### 6.1 Multi-Client Platform Topology
- **Chrome Extension Client:** The primary client; operates completely offline-first. Mounts in $< 80\text{ ms}$ without contacting remote servers.
- **Node.js HTTP Server (`backend/src/api/server.ts`):** Lightweight, zero-external-dependency REST API powered by Node's native HTTP module and typed router.
- **Database Engine (`backend/src/database/`):** Node 22 native `node:sqlite` (`DatabaseSync`) executing with Write-Ahead Logging (`journal_mode = WAL`), synchronous normal, foreign key enforcement, and atomic transaction wrappers.

### 6.2 Relational Cloud Schema & Migrations ([ADR-018](./DECISIONS.md#adr-018-node-22-native-sqlite-with-typed-repository-pattern))
Managed via versioned SQL migrations in `backend/src/database/migrations/`:
1. `accounts`: Unique UUID primary key, indexed unique email, salted password hash, timestamps.
2. `cloud_profiles`: 1-to-1 with accounts; handles user-defined moniker, callsign, and active persona.
3. `user_preferences`: Stored as typed JSON payloads with updated timestamps.
4. `cloud_missions`: Primary key `(id, account_id)`; tracks title, description, XP reward, category, completed state, and deletion flags.
5. `cloud_progression`: Stores verified lifetime progression: `total_xp`, derived `level`, `current_streak`, `longest_streak`, and timestamps.
6. `sync_log`: Auditable log of inbound sync operations (`client_op_id`, entity, action, client timestamp, payload) guaranteeing idempotency.

### 6.3 Authentication & Anonymous Migration Pipeline ([ADR-019](./DECISIONS.md#adr-019-native-crypto-scrypt-passwords-and-hmac-sha256-jwt-tokens))
- **Password Hashing:** `crypto.scryptSync` with 16-byte cryptographically secure random salt, $N=16384$, $r=8$, $p=1$, 64-byte key length, and constant-time verification (`crypto.timingSafeEqual`).
- **Session Tokens:** Self-contained HMAC-SHA256 JWT-compatible tokens with 7-day expiration, rejecting altered payloads or stale sessions.
- **Atomic Anonymous Profile Migration ([ADR-020](./DECISIONS.md#adr-020-zero-data-loss-anonymous-to-authenticated-profile-migration)):** Upon account registration, the client submits existing local profile data (`persona`, `moniker`, `missions`, `progression`, `preferences`). The backend executes an atomic transaction migrating local state into cloud tables, ensuring users never lose progress earned before creating an account.

### 6.4 Synchronization Engine & Conflict Resolution ([ADR-021](./DECISIONS.md#adr-021-bidirectional-offline-first-sync-queue-and-monotonic-progression))
- **SyncQueue:** Local operations performed while offline are queued in `chrome.storage.local` with monotonic client timestamps and UUID operation IDs.
- **SyncEngine:** Automatically detects online connectivity (`window.addEventListener('online')`), flushing batches to `/api/v1/sync/push`.
- **Conflict Resolution Matrix:**
  - **Progression:** Server-side integrity check enforces monotonicity. Progress cannot decrease. The server calculates and enforces level formula: $\text{Level} = \lfloor \sqrt{\text{Total XP} / 100} \rfloor + 1$.
  - **Missions:** Field-level merge where `completed: true` takes precedence; tombstones (`deleted: true`) propagate across clients.
  - **Preferences & Profile:** Last-Write-Wins (LWW) based on verified UTC timestamps.
- **Offline Resiliency:** Network dropouts, 5xx server failures, and timeouts trigger exponential backoff without blocking the UI or dropping queued actions.

---

## 7. Persona AI Intelligence & Personal AI Companion Architecture (Phase 10)

```
+─────────────────────────────────────────────────────────────────────────────+
|                          Frontend AI Companion Layer                        |
|                                                                             |
|  ┌─────────────────────┐    ┌────────────────────┐   ┌───────────────────┐  |
|  | AIAssistantDrawer   |    | AIChatMessageList  |   | AIPlanPreviewCard |  |
|  | (Cmd+K / Omnipresent│───►| (Grounded Dialog)  |──►| (Plan Approval)   |  |
|  └─────────────────────┘    └────────────────────┘   └───────────────────┘  |
|            │                          │                        │            |
|            ▼                          ▼                        ▼            |
|  ┌───────────────────────────────────────────────────────────────────────┐  |
|  |            ClientAIService (Online Cloud API + Offline Local Engine)  |  |
|  |            SpeechService (Web Speech API STT + Persona Pitch/Rate TTS)|  |
|  └───────────────────────────────────────────────────────────────────────┘  |
+─────────────────────────────────────────────────────────────────────────────+
                                       │ HTTPS / POST /api/v1/ai/chat
                                       ▼
+─────────────────────────────────────────────────────────────────────────────+
|                         Backend AI Intelligence Subsystem                   |
|                                                                             |
|  ┌───────────────────────────────────────────────────────────────────────┐  |
|  |                             AIOrchestrator                            |  |
|  |               Multi-Turn Loop Controller (Max 5 iterations)           |  |
|  └───────────────────────────────────┬───────────────────────────────────┘  |
|                                      │                                      |
|      ┌───────────────────────────────┴───────────────────────────────┐      |
|      ▼                                                               ▼      |
|  ┌─────────────────────────┐                            ┌────────────────┐  |
|  |    AIContextBuilder     |                            |  ToolRegistry  |  |
|  |  • Persona Tone Guides  |                            | • 20 Tools     |  |
|  |  • Real Today Data      |                            | • Argument Val |  |
|  |  • Anti-Hallucination   |                            | • Account Auth |  |
|  |  • <user_data> Sandboxing                            | • Read vs Write|  |
|  └───────────┬─────────────┘                            └───────┬────────┘  |
|              │                                                  │           |
|              ▼                                                  ▼           |
|  ┌─────────────────────────┐                            ┌────────────────┐  |
|  |       AIProvider        |                            |  App Services  |  |
|  | • MockAIProvider (Det)  |                            | • GoalService  |  |
|  | • GeminiAIProvider (API)|                            | • HabitService |  |
|  └─────────────────────────┘                            | • Profile/Prog |  |
|                                                         | • AIMemoryServ |  |
|                                                         └───────┬────────┘  |
|                                                                 │           |
|                                                                 ▼           |
|                                                         ┌────────────────┐  |
|                                                         | SQLite (WAL)   |  |
|                                                         └────────────────┘  |
+─────────────────────────────────────────────────────────────────────────────+
```

### 7.1 Intelligence Layer Principles
1. **Intelligence ABOVE Domain:** The AI model never touches SQLite directly and never executes SQL queries. All interactions pass through verified domain services (`GoalService`, `HabitService`, `CloudProfileService`, etc.).
2. **Zero-Hallucination Grounding:** Real user stats (XP, level, streaks, habits status) are computed from real-time database state and injected into `<user_data>` delimiters.
3. **Strict Account Scoping:** Tool execution contexts derive the verified `accountId` from cryptographic JWT claims; user-supplied or LLM-generated account IDs are systematically stripped.
4. **Interactive Plan Confirmation:** The AI proposes decomposing complex goals into a `ProposedPlan`. The client renders this via `AIPlanPreviewCard` with an explicit **"Approve & Initialize Plan"** action before modifying database entities.
5. **Privacy-Preserving User Memory:** Stored in `ai_memories` table and client local storage. Fully viewable, editable, and clearable in the Settings Drawer. Clearing AI memory never touches core product data (goals, habits, progression).

