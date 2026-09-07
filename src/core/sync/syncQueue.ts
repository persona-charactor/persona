import type { SyncOperation, SyncEntityType, SyncOperationType } from '../../../backend/src/domain/sync';

const QUEUE_STORAGE_KEY = 'persona_sync_queue';

export class SyncQueue {
  private inMemoryQueue: SyncOperation[] = [];

  constructor() {
    this.loadFromStorage();
  }

  enqueue<T>(
    entityType: SyncEntityType,
    entityId: string,
    operation: SyncOperationType,
    payload: T
  ): SyncOperation<T> {
    const id = `op_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    const op: SyncOperation<T> = {
      id,
      entityType,
      entityId,
      operation,
      payload,
      clientTimestamp: new Date().toISOString()
    };

    this.inMemoryQueue.push(op as SyncOperation);
    this.saveToStorage();
    return op;
  }

  getPending(): SyncOperation[] {
    return [...this.inMemoryQueue];
  }

  remove(operationIds: string[]): void {
    const removeSet = new Set(operationIds);
    this.inMemoryQueue = this.inMemoryQueue.filter((op) => !removeSet.has(op.id));
    this.saveToStorage();
  }

  clear(): void {
    this.inMemoryQueue = [];
    this.saveToStorage();
  }

  private loadFromStorage(): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = window.localStorage.getItem(QUEUE_STORAGE_KEY);
        if (raw) {
          this.inMemoryQueue = JSON.parse(raw);
        }
      }
    } catch {
      this.inMemoryQueue = [];
    }
  }

  private saveToStorage(): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(this.inMemoryQueue));
      }
    } catch {
      // Ignore
    }
  }
}

export const syncQueue = new SyncQueue();
