import type { Router } from '../router';
import { DatabaseConnection, getDatabase } from '../../database/connection';

export function registerHealthRoutes(router: Router, db?: DatabaseConnection): void {
  const database = db || getDatabase();

  router.get('/health', (_req, res) => {
    res.json(200, {
      status: 'ok',
      service: 'persona-backend-api',
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString()
    });
  });

  router.get('/readiness', (_req, res) => {
    try {
      database.prepare('SELECT 1 as healthy;').get();
      res.json(200, {
        status: 'ready',
        database: 'connected',
        timestamp: new Date().toISOString()
      });
    } catch {
      res.json(503, {
        status: 'not_ready',
        database: 'disconnected',
        timestamp: new Date().toISOString()
      });
    }
  });
}
