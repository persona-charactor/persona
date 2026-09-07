import type { ToolExecutionContext } from '../tools/toolDefinition';
import type { AIContextData } from '../../../domain/ai';

export class AIContextBuilder {
  static async buildContext(context: ToolExecutionContext): Promise<{
    systemContextPrompt: string;
    contextData: AIContextData;
  }> {
    const { accountId, services } = context;

    // 1. Identity & Profile
    const profile = await services.profileService.getProfile(accountId);
    const personaName = profile.activePersonaId === 'vigilante' ? 'The Vigilante' :
                        profile.activePersonaId === 'stoic' ? 'The Stoic' :
                        profile.activePersonaId === 'strategist' ? 'The Strategist' : 'The Ronin';

    // 2. Immediate Today State
    const missions = services.missionRepo.findByAccountId(accountId);
    const habits = services.habitService.getHabits(accountId);
    const goals = services.goalService.getGoals(accountId);
    const prog = await services.progressionService.getProgression(accountId);

    // 3. User Memories
    const memories = services.aiMemoryService.getMemories(accountId);

    const todayDate = new Date().toISOString().split('T')[0] || '';
    const uncompletedMissions = missions.filter((m) => !m.completed);
    const primaryFocus = uncompletedMissions[0]?.title || 'Daily missions complete. Maintain momentum.';

    const insights = services.insightService ? services.insightService.getInsights(accountId) : [];
    const signals = services.signalDetectionService ? services.signalDetectionService.getSignals(accountId) : [];
    const analytics = services.analyticsService ? services.analyticsService.calculateReport(accountId, 7) : null;
    const vision = services.visionService ? services.visionService.getVision(accountId) : null;

    const contextData: AIContextData = {
      persona: {
        id: profile.activePersonaId,
        name: personaName,
        traits: ['Discipline', 'Tactical Focus', 'Identity Growth']
      },
      profile: {
        displayName: profile.displayName,
        tier: profile.tier
      },
      today: {
        date: todayDate,
        missionsToday: missions.map((m) => ({
          id: m.clientMissionId,
          title: m.title,
          completed: m.completed,
          xpReward: m.xpReward,
          category: m.category
        })),
        habitsToday: habits.map((h) => ({
          id: h.id,
          title: h.title,
          completed: h.completedToday,
          streak: h.currentStreak
        })),
        activeGoals: goals.filter((g) => g.status === 'active').map((g) => ({
          id: g.id,
          title: g.title,
          totalMilestones: g.milestones.length,
          completedMilestones: g.milestones.filter((m) => m.completed).length
        })),
        currentStreak: prog.currentStreak,
        totalXp: prog.totalXp,
        level: prog.level,
        primaryFocusRecommendation: primaryFocus
      },
      progression: {
        totalXp: prog.totalXp,
        level: prog.level,
        currentStreak: prog.currentStreak,
        longestStreak: prog.longestStreak
      },
      memories,
      recentGoals: goals.slice(0, 5).map((g) => ({
        id: g.id,
        title: g.title,
        status: g.status,
        milestones: g.milestones.map((m) => ({ title: m.title, completed: m.completed }))
      })),
      adaptiveInsights: insights.map((i) => ({
        id: i.id,
        category: i.category,
        title: i.title,
        fact: i.fact,
        inference: i.inference,
        suggestion: i.suggestion
      })),
      growthSignals: signals.map((s) => ({
        signalType: s.signalType,
        confidence: s.confidence
      })),
      recentAnalytics: analytics ? {
        missionCompletionRate: analytics.missions.completionRate,
        habitConsistencyRate: analytics.habits.consistencyRate,
        activeGoals: analytics.goals.activeGoals
      } : undefined
    };

    // Prompt Injection Protection: Enclose untrusted user texts in <user_data> blocks
    const userMissionsFormatted = contextData.today.missionsToday
      .map((m) => `- [${m.completed ? 'x' : ' '}] ${m.title} (${m.category}, +${m.xpReward} XP)`)
      .join('\n') || 'None';

    const userHabitsFormatted = contextData.today.habitsToday
      .map((h) => `- [${h.completed ? 'x' : ' '}] ${h.title} (Streak: ${h.streak})`)
      .join('\n') || 'None';

    const userGoalsFormatted = contextData.recentGoals
      .map((g) => `- ${g.title} (${g.milestones.filter((m) => m.completed).length}/${g.milestones.length} milestones)`)
      .join('\n') || 'None';

    const userMemoriesFormatted = memories
      .map((mem) => `[${mem.type.toUpperCase()}] ${mem.key}: ${mem.content}`)
      .join('\n') || 'None';

    const userInsightsFormatted = insights.length > 0
      ? insights.slice(0, 5).map((i) => `- [${i.category.toUpperCase()}] ${i.title}\n  * Fact: ${i.fact}\n  * Inference: ${i.inference}\n  * Suggestion: ${i.suggestion}`).join('\n')
      : 'None';

    const userSignalsFormatted = signals.length > 0
      ? signals.slice(0, 5).map((s) => `- ${s.signalType} (Confidence: ${s.confidence}, Window: ${s.timeWindow})`).join('\n')
      : 'None';

    const userAnalyticsFormatted = analytics
      ? `7-Day Mission Rate: ${Math.round(analytics.missions.completionRate * 100)}% (${analytics.missions.completed}/${analytics.missions.total})\nHabit Adherence: ${Math.round(analytics.habits.consistencyRate * 100)}% (Weekday: ${Math.round(analytics.habits.weekdayRate * 100)}%, Weekend: ${Math.round(analytics.habits.weekendRate * 100)}%)\nActive Goals: ${analytics.goals.activeGoals}, Momentum: ${analytics.goals.momentum}, Overcommitment Risk: ${analytics.workload.overcommitmentRisk ? 'YES' : 'NO'}`
      : 'None';

    const userVisionFormatted = vision
      ? `Vision Statement: ${vision.statement}\nPrinciples: ${vision.principles.join('; ') || 'None'}\nLife Areas: ${vision.lifeAreas.join(', ') || 'None'}`
      : 'None';

    const systemContextPrompt = `
=== CURRENT USER ENVIRONMENT & DATA ===
Active Persona: ${contextData.persona.name}
Operative Callsign: ${contextData.profile.displayName}
Level: ${contextData.progression.level} | Lifetime XP: ${contextData.progression.totalXp} | Login Streak: ${contextData.progression.currentStreak} days
Today's Date: ${todayDate}

<user_data context="personal_vision">
${userVisionFormatted}
</user_data>

<user_data context="missions_today">
${userMissionsFormatted}
</user_data>

<user_data context="habits_today">
${userHabitsFormatted}
</user_data>

<user_data context="active_goals">
${userGoalsFormatted}
</user_data>

<user_data context="user_memories">
${userMemoriesFormatted}
</user_data>

<user_data context="adaptive_insights">
${userInsightsFormatted}
</user_data>

<user_data context="growth_signals">
${userSignalsFormatted}
</user_data>

<user_data context="recent_analytics">
${userAnalyticsFormatted}
</user_data>
=======================================
`.trim();

    return { systemContextPrompt, contextData };
  }
}
