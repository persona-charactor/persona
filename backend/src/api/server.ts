import { createServer, type Server } from 'node:http';
import { Router } from './router';
import { createCorsMiddleware } from './middleware/cors';
import { RateLimiter } from './middleware/rateLimiter';
import { registerHealthRoutes } from './routes/healthRoutes';
import { registerAuthRoutes } from './routes/authRoutes';
import { registerProfileRoutes } from './routes/profileRoutes';
import { registerProgressionRoutes } from './routes/progressionRoutes';
import { registerSyncRoutes } from './routes/syncRoutes';
import { registerGoalRoutes } from './routes/goalRoutes';
import { registerHabitRoutes } from './routes/habitRoutes';
import { DatabaseConnection, getDatabase } from '../database/connection';
import { AuthService } from '../application/authService';
import { CloudProfileService } from '../application/profileService';
import { CloudProgressionService } from '../application/progressionService';
import { SyncService } from '../application/syncService';
import { GoalService } from '../application/goalService';
import { HabitService } from '../application/habitService';
import { MigrationRunner } from '../database/migrations/migrationRunner';
import { logger } from '../infrastructure/logging/logger';
import { RATE_LIMITS } from '../config/constants';

export interface AppServerOptions {
  db?: DatabaseConnection;
  port?: number;
  host?: string;
  enableRateLimit?: boolean;
}

export function createAppServer(options: AppServerOptions = {}): {
  server: Server;
  router: Router;
  db: DatabaseConnection;
  listen: () => Promise<{ port: number; host: string }>;
  close: () => Promise<void>;
} {
  const db = options.db || getDatabase();

  // Run migrations automatically
  const migrationRunner = new MigrationRunner(db);
  migrationRunner.runMigrations();

  const router = new Router();

  // 1. CORS Middleware
  router.use(createCorsMiddleware());

  // 2. Rate Limiting Middleware
  if (options.enableRateLimit !== false) {
    const rateLimiter = new RateLimiter(
      RATE_LIMITS.GENERAL_WINDOW_MS,
      RATE_LIMITS.GENERAL_MAX_REQUESTS
    );
    router.use(rateLimiter.middleware());
  }

  // 3. Application Services
  const authService = new AuthService(db);
  const profileService = new CloudProfileService(db);
  const progressionService = new CloudProgressionService(db);
  const syncService = new SyncService(db);
  const goalService = new GoalService(db);
  const habitService = new HabitService(db);

  // 4. Register Routes
  registerHealthRoutes(router, db);
  registerAuthRoutes(router, authService);
  registerProfileRoutes(router, profileService);
  registerProgressionRoutes(router, progressionService);
  registerSyncRoutes(router, syncService);
  registerGoalRoutes(router, goalService);
  registerHabitRoutes(router, habitService);

  const server = createServer((req, res) => {
    const start = Date.now();
    res.on('finish', () => {
      logger.info({
        message: 'HTTP Request',
        method: req.method,
        path: req.url,
        statusCode: res.statusCode,
        durationMs: Date.now() - start
      });
    });

    router.handle(req, res).catch((err) => {
      logger.error({
        message: 'Unhandled router exception',
        error: err instanceof Error ? err.message : String(err)
      });
      if (!res.writableEnded) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: { code: 'INTERNAL_SERVER_ERROR', message: 'Internal Server Error' } }));
      }
    });
  });

  const listen = async (): Promise<{ port: number; host: string }> => {
    const port = options.port !== undefined ? options.port : 3001;
    const host = options.host || '0.0.0.0';

    return new Promise((resolve) => {
      server.listen(port, host, () => {
        const addr = server.address();
        const actualPort = typeof addr === 'object' && addr ? addr.port : port;
        resolve({ port: actualPort, host });
      });
    });
  };

  const close = async (): Promise<void> => {
    return new Promise((resolve, reject) => {
      server.close((err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  };

  return {
    server,
    router,
    db,
    listen,
    close
  };
}
