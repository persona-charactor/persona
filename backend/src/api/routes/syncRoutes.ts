import type { Router } from '../router';
import { SyncService } from '../../application/syncService';
import { requireAuth } from '../middleware/authMiddleware';
import { BadRequestError } from '../../domain/errors';

export function registerSyncRoutes(router: Router, syncService: SyncService): void {
  router.post('/api/v1/sync/push', requireAuth, async (req, res) => {
    const user = req.user!;
    const body = req.body || {};

    if (!body.operations || !Array.isArray(body.operations)) {
      throw new BadRequestError('Sync operations array is required.');
    }

    const result = await syncService.push(user.accountId, body);
    res.json(200, result);
  });

  router.get('/api/v1/sync/pull', requireAuth, async (req, res) => {
    const user = req.user!;
    const result = await syncService.pull(user.accountId);
    res.json(200, result);
  });

  router.post('/api/v1/sync/batch', requireAuth, async (req, res) => {
    const user = req.user!;
    const body = req.body || {};
    const result = await syncService.batch(user.accountId, body);
    res.json(200, result);
  });
}
