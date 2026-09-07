import type { Middleware } from '../router';
import { getEnv } from '../../config/env';

/**
 * Production CORS Middleware
 * Validates origin against allowed list or chrome-extension:// origins.
 */
export function createCorsMiddleware(): Middleware {
  const env = getEnv();
  const allowedList = new Set(env.ALLOWED_ORIGINS);

  return (req, res, next) => {
    const origin = req.headers.origin;

    if (origin) {
      const isExtension = origin.startsWith('chrome-extension://');
      const isAllowed = isExtension || allowedList.has(origin) || env.NODE_ENV !== 'production';

      if (isAllowed) {
        res.setHeader('Access-Control-Allow-Origin', origin);
        res.setHeader('Access-Control-Allow-Credentials', 'true');
        res.setHeader(
          'Access-Control-Allow-Methods',
          'GET, POST, PUT, DELETE, PATCH, OPTIONS'
        );
        res.setHeader(
          'Access-Control-Allow-Headers',
          'Content-Type, Authorization, X-Client-Version, X-Request-Id'
        );
        res.setHeader('Access-Control-Max-Age', '86400');
      }
    }

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    next();
  };
}
