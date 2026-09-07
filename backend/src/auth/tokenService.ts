import { createHmac, timingSafeEqual } from 'node:crypto';
import { AUTH_CONFIG } from '../config/constants';
import { getEnv } from '../config/env';
import { AuthenticationError } from '../domain/errors';

export interface TokenPayload {
  accountId: string;
  email: string;
  iat: number;
  exp: number;
}

function base64UrlEncode(str: string): string {
  return Buffer.from(str)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function base64UrlDecode(str: string): string {
  let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
  while (base64.length % 4) {
    base64 += '=';
  }
  return Buffer.from(base64, 'base64').toString('utf-8');
}

export class TokenService {
  private secret: string;

  constructor(secret?: string) {
    this.secret = secret || getEnv().JWT_SECRET;
  }

  /**
   * Generates a signed JWT-compatible session token.
   */
  generateToken(accountId: string, email: string, customExpiresInSeconds?: number): string {
    const now = Math.floor(Date.now() / 1000);
    const exp = now + (customExpiresInSeconds || AUTH_CONFIG.TOKEN_EXPIRY_SECONDS);

    const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = base64UrlEncode(
      JSON.stringify({
        accountId,
        email,
        iat: now,
        exp
      })
    );

    const data = `${header}.${payload}`;
    const signature = createHmac('sha256', this.secret).update(data).digest('base64url');

    return `${data}.${signature}`;
  }

  /**
   * Verifies and decodes a token.
   * Throws AuthenticationError if invalid or expired.
   */
  verifyToken(token: string): TokenPayload {
    if (!token || typeof token !== 'string') {
      throw new AuthenticationError('Authentication token is required.');
    }

    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new AuthenticationError('Malformed authentication token format.');
    }

    const [headerB64, payloadB64, signatureB64] = parts;
    if (!headerB64 || !payloadB64 || !signatureB64) {
      throw new AuthenticationError('Invalid token segments.');
    }

    const data = `${headerB64}.${payloadB64}`;
    const expectedSignature = createHmac('sha256', this.secret).update(data).digest('base64url');

    const expectedBuf = Buffer.from(expectedSignature);
    const actualBuf = Buffer.from(signatureB64);

    if (expectedBuf.length !== actualBuf.length || !timingSafeEqual(expectedBuf, actualBuf)) {
      throw new AuthenticationError('Invalid authentication token signature.');
    }

    try {
      const decodedPayload = JSON.parse(base64UrlDecode(payloadB64)) as TokenPayload;
      const now = Math.floor(Date.now() / 1000);

      if (decodedPayload.exp <= now) {
        throw new AuthenticationError('Authentication token has expired.');
      }

      return decodedPayload;
    } catch (err) {
      if (err instanceof AuthenticationError) throw err;
      throw new AuthenticationError('Failed to parse token claims.');
    }
  }
}

export const tokenService = new TokenService();
