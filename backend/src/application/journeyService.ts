import { DatabaseConnection } from '../database/connection';
import { GoalRepository } from '../infrastructure/repositories/goalRepository';
import { HabitRepository } from '../infrastructure/repositories/habitRepository';
import { MissionRepository } from '../infrastructure/repositories/missionRepository';
import { ActivityRepository } from '../infrastructure/repositories/activityRepository';
import { ProgressionRepository } from '../infrastructure/repositories/progressionRepository';
import { ReflectionRepository } from '../infrastructure/repositories/reflectionRepository';
import type { JourneyItem, JourneyTimeline } from '../domain/journey';

export class JourneyService {
  private goalRepo: GoalRepository;
  private habitRepo: HabitRepository;
  private missionRepo: MissionRepository;
  private activityRepo: ActivityRepository;
  private progressionRepo: ProgressionRepository;
  private reflectionRepo: ReflectionRepository;

  constructor(
    db?: DatabaseConnection,
    goalRepo?: GoalRepository,
    habitRepo?: HabitRepository,
    missionRepo?: MissionRepository,
    activityRepo?: ActivityRepository,
    progressionRepo?: ProgressionRepository,
    reflectionRepo?: ReflectionRepository
  ) {
    this.goalRepo = goalRepo || new GoalRepository(db);
    this.habitRepo = habitRepo || new HabitRepository(db);
    this.missionRepo = missionRepo || new MissionRepository(db);
    this.activityRepo = activityRepo || new ActivityRepository(db);
    this.progressionRepo = progressionRepo || new ProgressionRepository(db);
    this.reflectionRepo = reflectionRepo || new ReflectionRepository(db);
  }

  getJourney(accountId: string): JourneyTimeline {
    const items: JourneyItem[] = [];

    // 1. Goals & Milestones
    const goals = this.goalRepo.findByAccountId(accountId);
    for (const goal of goals) {
      items.push({
        id: `j-goal-${goal.id}`,
        date: goal.createdAt,
        type: 'goal_started',
        title: `Initiated Goal: ${goal.title}`,
        subtitle: `Category: ${goal.category}`,
        description: goal.description,
        category: goal.category,
        badge: 'GOAL',
        metadata: { goalId: goal.id }
      });

      if (goal.status === 'completed') {
        items.push({
          id: `j-goal-done-${goal.id}`,
          date: goal.updatedAt,
          type: 'goal_completed',
          title: `Accomplished Goal: ${goal.title}`,
          subtitle: 'All milestones completed',
          category: goal.category,
          badge: 'ACHIEVEMENT',
          metadata: { goalId: goal.id }
        });
      }

      for (const m of goal.milestones) {
        if (m.completed && m.completedAt) {
          items.push({
            id: `j-ms-${m.id}`,
            date: m.completedAt,
            type: 'milestone_completed',
            title: `Milestone Cleared: ${m.title}`,
            subtitle: `Under goal: ${goal.title}`,
            category: goal.category,
            badge: 'MILESTONE',
            metadata: { milestoneId: m.id, goalId: goal.id }
          });
        }
      }
    }

    // 2. Habits with established streaks
    const habits = this.habitRepo.findByAccountId(accountId);
    for (const h of habits) {
      if (h.bestStreak >= 3) {
        items.push({
          id: `j-hab-${h.id}`,
          date: h.updatedAt,
          type: 'habit_milestone',
          title: `Habit Streak: ${h.title}`,
          subtitle: `Maintained ${h.bestStreak} day streak (${h.frequency})`,
          category: h.category,
          badge: `${h.bestStreak}D STREAK`,
          metadata: { habitId: h.id, streak: h.bestStreak }
        });
      }
    }

    // 3. High XP or linked Missions completed
    const missions = this.missionRepo.findByAccountId(accountId);
    const completedMissions = missions.filter((m) => m.completed && m.completedAt);
    for (const m of completedMissions.slice(-15)) {
      items.push({
        id: `j-mis-${m.id}`,
        date: m.completedAt!,
        type: 'mission_highlight',
        title: `Directive Executed: ${m.title}`,
        subtitle: `+${m.xpReward} XP earned`,
        category: m.category,
        badge: 'MISSION',
        metadata: { missionId: m.id, xp: m.xpReward }
      });
    }

    // 4. Reflections
    const reflections = this.reflectionRepo.findByAccountId(accountId);
    for (const ref of reflections) {
      items.push({
        id: `j-ref-${ref.id}`,
        date: ref.createdAt,
        type: 'reflection',
        title: `Self Reflection (${ref.period.toUpperCase()}: ${ref.periodKey})`,
        subtitle: ref.wins.length > 0 ? `Win: ${ref.wins[0]}` : undefined,
        description: ref.notes,
        badge: 'REFLECTION',
        metadata: { reflectionId: ref.id }
      });
    }

    // 5. Progression Level
    const prog = this.progressionRepo.findByAccountId(accountId);
    if (prog && prog.level > 1) {
      items.push({
        id: 'j-prog-rank',
        date: prog.updatedAt,
        type: 'rank_up',
        title: `Attained Level ${prog.level}`,
        subtitle: `Total Lifetime XP: ${prog.totalXp}`,
        badge: `LVL ${prog.level}`,
        metadata: { level: prog.level, totalXp: prog.totalXp }
      });
    }

    // 6. Recent high-value activity events
    const recentEvents = this.activityRepo.findByAccountId(accountId, { limit: 10 });
    for (const ev of recentEvents) {
      if (ev.eventType === 'VoiceCommandExecuted' || ev.eventType === 'AIPlanAccepted') {
        items.push({
          id: `j-act-${ev.id}`,
          date: ev.timestamp,
          type: 'major_insight',
          title: ev.eventType === 'AIPlanAccepted' ? 'Strategic Plan Adopted' : 'Tactical Voice Command',
          subtitle: ev.metadata?.title || ev.metadata?.command,
          badge: 'TACTIC',
          metadata: ev.metadata
        });
      }
    }

    // Sort descending by date
    items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    // Group into timeframes
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 86400000);
    const monthAgo = new Date(now.getTime() - 30 * 86400000);

    const thisWeekItems: JourneyItem[] = [];
    const thisMonthItems: JourneyItem[] = [];
    const earlierItems: JourneyItem[] = [];

    for (const item of items) {
      const d = new Date(item.date);
      if (d >= weekAgo) {
        thisWeekItems.push(item);
      } else if (d >= monthAgo) {
        thisMonthItems.push(item);
      } else {
        earlierItems.push(item);
      }
    }

    const timeframes = [
      { label: 'This Week', key: 'this_week', items: thisWeekItems },
      { label: 'Past 30 Days', key: 'past_month', items: thisMonthItems },
      { label: 'Earlier Horizons', key: 'earlier', items: earlierItems }
    ].filter((tf) => tf.items.length > 0);

    return {
      timeframes,
      totalHighlights: items.length
    };
  }
}
