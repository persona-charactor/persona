import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { AUTH_CONFIG } from '../config/constants';

/**
 * Password Hashing & Verification Service
 * Uses Node.js native cryptographic scrypt with randomized salt and timing-safe equality checks.
 */
export class PasswordService {
  /**
   * Hashes a plaintext password.
   * Returns format: `${saltHex}:${derivedKeyHex}`
   */
  hashPassword(password: string): string {
    if (!password || password.length < 8) {
      throw new Error('Password must be at least 8 characters in length.');
    }

    const salt = randomBytes(AUTH_CONFIG.SALT_BYTE_LENGTH);
    const derivedKey = scryptSync(password, salt, AUTH_CONFIG.KEY_BYTE_LENGTH, {
      N: AUTH_CONFIG.SCRYPT_COST,
      r: AUTH_CONFIG.SCRYPT_BLOCK_SIZE,
      p: AUTH_CONFIG.SCRYPT_PARALLELIZATION
    });

    return `${salt.toString('hex')}:${derivedKey.toString('hex')}`;
  }

  /**
   * Verifies a candidate password against a stored salted scrypt hash.
   * Uses timingSafeEqual to prevent side-channel timing attacks.
   */
  verifyPassword(candidate: string, storedHash: string): boolean {
    if (!candidate || !storedHash) return false;

    const parts = storedHash.split(':');
    if (parts.length !== 2) return false;

    const [saltHex, originalHashHex] = parts;
    if (!saltHex || !originalHashHex) return false;

    try {
      const salt = Buffer.from(saltHex, 'hex');
      const originalKey = Buffer.from(originalHashHex, 'hex');

      const derivedKey = scryptSync(candidate, salt, originalKey.length, {
        N: AUTH_CONFIG.SCRYPT_COST,
        r: AUTH_CONFIG.SCRYPT_BLOCK_SIZE,
        p: AUTH_CONFIG.SCRYPT_PARALLELIZATION
      });

      if (derivedKey.length !== originalKey.length) {
        return false;
      }

      return timingSafeEqual(derivedKey, originalKey);
    } catch {
      return false;
    }
  }
}

export const passwordService = new PasswordService();
