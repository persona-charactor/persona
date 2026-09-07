import {
  DEFAULT_PORT,
  DEFAULT_HOST,
  AUTH_CONFIG,
  SECURITY_CONFIG
} from './constants';

export interface AppEnv {
  NODE_ENV: 'development' | 'production' | 'test';
  PORT: number;
  HOST: string;
  JWT_SECRET: string;
  DATABASE_PATH: string;
  ALLOWED_ORIGINS: string[];
  LOG_LEVEL: 'debug' | 'info' | 'warn' | 'error';
  AI_PROVIDER: 'mock' | 'gemini';
  AI_MODEL: string;
  GEMINI_API_KEY: string;
}

function parseOrigins(raw?: string): string[] {
  if (!raw) return [...SECURITY_CONFIG.DEFAULT_ALLOWED_ORIGINS];
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export function loadEnv(): AppEnv {
  const nodeEnv = (process.env.NODE_ENV || 'development') as AppEnv['NODE_ENV'];
  const port = process.env.PORT ? parseInt(process.env.PORT, 10) : DEFAULT_PORT;
  const host = process.env.HOST || DEFAULT_HOST;
  const jwtSecret = process.env.JWT_SECRET || AUTH_CONFIG.DEFAULT_JWT_SECRET;
  const databasePath = process.env.DATABASE_PATH || (nodeEnv === 'test' ? ':memory:' : './persona_backend.sqlite');
  const allowedOrigins = parseOrigins(process.env.ALLOWED_ORIGINS);
  const logLevel = (process.env.LOG_LEVEL || 'info') as AppEnv['LOG_LEVEL'];
  const aiProvider = (process.env.AI_PROVIDER || 'mock') as AppEnv['AI_PROVIDER'];
  const aiModel = process.env.AI_MODEL || 'gemini-1.5-flash';
  const geminiApiKey = process.env.GEMINI_API_KEY || process.env.PERSONA_AI_API_KEY || '';

  if (nodeEnv === 'production' && jwtSecret === AUTH_CONFIG.DEFAULT_JWT_SECRET) {
    throw new Error('SECURITY WARNING: JWT_SECRET must be explicitly set in production!');
  }

  return {
    NODE_ENV: nodeEnv,
    PORT: isNaN(port) ? DEFAULT_PORT : port,
    HOST: host,
    JWT_SECRET: jwtSecret,
    DATABASE_PATH: databasePath,
    ALLOWED_ORIGINS: allowedOrigins,
    LOG_LEVEL: logLevel,
    AI_PROVIDER: aiProvider,
    AI_MODEL: aiModel,
    GEMINI_API_KEY: geminiApiKey
  };
}

let cachedEnv: AppEnv | null = null;

export function getEnv(): AppEnv {
  if (!cachedEnv) {
    cachedEnv = loadEnv();
  }
  return cachedEnv;
}

export function resetEnvForTesting(overrides?: Partial<AppEnv>): AppEnv {
  cachedEnv = {
    ...loadEnv(),
    ...overrides
  };
  return cachedEnv;
}
