/**
 * Backend System Constants
 */

export const DEFAULT_PORT = 3001;
export const DEFAULT_HOST = '0.0.0.0';

export const AUTH_CONFIG = {
  TOKEN_EXPIRY_SECONDS: 7 * 24 * 60 * 60, // 7 days
  SALT_BYTE_LENGTH: 16,
  KEY_BYTE_LENGTH: 64,
  SCRYPT_COST: 16384,
  SCRYPT_BLOCK_SIZE: 8,
  SCRYPT_PARALLELIZATION: 1,
  DEFAULT_JWT_SECRET: 'dev_persona_jwt_secret_change_in_production_min32chars'
} as const;

export const RATE_LIMITS = {
  GENERAL_WINDOW_MS: 60 * 1000, // 1 minute
  GENERAL_MAX_REQUESTS: 120,     // 120 req/min
  AUTH_WINDOW_MS: 60 * 1000,    // 1 minute
  AUTH_MAX_REQUESTS: 15,        // 15 req/min
  SYNC_WINDOW_MS: 60 * 1000,    // 1 minute
  SYNC_MAX_REQUESTS: 60         // 60 req/min
} as const;

export const SECURITY_CONFIG = {
  MAX_BODY_BYTES: 1024 * 1024,  // 1 MB
  DEFAULT_ALLOWED_ORIGINS: [
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:3000',
    'http://127.0.0.1:3000'
  ]
} as const;

export const PROGRESSION_RULES = {
  MIN_XP: 0,
  MAX_XP: 10_000_000,
  MIN_LEVEL: 1,
  MAX_LEVEL: 1000,
  MAX_STREAK: 10_000,
  BASE_LEVEL_XP: 100 // Level = floor(sqrt(totalXp / 100)) + 1
} as const;

export const AI_CONFIG = {
  TIMEOUT_MS: 15_000,
  MAX_TOOL_CALLS_PER_TURN: 5,
  RATE_LIMIT_WINDOW_MS: 60 * 1000,
  RATE_LIMIT_MAX_REQUESTS: 20,
  DEFAULT_MODEL: 'gemini-1.5-flash',
  DEFAULT_PROVIDER: 'mock'
} as const;

