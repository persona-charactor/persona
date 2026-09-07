# Authentication Architecture & Identity Lifecycle

This document specifies the authentication system, session lifecycle, token security, and anonymous-to-account migration protocol for **Persona**.

---

## 1. Architecture Philosophy & Guarantees

Persona is an identity-driven personal productivity environment. The authentication model enforces three foundational guarantees:

1. **Local-First / Anonymous Continuity:** A user is never forced to register to use Persona. Unauthenticated users run 100% offline with a cryptographic anonymous device identity.
2. **Zero Data Loss on Migration:** When an anonymous user registers, their entire local Persona world (archetype, directives, XP, streaks, preferences) is atomically linked to the newly minted cloud account.
3. **Application-Owned Security:** Authentication is implemented using Node.js native cryptographic primitives (`node:crypto` `scryptSync` + randomized salt + `timingSafeEqual`), isolated behind an authentication provider interface (`IAuthProvider`) to eliminate vendor lock-in.

---

## 2. Authentication Provider Evaluation (Task 2)

| Criteria | Managed Provider (e.g. Supabase / Auth0) | Application-Owned (Chosen) |
| :--- | :--- | :--- |
| **Security** | High (Delegated maintenance) | High (Native Node.js `scrypt` + constant-time checks) |
| **Vendor Lock-in** | High (Tied to proprietary SDKs/APIs) | **Zero (100% portable standards)** |
| **Cost** | Monthly active user tiers | **Zero recurring vendor costs** |
| **Offline Developer Experience** | Requires mock servers / Docker setups | **Zero external dependencies, runs instantly in-process** |
| **Migration Path** | Complex vendor export/import | Clean domain interface allows swapping provider anytime |

**Decision:** Application-owned authentication is adopted for Phase 8. The authentication engine operates via standard JWT-compatible HMAC-SHA256 signed bearer tokens and salted scrypt password derivation.

---

## 3. Entities & Models

### 3.1 Cloud Account (`Account`)
Represents the security principal:

```typescript
export interface Account {
  id: string;             // 'acc_' + UUID
  email: string;          // Unique normalized email
  passwordHash: string;   // Salted scrypt hash (salt:derivedKey)
  status: 'active' | 'suspended' | 'pending_verification';
  createdAt: string;      // ISO 8601
  updatedAt: string;      // ISO 8601
  lastLoginAt?: string;   // ISO 8601
}
```

### 3.2 Cloud Profile (`CloudProfile`)
Represents the user's alter ego callsign and archetype lens:

```typescript
export interface CloudProfile {
  id: string;               // 'prof_' + UUID
  accountId: string;        // Foreign Key to Account.id
  displayName: string;      // User moniker
  tier: 'free' | 'supporter' | 'pro';
  activePersonaId: string;  // Active persona archetype (e.g. 'vigilante')
  createdAt: string;
  updatedAt: string;
}
```

---

## 4. Anonymous → Account Migration Protocol (Task 14 & 15)

When an anonymous operative creates a cloud account, the migration follows an atomic, fail-safe pipeline:

```
[Local Browser Client]                           [Persona Backend]
┌─────────────────────────┐                     ┌─────────────────────────┐
│ Anonymous Local State   │                     │                         │
│ - XP & Level            │                     │                         │
│ - Directives & Quests   │                     │                         │
│ - Active Persona        │                     │                         │
│ - User Preferences      │                     │                         │
└────────────┬────────────┘                     │                         │
             │                                  │                         │
   1. Export │ (dataManager.exportUserData())   │                         │
             ▼                                  │                         │
   2. POST /api/v1/auth/signup                  │                         │
      { email, password,                        │                         │
        anonymousState } ─────────────────────▶ │ 3. Atomic Transaction:  │
                                                │    - Create Account     │
                                                │    - Create Profile     │
                                                │    - Ingest Progression │
                                                │    - Ingest Missions    │
                                                │    - Ingest Preferences │
                                                │    - Commit or Rollback │
                                                │                         │
   5. Store Session Token ◀──────────────────── │ 4. Return JWT + Account │
   6. State = 'authenticated'                   └─────────────────────────┘
```

### Safety Guarantees:
- **Atomicity:** The entire account and data migration is executed inside a single SQLite transaction (`db.transaction(...)`). If any validation fails, the transaction is rolled back and no partial accounts are created.
- **Progression Validation:** Server validates progression integrity (`floor(sqrt(totalXp / 100)) + 1`) and bounds XP before persisting.
- **Local Cache Preserved:** If the signup request encounters a network error, the local storage remains completely intact.

---

## 5. Token & Session Management

- **Format:** Standard JWT format (`base64url(header).base64url(payload).base64url(signature)`).
- **Algorithm:** HMAC-SHA256 with timing-safe signature equality check (`timingSafeEqual`).
- **Expiry:** Configurable (default: 7 days / 604,800 seconds).
- **Client Storage:** Persisted in browser storage under `auth_session`.
- **Sign Out:** Stateless revocation on client. Local cached profile is **not** deleted, preserving offline operability.
