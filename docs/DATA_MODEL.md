# Persona Data Model & Portability Architecture

This document defines the data domain model, schema versioning, identity abstraction, and portability contracts for **Persona New Tab**.

---

## 1. Domain Hierarchy & Structural Boundaries

Persona models user state across explicit, decoupled domain layers:

```
USER
  └── IDENTITY (Local Device / Cloud-Ready Principal)
        └── LOCAL PROFILE (Moniker, Tier, Timestamps, Active Persona)
              ├── PREFERENCES (Appearance, Clock, Search, Shortcuts, Progression, Accessibility)
              ├── PERSONA WORLD (Active Archetype, Custom Personas, Environments)
              ├── MISSIONS (Daily Directive State, Quest Boards, Custom Missions)
              ├── PROGRESSION (XP, Levels, Ranks, Streaks, Stat Meters)
              └── HISTORY & AUDIT (Completion Timestamps, Reset Records)
```

### Layer Separation Principles
1. **User vs Identity:** A physical person may access Persona anonymously or (in future phases) via an authenticated account. The `Identity` layer abstracts device-level identifiers from profile attributes.
2. **Identity vs Profile:** `Identity` is immutable or credential-linked; `Profile` holds human-facing personalization (display moniker, tier, timestamps) and references the `IdentityId`.
3. **Profile vs Preferences:** `Profile` holds global identity metadata; `Preferences` governs behavioral and visual UI toggles across dashboard widgets.
4. **Missions & Progression vs Personas:** Missions are contextualized by persona archetypes, but progress (XP, streaks, history) belongs to the user profile.

---

## 2. Core Entities & Type Contracts

### 2.1 UserIdentity
The anchor for local and future multi-device session continuity.

```typescript
export type IdentityType = 'anonymous' | 'authenticated';

export interface UserIdentity {
  /** Cryptographically unique UUID or secure random hex */
  id: string;
  /** 'anonymous' for local-first device identity, 'authenticated' for future cloud accounts */
  type: IdentityType;
  /** ISO 8601 creation timestamp */
  createdAt: string;
  /** ISO 8601 last active timestamp */
  lastActiveAt: string;
  /** Optional linked account identifier for future authentication */
  authProviderId?: string;
  /** Optional masked email for display */
  email?: string;
}
```

### 2.2 LocalProfile
Represents the active user persona profile metadata.

```typescript
export interface LocalProfile {
  /** Unique profile identifier */
  id: string;
  /** References UserIdentity.id */
  identityId: string;
  /** Structural version for safe schema upgrades */
  schemaVersion: number;
  /** User-chosen moniker/callsign */
  displayName: string;
  /** Account tier */
  tier: 'free' | 'supporter' | 'pro';
  /** ISO 8601 creation timestamp */
  createdAt: string;
  /** ISO 8601 last updated timestamp */
  updatedAt: string;
  /** Currently active persona ID */
  activePersonaId?: string;
}
```

### 2.3 ProfileSummary
A lightweight, aggregated projection of user engagement for headers and export previews:

```typescript
export interface ProfileSummary {
  identityId: string;
  displayName: string;
  tier: 'free' | 'supporter' | 'pro';
  activePersonaId: string;
  totalXp: number;
  level: number;
  currentStreak: number;
  activeDirectivesCount: number;
  completedDirectivesCount: number;
  memberSince: string;
}
```

---

## 3. Storage Schema (`AppStorageSchema`)

All local state resides within Chrome's MV3 `chrome.storage.local` under the root key `'persona_state'`.

```typescript
export interface AppStorageSchema {
  version: number;
  identity: UserIdentity;
  profile: LocalProfile;
  preferences: AppPreferences;
  activePersonaId: string;
  customPersonas: CustomPersona[];
  missions: Record<string, DailyMissionState>;
  progression: PersonaProgressionState;
}
```

---

## 4. Schema Versioning & Migration Protocol

### Versioning Rules:
- The top-level storage version is tracked in `AppStorageSchema.version` (currently `1`).
- `LocalProfile.schemaVersion` tracks profile schema evolution.
- Any breaking schema modification requires a deterministic, idempotent migration function in `src/core/profile/migration.ts`.

### Migration Runner (`runStorageMigration`):
1. **Trigger:** Executed unconditionally during extension boot (`App.tsx` mount).
2. **Idempotence:** Returns `false` without write operations if the storage is already up to date.
3. **Backfilling:**
   - Detects missing `identity`, generates a cryptographic anonymous ID (`anon_<hex>`), and writes it to storage.
   - Normalizes existing `profile`, backfilling `identityId`, `updatedAt`, and syncing `activePersonaId`.
   - Never destroys or truncates existing user progression, custom missions, or preference selections.

---

## 5. Public Export Contract (`PersonaExportV1`)

To ensure data portability and allow users full sovereignty over their data, backups are standardized via `PersonaExportV1`.

