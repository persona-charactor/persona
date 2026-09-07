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
import { MockAIProvider } from '../backend/src/application/ai/providers/mockProvider';
import { GeminiAIProvider } from '../backend/src/application/ai/providers/geminiProvider';
import { AIProviderFactory } from '../backend/src/application/ai/providers/providerFactory';
import { BadRequestError, NotFoundError } from '../backend/src/domain/errors';
import type { ToolExecutionContext } from '../backend/src/application/ai/tools/toolDefinition';

describe('AI Provider Abstraction & Tool Registry (Phase 10)', () => {
  let db: DatabaseConnection;
  let authService: AuthService;
  let profileService: CloudProfileService;
  let progressionService: CloudProgressionService;
  let goalService: GoalService;
  let habitService: HabitService;
  let aiMemoryService: AIMemoryService;
  let missionRepo: MissionRepository;
  let toolRegistry: ToolRegistry;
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

    const signup = await authService.signup('vigilante_ai@example.com', 'Pass12345!', 'Shadow Master');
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
  });

  describe('Tool Registry Architecture & Declarations', () => {
    it('should register exactly 37 standard domain tools', () => {
      const allTools = toolRegistry.getAllTools();
      expect(allTools.length).toBe(37);

      const toolNames = allTools.map((t) => t.name);
      expect(toolNames).toContain('get_user_profile');
      expect(toolNames).toContain('get_persona');
      expect(toolNames).toContain('get_goals');
      expect(toolNames).toContain('get_goal');
      expect(toolNames).toContain('get_milestones');
      expect(toolNames).toContain('get_habits');
      expect(toolNames).toContain('get_habit_history');
      expect(toolNames).toContain('get_missions');
      expect(toolNames).toContain('get_today');
      expect(toolNames).toContain('get_progress');
      expect(toolNames).toContain('get_activity_history');
      expect(toolNames).toContain('get_streaks');
      expect(toolNames).toContain('create_goal');
      expect(toolNames).toContain('update_goal');
      expect(toolNames).toContain('create_milestone');
      expect(toolNames).toContain('complete_milestone');
      expect(toolNames).toContain('create_habit');
      expect(toolNames).toContain('complete_habit');
      expect(toolNames).toContain('create_mission');
      expect(toolNames).toContain('complete_mission');
      // Phase 11 Adaptive Tools
      expect(toolNames).toContain('get_activity_summary');
      expect(toolNames).toContain('get_goal_progress_trends');
      expect(toolNames).toContain('get_habit_consistency');
      expect(toolNames).toContain('get_growth_signals');
      expect(toolNames).toContain('get_insights');
      expect(toolNames).toContain('get_weekly_review');
      expect(toolNames).toContain('get_personal_patterns');
      expect(toolNames).toContain('get_next_move');
      expect(toolNames).toContain('accept_recommendation');
      expect(toolNames).toContain('reject_recommendation');
      expect(toolNames).toContain('dismiss_recommendation');
      // Phase 12 Life OS Tools
      expect(toolNames).toContain('get_vision');
      expect(toolNames).toContain('update_vision');
      expect(toolNames).toContain('get_personal_journey');
      expect(toolNames).toContain('get_life_areas_summary');
      expect(toolNames).toContain('get_scoreboard_dimensions');
      expect(toolNames).toContain('manage_next_move');
    });

    it('should correctly output tool declarations for LLM function calling', () => {
      const decls = toolRegistry.getToolDeclarations();
      expect(decls.length).toBe(37);
      for (const d of decls) {
        expect(d.name).toBeDefined();
        expect(d.description).toBeDefined();
        expect(d.parameters).toBeDefined();
      }
    });

    it('should enforce strict parameter validation before executing tool', async () => {
      await expect(
        toolRegistry.executeTool('get_goal', {}, executionContext)
      ).rejects.toThrow(BadRequestError);

      await expect(
        toolRegistry.executeTool('non_existent_tool', {}, executionContext)
      ).rejects.toThrow(NotFoundError);
    });

    it('should sanitize caller arguments and protect against accountId spoofing', async () => {
      const goal = goalService.createGoal(accountId, { title: 'Authentic Goal' });

      // Injected malicious accountId in arguments must be ignored
      const spoofedArgs = {
        goalId: goal.id,
        accountId: 'malicious_hacker_account'
      };

      const result = await toolRegistry.executeTool('get_goal', spoofedArgs, executionContext) as any;
      expect(result.id).toBe(goal.id);
      expect(result.accountId).toBe(accountId);
    });
  });

  describe('Tool Execution Subsystems', () => {
    it('should execute read tools: get_user_profile and get_progress', async () => {
      const profile = await toolRegistry.executeTool('get_user_profile', {}, executionContext) as any;
      expect(profile.displayName).toBe('Shadow Master');
      expect(profile.activePersonaId).toBe('vigilante');

      const progress = await toolRegistry.executeTool('get_progress', {}, executionContext) as any;
      expect(progress.level).toBe(1);
      expect(progress.totalXp).toBe(0);
    });

    it('should execute write tools: create_goal, create_milestone, create_habit, complete_habit', async () => {
      const createdGoal = await toolRegistry.executeTool('create_goal', {
        title: 'Master WebGPU Shaders',
        category: 'craft'
      }, executionContext) as any;

      expect(createdGoal.id).toBeDefined();
      expect(createdGoal.title).toBe('Master WebGPU Shaders');

      const createdMilestone = await toolRegistry.executeTool('create_milestone', {
        goalId: createdGoal.id,
        title: 'Write WGSL Compute Shader'
      }, executionContext) as any;

      expect(createdMilestone.id).toBeDefined();
      expect(createdMilestone.title).toBe('Write WGSL Compute Shader');

      const createdHabit = await toolRegistry.executeTool('create_habit', {
        title: 'Code 45 mins',
        frequency: 'daily',
        category: 'craft'
      }, executionContext) as any;

      expect(createdHabit.id).toBeDefined();
      expect(createdHabit.title).toBe('Code 45 mins');

      const completedHabit = await toolRegistry.executeTool('complete_habit', {
        habitId: createdHabit.id
      }, executionContext) as any;

      expect(completedHabit.currentStreak).toBe(1);
    });

    it('should execute missions write tools: create_mission, complete_mission', async () => {
      const mission = await toolRegistry.executeTool('create_mission', {
        title: 'Synthesize Neural Matrix',
        xpReward: 75,
        category: 'craft'
      }, executionContext) as any;

      expect(mission.id).toBeDefined();
      expect(mission.title).toBe('Synthesize Neural Matrix');

      const completion = await toolRegistry.executeTool('complete_mission', {
        missionId: mission.clientMissionId
      }, executionContext) as any;

      expect(completion.mission.completed).toBe(true);
      expect(completion.xpAwarded).toBe(75);
    });
  });

  describe('AI Provider Abstraction', () => {
    it('MockAIProvider should produce deterministic reasoning responses', async () => {
      const mockProvider = new MockAIProvider();

      const result = await mockProvider.generateResponse({
        messages: [
          { role: 'system', content: 'You are The Vigilante.' },
          { role: 'user', content: 'What should I focus on today?' }
        ],
        tools: toolRegistry.getToolDeclarations()
      });

      expect(result.content).toBeDefined();
      expect(result.toolCalls?.length).toBeGreaterThan(0);
      expect(result.toolCalls?.[0]?.name).toBe('get_today');
    });

    it('MockAIProvider should synthesize proposed plan when user asks for a roadmap', async () => {
      const mockProvider = new MockAIProvider();

      const result = await mockProvider.generateResponse({
        messages: [
          { role: 'system', content: 'You are The Strategist.' },
          { role: 'user', content: 'Break down my goal to master Docker' }
        ],
        tools: toolRegistry.getToolDeclarations()
      });

      const parsed = JSON.parse(result.content);
      expect(parsed.type).toBe('proposed_plan');
      expect(parsed.plan.title).toContain('Docker');
      expect(parsed.plan.milestones.length).toBe(4);
    });

    it('AIProviderFactory should instantiate correct provider based on configuration', () => {
      const mock = AIProviderFactory.getProvider('mock');
      expect(mock.id).toBe('mock');

      const gemini = AIProviderFactory.getProvider('gemini');
      expect(gemini.id).toBe('gemini');
    });

    it('GeminiAIProvider should instantiate with given key and model', () => {
      const geminiProvider = new GeminiAIProvider('dummy-key', 'gemini-1.5-pro');
      expect(geminiProvider.id).toBe('gemini');
    });
  });
});
