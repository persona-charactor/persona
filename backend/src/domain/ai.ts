/**
 * AI Intelligence & Companion Domain Types
 */

export type AIMemoryType = 'preference' | 'intention' | 'objective' | 'principle' | 'context';

export interface AIMemoryItem {
  id: string;
  accountId: string;
  type: AIMemoryType;
  key: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProposedPlan {
  id: string;
  title: string;
  description: string;
  category: string;
  milestones: Array<{
    title: string;
    dueDate?: string;
  }>;
  habits: Array<{
    title: string;
    frequency: 'daily' | 'weekly';
  }>;
  suggestedMissions: Array<{
    title: string;
    xpReward: number;
    category: string;
  }>;
  status: 'proposed' | 'accepted' | 'rejected';
}

export interface TodaySummary {
  date: string;
  missionsToday: Array<{
    id: string;
    title: string;
    completed: boolean;
    xpReward: number;
    category: string;
  }>;
  habitsToday: Array<{
    id: string;
    title: string;
    completed: boolean;
    streak: number;
  }>;
  activeGoals: Array<{
    id: string;
    title: string;
    totalMilestones: number;
    completedMilestones: number;
  }>;
  currentStreak: number;
  totalXp: number;
  level: number;
  primaryFocusRecommendation?: string;
}

export interface WeeklyReflection {
  period: string;
  completedMissionsCount: number;
  habitConsistencyPercent: number;
  goalProgressPercent: number;
  whatWentWell: string[];
  whatFellBehind: string[];
  whatMattersNext: string[];
  oneRecommendation: string;
}

export interface ToolCallRequest {
  id: string;
  name: string;
  arguments: Record<string, unknown>;
}

export interface ToolCallResult {
  toolCallId: string;
  name: string;
  result: unknown;
  error?: string;
}

export interface AIRequestOptions {
  messages: Array<{
    role: 'system' | 'user' | 'assistant' | 'tool';
    content: string;
    toolCallId?: string;
    toolCalls?: ToolCallRequest[];
  }>;
  tools?: Array<{
    name: string;
    description: string;
    parameters: Record<string, unknown>;
  }>;
  temperature?: number;
  maxTokens?: number;
}

export interface AIResponse {
  content: string;
  toolCalls?: ToolCallRequest[];
  finishReason?: 'stop' | 'tool_calls' | 'length' | 'error';
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

export interface AIContextData {
  persona: {
    id: string;
    name: string;
    philosophy?: string;
    traits?: string[];
  };
  profile: {
    displayName: string;
    tier: string;
  };
  today: TodaySummary;
  progression: {
    totalXp: number;
    level: number;
    currentStreak: number;
    longestStreak: number;
  };
  memories: AIMemoryItem[];
  recentGoals: Array<{
    id: string;
    title: string;
    status: string;
    milestones: Array<{ title: string; completed: boolean }>;
  }>;
  adaptiveInsights?: Array<{
    id: string;
    category: string;
    title: string;
    fact: string;
    inference: string;
    suggestion: string;
  }>;
  growthSignals?: Array<{
    signalType: string;
    confidence: string;
  }>;
  recentAnalytics?: {
    missionCompletionRate: number;
    habitConsistencyRate: number;
    activeGoals: number;
  };
}