```typescript
export interface PersonaExportV1 {
  schemaVersion: 1;
  appVersion: string;
  exportedAt: string;
  source: 'persona-tab';
  identity: {
    type: IdentityType;
    createdAt: string;
  };
  profile: LocalProfile;
  activePersonaId: string;
  preferences: AppPreferences;
  missions: Record<string, DailyMissionState>;
  progression: PersonaProgressionState;
  customPersonas?: CustomPersona[];
}
```

### Export Security & Portability Principles:
- Device-specific hardware tokens or internal ephemeral cache keys are never included.
- `identity.id` is sanitized to ensure imported backups can be bound to the recipient device's local identity without collision.
- JSON structure is formatted with 2-space indentation for human readability.

---

## 6. Untrusted Import Verification Protocol

Importing data from external files follows a zero-trust, two-phase verification sequence:

```
External JSON File
       │
       ▼
1. Validation & Schema Check (`validateImportData`)
       │
       ▼
2. Dry-Run Preview Extraction (`generateImportPreview`)
       │
       ▼
3. Interactive Confirmation Modal (Displaying Profile, XP, Persona, Missions)
       │
       ▼
4. Atomic Apply & Storage Merge (`applyImport`)
```

- **Dry-run isolation:** Generating a preview creates zero side-effects and touches no storage.
- **Fail-safe fallback:** Malformed, unsupported, or tampered JSON payloads are rejected before touching persistent state.

---

## 7. Data Lifecycle & Deletion Boundaries

Persona supports granular data resets alongside full local profile erasure:

| Action | Target Scope | Retained State |
| :--- | :--- | :--- |
| **Reset Directives** | `missions` | Profile, XP, Streaks, Levels, Preferences, Identity |
| **Reset Progression** | `progression` (XP, Level, Streaks) | Profile, Directives, Preferences, Identity |
| **Reset Preferences** | `preferences` | Identity, Profile, Directives, Progression |
| **Delete Local Profile** | All stored records | Re-provisions fresh anonymous identity & default profile |

> **Safety Invariant:** `deleteLocalProfile()` never leaves the storage in an undefined or uninitialized state. It resets storage and guarantees immediate fallback provisioning so the new tab never crashes.

---

## 8. Cloud Database Model & Relational Tables (Phase 8)

Phase 8 introduces the production relational database layer via Node 22 native `node:sqlite`:

```
ACCOUNTS (id, email, password_hash, status, created_at, updated_at, last_login_at)
  │
  ├── 1:1 ── PROFILES (id, account_id, display_name, tier, active_persona_id, created_at, updated_at)
  ├── 1:1 ── PREFERENCES (id, account_id, preferences_json, updated_at)
  ├── 1:1 ── PROGRESSION (id, account_id, total_xp, level, current_streak, longest_streak, last_active_date, completed_missions_count, updated_at)
  ├── 1:N ── MISSIONS (id, account_id, client_mission_id, title, description, category, completed, completed_at, xp_reward, persona_id, is_daily_preset, created_at, updated_at)
  └── 1:N ── SYNC_LOG (id, account_id, operation_id, entity_type, entity_id, operation, payload_json, status, created_at)
```

### Relational Table Invariants:
1. **Multi-Tenant Cascading Isolation:** Every user-owned table references `accounts(id) ON DELETE CASCADE`. Wiping an account atomically cleans all profiles, directives, progression records, preferences, and sync logs.
2. **Client-Mission Deduplication:** `missions` enforces `UNIQUE(account_id, client_mission_id)`, guaranteeing that repeated offline pushes never create duplicate mission records.
3. **Idempotency Log:** `sync_log` enforces `UNIQUE(operation_id)` to deduplicate network retries.
4. **Progression Monotonicity:** Progression updates validate the mathematical leveling formula ($\text{Level} = \lfloor \sqrt{\text{Total XP} / 100} \rfloor + 1$) and prevent total XP from decreasing during synchronization.

---

## 9. Goals, Habits & AI Memory Architecture (Phase 10)

Phase 10 extends the relational schema with structured goal decomposition, recurring habits with streak logging, and user AI memories:

```
ACCOUNTS (id)
  │
  ├── 1:N ── GOALS (id, account_id, title, description, category, status, target_date, created_at, updated_at)
  │            │
  │            └── 1:N ── MILESTONES (id, goal_id, account_id, title, completed, completed_at, due_date, sort_order, created_at, updated_at)
  │
  ├── 1:N ── HABITS (id, account_id, title, frequency, current_streak, best_streak, last_completed_date, category, created_at, updated_at)
  │            │
  │            └── 1:N ── HABIT_LOGS (id, habit_id, account_id, completed_date, created_at)
  │
  └── 1:N ── AI_MEMORIES (id, account_id, type, key, content, created_at, updated_at)
```

