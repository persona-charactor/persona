export type AIMemoryType = 'preference' | 'intention' | 'objective' | 'principle' | 'context';

export interface AIMemoryItem {
  id: string;
  accountId?: string;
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

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  toolExecutions?: Array<{
    tool: string;
    arguments: Record<string, unknown>;
    result: unknown;
  }>;
  proposedPlan?: ProposedPlan;
}

export interface AISettings {
  enabled: boolean;
  style: 'concise' | 'balanced' | 'detailed';
  voiceEnabled: boolean;
  memoryEnabled: boolean;
  provider: 'mock' | 'gemini';
}
