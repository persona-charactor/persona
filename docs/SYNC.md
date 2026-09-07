# Local-First Synchronization Engine & Conflict Resolution

This document specifies the synchronization architecture, offline queue, idempotency invariants, and conflict resolution rules for **Persona**.

---

## 1. Core Principle: Local-First Zero-Latency

Persona operates on an unapologetic **local-first** foundation:
- **Instant Paint:** Opening a new tab paints immediately from `chrome.storage.local`. Zero network round-trips occur on the critical render path.
- **Offline Resilient:** Users can complete directives, gain XP, and tweak preferences without an active internet connection.
- **Background Synchronization:** Changes are queued locally and synchronized with the backend asynchronously.

```
+──────────────────────────────────────────────────────────+
|                     Chrome Client                        |
|                                                          |
|   User Interaction (e.g. Complete Mission)               |
|            │                                             |
|            ├──▶ Local Cache Updated (0ms UI Paint)       |
|            │                                             |
|            └──▶ SyncQueue.enqueue(op)                    |
|                        │                                 |
|                        ▼                                 |
|                   SyncEngine                             |
|                        │                                 |
|            ┌───────────┴───────────┐                     |
|            │ Online                │ Offline             |
|            ▼                       ▼                     |
|    POST /api/v1/sync/batch    Pause & Wait               |
+────────────┼─────────────────────────────────────────────+
             │ HTTPS
             ▼
+──────────────────────────────────────────────────────────+
|                    Persona Backend                       |
|                                                          |
|   1. Idempotency Check (sync_log table)                  |
|   2. Entity-Specific Conflict Resolution                 |
|   3. Atomic SQL Transaction Commit                       |
|   4. Return Processed IDs + Server State                 |
+──────────────────────────────────────────────────────────+
```

---

## 2. Sync Queue Architecture (Task 18)

When offline or when online mutations occur, operations are logged into [`SyncQueue`](file:///C:/Users/premchand%20das/OneDrive/Desktop/persona/src/core/sync/syncQueue.ts):

```typescript
export interface SyncOperation<T = unknown> {
  id: string;               // Unique client UUID (e.g. 'op_1725619200_abc123')
  entityType: 'profile' | 'preferences' | 'mission' | 'progression';
  entityId: string;         // Unique client entity ID
  operation: 'create' | 'update' | 'delete' | 'upsert';
  payload: T;
  clientTimestamp: string;  // ISO 8601
}
```

- **Persistence:** Stored in local storage under `persona_sync_queue`.
- **Drainage:** Upon a successful push response from `/api/v1/sync/push` or `/api/v1/sync/batch`, only the confirmed `processedIds` are removed from the queue. Failed operations remain in the queue for automatic retry.

---

## 3. Idempotency Invariants (Task 19)

Network retries must never cause duplicate side-effects (e.g. granting double XP or creating duplicate missions).

- **Backend Enforcement:** The `sync_log` table maintains a `UNIQUE(operation_id)` constraint.
- **Deduplication:** When receiving a batch of operations, `SyncService` verifies whether `operation_id` has already been recorded in `sync_log`. If so, the operation is skipped and immediately appended to `processedIds`.

---

## 4. Conflict Resolution Strategy (Task 20)

Conflict resolution differs based on the mathematical properties of the domain entity:

| Entity Domain | Resolution Strategy | Algorithmic Rule |
| :--- | :--- | :--- |
| **Progression (XP & Level)** | **Monotonicity Maximization** | Server verifies progression formula. Final $\text{Total XP} = \max(\text{Server XP}, \text{Client XP})$. Level is computed strictly from verified XP. XP cannot decrease during sync. |
| **Preferences** | **Last-Write-Wins (LWW)** | Determined by the higher ISO 8601 `updatedAt` timestamp. |
| **Missions** | **State Preservation / Merge** | Identified by `clientMissionId`. Completed status is sticky unless explicitly deleted or refreshed by a daily reset. |
| **Profile Moniker** | **Last-Write-Wins (LWW)** | Latest `updatedAt` wins. |

---

## 5. Offline & Online State Machine (Tasks 21, 22, 26)

[`SyncEngine`](file:///C:/Users/premchand%20das/OneDrive/Desktop/persona/src/core/sync/syncEngine.ts) tracks the real-time connectivity status:

```
                  ┌──────────────┐
       ┌─────────▶│    SYNCED    │◀─────────┐
       │          └──────┬───────┘          │
       │                 │ Local change     │
       │                 ▼                  │
       │          ┌──────────────┐          │
       │          │   PENDING    │          │
       │          └──────┬───────┘          │
       │                 │ Network trigger  │
       │                 ▼                  │
       │          ┌──────────────┐          │
Successful sync   │   SYNCING    │          │
       │          └──────┬───────┘          │
       │                 │                  │
       │         ┌───────┴───────┐          │
       │         ▼               ▼          │
       │   Network Drop     API Error       │
       │         │               │          │
       │         ▼               ▼          │
       │  ┌──────────────┐ ┌──────────────┐ │
       └──│   OFFLINE    │ │    ERROR     │─┘
          └──────────────┘ └──────────────┘
```

- **Online Listener:** Hooks into `window.addEventListener('online')` to automatically transition to `pending` and trigger a background flush.
- **Subtle Visual Status:** The UI displays a discreet dot in Settings:
  - 🟢 **Synced:** Cloud data matches local cache.
  - 🔵 **Syncing:** Background synchronization active.
  - 🟡 **Offline:** Changes stored locally; queued for later.
  - 🔴 **Error:** Network or server fault; local data completely preserved.
