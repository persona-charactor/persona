import type { Middleware } from '../router';
import { RateLimitExceededError } from '../../domain/errors';

interface RateLimitBucket {
  count: number;
  resetTime: number;
}

export class RateLimiter {
  private buckets = new Map<string, RateLimitBucket>();
  private windowMs: number;
  private maxRequests: number;

  constructor(windowMs = 60000, maxRequests = 100) {
    this.windowMs = windowMs;
    this.maxRequests = maxRequests;

    // Periodic cleanup of stale buckets every 5 minutes
    setInterval(() => {
      const now = Date.now();
      for (const [key, bucket] of this.buckets.entries()) {
        if (bucket.resetTime < now) {
          this.buckets.delete(key);
        }
      }
    }, 5 * 60 * 1000).unref();
  }

  middleware(): Middleware {
    return (req, res, next) => {
      const ip = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown-ip';
      const now = Date.now();

      let bucket = this.buckets.get(ip);
      if (!bucket || bucket.resetTime < now) {
        bucket = {
          count: 1,
          resetTime: now + this.windowMs
        };
        this.buckets.set(ip, bucket);
      } else {
        bucket.count++;
      }

      res.setHeader('X-RateLimit-Limit', this.maxRequests.toString());
      res.setHeader('X-RateLimit-Remaining', Math.max(0, this.maxRequests - bucket.count).toString());
      res.setHeader('X-RateLimit-Reset', Math.ceil(bucket.resetTime / 1000).toString());

      if (bucket.count > this.maxRequests) {
        throw new RateLimitExceededError('Rate limit exceeded. Please try again later.');
      }

      next();
    };
  }
}
