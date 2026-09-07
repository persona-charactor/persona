import type { Middleware } from '../router';
import { tokenService, TokenService } from '../../auth/tokenService';
import { AuthenticationError } from '../../domain/errors';

export function createAuthMiddleware(tokSvc?: TokenService): Middleware {
  const service = tokSvc || tokenService;

  return (req, _res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      throw new AuthenticationError('Authorization header is missing.');
    }

    const [scheme, token] = authHeader.split(' ');
    if (scheme !== 'Bearer' || !token) {
      throw new AuthenticationError('Invalid Authorization header format. Expected "Bearer <token>".');
    }

    const payload = service.verifyToken(token);
    req.user = {
      accountId: payload.accountId,
      email: payload.email
    };

    next();
  };
}

export const requireAuth = createAuthMiddleware();
