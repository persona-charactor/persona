import type { IStorageService } from '../types/storage';
import { getStorageService } from '../storage/storageService';
import { ApiClient, getApiClient } from '../api/apiClient';
import { DataManager } from '../profile/dataManager';
import type { AccountPublicDto } from '../../../backend/src/domain/account';
import type { CloudProfileDto } from '../../../backend/src/domain/cloudProfile';

export type AuthState = 'unknown' | 'anonymous' | 'authenticating' | 'authenticated' | 'expired';

export interface AuthSession {
  token: string;
  account: AccountPublicDto;
  profile: CloudProfileDto;
  savedAt: string;
}

export type AuthListener = (state: AuthState, session: AuthSession | null) => void;

const AUTH_STORAGE_KEY = 'auth_session';

export class ClientAuthService {
  private storage: IStorageService;
  private apiClient: ApiClient;
  private dataManager: DataManager;
  private currentState: AuthState = 'unknown';
  private currentSession: AuthSession | null = null;
  private listeners = new Set<AuthListener>();

  constructor(
    storage?: IStorageService,
    apiClient?: ApiClient,
    dataManager?: DataManager
  ) {
    this.storage = storage || getStorageService();
    this.dataManager = dataManager || new DataManager(this.storage);
    this.apiClient =
      apiClient ||
      getApiClient({
        getToken: async () => this.getToken()
      });
  }

  async getToken(): Promise<string | null> {
    if (this.currentSession) return this.currentSession.token;
    const session = await this.readStoredSession();
    return session ? session.token : null;
  }

  getState(): AuthState {
    return this.currentState;
  }

  getSession(): AuthSession | null {
    return this.currentSession;
  }

  async init(): Promise<AuthState> {
    const session = await this.readStoredSession();
    if (!session) {
      this.transition('anonymous', null);
      return 'anonymous';
    }

    try {
      this.currentSession = session;
      // Validate session with server
      const me = await this.apiClient.getMe();
      this.currentSession = {
        token: session.token,
        account: me.account,
        profile: me.profile,
        savedAt: new Date().toISOString()
      };
      await this.persistSession(this.currentSession);
      this.transition('authenticated', this.currentSession);
      return 'authenticated';
    } catch {
      // If server unreachable or token expired, fall back safely
      this.transition('anonymous', null);
      return 'anonymous';
    }
  }

  async signup(
    email: string,
    password: string,
    displayName?: string,
    activePersonaId?: string,
    migrateAnonymous = true
  ): Promise<AuthSession> {
    this.transition('authenticating', null);

    let anonymousState = undefined;
    if (migrateAnonymous) {
      try {
        anonymousState = await this.dataManager.exportUserData();
      } catch {
        // Fall back if export fails
      }
    }

    const result = await this.apiClient.signup({
      email,
      password,
      displayName,
      activePersonaId,
      anonymousState
    });

    const session: AuthSession = {
      token: result.token,
      account: result.account,
      profile: result.profile,
      savedAt: new Date().toISOString()
    };

    await this.persistSession(session);
    this.transition('authenticated', session);
    return session;
  }

  async login(email: string, password: string): Promise<AuthSession> {
    this.transition('authenticating', null);

    const result = await this.apiClient.login({ email, password });
    const session: AuthSession = {
      token: result.token,
      account: result.account,
      profile: result.profile,
      savedAt: new Date().toISOString()
    };

    await this.persistSession(session);
    this.transition('authenticated', session);
    return session;
  }

  async logout(): Promise<void> {
    try {
      await this.apiClient.logout();
    } catch {
      // Continue client cleanup even if network fails
    }

    await this.clearStoredSession();
    this.transition('anonymous', null);
  }

  async deleteCloudAccount(confirmation: string): Promise<void> {
    await this.apiClient.deleteAccount(confirmation);
    await this.clearStoredSession();
    this.transition('anonymous', null);
  }

  subscribe(listener: AuthListener): () => void {
    this.listeners.add(listener);
    listener(this.currentState, this.currentSession);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private transition(state: AuthState, session: AuthSession | null): void {
    this.currentState = state;
    this.currentSession = session;
    for (const listener of this.listeners) {
      listener(state, session);
    }
  }

  private async readStoredSession(): Promise<AuthSession | null> {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
        if (raw) return JSON.parse(raw);
      }
    } catch {
      // Fallback
    }
    return null;
  }

  private async persistSession(session: AuthSession): Promise<void> {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
      }
    } catch {
      // Fallback
    }
  }

  private async clearStoredSession(): Promise<void> {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      // Fallback
    }
  }
}

let clientAuthSingleton: ClientAuthService | null = null;

export function getClientAuthService(storage?: IStorageService): ClientAuthService {
  if (!clientAuthSingleton) {
    clientAuthSingleton = new ClientAuthService(storage);
  }
  return clientAuthSingleton;
}
