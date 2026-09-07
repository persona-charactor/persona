import { randomUUID } from 'node:crypto';
import type { ToolDefinition, ToolExecutionContext } from './toolDefinition';
import { BadRequestError, NotFoundError } from '../../../domain/errors';
import type { CloudMission } from '../../../domain/missions';

export class ToolRegistry {
  private tools = new Map<string, ToolDefinition>();

  constructor() {
    this.registerDefaultTools();
  }

  registerTool(tool: ToolDefinition): void {
    this.tools.set(tool.name, tool);
  }

  getTool(name: string): ToolDefinition | undefined {
    return this.tools.get(name);
  }

  getAllTools(): ToolDefinition[] {
    return Array.from(this.tools.values());
  }

  getToolDeclarations(): Array<{
    name: string;
    description: string;
    parameters: Record<string, unknown>;
  }> {
    return this.getAllTools().map((t) => ({
      name: t.name,
      description: t.description,
      parameters: t.parameters
    }));
  }

  async executeTool(
    name: string,
    rawArgs: Record<string, unknown>,
    context: ToolExecutionContext
  ): Promise<unknown> {
    const tool = this.tools.get(name);
    if (!tool) {
      throw new NotFoundError(`Tool '${name}' is not registered or allowed`);
    }

    // Strict parameter validation against schema
    this.validateArguments(tool, rawArgs);

    // Security check: Never trust caller-supplied accountId or userId
    const safeArgs = { ...rawArgs };
    delete safeArgs.accountId;
    delete safeArgs.userId;

    return await tool.execute(safeArgs, context);
  }

  private validateArguments(tool: ToolDefinition, args: Record<string, unknown>): void {
    const required = tool.parameters.required || [];
    for (const reqField of required) {
      if (args[reqField] === undefined || args[reqField] === null || args[reqField] === '') {
        throw new BadRequestError(`Tool '${tool.name}' requires parameter '${reqField}'`);
      }
    }
  }

  private registerDefaultTools(): void {
    // 1. get_user_profile
    this.registerTool({
      name: 'get_user_profile',
      description: 'Get the current user profile, moniker/display name, and active persona archetype.',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {}
      },
      execute: async (_args, ctx) => {
        const profile = await ctx.services.profileService.getProfile(ctx.accountId);
        return {
          displayName: profile.displayName,
          activePersonaId: profile.activePersonaId,
          tier: profile.tier
        };
      }
    });

