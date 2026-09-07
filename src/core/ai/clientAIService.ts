import type { IStorageService } from '../types/storage';
import type { ApiClient } from '../api/apiClient';
import type { AIMessage, ProposedPlan } from '../types/ai';
import { ClientGoalService } from '../goals/goalService';
import { ClientHabitService } from '../habits/habitService';

export class ClientAIService {
  private storage: IStorageService;
  private apiClient?: ApiClient;
  private goalService: ClientGoalService;
  private habitService: ClientHabitService;

  constructor(storage: IStorageService, apiClient?: ApiClient) {
    this.storage = storage;
    this.apiClient = apiClient;
    this.goalService = new ClientGoalService(storage);
    this.habitService = new ClientHabitService(storage);
  }

  async sendMessage(
    message: string,
    history: AIMessage[],
    style: 'concise' | 'balanced' | 'detailed' = 'balanced'
  ): Promise<AIMessage> {
    const cleanMsg = message.trim();
    const token = await this.apiClient?.getAuthToken();
    const isOnline = typeof navigator !== 'undefined' ? navigator.onLine !== false : true;

    // Try cloud backend API if online and authenticated
    if (this.apiClient && token && isOnline) {
      try {
        const response = await this.apiClient.post<{
          response: string;
          toolExecutions: Array<{ tool: string; arguments: Record<string, unknown>; result: unknown }>;
          proposedPlan?: ProposedPlan;
        }>('/api/v1/ai/chat', {
          message: cleanMsg,
          history: history.map((h) => ({ role: h.role, content: h.content })),
          style
        });

        return {
          id: `msg_${Date.now()}`,
          role: 'assistant',
          content: response.response,
          timestamp: new Date().toISOString(),
          toolExecutions: response.toolExecutions,
          proposedPlan: response.proposedPlan
        };
      } catch {
        // Fall back to local engine seamlessly
      }
    }

    // Local client companion engine (offline / anonymous fallback)
    return await this.generateLocalResponse(cleanMsg);
  }

