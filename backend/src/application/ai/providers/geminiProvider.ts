import type { AIProvider } from './aiProvider';
import type { AIRequestOptions, AIResponse, ToolCallRequest } from '../../../domain/ai';
import { AI_CONFIG } from '../../../config/constants';

export class GeminiAIProvider implements AIProvider {
  readonly id = 'gemini';
  readonly name = 'Google Gemini 2.0 / 1.5 Flash';

  private apiKey: string;
  private model: string;

  constructor(apiKey?: string, model?: string) {
    this.apiKey = apiKey || process.env.GEMINI_API_KEY || process.env.PERSONA_AI_API_KEY || '';
    this.model = model || process.env.GEMINI_MODEL || 'gemini-1.5-flash';
  }

  async generateResponse(options: AIRequestOptions): Promise<AIResponse> {
    if (!this.apiKey) {
      throw new Error('Gemini API key is not configured. Set GEMINI_API_KEY in your environment or use the mock provider.');
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${this.model}:generateContent?key=${this.apiKey}`;

    // Convert messages to Gemini format
    const contents: Array<{
      role: 'user' | 'model';
      parts: Array<{ text?: string; functionCall?: { name: string; args: Record<string, unknown> }; functionResponse?: { name: string; response: Record<string, unknown> } }>;
    }> = [];

    let systemInstruction: string | undefined;

    for (const msg of options.messages) {
      if (msg.role === 'system') {
        systemInstruction = (systemInstruction ? systemInstruction + '\n\n' : '') + msg.content;
      } else if (msg.role === 'user') {
        contents.push({
          role: 'user',
          parts: [{ text: msg.content }]
        });
      } else if (msg.role === 'assistant') {
        if (msg.toolCalls && msg.toolCalls.length > 0) {
          contents.push({
            role: 'model',
            parts: msg.toolCalls.map((tc) => ({
              functionCall: {
                name: tc.name,
                args: tc.arguments
              }
            }))
          });
        } else {
          contents.push({
            role: 'model',
            parts: [{ text: msg.content }]
          });
        }
      } else if (msg.role === 'tool') {
        let parsedResult: Record<string, unknown>;
        try {
          parsedResult = JSON.parse(msg.content);
        } catch {
          parsedResult = { result: msg.content };
        }

        contents.push({
          role: 'user',
          parts: [{
            functionResponse: {
              name: msg.toolCallId || 'tool_response',
              response: parsedResult
            }
          }]
        });
      }
    }

    // Build tool declarations if tools were provided
    const tools = options.tools && options.tools.length > 0 ? [{
      functionDeclarations: options.tools.map((t) => ({
        name: t.name,
        description: t.description,
        parameters: t.parameters
      }))
    }] : undefined;

    const requestBody: Record<string, unknown> = {
      contents,
      generationConfig: {
        temperature: options.temperature !== undefined ? options.temperature : 0.7,
        maxOutputTokens: options.maxTokens || 1024
      }
    };

    if (systemInstruction) {
      requestBody.systemInstruction = {
        parts: [{ text: systemInstruction }]
      };
    }

    if (tools) {
      requestBody.tools = tools;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), AI_CONFIG?.TIMEOUT_MS || 15000);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
        signal: controller.signal
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Gemini API error (${response.status}): ${errorText}`);
      }

      const data = await response.json();
      const candidate = data.candidates?.[0];
      if (!candidate) {
        return {
          content: "I didn't receive a response from the model. How can I assist you with your missions or goals?",
          finishReason: 'stop'
        };
      }

      const parts = candidate.content?.parts || [];
      let textContent = '';
      const toolCalls: ToolCallRequest[] = [];

      for (const part of parts) {
        if (part.text) {
          textContent += part.text;
        }
        if (part.functionCall) {
          toolCalls.push({
            id: `call_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
            name: part.functionCall.name,
            arguments: part.functionCall.args || {}
          });
        }
      }

      return {
        content: textContent,
        toolCalls: toolCalls.length > 0 ? toolCalls : undefined,
        finishReason: toolCalls.length > 0 ? 'tool_calls' : 'stop',
        usage: data.usageMetadata ? {
          promptTokens: data.usageMetadata.promptTokenCount || 0,
          completionTokens: data.usageMetadata.candidatesTokenCount || 0,
          totalTokens: data.usageMetadata.totalTokenCount || 0
        } : undefined
      };
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') {
        throw new Error('AI provider request timed out after 15 seconds');
      }
      throw err;
    } finally {
      clearTimeout(timeoutId);
    }
  }
}
