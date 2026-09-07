# Life Areas Specification & Architecture — Phase 12

---

## 1. Purpose & Taxonomy

The **Life Areas** layer provides an exhaustive, balanced taxonomy of human life domains. Every Goal, Milestone, Habit, and Mission in Persona maps to one of these 12 areas.

| Dimension | Display Name | Target Focus | Example Goals |
| :--- | :--- | :--- | :--- |
| `career` | Career & Profession | Work, promotions, impact, venture | Ship Q3 product release, publish paper |
| `health` | Health & Vitality | Sleep, nutrition, recovery, longevity | Sleep 8 hours nightly, annual checkup |
| `fitness` | Fitness & Strength | Conditioning, workouts, mobility | Run 10k under 50m, 100 pushup challenge |
| `learning` | Learning & Growth | Reading, books, deep studies, languages | Read 2 books/mo, master Rust programming |
| `finance` | Wealth & Finance | Capital allocation, budgets, savings | Save 30% income, rebalance portfolio |
| `relationships` | Relationships & Family | Kinship, community, romance, bonds | Weekly date night, call parents Sunday |
| `creativity` | Creative & Arts | Writing, music, art, content | Finish manuscript draft, learn guitar solo |
| `personal` | Personal Identity | Mindset, peace, journaling, spiritual | Daily morning walk, weekly digital detox |
| `projects` | Personal Projects | Solo builds, home projects, side craft | Build home lab server, restore vintage desk |
| `craft` | Craft & Mastery | Technical excellence, precision skills | Master clean code architecture, calligraphy |
| `discipline` | Habit & Discipline | Focus blocks, time management, willpower | Zero phone first 60 mins of day, cold shower |
| `general` | Operations & General | Logistics, domestic admin, errands | Clean workspace, file quarterly taxes |

---

## 2. Relational Cross-Domain Resolution

When computing life area allocation, Persona traverses both:
1. Direct category match: Habits, Missions, or Goals explicitly designated with the life area.
2. Parent inheritance: A Mission or Habit linked via `goal_id` inherits the parent Goal's life area dimension if not explicitly tagged.

This ensures zero telemetry loss regardless of where the user defines their tasks.

---

## 3. Allocation & Balance Rating

The `LifeOSService` calculates relative allocation percentage across all active dimensions:
- **Focused** (<= 4 areas actively utilized): High concentration, deep focus mode.
- **Diversified** (5 - 8 areas active): Balanced lifestyle distribution.
- **Spread Thin** (> 8 areas active): High dispersion, risk of cognitive fragmentation.
