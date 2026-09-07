import { getEnv } from '../../config/env';

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const LEVEL_PRIORITIES: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
};

export interface LogPayload {
  message: string;
  requestId?: string;
  method?: string;
  path?: string;
  statusCode?: number;
  durationMs?: number;
  error?: string;
  details?: unknown;
  [key: string]: unknown;
}

/**
 * Sanitizes object keys to ensure passwords, tokens, and sensitive headers are never logged.
 */
function sanitizeDetails(data: unknown): unknown {
  if (!data || typeof data !== 'object') return data;
  if (Array.isArray(data)) return data.map(sanitizeDetails);

  const copy: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(data as Record<string, unknown>)) {
    const lower = key.toLowerCase();
    if (
      lower.includes('password') ||
      lower.includes('token') ||
      lower.includes('secret') ||
      lower.includes('authorization') ||
      lower.includes('cookie')
    ) {
      copy[key] = '[REDACTED]';
    } else if (typeof value === 'object' && value !== null) {
      copy[key] = sanitizeDetails(value);
    } else {
      copy[key] = value;
    }
  }
  return copy;
}

export class Logger {
  private currentLevel: LogLevel;

  constructor(level?: LogLevel) {
    this.currentLevel = level || getEnv().LOG_LEVEL;
  }

  private shouldLog(level: LogLevel): boolean {
    return LEVEL_PRIORITIES[level] >= LEVEL_PRIORITIES[this.currentLevel];
  }

  private write(level: LogLevel, payload: LogPayload): void {
    if (!this.shouldLog(level)) return;

    const entry = {
      timestamp: new Date().toISOString(),
      level: level.toUpperCase(),
      message: payload.message,
      ...(payload.requestId ? { requestId: payload.requestId } : {}),
      ...(payload.method ? { method: payload.method } : {}),
      ...(payload.path ? { path: payload.path } : {}),
      ...(payload.statusCode ? { statusCode: payload.statusCode } : {}),
      ...(payload.durationMs !== undefined ? { durationMs: payload.durationMs } : {}),
      ...(payload.error ? { error: payload.error } : {}),
      ...(payload.details ? { details: sanitizeDetails(payload.details) } : {})
    };

    const output = JSON.stringify(entry);
    if (level === 'error') {
      console.error(output);
    } else if (level === 'warn') {
      console.warn(output);
    } else {
      console.log(output);
    }
  }

  debug(payload: LogPayload): void {
    this.write('debug', payload);
  }

  info(payload: LogPayload): void {
    this.write('info', payload);
  }

  warn(payload: LogPayload): void {
    this.write('warn', payload);
  }

  error(payload: LogPayload): void {
    this.write('error', payload);
  }
}

export const logger = new Logger();
