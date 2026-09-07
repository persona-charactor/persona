import type { Router } from '../router';
import { AuthService } from '../../application/authService';
import { requireAuth } from '../middleware/authMiddleware';
import { BadRequestError } from '../../domain/errors';

export function registerAuthRoutes(router: Router, authService: AuthService): void {
  router.post('/api/v1/auth/signup', async (req, res) => {
    const { email, password, displayName, activePersonaId, anonymousState } = req.body || {};

    if (!email || !password) {
      throw new BadRequestError('Email and password are required.');
    }

    const result = await authService.signup(
      email,
      password,
      displayName,
      activePersonaId,
      anonymousState
    );

    res.json(201, result);
  });

  router.post('/api/v1/auth/login', async (req, res) => {
    const { email, password } = req.body || {};

    if (!email || !password) {
      throw new BadRequestError('Email and password are required.');
    }

    const result = await authService.login(email, password);
    res.json(200, result);
  });

  router.post('/api/v1/auth/logout', (_req, res) => {
    // JWT is stateless; client deletes its token.
    res.json(200, {
      success: true,
      message: 'Logged out successfully.'
    });
  });

  router.get('/api/v1/auth/me', requireAuth, async (req, res) => {
    const user = req.user!;
    const result = await authService.getMe(user.accountId);
    res.json(200, result);
  });
}
