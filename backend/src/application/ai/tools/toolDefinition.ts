import type { GoalService } from '../../goalService';
import type { HabitService } from '../../habitService';
import type { MissionRepository } from '../../../infrastructure/repositories/missionRepository';
import type { CloudProgressionService } from '../../progressionService';
import type { CloudProfileService } from '../../profileService';
import type { AIMemoryService } from '../../aiMemoryService';
import type { ActivityService } from '../../activityService';
import type { AnalyticsService } from '../../analyticsService';
import type { SignalDetectionService } from '../../signalDetectionService';
import type { InsightService } from '../../insightService';
import type { RecommendationService } from '../../recommendationService';
import type { PersonalizationService } from '../../personalizationService';
import type { AdaptivePlanningService } from '../../adaptivePlanningService';
import type { VisionService } from '../../visionService';
import type { JourneyService } from '../../journeyService';
import type { ReflectionService } from '../../reflectionService';
import type { LifeOSService } from '../../lifeOSService';

export interface ToolExecutionContext {
  accountId: string;
  services: {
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
  };
}

export type ToolType = 'read' | 'write';

export interface ToolDefinition {
  name: string;
  description: string;
  type: ToolType;
  parameters: {
    type: 'object';
    properties: Record<string, {
      type: string;
      description: string;
      enum?: string[];
      items?: Record<string, unknown>;
    }>;
    required?: string[];
  };
  execute: (args: Record<string, unknown>, context: ToolExecutionContext) => Promise<unknown>;
}
