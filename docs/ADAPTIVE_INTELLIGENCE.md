# ADAPTIVE_INTELLIGENCE.md — Phase 11 Adaptive Engine & Personal Growth Protocol

## 1. Core Philosophy & Architectural Boundary

The **Adaptive Intelligence & Personal Growth Engine** turns Persona New Tab into a living, responsive operating system that evolves with the user's real-world behavior while preserving radical user agency and strict privacy.

> **"Your browser. Your alter ego."**  
> *"Observe objectively. Reason deterministically. Recommend humbly. Require user consent."*

---

## 2. The Core Adaptive Cycle

```
OBSERVE → UNDERSTAND → GENERATE INSIGHT → RECOMMEND → USER DECIDES → ADAPT → LEARN FROM RESULT
```

1. **OBSERVE (Activity Telemetry)**:
   - Captures versioned, immutable, idempotent events (`ActivityEvent`).
   - Telemetry includes mission completions/skips, habit logs, goal milestone updates, daily plan commits, and voice/chat commands.
   - Deduped via unique event IDs and `INSERT OR IGNORE` index on `(account_id, event_type, entity_id, timestamp)`.

2. **UNDERSTAND (Deterministic Analytics)**:
   - Pure arithmetic calculations without AI hallucinations.
   - Calculates 7-day/14-day completion rates, habit adherence across weekday vs. weekend intervals, goal momentum index, and workload overcommitment risk.

3. **GENERATE INSIGHT (Explainability Engine)**:
   - Evaluates detected `GrowthSignal` items (e.g. `MISSION_COMPLETION_STRONG`, `WEEKEND_SLUMP`, `MISSION_OVERLOAD`).
   - Formulates explainable insights strictly categorized into **FACT**, **INFERENCE**, and **SUGGESTION**.

4. **RECOMMEND (Action Proposals)**:
   - Surfaces actionable suggestions (e.g., scaling habit frequency, capping daily directives to preserve high momentum, adding tactical milestone directives).
   - Never silently mutates user goals, habits, or missions. Every mutation requires explicit user acceptance.

5. **USER DECIDES (Precedence & Agency)**:
   - User can **Accept**, **Reject** (with optional feedback), or **Dismiss**.
   - User choices feed back into future recommendation scoring and suppression.

6. **ADAPT (Local & Cloud Mutation)**:
   - On acceptance, the system executes the concrete parameter modification (e.g. shifting a habit from daily to weekday).

---

## 3. Strict Precedence Hierarchy

In any conflict between inferred behavior and user configuration, the system adheres to this invariant order:

```
EXPLICIT USER PREFERENCE > USER-APPROVED ADAPTATION > OBSERVED PATTERN > DEFAULT
```

- If a user sets their recommendation frequency to `low`, the engine will never present more than 1 pending proposal per cycle, regardless of how many signals are detected.
- If a user disables adaptive recommendations in Settings, the engine silences all suggestions immediately.

---

## 4. Privacy & Data Sovereignty Guarantees

- **Zero Third-Party Telemetry**: All activity events reside exclusively in local client storage or the user's private encrypted backend SQLite database.
- **Idempotency & Replay**: Safe offline recording and replay with automated deduplication.
- **Immediate Data Wipe**: Users can purge their entire activity telemetry history at any time with a single confirmation without affecting their character level, XP, or goals.
- **No Diagnostics or Mental Profiling**: The engine analyzes only task execution pacing and adherence; it never attempts psychological diagnoses or emotional assessments.
