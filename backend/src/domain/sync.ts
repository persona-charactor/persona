import type { CloudProfileDto } from './cloudProfile';
import type { CloudMissionDto } from './missions';
import type { CloudProgressionDto } from './progression';

/**
 * Synchronization Protocol Domain Types
 */

export type SyncEntityType = 'profile' | 'preferences' | 'mission' | 'progression';
export type SyncOperationType = 'create' | 'update' | 'delete' | 'upsert';

export interface SyncOperation<T = unknown> {
  id: string;               // Unique idempotency key (UUID)
  entityType: SyncEntityType;
  entityId: string;
  operation: SyncOperationType;
  payload: T;
  clientTimestamp: string;  // ISO 8601
}

export interface SyncConflict {
  entityType: SyncEntityType;
  entityId: string;
  resolution: 'server_wins' | 'client_wins' | 'merged';
  reason: string;
  serverState?: unknown;
}

export interface SyncPushRequest {
  operations: SyncOperation[];
  lastSyncedAt?: string;
}

export interface SyncPushResponse {
  processedIds: string[];
  conflicts: SyncConflict[];
  serverTimestamp: string;
}

export interface SyncPullResponse {
  profile: CloudProfileDto | null;
  preferences: unknown | null;
  missions: CloudMissionDto[];
  progression: CloudProgressionDto | null;
  serverTimestamp: string;
}

export interface SyncBatchRequest {
  push?: SyncPushRequest;
  pull?: boolean;
}

export interface SyncBatchResponse {
  pushResult?: SyncPushResponse;
  pullResult?: SyncPullResponse;
  serverTimestamp: string;
}
