import { AIProviderFactory } from '../providers/providerFactory';
import { ToolRegistry } from '../tools/toolRegistry';
import { AIContextBuilder } from '../context/contextBuilder';
import { buildSystemPrompt } from '../prompts/systemPrompts';
import { AI_CONFIG } from '../../../config/constants';
import type { ToolExecutionContext } from '../tools/toolDefinition';
import type { ProposedPlan, AIRequestOptions } from '../../../domain/ai';
import { logger } from '../../../infrastructure/logging/logger';

export interface AIOrchestratorResult {
  response: string;
  toolExecutions: Array<{
    tool: string;
    arguments: Record<string, unknown>;
    result: unknown;
    error?: string;
  }>;
  proposedPlan?: ProposedPlan;
  telemetry: {
    durationMs: number;
    toolCallCount: number;
    finishReason: string;
  };
}

export class AIOrchestrator {
  private toolRegistry: ToolRegistry;

  constructor(toolRegistry?: ToolRegistry) {
    this.toolRegistry = toolRegistry || new ToolRegistry();
  }

  async chat(
    userMessage: string,
    history: Array<{ role: 'user' | 'assistant'; content: string }> = [],
    context: ToolExecutionContext,
    options: {
      style?: 'concise' | 'balanced' | 'detailed';
      provider?: string;
    } = {}
  ): Promise<AIOrchestratorResult> {
    const startTime = Date.now();
    const provider = AIProviderFactory.getProvider(options.provider);

    // 1. Build Context
    const { systemContextPrompt, contextData } = await AIContextBuilder.buildContext(context);
    const systemPrompt = buildSystemPrompt(contextData.persona.id, options.style || 'balanced');
    const combinedSystemPrompt = `${systemPrompt}\n\n${systemContextPrompt}`;

    // 2. Prepare Messages with window bounding (last 8 history messages)
    const boundedHistory = history.slice(-8);
    const messages: AIRequestOptions['messages'] = [
      { role: 'system', content: combinedSystemPrompt },
      ...boundedHistory.map((h) => ({ role: h.role, content: h.content })),
      { role: 'user', content: userMessage }
    ];

    const toolDeclarations = this.toolRegistry.getToolDeclarations();
    const toolExecutions: AIOrchestratorResult['toolExecutions'] = [];
    let iterationCount = 0;
    const maxIterations = AI_CONFIG.MAX_TOOL_CALLS_PER_TURN || 5;

    let finalResponseText = '';
    let finishReason = 'stop';

    while (iterationCount < maxIterations) {
      iterationCount++;

      const modelResponse = await provider.generateResponse({
        messages,
        tools: toolDeclarations
      });

      finishReason = modelResponse.finishReason || 'stop';

      // Check if model invoked tool calls
      if (modelResponse.toolCalls && modelResponse.toolCalls.length > 0) {
        messages.push({
          role: 'assistant',
          content: modelResponse.content || '',
          toolCalls: modelResponse.toolCalls
        });

        for (const toolCall of modelResponse.toolCalls) {
          let toolResult: unknown;
          let toolError: string | undefined;

          try {
            toolResult = await this.toolRegistry.executeTool(
              toolCall.name,
              toolCall.arguments,
              context
            );
          } catch (err) {
            toolError = err instanceof Error ? err.message : String(err);
            toolResult = { error: toolError };
          }

          toolExecutions.push({
            tool: toolCall.name,
            arguments: toolCall.arguments,
            result: toolResult,
            error: toolError
          });

          messages.push({
            role: 'tool',
            toolCallId: toolCall.name,
            content: JSON.stringify(toolResult)
          });
        }

        // Loop continues to let model process tool results
        continue;
      }

      // No tool calls; final response received
      finalResponseText = modelResponse.content || '';
      break;
    }

    if (iterationCount >= maxIterations && !finalResponseText) {
      finalResponseText = "I gathered the required directives and objectives, but reached my operation limit. Here is what I discovered: " +
        toolExecutions.map((te) => `\n• ${te.tool}: ${JSON.stringify(te.result).slice(0, 80)}...`).join('');
    }

    // Detect if final response encapsulates a ProposedPlan JSON
    let proposedPlan: ProposedPlan | undefined;
    try {
      if (finalResponseText.includes('"type": "proposed_plan"') || finalResponseText.includes('"type":"proposed_plan"')) {
        const parsed = JSON.parse(finalResponseText);
        if (parsed.plan) {
          proposedPlan = {
            id: `plan_${Date.now()}`,
            title: parsed.plan.title || 'Action Plan',
            description: parsed.plan.description || '',
            category: parsed.plan.category || 'general',
            milestones: parsed.plan.milestones || [],
            habits: parsed.plan.habits || [],
            suggestedMissions: parsed.plan.suggestedMissions || [],
            status: 'proposed'
          };
          finalResponseText = `I have formulated a strategic action plan: "${proposedPlan.title}". Review the proposed milestones and habits below to initialize it.`;
        }
      }
    } catch {
      // Normal conversational response
    }

    const durationMs = Date.now() - startTime;

    logger.info({
      message: 'AI Orchestration Turn Complete',
      provider: provider.name,
      toolCallCount: toolExecutions.length,
      durationMs
    });

    return {
      response: finalResponseText,
      toolExecutions,
      proposedPlan,
      telemetry: {
        durationMs,
        toolCallCount: toolExecutions.length,
        finishReason
      }
    };
  }
}
