import type { Router } from '../router';
import { CloudProgressionService } from '../../application/progressionService';
import { requireAuth } from '../middleware/authMiddleware';

export function registerProgressionRoutes(router: Router, progressionService: CloudProgressionService): void {
  router.get('/api/v1/progression', requireAuth, async (req, res) => {
    const user = req.user!;
    const progression = await progressionService.getProgression(user.accountId);
    res.json(200, progression);
  });

  router.put('/api/v1/progression', requireAuth, async (req, res) => {
    const user = req.user!;
    const body = req.body || {};
    const updated = await progressionService.updateProgression(user.accountId, {
      totalXp: Number(body.totalXp) || 0,
      claimedLevel: body.level !== undefined ? Number(body.level) : undefined,
      currentStreak: body.currentStreak !== undefined ? Number(body.currentStreak) : undefined,
      longestStreak: body.longestStreak !== undefined ? Number(body.longestStreak) : undefined,
      lastActiveDate: body.lastActiveDate,
      completedMissionsCount: body.completedMissionsCount !== undefined ? Number(body.completedMissionsCount) : undefined
    });
    res.json(200, updated);
  });
}
