# Persona AI Tool Registry & Function Calling Specification

## Overview

The Persona AI Intelligence layer interacts with domain data exclusively through **strongly typed tools** registered in the `ToolRegistry`. The LLM has zero direct database access and cannot execute raw SQL.

Each tool declares:
- A unique tool `name`
- A human- and LLM-readable `description`
- A `type`: `'read'` or `'write'`
- A JSON Schema `parameters` specification with strict typing and required fields
- An `execute(args, context)` implementation that calls underlying application services with the authenticated user's `accountId`

---

## Security & Scoping Rules

1. **Strict Context Scoping:**
   - Every tool receives a `ToolExecutionContext` containing the verified `accountId` extracted from the cryptographically verified JWT session.
   - Any `accountId` or `userId` parameter injected inside caller arguments is systematically stripped before execution. The AI cannot access or mutate another user's entities.
2. **Schema Validation:**
   - Missing required fields immediately abort execution with a `BadRequestError`.
   - Arguments are coerced and sanitized according to the JSON schema.
3. **Loop Defense & Circuit Breaker:**
   - `AIOrchestrator` limits multi-turn tool calling to a maximum of 5 iterations per request. If 5 iterations are reached, the loop is terminated and a safe grounded summary is returned.
4. **Multi-Step Proposal Confirmation:**
   - High-impact composite changes (such as generating a roadmap with new goals, multiple milestones, daily habits, and quests) are synthesized as a `ProposedPlan`. They are returned to the client UI as a preview card requiring explicit user confirmation before insertion.

---

## Registered Tools Catalog (20 Tools)

### Read Tools (12)

| Tool Name | Parameters | Returns | Description |
| :--- | :--- | :--- | :--- |
| `get_user_profile` | None | `{ displayName, activePersonaId, tier }` | Retrieves the current user profile, moniker, and active persona archetype. |
| `get_persona` | None | `{ personaId, name, traits }` | Retrieves details and character traits of the active persona. |
| `get_goals` | None | `Goal[]` | Retrieves all goals and their milestones for the authenticated account. |
| `get_goal` | `{ goalId: string }` | `Goal` | Retrieves a specific goal by ID along with its milestones. |
| `get_milestones` | `{ goalId: string }` | `Milestone[]` | Retrieves milestones for a specific goal. |
| `get_habits` | None | `Habit[]` | Retrieves all habits with streaks and `completedToday` status. |
| `get_habit_history`| `{ days?: number }` | `HabitLog[]` | Retrieves historical completion logs for the past $N$ days (default 30). |
| `get_missions` | `{ completedOnly?: boolean }` | `CloudMission[]` | Retrieves user missions with category and XP reward. |
| `get_today` | None | `TodaySummary` | Retrieves comprehensive state for today: missions, habits, active goals, and current streaks. |
| `get_progress` | None | `CloudProgressionDto` | Retrieves current XP, level, streak, and lifetime statistics. |
| `get_activity_history`| None | `{ recentCompletedMissions, recentHabitCompletions }` | Retrieves recent activity summary for the past 7 days. |
| `get_streaks` | None | `{ dailyLoginStreak, longestLoginStreak, habitStreaks }` | Retrieves streak data across daily logins and habits. |

---

### Write Tools (8)

| Tool Name | Parameters | Returns | Description |
| :--- | :--- | :--- | :--- |
| `create_goal` | `{ title: string, description?: string, category?: string, targetDate?: string }` | `Goal` | Creates a new personal goal. |
| `update_goal` | `{ goalId: string, title?: string, status?: string }` | `Goal` | Updates goal metadata or status (`active`, `completed`, `archived`). |
| `create_milestone` | `{ goalId: string, title: string, dueDate?: string }` | `Milestone` | Adds a new milestone step to an existing goal. |
| `complete_milestone`| `{ goalId: string, milestoneId: string }` | `Milestone` | Toggles or marks milestone completed. Triggers goal completion check. |
| `create_habit` | `{ title: string, frequency?: 'daily' \| 'weekly', category?: string }` | `Habit` | Creates a new recurring habit with initial streak of 0. |
| `complete_habit` | `{ habitId: string }` | `Habit` | Logs completion of habit for today and increments current streak. |
| `create_mission` | `{ title: string, description?: string, category?: string, xpReward?: number }` | `CloudMission` | Creates a daily tactical mission (reward 25 to 100 XP). |
| `complete_mission`| `{ missionId: string }` | `{ mission, xpAwarded, progression }` | Marks mission completed and atomically awards XP to user progression. |

---

## Synthesis & Reasoning Artifacts

### `ProposedPlan`
When the user requests roadmap decomposition (e.g., *"Break down learning Docker into milestones"*), the orchestrator synthesizes a `ProposedPlan`:
```typescript
interface ProposedPlan {
  id: string;
  title: string;
  description: string;
  category: string;
  milestones: Array<{ title: string; dueDate?: string }>;
  habits: Array<{ title: string; frequency: 'daily' | 'weekly' }>;
  suggestedMissions: Array<{ title: string; xpReward: number; category: string }>;
  status: 'proposed' | 'accepted' | 'rejected';
}
```
In the UI, this is displayed via `AIPlanPreviewCard`. When the user clicks **"Approve & Initialize Plan"**, the client executes atomic creation of the goal, milestones, habits, and initial daily mission.
