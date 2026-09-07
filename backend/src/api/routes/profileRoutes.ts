import type { Router } from '../router';
import { CloudProfileService } from '../../application/profileService';
import { requireAuth } from '../middleware/authMiddleware';

export function registerProfileRoutes(router: Router, profileService: CloudProfileService): void {
  router.get('/api/v1/profile', requireAuth, async (req, res) => {
    const user = req.user!;
    const profile = await profileService.getProfile(user.accountId);
    res.json(200, profile);
  });

  router.put('/api/v1/profile', requireAuth, async (req, res) => {
    const user = req.user!;
    const { displayName, activePersonaId } = req.body || {};
    const updated = await profileService.updateProfile(user.accountId, {
      displayName,
      activePersonaId
    });
    res.json(200, updated);
  });

  router.delete('/api/v1/profile', requireAuth, async (req, res) => {
    const user = req.user!;
    const { confirmation } = req.body || {};
    await profileService.deleteAccount(user.accountId, confirmation);
    res.json(200, {
      success: true,
      message: 'Cloud account and all associated data permanently deleted.'
    });
  });
}