### 9.1 Data Invariants & Privacy Isolation
1. **Cascade Isolation:** All tables enforce `FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE`.
2. **Milestone Integrity:** `milestones` enforces `FOREIGN KEY (goal_id) REFERENCES goals(id) ON DELETE CASCADE`. Deleting a goal automatically purges its milestones.
3. **Habit Streak Grounding:** Habit completion logs deduplicate completions per date via `UNIQUE(habit_id, completed_date)`. Streaks are calculated deterministically from consecutive date logs.
4. **AI Memory Isolation:** `ai_memories` stores user context, preferences, and intentions (`type`: `preference`, `intention`, `objective`, `principle`, `context`).
   - Clearing AI memory executes `DELETE FROM ai_memories WHERE account_id = ?`, leaving goals, milestones, habits, and missions completely untouched.
   - Sensitive data (credit cards, passwords, SSNs, medical data) is rejected at the service layer prior to storage.



---

## Migration 003: Activity Events, Growth Signals, Insights, Recommendations & Daily Plans

### 1. `activity_events` Table
- `id TEXT PRIMARY KEY`
- `account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE`
- `event_type TEXT NOT NULL`
- `entity_id TEXT NOT NULL`
- `timestamp TEXT NOT NULL`
- `source TEXT NOT NULL DEFAULT 'client'`
- `schema_version INTEGER NOT NULL DEFAULT 1`
- `metadata_json TEXT`
- `created_at TEXT NOT NULL`
- Unique constraint: `UNIQUE(account_id, event_type, entity_id, timestamp)` for safe idempotent replay.

### 2. `growth_signals` Table
- `id TEXT PRIMARY KEY`
- `account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE`
- `signal_type TEXT NOT NULL`
- `confidence TEXT NOT NULL DEFAULT 'MEDIUM'`
- `time_window TEXT NOT NULL DEFAULT 'rolling_7d'`
- `supporting_metrics_json TEXT NOT NULL`
- `supporting_events_json TEXT`
- `expires_at TEXT`
- `schema_version INTEGER NOT NULL DEFAULT 1`

### 3. `insights` Table
- `id TEXT PRIMARY KEY`
- `account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE`
- `category TEXT NOT NULL`
- `title TEXT NOT NULL`
- `fact TEXT NOT NULL`
- `inference TEXT NOT NULL`
- `suggestion TEXT NOT NULL`
- `explanation TEXT NOT NULL`
- `supporting_evidence_json TEXT NOT NULL`
- `signal_id TEXT REFERENCES growth_signals(id) ON DELETE SET NULL`
- `dismissed INTEGER NOT NULL DEFAULT 0`
- `created_at TEXT NOT NULL`

### 4. `recommendations` Table
- `id TEXT PRIMARY KEY`
- `account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE`
- `type TEXT NOT NULL`
- `title TEXT NOT NULL`
- `reason TEXT NOT NULL`
- `suggested_action_json TEXT NOT NULL`
- `source TEXT NOT NULL DEFAULT 'adaptive_engine'`
- `confidence TEXT NOT NULL DEFAULT 'MEDIUM'`
- `status TEXT NOT NULL DEFAULT 'PENDING'` (`PENDING`, `ACCEPTED`, `REJECTED`, `DISMISSED`, `EXPIRED`)
- `supporting_evidence_json TEXT NOT NULL`
- `user_feedback TEXT`
- `feedback_notes TEXT`
- `expires_at TEXT`

### 5. `daily_plans` Table
- `id TEXT PRIMARY KEY`
- `account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE`
- `plan_date TEXT NOT NULL`
- `top_priority_title TEXT`
- `planned_mission_ids_json TEXT`
- `planned_habit_ids_json TEXT`
- `status TEXT NOT NULL DEFAULT 'active'`
- `reflection_notes TEXT`
- `snoozed_next_move_json TEXT` (Phase 12)
- Unique constraint: `UNIQUE(account_id, plan_date)`

---

## Phase 12 Additions (Personal Operating System)

### 1. `visions` Table
- `id TEXT PRIMARY KEY`
- `account_id TEXT NOT NULL UNIQUE REFERENCES accounts(id) ON DELETE CASCADE`
- `statement TEXT NOT NULL`
- `principles_json TEXT NOT NULL DEFAULT '[]'`
- `core_areas_json TEXT NOT NULL DEFAULT '[]'`
- `updated_at TEXT NOT NULL`
- `created_at TEXT NOT NULL`

### 2. `reflections` Table
- `id TEXT PRIMARY KEY`
- `account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE`
- `period TEXT NOT NULL` (`'daily'` | `'weekly'` | `'monthly'`)
- `period_key TEXT NOT NULL` (e.g. `'2026-W36'`, `'2026-09-07'`, `'2026-09'`)
- `wins_json TEXT NOT NULL DEFAULT '[]'`
- `challenges_json TEXT NOT NULL DEFAULT '[]'`
- `learnings_json TEXT NOT NULL DEFAULT '[]'`
- `next_focus_json TEXT NOT NULL DEFAULT '[]'`
- `created_at TEXT NOT NULL`
- Unique constraint: `UNIQUE(account_id, period, period_key)`

### 3. Cross-Domain Foreign Keys (Migration 004)
- `missions.goal_id TEXT REFERENCES goals(id) ON DELETE SET NULL`
- `missions.milestone_id TEXT REFERENCES milestones(id) ON DELETE SET NULL`
- `habits.goal_id TEXT REFERENCES goals(id) ON DELETE SET NULL`

