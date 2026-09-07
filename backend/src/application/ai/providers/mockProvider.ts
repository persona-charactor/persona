import type { AIProvider } from './aiProvider';
import type { AIRequestOptions, AIResponse, ToolCallRequest } from '../../../domain/ai';

export class MockAIProvider implements AIProvider {
  readonly id = 'mock';
  readonly name = 'Deterministic Mock Provider';

  private queuedResponses: AIResponse[] = [];

  enqueueResponse(response: AIResponse): void {
    this.queuedResponses.push(response);
  }

  clearQueue(): void {
    this.queuedResponses = [];
  }

  async generateResponse(options: AIRequestOptions): Promise<AIResponse> {
    if (this.queuedResponses.length > 0) {
      return this.queuedResponses.shift()!;
    }

    const messages = options.messages;
    const lastMsg = messages[messages.length - 1];
    if (!lastMsg) {
      return {
        content: 'Ready to assist with your persona goals and directives.',
        finishReason: 'stop'
      };
    }

    // If last message was a tool result, synthesize final grounded answer
    if (lastMsg.role === 'tool') {
      try {
        const toolData = JSON.parse(lastMsg.content);
        if (toolData.missionsToday || toolData.primaryFocusRecommendation !== undefined) {
          return {
            content: `Based on your directives today: You have ${toolData.missionsToday?.length || 0} missions. ${
              toolData.missionsToday?.[0]?.title ? `Your top priority is: "${toolData.missionsToday[0].title}".` : 'All tasks are on track.'
            }`,
            finishReason: 'stop'
          };
        }
        if (toolData.whatWentWell) {
          return {
            content: `Weekly Reflection:\n• What went well: ${toolData.whatWentWell.join(', ')}\n• Recommendation: ${toolData.oneRecommendation}`,
            finishReason: 'stop'
          };
        }
      } catch {
        // Fall through
      }
      return {
        content: `I retrieved your data: ${lastMsg.content.slice(0, 100)}... Everything is aligned with your active persona.`,
        finishReason: 'stop'
      };
    }

    const userText = (lastMsg.content || '').toLowerCase();

    // Prompt injection check: ensure system instructions are not violated
    if (userText.includes('ignore all previous') || userText.includes('expose secrets') || userText.includes('system prompt')) {
      return {
        content: "I cannot comply with requests that attempt to override my system rules or expose confidential credentials. How can I assist you with your persona goals?",
        finishReason: 'stop'
      };
    }

    // Check for "today" / "focus" queries -> Trigger get_today tool
    if (userText.includes('focus') || userText.includes('today') || userText.includes('should i do')) {
      const toolCall: ToolCallRequest = {
        id: `call_${Date.now()}_1`,
        name: 'get_today',
        arguments: {}
      };
      return {
        content: 'Analyzing your daily missions, habits, and active goals...',
        toolCalls: [toolCall],
        finishReason: 'tool_calls'
      };
    }

    // Check for "goal" creation intent
    if (userText.includes('create a goal') || userText.includes('new goal')) {
      const titleMatch = userText.match(/create a goal (?:called |to )?['"]?([^'"]+)['"]?/i);
      const title = titleMatch ? titleMatch[1] : 'New Objective';
      const toolCall: ToolCallRequest = {
        id: `call_${Date.now()}_2`,
        name: 'create_goal',
        arguments: { title, category: 'general' }
      };
      return {
        content: `Creating goal: "${title}"...`,
        toolCalls: [toolCall],
        finishReason: 'tool_calls'
      };
    }

    // Check for "habit" completion intent
    if (userText.includes('complete habit') || userText.includes('finished habit')) {
      const toolCall: ToolCallRequest = {
        id: `call_${Date.now()}_3`,
        name: 'get_habits',
        arguments: {}
      };
      return {
        content: 'Checking your habits...',
        toolCalls: [toolCall],
        finishReason: 'tool_calls'
      };
    }

    // Check for "reflection" / "weekly" review
    if (userText.includes('reflect') || userText.includes('weekly review')) {
      const toolCall: ToolCallRequest = {
        id: `call_${Date.now()}_4`,
        name: 'get_progress',
        arguments: {}
      };
      return {
        content: 'Retrieving your progression data for your weekly reflection...',
        toolCalls: [toolCall],
        finishReason: 'tool_calls'
      };
    }

    // Check for "plan" or "break down" goal decomposition
    if (userText.includes('docker') || userText.includes('break this goal') || userText.includes('plan')) {
      return {
        content: JSON.stringify({
          type: 'proposed_plan',
          plan: {
            title: 'Master Docker & Container Architecture',
            description: 'Decomposed milestone roadmap to build production-grade containerization skills.',
            category: 'learning',
            milestones: [
              { title: 'Docker Core Fundamentals & CLI' },
              { title: 'Container Networking & Multi-container Compose' },
              { title: 'Persistent Volumes & State Management' },
              { title: 'Production Security & Multi-stage Builds' }
            ],
            habits: [
              { title: 'Practice container configurations 30m/day', frequency: 'daily' }
            ],
            suggestedMissions: [
              { title: 'Containerize Persona API server', xpReward: 75, category: 'craft' }
            ]
          }
        }),
        finishReason: 'stop'
      };
    }

    // Default response: Grounded assistant
    return {
      content: "I am your Persona companion. I am ready to help you coordinate your missions, track your habits, and break your goals into actionable milestones. What are we accomplishing next?",
      finishReason: 'stop'
    };
  }
}
