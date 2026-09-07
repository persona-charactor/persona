import { describe, it, expect, beforeEach } from 'vitest';
import { DatabaseConnection, resetDatabaseForTesting } from '../backend/src/database/connection';
import { MigrationRunner } from '../backend/src/database/migrations/migrationRunner';
import { AuthService } from '../backend/src/application/authService';
import { CloudProfileService } from '../backend/src/application/profileService';
import { CloudProgressionService } from '../backend/src/application/progressionService';
import { GoalService } from '../backend/src/application/goalService';
import { HabitService } from '../backend/src/application/habitService';
import { AIMemoryService } from '../backend/src/application/aiMemoryService';
import { MissionRepository } from '../backend/src/infrastructure/repositories/missionRepository';
import { ToolRegistry } from '../backend/src/application/ai/tools/toolRegistry';
import { AIContextBuilder } from '../backend/src/application/ai/context/contextBuilder';
import { AIOrchestrator } from '../backend/src/application/ai/orchestrator/aiOrchestrator';
import { AIProviderFactory } from '../backend/src/application/ai/providers/providerFactory';
import type { ToolExecutionContext } from '../backend/src/application/ai/tools/toolDefinition';

describe('AI Orchestration, Context Builder & Memory Subsystem (Phase 10)', () => {
  let db: DatabaseConnection;
  let authService: AuthService;
  let profileService: CloudProfileService;
  let progressionService: CloudProgressionService;
  let goalService: GoalService;
  let habitService: HabitService;
  let aiMemoryService: AIMemoryService;
  let missionRepo: MissionRepository;
  let toolRegistry: ToolRegistry;
  let orchestrator: AIOrchestrator;
  let executionContext: ToolExecutionContext;
  let accountId: string;

  beforeEach(async () => {
    db = resetDatabaseForTesting();
    const runner = new MigrationRunner(db);
    runner.runMigrations();

    authService = new AuthService(db);
    profileService = new CloudProfileService(db);
    progressionService = new CloudProgressionService(db);
    goalService = new GoalService(db);
    habitService = new HabitService(db);
    aiMemoryService = new AIMemoryService(db);
    missionRepo = new MissionRepository(db);

    const signup = await authService.signup('orchestrator_test@example.com', 'Pass12345!', 'Cyber Ronin');
    accountId = signup.account.id;

    toolRegistry = new ToolRegistry();
    executionContext = {
      accountId,
      services: {
        goalService,
        habitService,
        missionRepo,
        progressionService,
        profileService,
        aiMemoryService
      }
    };

    orchestrator = new AIOrchestrator(toolRegistry);
  });

  describe('Context Builder & Injection Hardening', () => {
    it('should assemble multi-layered context grounded in real database state', async () => {
      // Seed real data
      goalService.createGoal(accountId, { title: 'Build Neural Engine' });
      habitService.createHabit(accountId, { title: 'Deep Work 90m', frequency: 'daily' });
      aiMemoryService.setMemory(
        accountId,
        'preference',
        'work_style',
        'Prefers Pomodoro blocks'
      );

      const assembled = await AIContextBuilder.buildContext(executionContext);

      expect(assembled.systemContextPrompt).toContain('Cyber Ronin');
      expect(assembled.systemContextPrompt).toContain('Build Neural Engine');
      expect(assembled.systemContextPrompt).toContain('Deep Work 90m');
      expect(assembled.systemContextPrompt).toContain('Prefers Pomodoro blocks');
      expect(assembled.contextData.persona.id).toBe('vigilante');
    });

    it('should ground statistics and prevent hallucinated streak and XP values', async () => {
      const assembled = await AIContextBuilder.buildContext(executionContext);

      expect(assembled.systemContextPrompt).toContain('Login Streak: 0 days');
      expect(assembled.systemContextPrompt).toContain('Lifetime XP: 0');
    });
  });

  describe('AI Orchestrator Reasoning Loop', () => {
    it('should run reasoning loop, execute tools, and return formatted response', async () => {
      const result = await orchestrator.chat(
        'What should I focus on today?',
        [],
        executionContext,
        { style: 'balanced', provider: 'mock' }
      );

      expect(result.response).toBeDefined();
      expect(result.toolExecutions.length).toBeGreaterThan(0);
      expect(result.toolExecutions[0]?.tool).toBe('get_today');
    });

    it('should synthesize a ProposedPlan when requested and require user confirmation', async () => {
      const result = await orchestrator.chat(
        'Create a plan to learn Docker',
        [],
        executionContext,
        { style: 'detailed', provider: 'mock' }
      );

      expect(result.proposedPlan).toBeDefined();
      expect(result.proposedPlan?.title).toContain('Docker');
      expect(result.proposedPlan?.status).toBe('proposed');
      expect(result.proposedPlan?.milestones.length).toBeGreaterThan(0);
    });

    it('should enforce maximum iteration loop limit (max 5 tool calls)', async () => {
      let callCount = 0;
      const loopingMock = {
        id: 'loop-tester',
        name: 'loop-tester',
        generateResponse: async () => {
          callCount++;
          return {
            content: 'Querying stats...',
            toolCalls: [{
              id: `tc_${callCount}`,
              name: 'get_progress',
              arguments: {}
            }]
          };
        }
      };

      AIProviderFactory.resetForTesting(loopingMock);

      const loopOrchestrator = new AIOrchestrator(toolRegistry);
      const res = await loopOrchestrator.chat(
        'Infinite loop test',
        [],
        executionContext
      );

      // Must be capped at max iterations (5)
      expect(callCount).toBeLessThanOrEqual(5);
      expect(res.response).toBeDefined();

      AIProviderFactory.resetForTesting();
    });
  });

  describe('User AI Memory Architecture & Privacy Isolation', () => {
    it('should save, fetch, and search user memories', () => {
      const m1 = aiMemoryService.setMemory(
        accountId,
        'preference',
        'preferred_technique',
        'Prefers deep-work sprints of 90 minutes'
      );

      const m2 = aiMemoryService.setMemory(
        accountId,
        'objective',
        'current_focus',
        'Targeting Google Cloud Architect certification'
      );

      expect(m1.id).toBeDefined();
      expect(m2.id).toBeDefined();

      const list = aiMemoryService.getMemories(accountId);
      expect(list.length).toBe(2);

      const single = list.find((m) => m.key === 'preferred_technique');
      expect(single?.content).toBe('Prefers deep-work sprints of 90 minutes');
    });

    it('should delete a specific memory item', () => {
      const m = aiMemoryService.setMemory(
        accountId,
        'context',
        'old_habit',
        'Used to drink coffee at 4 PM'
      );

      aiMemoryService.deleteMemory(accountId, m.id);
      expect(aiMemoryService.getMemories(accountId).length).toBe(0);
    });

    it('should strictly isolate memory from product data: clearing memory NEVER deletes goals or habits', () => {
      // 1. Seed goals, habits, and memories
      const goal = goalService.createGoal(accountId, { title: 'Permanent Goal' });
      const habit = habitService.createHabit(accountId, { title: 'Permanent Habit' });
      aiMemoryService.setMemory(accountId, 'context', 'temp_fact', 'Random fact');
      aiMemoryService.setMemory(accountId, 'preference', 'temp_pref', 'Random pref');

      expect(aiMemoryService.getMemories(accountId).length).toBe(2);
      expect(goalService.getGoals(accountId).length).toBe(1);
      expect(habitService.getHabits(accountId).length).toBe(1);

      // 2. Clear all AI memories
      aiMemoryService.clearAllMemories(accountId);
      expect(aiMemoryService.getMemories(accountId).length).toBe(0);

      // 3. Verify product data remains 100% intact
      const remainingGoals = goalService.getGoals(accountId);
      const remainingHabits = habitService.getHabits(accountId);

      expect(remainingGoals.length).toBe(1);
      expect(remainingGoals[0]?.id).toBe(goal.id);
      expect(remainingHabits.length).toBe(1);
      expect(remainingHabits[0]?.id).toBe(habit.id);
    });
  });
});
