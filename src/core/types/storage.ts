import type { PersonaDefinition } from './persona';
import type { Mission } from './mission';
import type { UserProgression } from './progression';

export interface QuickLinkItem {
  id: string;
  title: string;
  url: string;
  icon?: string;
}

export interface AppSettings {
  searchEngine: 'google' | 'duckduckgo' | 'brave' | 'bing' | 'ecosia';
  clockFormat: '12h' | '24h';
  showSeconds: boolean;
  soundEffectsEnabled: boolean;
  ambientEffectsEnabled: boolean;
  quoteRefreshInterval: 'hourly' | 'daily' | 'on_open';
}

export interface AppStorageSchema {
  version: number;
  activePersonaId: string;
  customPersonas: PersonaDefinition[];
  missions: Mission[];
  progression: UserProgression;
  quickLinks: QuickLinkItem[];
  settings: AppSettings;
}

export type StorageKey = keyof AppStorageSchema;

export type StorageChangeHandler<K extends StorageKey = StorageKey> = (
  changes: Partial<{ [Key in K]: AppStorageSchema[Key] }>
) => void;

export interface IStorageService {
  get<K extends StorageKey>(key: K): Promise<AppStorageSchema[K]>;
  set<K extends StorageKey>(key: K, value: AppStorageSchema[K]): Promise<void>;
  getAll(): Promise<AppStorageSchema>;
  remove(key: StorageKey): Promise<void>;
  clear(): Promise<void>;
  subscribe(handler: StorageChangeHandler): () => void;
}
