import type {
  SignupResult,
  LoginResult
} from '../../../backend/src/application/authService';
import type { CloudProfileDto } from '../../../backend/src/domain/cloudProfile';
import type { CloudProgressionDto } from '../../../backend/src/domain/progression';
import type {
  SyncPushRequest,
  SyncPushResponse,
  SyncPullResponse,
  SyncBatchRequest,
  SyncBatchResponse
} from '../../../backend/src/domain/sync';
import type { PersonaExportV1 } from '../types/profile';

export interface ApiClientConfig {
  baseUrl?: string;
  getToken?: () => Promise<string | null>;
  timeoutMs?: number;
}

export class ApiError extends Error {
  readonly statusCode: number;
  readonly code: string;
  readonly details?: unknown;

  constructor(statusCode: number, code: string, message: string, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

export class ApiClient {
  private baseUrl: string;
  private getToken: () => Promise<string | null>;
  private timeoutMs: number;

  constructor(config: ApiClientConfig = {}) {
    this.baseUrl = config.baseUrl || 'http://localhost:3001';
    this.getToken = config.getToken || (async () => null);
    this.timeoutMs = config.timeoutMs || 10000;
  }

  async getAuthToken(): Promise<string | null> {
    return this.getToken();
  }

  async post<T>(path: string, body?: unknown): Promise<T> {
    return this.request<T>(path, {
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined
    });
  }

  private async request<T>(path: string, options: RequestInit = {}): Promise<T> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeoutMs);

    const token = await this.getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...((options.headers as Record<string, string>) || {})
    };

    try {
      const response = await fetch(`${this.baseUrl}${path}`, {
        ...options,
        headers,
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        let errorCode = 'API_ERROR';
        let errorMessage = `HTTP Error ${response.status}: ${response.statusText}`;
        let errorDetails: unknown = undefined;

        try {
          const errorBody = await response.json();
          if (errorBody && errorBody.error) {
            errorCode = errorBody.error.code || errorCode;
            errorMessage = errorBody.error.message || errorMessage;
            errorDetails = errorBody.error.details;
          }
        } catch {
          // Response body was not JSON
        }

        throw new ApiError(response.status, errorCode, errorMessage, errorDetails);
      }

      return (await response.json()) as T;
    } catch (err) {
      clearTimeout(timeoutId);
      if (err instanceof ApiError) throw err;
      if ((err as Error)?.name === 'AbortError') {
        throw new ApiError(408, 'REQUEST_TIMEOUT', 'The backend server took too long to respond.');
      }
      throw new ApiError(0, 'NETWORK_ERROR', (err as Error)?.message || 'Failed to connect to backend.');
    }
  }

  // Health
  async health(): Promise<{ status: string; uptimeSeconds: number; timestamp: string }> {
    return this.request('/health');
  }

  // Auth
  async signup(payload: {
    email: string;
    password: string;
    displayName?: string;
    activePersonaId?: string;
    anonymousState?: PersonaExportV1;
  }): Promise<SignupResult> {
    return this.request('/api/v1/auth/signup', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }

  async login(payload: { email: string; password: string }): Promise<LoginResult> {
    return this.request('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }

  async logout(): Promise<{ success: boolean; message: string }> {
    return this.request('/api/v1/auth/logout', { method: 'POST' });
  }

  async getMe(): Promise<{ account: any; profile: CloudProfileDto }> {
    return this.request('/api/v1/auth/me');
  }

  // Profile
  async getProfile(): Promise<CloudProfileDto> {
    return this.request('/api/v1/profile');
  }

  async updateProfile(updates: { displayName?: string; activePersonaId?: string }): Promise<CloudProfileDto> {
    return this.request('/api/v1/profile', {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
  }

  async deleteAccount(confirmation: string): Promise<{ success: boolean }> {
    return this.request('/api/v1/profile', {
      method: 'DELETE',
      body: JSON.stringify({ confirmation })
    });
  }

  // Progression
  async getProgression(): Promise<CloudProgressionDto> {
    return this.request('/api/v1/progression');
  }

  async updateProgression(payload: {
    totalXp: number;
    level?: number;
    currentStreak?: number;
    longestStreak?: number;
    lastActiveDate?: string;
    completedMissionsCount?: number;
  }): Promise<CloudProgressionDto> {
    return this.request('/api/v1/progression', {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
  }

  // Sync
  async syncPush(request: SyncPushRequest): Promise<SyncPushResponse> {
    return this.request('/api/v1/sync/push', {
      method: 'POST',
      body: JSON.stringify(request)
    });
  }

  async syncPull(): Promise<SyncPullResponse> {
    return this.request('/api/v1/sync/pull');
  }

  async syncBatch(request: SyncBatchRequest): Promise<SyncBatchResponse> {
    return this.request('/api/v1/sync/batch', {
      method: 'POST',
      body: JSON.stringify(request)
    });
  }
}

let defaultApiClient: ApiClient | null = null;

export function getApiClient(config?: ApiClientConfig): ApiClient {
  if (!defaultApiClient || config) {
    defaultApiClient = new ApiClient(config);
  }
  return defaultApiClient;
}
