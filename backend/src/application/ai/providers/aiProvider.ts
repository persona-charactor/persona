import type { AIRequestOptions, AIResponse } from '../../../domain/ai';

export interface AIProvider {
  readonly id: string;
  readonly name: string;
  generateResponse(options: AIRequestOptions): Promise<AIResponse>;
}
