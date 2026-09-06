import type {
  AppStorageSchema,
  IStorageService,
  StorageChangeHandler,
  StorageKey
} from '../types/storage';
import { APP_STORAGE_KEY, DEFAULT_STORAGE_DATA } from '../constants/defaults';
import { isChromeExtension } from '../utils/platform';
import { safeJsonParse, validateStorageData } from '../utils/validation';

/**
 * Production Adapter utilizing Chrome Extension Manifest V3 chrome.storage.local
 */
export class ChromeStorageAdapter implements IStorageService {
  async getAll(): Promise<AppStorageSchema> {
    return new Promise((resolve) => {
      try {
        chrome.storage.local.get(APP_STORAGE_KEY, (result) => {
          if (chrome.runtime.lastError || !result[APP_STORAGE_KEY]) {
            resolve({ ...DEFAULT_STORAGE_DATA });
            return;
          }
          resolve(validateStorageData(result[APP_STORAGE_KEY]));
        });
      } catch {
        resolve({ ...DEFAULT_STORAGE_DATA });
      }
    });
  }

  async get<K extends StorageKey>(key: K): Promise<AppStorageSchema[K]> {
    const all = await this.getAll();
    return all[key];
  }

  async set<K extends StorageKey>(key: K, value: AppStorageSchema[K]): Promise<void> {
    const current = await this.getAll();
    const updated: AppStorageSchema = {
      ...current,
      [key]: value
    };

    return new Promise((resolve, reject) => {
      try {
        chrome.storage.local.set({ [APP_STORAGE_KEY]: updated }, () => {
          if (chrome.runtime.lastError) {
            reject(new Error(chrome.runtime.lastError.message));
            return;
          }
          resolve();
        });
      } catch (err) {
        reject(err);
      }
    });
  }

  async remove(key: StorageKey): Promise<void> {
    const current = await this.getAll();
    const updated: AppStorageSchema = {
      ...current,
      [key]: DEFAULT_STORAGE_DATA[key]
    };

    return new Promise((resolve, reject) => {
      try {
        chrome.storage.local.set({ [APP_STORAGE_KEY]: updated }, () => {
          if (chrome.runtime.lastError) {
            reject(new Error(chrome.runtime.lastError.message));
            return;
          }
          resolve();
        });
      } catch (err) {
        reject(err);
      }
    });
  }

  async clear(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        chrome.storage.local.set({ [APP_STORAGE_KEY]: { ...DEFAULT_STORAGE_DATA } }, () => {
          if (chrome.runtime.lastError) {
            reject(new Error(chrome.runtime.lastError.message));
            return;
          }
          resolve();
        });
      } catch (err) {
        reject(err);
      }
    });
  }

  subscribe(handler: StorageChangeHandler): () => void {
    const listener = (
      changes: { [key: string]: chrome.storage.StorageChange },
      areaName: string
    ) => {
      if (areaName === 'local' && changes[APP_STORAGE_KEY]) {
        const change = changes[APP_STORAGE_KEY];
        const newValue = validateStorageData(change?.newValue);
        handler(newValue);
      }
    };

    try {
      chrome.storage.onChanged.addListener(listener);
      return () => {
        chrome.storage.onChanged.removeListener(listener);
      };
    } catch {
      return () => {};
    }
  }
}

/**
 * Development & Browser Preview Adapter utilizing window.localStorage
 * with in-memory fallback if localStorage is restricted.
 */
export class LocalStorageAdapter implements IStorageService {
  private memoryCache: AppStorageSchema | null = null;
  private listeners: Set<StorageChangeHandler> = new Set();

  private isLocalStorageAvailable(): boolean {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return false;
      const testKey = '__storage_test__';
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      return true;
    } catch {
      return false;
    }
  }

  async getAll(): Promise<AppStorageSchema> {
    if (this.isLocalStorageAvailable()) {
      try {
        const raw = window.localStorage.getItem(APP_STORAGE_KEY);
        if (!raw) {
          const initial = { ...DEFAULT_STORAGE_DATA };
          window.localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(initial));
          return initial;
        }
        return validateStorageData(safeJsonParse(raw, DEFAULT_STORAGE_DATA));
      } catch {
        // Fall through to memory
      }
    }

    if (!this.memoryCache) {
      this.memoryCache = { ...DEFAULT_STORAGE_DATA };
    }
    return { ...this.memoryCache };
  }

  async get<K extends StorageKey>(key: K): Promise<AppStorageSchema[K]> {
    const all = await this.getAll();
    return all[key];
  }

  async set<K extends StorageKey>(key: K, value: AppStorageSchema[K]): Promise<void> {
    const current = await this.getAll();
    const updated: AppStorageSchema = {
      ...current,
      [key]: value
    };

    if (this.isLocalStorageAvailable()) {
      try {
        window.localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Fall through to memory
      }
    }

    this.memoryCache = updated;
    this.notifyListeners({ [key]: value });
  }

  async remove(key: StorageKey): Promise<void> {
    const current = await this.getAll();
    const updated: AppStorageSchema = {
      ...current,
      [key]: DEFAULT_STORAGE_DATA[key]
    };

    if (this.isLocalStorageAvailable()) {
      try {
        window.localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Fall through
      }
    }

    this.memoryCache = updated;
    this.notifyListeners({ [key]: DEFAULT_STORAGE_DATA[key] });
  }

  async clear(): Promise<void> {
    const reset = { ...DEFAULT_STORAGE_DATA };
    if (this.isLocalStorageAvailable()) {
      try {
        window.localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(reset));
      } catch {
        // Fall through
      }
    }
    this.memoryCache = reset;
    this.notifyListeners(reset);
  }

  subscribe(handler: StorageChangeHandler): () => void {
    this.listeners.add(handler);
    return () => {
      this.listeners.delete(handler);
    };
  }

  private notifyListeners(changes: Partial<AppStorageSchema>): void {
    for (const listener of this.listeners) {
      try {
        listener(changes);
      } catch (err) {
        console.error('Storage listener execution error:', err);
      }
    }
  }
}

// Singleton storage instance
let storageInstance: IStorageService | null = null;

export function getStorageService(): IStorageService {
  if (!storageInstance) {
    storageInstance = isChromeExtension()
      ? new ChromeStorageAdapter()
      : new LocalStorageAdapter();
  }
  return storageInstance;
}
