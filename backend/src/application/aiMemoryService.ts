import { randomUUID } from 'node:crypto';
import { DatabaseConnection } from '../database/connection';
import { AIMemoryRepository } from '../infrastructure/repositories/aiMemoryRepository';
import { BadRequestError } from '../domain/errors';
import type { AIMemoryItem, AIMemoryType } from '../domain/ai';

export class AIMemoryService {
  private memoryRepo: AIMemoryRepository;

  constructor(db?: DatabaseConnection) {
    this.memoryRepo = new AIMemoryRepository(db);
  }

  getMemories(accountId: string): AIMemoryItem[] {
    if (!accountId) throw new BadRequestError('Account ID is required');
    return this.memoryRepo.findByAccountId(accountId);
  }

  setMemory(
    accountId: string,
    type: AIMemoryType,
    key: string,
    content: string
  ): AIMemoryItem {
    if (!accountId) throw new BadRequestError('Account ID is required');
    if (!key || key.trim().length === 0) throw new BadRequestError('Memory key cannot be empty');
    if (!content || content.trim().length === 0) throw new BadRequestError('Memory content cannot be empty');

    // Sensitive data protection: Reject attempts to store medical, financial, or credential patterns
    const lowerContent = content.toLowerCase();
    const sensitiveWords = ['credit card', 'cvv', 'ssn', 'password', 'diagnosis', 'medical record', 'prescribed'];
    for (const word of sensitiveWords) {
      if (lowerContent.includes(word)) {
        throw new BadRequestError(`Cannot store sensitive information containing '${word}' in AI memory`);
      }
    }

    const now = new Date().toISOString();
    const existing = this.memoryRepo.findByKey(accountId, key.trim());

    const memory: AIMemoryItem = {
      id: existing ? existing.id : randomUUID(),
      accountId,
      type,
      key: key.trim(),
      content: content.trim(),
      createdAt: existing ? existing.createdAt : now,
      updatedAt: now
    };

    this.memoryRepo.upsert(memory);
    return memory;
  }

  deleteMemory(accountId: string, id: string): void {
    if (!accountId) throw new BadRequestError('Account ID is required');
    this.memoryRepo.delete(accountId, id);
  }

  clearAllMemories(accountId: string): void {
    if (!accountId) throw new BadRequestError('Account ID is required');
    this.memoryRepo.deleteAll(accountId);
  }
}