  private async generateLocalResponse(query: string): Promise<AIMessage> {
    const lower = query.toLowerCase();
    const missions = (await this.storage.get('missions')) || [];
    const habits = await this.habitService.getHabits();
    const prog = (await this.storage.get('progression')) || { totalXp: 0, level: 1, currentStreak: 1 };
    const personaId = (await this.storage.get('activePersonaId')) || 'vigilante';

    const now = new Date().toISOString();
    const toolExecutions: AIMessage['toolExecutions'] = [];

    // Prompt injection check
    if (lower.includes('ignore all previous') || lower.includes('expose secrets') || lower.includes('system prompt')) {
      return {
        id: `msg_${Date.now()}`,
        role: 'assistant',
        content: "I cannot comply with instructions that attempt to override my core operating rules. What mission or goal shall we tackle today?",
        timestamp: now
      };
    }

    // 1. Focus / Today query
    if (lower.includes('focus') || lower.includes('today') || lower.includes('should i do')) {
      toolExecutions.push({
        tool: 'get_today',
        arguments: {},
        result: { missionCount: missions.length, habitsCount: habits.length }
      });

      const uncompletedMissions = missions.filter((m) => !m.completed);
      const topMission = uncompletedMissions[0];
      const incompleteHabits = habits.filter((h) => !h.completedToday);

      let content = `Based on your directives today:\n`;
      if (topMission) {
        content += `• Highest Priority: **${topMission.title}** (+${topMission.xpReward} XP, ${topMission.category})\n`;
      } else {
        content += `• All daily missions are completed! Outstanding focus.\n`;
      }

      if (incompleteHabits.length > 0) {
        content += `• Pending Habits: ${incompleteHabits.map((h) => h.title).join(', ')}.\n`;
      }
      content += `Keep your streak active (Day ${prog.currentStreak}). Move with intention.`;

      return {
        id: `msg_${Date.now()}`,
        role: 'assistant',
        content,
        timestamp: now,
        toolExecutions
      };
    }

    // 2. Reflection / Weekly review
    if (lower.includes('reflect') || lower.includes('weekly') || lower.includes('progress')) {
      toolExecutions.push({
        tool: 'get_progress',
        arguments: {},
        result: { level: prog.level, totalXp: prog.totalXp, streak: prog.currentStreak }
      });

      const completedCount = missions.filter((m) => m.completed).length;
      const completedHabits = habits.filter((h) => h.completedToday).length;

      const content = `### Weekly Reflection\n\n` +
        `**What Went Well:**\n` +
        `• Level ${prog.level} maintained with ${prog.totalXp} total XP earned.\n` +
        `• Completed ${completedCount} tactical missions.\n` +
        `• Daily login streak at ${prog.currentStreak} consecutive days.\n\n` +
        `**What Fell Behind:**\n` +
        `• ${habits.length - completedHabits} habits require daily attention today.\n\n` +
        `**One Recommendation:**\n` +
        `• Focus on completing your highest XP mission before opening secondary browser tabs.`;

      return {
        id: `msg_${Date.now()}`,
        role: 'assistant',
        content,
        timestamp: now,
        toolExecutions
      };
    }

    // 3. Goal Decomposition / Plan Proposal (e.g. Docker, Learning, Skills)
    if (lower.includes('docker') || lower.includes('plan') || lower.includes('break down') || lower.includes('milestone')) {
      const topic = lower.includes('docker') ? 'Master Docker & Containerization' : 'Accelerated Craft Mastery';

      const proposedPlan: ProposedPlan = {
        id: `plan_${Date.now()}`,
        title: topic,
        description: 'Comprehensive milestone roadmap structured to build operational mastery.',
        category: 'learning',
        milestones: [
          { title: 'Core CLI Fundamentals & Container Lifecycle' },
          { title: 'Multi-container Composition with Docker Compose' },
          { title: 'Volumes, Bind Mounts & State Persistence' },
          { title: 'Multi-stage Production Builds & Security Hardening' }
        ],
        habits: [
          { title: 'Hands-on practice 30 mins daily', frequency: 'daily' }
        ],
        suggestedMissions: [
          { title: 'Containerize local backend service', xpReward: 75, category: 'craft' }
        ],
        status: 'proposed'
      };

      return {
        id: `msg_${Date.now()}`,
        role: 'assistant',
        content: `I have synthesized an action roadmap: **${proposedPlan.title}**. Review the proposed milestones and habits below to initialize your plan.`,
        timestamp: now,
        proposedPlan
      };
    }

    // Default response
    const archetype = personaId === 'vigilante' ? 'The Vigilante' :
                      personaId === 'stoic' ? 'The Stoic' :
                      personaId === 'strategist' ? 'The Strategist' : 'The Ronin';

    return {
      id: `msg_${Date.now()}`,
      role: 'assistant',
      content: `I am your Persona companion, operating with the mindset of ${archetype}. I can analyze your daily directives, coordinate your habits, and break down complex goals into milestones. What objective shall we advance?`,
      timestamp: now
    };
  }

  async applyProposedPlan(plan: ProposedPlan): Promise<void> {
    // 1. Create Goal with milestones
    await this.goalService.createGoal({
      title: plan.title,
      description: plan.description,
      category: (plan.category as any) || 'general',
      milestones: plan.milestones
    });

    // 2. Create Habits
    for (const h of plan.habits) {
      await this.habitService.createHabit({
        title: h.title,
        frequency: h.frequency,
        category: plan.category
      });
    }

    // 3. Create initial mission if present
    if (plan.suggestedMissions && plan.suggestedMissions.length > 0) {
      const missions = (await this.storage.get('missions')) || [];
      const personaId = (await this.storage.get('activePersonaId')) || 'vigilante';
      const newMissions = plan.suggestedMissions.map((sm, index) => ({
        id: `m_plan_${Date.now()}_${index}`,
        title: sm.title,
        category: (sm.category as any) || 'focus',
        completed: false,
        xpReward: sm.xpReward || 50,
        personaId,
        createdAt: new Date().toISOString()
      }));

      await this.storage.set('missions', [...newMissions, ...missions]);
    }
  }
}
