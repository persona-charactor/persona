import type { AIProvider } from './aiProvider';
import { MockAIProvider } from './mockProvider';
import { GeminiAIProvider } from './geminiProvider';
import { getEnv } from '../../../config/env';

export class AIProviderFactory {
  private static instance: AIProvider | null = null;

  static getProvider(overrideProvider?: string): AIProvider {
    if (overrideProvider === 'mock') {
      return new MockAIProvider();
    }
    if (overrideProvider === 'gemini') {
      return new GeminiAIProvider();
    }

    if (!this.instance) {
      const env = getEnv();
      if (env.AI_PROVIDER === 'gemini' && env.GEMINI_API_KEY) {
        this.instance = new GeminiAIProvider(env.GEMINI_API_KEY, env.AI_MODEL);
      } else {
        this.instance = new MockAIProvider();
      }
    }

    return this.instance;
  }

  static resetForTesting(mockInstance?: AIProvider): void {
    this.instance = mockInstance || null;
  }
}
