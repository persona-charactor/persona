# Personal Operating System (Life Command Center) — Phase 12

> **"Your browser. Your alter ego. Your life operating system."**

---

## 1. Vision & Core Philosophy

Persona is a unified **Personal Operating System (Life Command Center)** designed to align high-level identity and long-term vision with present-moment tactical execution.

Before Phase 12, productivity systems forced users to jump between disconnected apps:
- Vision boards in note-taking apps
- Goals in project trackers
- Habits in mobile trackers
- Daily tasks in to-do lists
- Reflections in journals
- AI assistants in chat windows

In **Persona**, every action forms an interconnected, coherent loop:

```
IDENTITY (Archetype & Persona)
   ↓
VISION (North Star & Principles)
   ↓
GOALS (Major Multi-Week Horizons)
   ↓
MILESTONES (Concrete Stepping Stones)
   ↓
HABITS & MISSIONS (Daily Cadence & Quests)
   ↓
TODAY & NEXT MOVE (What Matters Right Now)
   ↓
ACTIVITY & TELEMETRY (Deterministic Action Logs)
   ↓
PROGRESS & SCOREBOARD (Multi-Dimensional Health)
   ↓
INSIGHTS & REFLECTION (Learnings, Wins, Adjustments)
   ↓
AI INTELLIGENCE (Contextual Guidance & Proposals)
   ↓
NEXT MOVE (Immediate Forward Step)
```

The user never feels like they are switching between isolated mini-tools. Every milestone links to a goal; every mission or habit connects back to a goal or life area; every reflection feeds into strategic focus.

---

## 2. The 12 Life Areas Framework

The Life Operating System categorizes all human focus into 12 structured dimensions:
1. **Career** — Professional advancement, leadership, influence, and business milestones.
2. **Health** — Vitality, medical health, longevity, and restorative energy.
3. **Fitness** — Physical conditioning, strength, stamina, and active performance.
4. **Learning** — Skill acquisition, intellectual curiosity, reading, and research.
5. **Finance** — Wealth preservation, budgeting, investments, and financial freedom.
6. **Relationships** — Family, close friendships, community, and social bonds.
7. **Creativity** — Artistic expression, writing, music, and inventive output.
8. **Personal** — Identity development, inner peace, and personal routines.
9. **Projects** — Discrete self-directed endeavors and personal builds.
10. **Craft** — Mastery of technical, artistic, or operational workmanship.
11. **Discipline** — Consistency, impulse control, focus blocks, and habit resilience.
12. **General** — Broad multi-disciplinary life maintenance and logistics.

Each life area maintains:
- Active Goals count
- Active Habits count
- Completed Missions count
- Relative Allocation & Health status

---

## 3. The Next Move Engine

### Core Question: *"What matters most right now?"*
Instead of confronting users with an overwhelming backlog that induces paralysis, the New Tab dashboard provides an unmistakable micro-anchor: **The Next Move**.

### Actions Supported:
1. **DO IT**: Immediately marks the milestone/mission executed, logs XP, advances streak, and dynamically surfaces the subsequent milestone.
2. **SNOOZE**: Delays recommendation by 1 hour (or custom window) to clear focus without losing priority.
3. **CHANGE**: Requests an alternate high-impact focus item from active goals.
4. **DISMISS**: Clears the recommendation for the remainder of the active day.
5. **ASK AI WHY**: Opens the Persona AI Intelligence Drawer with contextual reasoning linking the recommendation to the user's vision, active goals, and current time context.

---

## 4. Multi-Dimensional Scoreboard (No Single "Life Score")

Persona strictly rejects reductive, gamified "Overall Life Scores" (e.g., "Your Life: 74/100"). Human lives are multi-faceted; assigning a single number induces guilt, anxiety, and game-playing.

Instead, Persona provides an objective, 5-dimension scoreboard:
1. **Goal Progress**: Active goals, total stepping-stone milestones, completed count, and milestone completion rate (%).
2. **Habit Consistency**: Active habits, 7-day consistency rate (%), and current average streak length.
3. **Execution Cadence**: Weekly missions completed, level progress, and XP velocity.
4. **Life Area Balance**: Distribution of attention across the 12 areas, classified into *focused*, *diversified*, or *concentrated*.
5. **Momentum**: Operational trajectory classified into *surging*, *steady*, *building*, or *recovery*.

---

## 5. Viewport & UX Architecture

- **Strict 100vh × 100vw Containment**: The primary New Tab view maintains zero vertical page scrollbars (`overflow: hidden`).
- **Non-Intrusive Overlay Layers**: The Life Command Center opens as an elegant, keyboard-accessible modal (`O`) with its own scrollable interior viewport, preserving main canvas geometry.
- **Micro-HUD on Main Screen**: A compact `<NextMoveHUDCard>` anchors the left dock below Search and Quicklinks, ensuring immediate focus upon opening any new browser tab.
