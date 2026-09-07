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
import type {
  ActivityEvent,
  ActivityEventType,
  GrowthSignal,
  Insight,
  Recommendation,
  DailyPlan,
  AnalyticsReport,
  NextMove,
  WeeklyReview
} from '../types/adaptive';
import type {
  CommandCenterSnapshot,
  Vision,
  CreateVisionInput,
  UpdateVisionInput,
  LifeAreaSummary,
  ScoreboardDimensions,
  JourneyTimeline,
  Reflection,
  CreateReflectionInput
} from '../types/lifeOS';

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

  // Adaptive Intelligence & Analytics (Phase 11)
  async recordActivityEvents(events: Array<{
    eventType: ActivityEventType;
    entityId: string;
    source?: 'client' | 'backend' | 'ai' | 'system';
    metadata?: Record<string, any>;
    timestamp?: string;
  }>): Promise<{ success: boolean; count: number; events: ActivityEvent[] }> {
    return this.request('/api/v1/activity/events', {
      method: 'POST',
      body: JSON.stringify({ events })
    });
  }

  async getActivitySummary(limit = 50): Promise<{ count: number; events: ActivityEvent[] }> {
    return this.request(`/api/v1/activity/summary?limit=${limit}`);
  }

  async purgeActivity(confirmation: string): Promise<{ success: boolean; purged: boolean }> {
    return this.request('/api/v1/activity/purge', {
      method: 'POST',
      body: JSON.stringify({ confirmation })
    });
  }

  async getAnalyticsReport(windowDays = 7): Promise<{ report: AnalyticsReport }> {
    return this.request(`/api/v1/adaptive/analytics?windowDays=${windowDays}`);
  }

  async getGrowthSignals(): Promise<{ count: number; signals: GrowthSignal[] }> {
    return this.request('/api/v1/adaptive/signals');
  }

  async getInsights(category?: string): Promise<{ count: number; insights: Insight[] }> {
    const qs = category ? `?category=${encodeURIComponent(category)}` : '';
    return this.request(`/api/v1/adaptive/insights${qs}`);
  }

  async dismissInsight(insightId: string): Promise<{ success: boolean; insight: Insight }> {
    return this.request(`/api/v1/adaptive/insights/${encodeURIComponent(insightId)}/dismiss`, {
      method: 'PUT'
    });
  }

  async getRecommendations(): Promise<{ count: number; recommendations: Recommendation[] }> {
    return this.request('/api/v1/adaptive/recommendations');
  }

  async acceptRecommendation(id: string): Promise<{ accepted: boolean; recommendation: Recommendation }> {
    return this.request(`/api/v1/adaptive/recommendations/${encodeURIComponent(id)}/accept`, {
      method: 'PUT'
    });
  }

  async rejectRecommendation(id: string, feedback?: string): Promise<{ rejected: boolean; recommendation: Recommendation }> {
    return this.request(`/api/v1/adaptive/recommendations/${encodeURIComponent(id)}/reject`, {
      method: 'PUT',
      body: JSON.stringify({ feedback })
    });
  }

  async dismissRecommendation(id: string): Promise<{ dismissed: boolean; recommendation: Recommendation }> {
    return this.request(`/api/v1/adaptive/recommendations/${encodeURIComponent(id)}/dismiss`, {
      method: 'PUT'
    });
  }

  async getNextMove(): Promise<{ nextMove: NextMove | null }> {
    return this.request('/api/v1/adaptive/next-move');
  }

  async getDailyPlan(date?: string): Promise<{ plan: DailyPlan | null }> {
    const qs = date ? `?date=${encodeURIComponent(date)}` : '';
    return this.request(`/api/v1/adaptive/daily-plan${qs}`);
  }

  async saveDailyPlan(plan: {
    planDate?: string;
    topPriorityTitle?: string;
    plannedMissionIds?: string[];
    plannedHabitIds?: string[];
    status?: string;
    reflectionNotes?: string;
  }): Promise<{ plan: DailyPlan }> {
    return this.request('/api/v1/adaptive/daily-plan', {
      method: 'POST',
      body: JSON.stringify(plan)
    });
  }

  async getWeeklyReview(): Promise<{ review: WeeklyReview }> {
    return this.request('/api/v1/adaptive/weekly-review');
  }

  // === Phase 12 Life OS Endpoints ===
  async getCommandCenterSnapshot(): Promise<CommandCenterSnapshot> {
    return this.request('/api/v1/life-os/snapshot');
  }

  async getVision(): Promise<{ vision: Vision | null }> {
    return this.request('/api/v1/life-os/vision');
  }

  async saveVision(vision: CreateVisionInput | UpdateVisionInput): Promise<{ vision: Vision }> {
    return this.request('/api/v1/life-os/vision', {
      method: 'PUT',
      body: JSON.stringify(vision)
    });
  }

  async getJourney(): Promise<JourneyTimeline> {
    return this.request('/api/v1/life-os/journey');
  }

  async getLifeAreas(): Promise<{ lifeAreas: LifeAreaSummary[] }> {
    return this.request('/api/v1/life-os/life-areas');
  }

  async getScoreboard(): Promise<ScoreboardDimensions> {
    return this.request('/api/v1/life-os/scoreboard');
  }

  async executeNextMoveAction(
    action: 'do_it' | 'snooze' | 'change' | 'dismiss',
    params: { milestoneId?: string; snoozeMinutes?: number } = {}
  ): Promise<{ success: boolean; action: string; nextMove: NextMove | null }> {
    return this.request('/api/v1/life-os/next-move/action', {
      method: 'POST',
      body: JSON.stringify({ action, ...params })
    });
  }

  async getReflections(period?: string): Promise<{ reflections: Reflection[] }> {
    const qs = period ? `?period=${encodeURIComponent(period)}` : '';
    return this.request(`/api/v1/life-os/reflections${qs}`);
  }

  async saveReflection(reflection: CreateReflectionInput): Promise<{ reflection: Reflection }> {
    return this.request('/api/v1/life-os/reflections', {
      method: 'POST',
      body: JSON.stringify(reflection)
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
