# ANALYTICS.md — Deterministic Analytics & Workload Modeling

## 1. Mathematical Foundations

The Persona analytics subsystem avoids non-deterministic AI speculation for metrics calculation. All metrics are derived using pure, verifiable deterministic arithmetic across rolling temporal windows.

---

## 2. Core Metrics & Formulas

### A. Mission Completion Rate
```
Completion Rate = Completed Missions (in window) / Total Missions (in window)
```
- Strong Completion Threshold: `>= 80%` with at least 4 logged missions.
- Overcommitment Warning Threshold: `< 50%` completion rate when total scheduled missions `>= 6`.

### B. Habit Adherence & Rhythm Breakdown
```
Consistency Rate = Completed Habit Checks / Expected Checks (Habit Count × Window Days)
```
- **Weekday vs. Weekend Analysis**:
  - `Weekday Rate`: completed checks on Mon–Fri / expected weekday checks.
  - `Weekend Rate`: completed checks on Sat–Sun / expected weekend checks.
- **Weekend Slump Signal**:
  - Triggered when `Weekday Rate >= 0.70` AND `Weekend Rate <= 0.40`.
  - Prompts a recommendation to adapt daily habits to weekday-only frequency to protect momentum and eliminate guilt.

### C. Goal Momentum Index
- **HIGH**: At least 2 milestones completed within the 7-day window.
- **MODERATE**: 1 milestone completed or goal created within window.
- **LOW**: 0 milestones completed in the window.
- **Goal Neglect**: Any active goal with 0 milestone activity for `> 14 days` is flagged for tactical reprioritization or archiving.

### D. Workload Pacing & Overcommitment Risk
- Flags `overcommitmentRisk: true` when:
  - Missions completion rate `< 50%` on `>= 6` missions, OR
  - Habit consistency `< 40%` on `>= 4` daily habits.
- Recommends an optimal daily limit (typically 3 primary directives) to restore execution velocity.