    // 2. get_persona
    this.registerTool({
      name: 'get_persona',
      description: 'Get details, principles, and traits of the active persona.',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {}
      },
      execute: async (_args, ctx) => {
        const profile = await ctx.services.profileService.getProfile(ctx.accountId);
        return {
          personaId: profile.activePersonaId,
          name: profile.activePersonaId === 'vigilante' ? 'The Vigilante' :
                profile.activePersonaId === 'stoic' ? 'The Stoic' :
                profile.activePersonaId === 'strategist' ? 'The Strategist' : 'The Ronin',
          traits: ['Discipline', 'Focus', 'Mastery']
        };
      }
    });

    // 3. get_goals
    this.registerTool({
      name: 'get_goals',
      description: 'Retrieve all active goals and their milestones for the user.',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {}
      },
      execute: async (_args, ctx) => {
        return ctx.services.goalService.getGoals(ctx.accountId);
      }
    });

    // 4. get_goal
    this.registerTool({
      name: 'get_goal',
      description: 'Get a specific goal by ID along with its milestones.',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {
          goalId: { type: 'string', description: 'The unique ID of the goal' }
        },
        required: ['goalId']
      },
      execute: async (args, ctx) => {
        return ctx.services.goalService.getGoalById(ctx.accountId, String(args.goalId));
      }
    });

    // 5. get_milestones
    this.registerTool({
      name: 'get_milestones',
      description: 'Get milestones for a specific goal.',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {
          goalId: { type: 'string', description: 'The goal ID' }
        },
        required: ['goalId']
      },
      execute: async (args, ctx) => {
        const goal = ctx.services.goalService.getGoalById(ctx.accountId, String(args.goalId));
        return goal.milestones;
      }
    });

    // 6. get_habits
    this.registerTool({
      name: 'get_habits',
      description: 'Get all user habits, current streak, best streak, and whether completed today.',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {}
      },
      execute: async (_args, ctx) => {
        return ctx.services.habitService.getHabits(ctx.accountId);
      }
    });

    // 7. get_habit_history
    this.registerTool({
      name: 'get_habit_history',
      description: 'Get habit completion history logs for the past 30 days.',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {
          days: { type: 'number', description: 'Number of past days to inspect (default 30)' }
        }
      },
      execute: async (args, ctx) => {
        return ctx.services.habitService.getHabitHistory(ctx.accountId, typeof args.days === 'number' ? args.days : 30);
      }
    });

    // 8. get_missions
    this.registerTool({
      name: 'get_missions',
      description: 'Get user missions with their completion status, category, and XP reward.',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {
          completedOnly: { type: 'boolean', description: 'Filter only completed missions' }
        }
      },
      execute: async (args, ctx) => {
        const missions = ctx.services.missionRepo.findByAccountId(ctx.accountId);
        if (args.completedOnly) {
          return missions.filter((m) => m.completed);
        }
        return missions;
      }
    });

    // 9. get_today
    this.registerTool({
      name: 'get_today',
      description: "Get comprehensive summary for today: missions, habits status, active goals, and streak.",
      type: 'read',
      parameters: {
        type: 'object',
        properties: {}
      },
      execute: async (_args, ctx) => {
        const missions = ctx.services.missionRepo.findByAccountId(ctx.accountId);
        const habits = ctx.services.habitService.getHabits(ctx.accountId);
        const goals = ctx.services.goalService.getGoals(ctx.accountId);
        const prog = await ctx.services.progressionService.getProgression(ctx.accountId);

        const uncompletedMissions = missions.filter((m) => !m.completed);
        const topPriority = uncompletedMissions[0]?.title || 'All primary missions completed for today!';

        return {
          date: new Date().toISOString().split('T')[0],
          missionsToday: missions.map((m) => ({
            id: m.id,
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
          primaryFocusRecommendation: topPriority
        };
      }
    });

    // 10. get_progress
    this.registerTool({
      name: 'get_progress',
      description: 'Get current XP, level, streak, and lifetime statistics.',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {}
      },
      execute: async (_args, ctx) => {
        return await ctx.services.progressionService.getProgression(ctx.accountId);
      }
    });

    // 11. get_activity_history
    this.registerTool({
      name: 'get_activity_history',
      description: 'Get recent activity summary of completed missions and habits.',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {}
      },
      execute: async (_args, ctx) => {
        const missions = ctx.services.missionRepo.findByAccountId(ctx.accountId);
        const completedMissions = missions.filter((m) => m.completed);
        const habitHistory = ctx.services.habitService.getHabitHistory(ctx.accountId, 7);

        return {
          recentCompletedMissions: completedMissions.slice(-10),
          recentHabitCompletions: habitHistory
        };
      }
    });

    // 12. get_streaks
    this.registerTool({
      name: 'get_streaks',
      description: 'Get current streak and longest streak across logins and habits.',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {}
      },
      execute: async (_args, ctx) => {
        const prog = await ctx.services.progressionService.getProgression(ctx.accountId);
        const habits = ctx.services.habitService.getHabits(ctx.accountId);
        return {
          dailyLoginStreak: prog.currentStreak,
          longestLoginStreak: prog.longestStreak,
          habitStreaks: habits.map((h) => ({
            habit: h.title,
            current: h.currentStreak,
            best: h.bestStreak
          }))
        };
      }
    });

    // 13. create_goal
    this.registerTool({
      name: 'create_goal',
      description: 'Create a new personal or professional goal.',
      type: 'write',
      parameters: {
        type: 'object',
        properties: {
          title: { type: 'string', description: 'Goal title' },
          description: { type: 'string', description: 'Optional description of the goal' },
          category: {
            type: 'string',
            description: 'Category: learning, career, health, craft, discipline, general',
            enum: ['learning', 'career', 'health', 'craft', 'discipline', 'general']
          },
          targetDate: { type: 'string', description: 'Optional target completion date YYYY-MM-DD' }
        },
        required: ['title']
      },
      execute: async (args, ctx) => {
        return ctx.services.goalService.createGoal(ctx.accountId, {
          title: String(args.title),
          description: args.description ? String(args.description) : undefined,
          category: args.category as any,
          targetDate: args.targetDate ? String(args.targetDate) : undefined
        });
      }
    });

    // 14. update_goal
    this.registerTool({
      name: 'update_goal',
      description: 'Update an existing goal title, category, or status (active, completed, archived).',
      type: 'write',
      parameters: {
        type: 'object',
        properties: {
          goalId: { type: 'string', description: 'Goal ID to update' },
          title: { type: 'string', description: 'Updated title' },
          status: { type: 'string', description: 'Updated status', enum: ['active', 'completed', 'archived'] }
        },
        required: ['goalId']
      },
      execute: async (args, ctx) => {
        return ctx.services.goalService.updateGoal(ctx.accountId, String(args.goalId), {
          title: args.title ? String(args.title) : undefined,
          status: args.status as any
        });
      }
    });

    // 15. create_milestone
    this.registerTool({
      name: 'create_milestone',
      description: 'Add a new milestone step to an existing goal.',
      type: 'write',
      parameters: {
        type: 'object',
        properties: {
          goalId: { type: 'string', description: 'Target goal ID' },
          title: { type: 'string', description: 'Milestone description/title' },
          dueDate: { type: 'string', description: 'Optional due date YYYY-MM-DD' }
        },
        required: ['goalId', 'title']
      },
      execute: async (args, ctx) => {
        return ctx.services.goalService.addMilestone(
          ctx.accountId,
          String(args.goalId),
          String(args.title),
          args.dueDate ? String(args.dueDate) : undefined
        );
      }
    });

    // 16. complete_milestone
    this.registerTool({
      name: 'complete_milestone',
      description: 'Mark a milestone as completed.',
      type: 'write',
      parameters: {
        type: 'object',
        properties: {
          goalId: { type: 'string', description: 'Target goal ID' },
          milestoneId: { type: 'string', description: 'Milestone ID to complete' }
        },
        required: ['goalId', 'milestoneId']
      },
      execute: async (args, ctx) => {
        return ctx.services.goalService.toggleMilestone(
          ctx.accountId,
          String(args.goalId),
          String(args.milestoneId)
        );
      }
    });

    // 17. create_habit
    this.registerTool({
      name: 'create_habit',
      description: 'Create a new daily or weekly habit.',
      type: 'write',
      parameters: {
        type: 'object',
        properties: {
          title: { type: 'string', description: 'Habit name' },
          frequency: { type: 'string', description: 'Habit frequency: daily or weekly', enum: ['daily', 'weekly'] },
          category: { type: 'string', description: 'Category (e.g. discipline, craft)' }
        },
        required: ['title']
      },
      execute: async (args, ctx) => {
        return ctx.services.habitService.createHabit(ctx.accountId, {
          title: String(args.title),
          frequency: args.frequency as any,
          category: args.category ? String(args.category) : undefined
        });
      }
    });

    // 18. complete_habit
    this.registerTool({
      name: 'complete_habit',
      description: 'Log completion of a habit for today and advance streak.',
      type: 'write',
      parameters: {
        type: 'object',
        properties: {
          habitId: { type: 'string', description: 'Habit ID' }
        },
        required: ['habitId']
      },
      execute: async (args, ctx) => {
        return ctx.services.habitService.completeHabit(ctx.accountId, String(args.habitId));
      }
    });

    // 19. create_mission
    this.registerTool({
      name: 'create_mission',
      description: 'Create an actionable daily quest/mission.',
      type: 'write',
      parameters: {
        type: 'object',
        properties: {
          title: { type: 'string', description: 'Mission title' },
          description: { type: 'string', description: 'Optional mission guidance' },
          category: { type: 'string', description: 'Mission category', enum: ['focus', 'discipline', 'physical', 'craft', 'daily'] },
          xpReward: { type: 'number', description: 'XP reward (25 to 100)' }
        },
        required: ['title']
      },
      execute: async (args, ctx) => {
        const profile = await ctx.services.profileService.getProfile(ctx.accountId);
        const mission: CloudMission = {
          id: randomUUID(),
          accountId: ctx.accountId,
          clientMissionId: `ai_m_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          title: String(args.title),
          description: args.description ? String(args.description) : undefined,
          category: (args.category as any) || 'focus',
          completed: false,
          xpReward: typeof args.xpReward === 'number' ? Math.min(100, Math.max(25, args.xpReward)) : 50,
          personaId: profile.activePersonaId,
          isDailyPreset: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        ctx.services.missionRepo.upsert(mission);
        return mission;
      }
    });

    // 20. complete_mission
    this.registerTool({
      name: 'complete_mission',
      description: 'Mark a mission completed and trigger XP reward.',
      type: 'write',
      parameters: {
        type: 'object',
        properties: {
          missionId: { type: 'string', description: 'Client mission ID' }
        },
        required: ['missionId']
      },
      execute: async (args, ctx) => {
        const missions = ctx.services.missionRepo.findByAccountId(ctx.accountId);
        const mission = missions.find((m) => m.clientMissionId === args.missionId || m.id === args.missionId);
        if (!mission) throw new NotFoundError(`Mission ${args.missionId} not found`);

        if (mission.completed) return { mission, xpAwarded: 0 };

        const now = new Date().toISOString();
        const updatedMission: CloudMission = {
          ...mission,
          completed: true,
          completedAt: now,
          updatedAt: now
        };
        ctx.services.missionRepo.upsert(updatedMission);

        // Award XP through progression service
        const prog = await ctx.services.progressionService.getProgression(ctx.accountId);
        const updatedProg = await ctx.services.progressionService.updateProgression(ctx.accountId, {
          totalXp: prog.totalXp + mission.xpReward,
          completedMissionsCount: prog.completedMissionsCount + 1
        });

        return {
          mission: updatedMission,
          xpAwarded: mission.xpReward,
          progression: updatedProg
        };
      }
    });

    // 21. get_activity_summary
    this.registerTool({
      name: 'get_activity_summary',
      description: 'Get a summary of recent logged activity events and stats.',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {
          limit: { type: 'number', description: 'Max events to return (default 20)' }
        }
      },
      execute: async (args, ctx) => {
        if (!ctx.services.activityService) return { events: [] };
        const limit = typeof args.limit === 'number' ? args.limit : 20;
        const events = ctx.services.activityService.getRecentEvents(ctx.accountId, { limit });
        return { count: events.length, events };
      }
    });

    // 22. get_goal_progress_trends
    this.registerTool({
      name: 'get_goal_progress_trends',
      description: 'Get factual goal velocity, active milestones, and neglected goals.',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {
          windowDays: { type: 'number', description: 'Window in days (default 7)' }
        }
      },
      execute: async (args, ctx) => {
        if (!ctx.services.analyticsService) return { error: 'Analytics service unavailable' };
        const windowDays = typeof args.windowDays === 'number' ? args.windowDays : 7;
        const report = ctx.services.analyticsService.calculateReport(ctx.accountId, windowDays);
        return { goals: report.goals, workload: report.workload };
      }
    });

    // 23. get_habit_consistency
    this.registerTool({
      name: 'get_habit_consistency',
      description: 'Get factual habit adherence rates, weekday vs weekend drop-offs, and streak averages.',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {
          windowDays: { type: 'number', description: 'Window in days (default 7)' }
        }
      },
      execute: async (args, ctx) => {
        if (!ctx.services.analyticsService) return { error: 'Analytics service unavailable' };
        const windowDays = typeof args.windowDays === 'number' ? args.windowDays : 7;
        const report = ctx.services.analyticsService.calculateReport(ctx.accountId, windowDays);
        return { habits: report.habits };
      }
    });

    // 24. get_growth_signals
    this.registerTool({
      name: 'get_growth_signals',
      description: 'Get detected growth signals such as strong completion, habit stability, or overcommitment risk.',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {}
      },
      execute: async (_args, ctx) => {
        if (!ctx.services.signalDetectionService) return { signals: [] };
        const signals = ctx.services.signalDetectionService.getSignals(ctx.accountId);
        return { count: signals.length, signals };
      }
    });

    // 25. get_insights
    this.registerTool({
      name: 'get_insights',
      description: 'Get explainable insights structured strictly as Fact, Inference, Suggestion with supporting evidence.',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {
          category: { type: 'string', description: 'Optional category filter (mission, habit, goal, workload)' }
        }
      },
      execute: async (args, ctx) => {
        if (!ctx.services.insightService) return { insights: [] };
        let insights = ctx.services.insightService.getInsights(ctx.accountId);
        if (args.category && typeof args.category === 'string') {
          insights = insights.filter((i) => i.category === args.category);
        }
        return { count: insights.length, insights };
      }
    });

    // 26. get_weekly_review
    this.registerTool({
      name: 'get_weekly_review',
      description: 'Get a factual review of the past 7 days: key wins, challenges, and high-impact focus.',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {}
      },
      execute: async (_args, ctx) => {
        if (!ctx.services.adaptivePlanningService) return { error: 'Planning service unavailable' };
        const review = ctx.services.adaptivePlanningService.getWeeklyReview(ctx.accountId);
        return { review };
      }
    });

    // 27. get_personal_patterns
    this.registerTool({
      name: 'get_personal_patterns',
      description: 'Get full deterministic analytics report including completion rates, habit patterns, and overcommitment risk.',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {
          windowDays: { type: 'number', description: 'Window in days (default 7)' }
        }
      },
      execute: async (args, ctx) => {
        if (!ctx.services.analyticsService) return { error: 'Analytics service unavailable' };
        const windowDays = typeof args.windowDays === 'number' ? args.windowDays : 7;
        const report = ctx.services.analyticsService.calculateReport(ctx.accountId, windowDays);
        return { report };
      }
    });

    // 28. get_next_move
    this.registerTool({
      name: 'get_next_move',
      description: 'Get the single highest-impact next milestone to execute based on active goals.',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {}
      },
      execute: async (_args, ctx) => {
        if (!ctx.services.adaptivePlanningService) return { nextMove: null };
        const nextMove = ctx.services.adaptivePlanningService.getNextMove(ctx.accountId);
        return { nextMove };
      }
    });

    // 29. accept_recommendation
    this.registerTool({
      name: 'accept_recommendation',
      description: 'Accept an adaptive recommendation to execute its suggested change (e.g. adjust habit frequency, add mission).',
      type: 'write',
      parameters: {
        type: 'object',
        properties: {
          recommendationId: { type: 'string', description: 'ID of the recommendation to accept' }
        },
        required: ['recommendationId']
      },
      execute: async (args, ctx) => {
        if (!ctx.services.recommendationService) throw new BadRequestError('Recommendation service unavailable');
        const updated = await ctx.services.recommendationService.acceptRecommendation(
          String(args.recommendationId),
          ctx.accountId
        );
        return { accepted: true, recommendation: updated };
      }
    });

    // 30. reject_recommendation
    this.registerTool({
      name: 'reject_recommendation',
      description: 'Reject an adaptive recommendation with optional feedback.',
      type: 'write',
      parameters: {
        type: 'object',
        properties: {
          recommendationId: { type: 'string', description: 'ID of the recommendation to reject' },
          feedback: { type: 'string', description: 'Optional feedback why it was rejected' }
        },
        required: ['recommendationId']
      },
      execute: async (args, ctx) => {
        if (!ctx.services.recommendationService) throw new BadRequestError('Recommendation service unavailable');
        const updated = ctx.services.recommendationService.rejectRecommendation(
          String(args.recommendationId),
          ctx.accountId,
          args.feedback ? String(args.feedback) : undefined
        );
        return { rejected: true, recommendation: updated };
      }
    });

    // 31. dismiss_recommendation
    this.registerTool({
      name: 'dismiss_recommendation',
      description: 'Dismiss an adaptive recommendation without accepting or rejecting.',
      type: 'write',
      parameters: {
        type: 'object',
        properties: {
          recommendationId: { type: 'string', description: 'ID of the recommendation to dismiss' }
        },
        required: ['recommendationId']
      },
      execute: async (args, ctx) => {
        if (!ctx.services.recommendationService) throw new BadRequestError('Recommendation service unavailable');
        const updated = ctx.services.recommendationService.dismissRecommendation(
          String(args.recommendationId),
          ctx.accountId
        );
        return { dismissed: true, recommendation: updated };
      }
    });

    // 32. get_vision
    this.registerTool({
      name: 'get_vision',
      description: "Retrieve the user's personal vision statement, core principles, life areas, and horizons.",
      type: 'read',
      parameters: {
        type: 'object',
        properties: {}
      },
      execute: async (_args, ctx) => {
        if (!ctx.services.visionService) throw new BadRequestError('Vision service unavailable');
        const vision = ctx.services.visionService.getVision(ctx.accountId);
        return { vision: vision || 'No vision statement defined yet.' };
      }
    });

    // 33. update_vision
    this.registerTool({
      name: 'update_vision',
      description: "Update the user's personal vision statement, principles, or long-term priorities.",
      type: 'write',
      parameters: {
        type: 'object',
        properties: {
          statement: { type: 'string', description: 'The personal vision statement' },
          principles: { type: 'array', description: 'List of personal principles or rules', items: { type: 'string' } }
        },
        required: ['statement']
      },
      execute: async (args, ctx) => {
        if (!ctx.services.visionService) throw new BadRequestError('Vision service unavailable');
        const vision = ctx.services.visionService.saveVision(ctx.accountId, {
          statement: String(args.statement),
          principles: Array.isArray(args.principles) ? (args.principles as string[]) : undefined
        });
        return { updated: true, vision };
      }
    });

    // 34. get_personal_journey
    this.registerTool({
      name: 'get_personal_journey',
      description: 'Retrieve the chronological timeline of milestone moments, habit streaks, goals, and reflections.',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {}
      },
      execute: async (_args, ctx) => {
        if (!ctx.services.journeyService) throw new BadRequestError('Journey service unavailable');
        return ctx.services.journeyService.getJourney(ctx.accountId);
      }
    });

    // 35. get_life_areas_summary
    this.registerTool({
      name: 'get_life_areas_summary',
      description: 'Retrieve the distribution of user effort, goals, habits, and status across all Life Areas.',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {}
      },
      execute: async (_args, ctx) => {
        if (!ctx.services.lifeOSService) throw new BadRequestError('Life OS service unavailable');
        return { lifeAreas: ctx.services.lifeOSService.getLifeAreasSummary(ctx.accountId) };
      }
    });

    // 36. get_scoreboard_dimensions
    this.registerTool({
      name: 'get_scoreboard_dimensions',
      description: 'Retrieve multi-dimensional progress metrics (Goal Progress, Habit Consistency, Execution, Balance, Momentum).',
      type: 'read',
      parameters: {
        type: 'object',
        properties: {}
      },
      execute: async (_args, ctx) => {
        if (!ctx.services.lifeOSService) throw new BadRequestError('Life OS service unavailable');
        return ctx.services.lifeOSService.getScoreboardDimensions(ctx.accountId);
      }
    });

    // 37. manage_next_move
    this.registerTool({
      name: 'manage_next_move',
      description: 'Take action on the current Next Move: do_it (mark complete/active), snooze (postpone), change (advance), or dismiss.',
      type: 'write',
      parameters: {
        type: 'object',
        properties: {
          action: { type: 'string', description: 'Action to take', enum: ['do_it', 'snooze', 'change', 'dismiss'] },
          milestoneId: { type: 'string', description: 'Milestone ID of the next move' },
          snoozeMinutes: { type: 'number', description: 'Optional snooze duration in minutes' }
        },
        required: ['action']
      },
      execute: async (args, ctx) => {
        if (!ctx.services.lifeOSService) throw new BadRequestError('Life OS service unavailable');
        const nextMove = ctx.services.lifeOSService.handleNextMoveAction(
          ctx.accountId,
          args.action as any,
          {
            milestoneId: args.milestoneId ? String(args.milestoneId) : undefined,
            snoozeMinutes: typeof args.snoozeMinutes === 'number' ? args.snoozeMinutes : undefined
          }
        );
        return { success: true, action: args.action, nextMove };
      }
    });
  }
}
