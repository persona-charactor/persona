import type { Router } from '../router';
import { AIOrchestrator } from '../../application/ai/orchestrator/aiOrchestrator';
import type { AIMemoryService } from '../../application/aiMemoryService';
import type { GoalService } from '../../application/goalService';
import type { HabitService } from '../../application/habitService';
import type { MissionRepository } from '../../infrastructure/repositories/missionRepository';
import type { CloudProgressionService } from '../../application/progressionService';
import type { CloudProfileService } from '../../application/profileService';
import type { ActivityService } from '../../application/activityService';
import type { AnalyticsService } from '../../application/analyticsService';
import type { SignalDetectionService } from '../../application/signalDetectionService';
import type { InsightService } from '../../application/insightService';
import type { RecommendationService } from '../../application/recommendationService';
import type { PersonalizationService } from '../../application/personalizationService';
import type { AdaptivePlanningService } from '../../application/adaptivePlanningService';
import type { VisionService } from '../../application/visionService';
import type { JourneyService } from '../../application/journeyService';
import type { ReflectionService } from '../../application/reflectionService';
import type { LifeOSService } from '../../application/lifeOSService';
import { requireAuth } from '../middleware/authMiddleware';
import { BadRequestError } from '../../domain/errors';

export interface AIRoutesServices {
  goalService: GoalService;
  habitService: HabitService;
  missionRepo: MissionRepository;
  progressionService: CloudProgressionService;
  profileService: CloudProfileService;
  aiMemoryService: AIMemoryService;
  activityService?: ActivityService;
  analyticsService?: AnalyticsService;
  signalDetectionService?: SignalDetectionService;
  insightService?: InsightService;
  recommendationService?: RecommendationService;
  personalizationService?: PersonalizationService;
  adaptivePlanningService?: AdaptivePlanningService;
  visionService?: VisionService;
  journeyService?: JourneyService;
  reflectionService?: ReflectionService;
  lifeOSService?: LifeOSService;
}

export function registerAIRoutes(router: Router, services: AIRoutesServices): void {
  const orchestrator = new AIOrchestrator();

  router.post('/api/v1/ai/chat', requireAuth, async (req, res) => {
    const user = req.user!;
    const { message, history, style, provider } = req.body || {};

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      throw new BadRequestError('User message cannot be empty');
    }

    const context = {
      accountId: user.accountId,
      services
    };

    const result = await orchestrator.chat(
      message.trim(),
      Array.isArray(history) ? history : [],
      context,
      {
        style: style === 'concise' || style === 'detailed' ? style : 'balanced',
        provider
      }
    );

    res.json(200, result);
  });

  router.get('/api/v1/ai/memories', requireAuth, async (req, res) => {
    const user = req.user!;
    const memories = services.aiMemoryService.getMemories(user.accountId);
    res.json(200, { memories });
  });

  router.post('/api/v1/ai/memories', requireAuth, async (req, res) => {
    const user = req.user!;
    const { type, key, content } = req.body || {};
    const memory = services.aiMemoryService.setMemory(
      user.accountId,
      type || 'preference',
      key,
      content
    );
    res.json(201, { memory });
  });

  router.delete('/api/v1/ai/memories/:id', requireAuth, async (req, res) => {
    const user = req.user!;
    const memoryId = req.params.id || '';
    services.aiMemoryService.deleteMemory(user.accountId, memoryId);
    res.json(200, { success: true, message: `Memory ${memoryId} deleted` });
  });

  router.delete('/api/v1/ai/memories', requireAuth, async (req, res) => {
    const user = req.user!;
    services.aiMemoryService.clearAllMemories(user.accountId);
    res.json(200, { success: true, message: 'All AI memories cleared' });
  });
}
