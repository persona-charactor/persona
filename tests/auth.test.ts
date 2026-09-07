import { describe, it, expect } from 'vitest';
import { PasswordService } from '../backend/src/auth/passwordService';
import { TokenService } from '../backend/src/auth/tokenService';
import { AuthenticationError } from '../backend/src/domain/errors';

describe('Auth Subsystem: PasswordService & TokenService', () => {
  const passwordService = new PasswordService();
  const tokenService = new TokenService('test_secret_key_at_least_32_characters_long');

  it('should hash and verify passwords accurately', () => {
    const password = 'SuperSecretPassword123!';
    const hash = passwordService.hashPassword(password);

    expect(hash).toContain(':');
    expect(passwordService.verifyPassword(password, hash)).toBe(true);
    expect(passwordService.verifyPassword('WrongPassword123!', hash)).toBe(false);
  });

  it('should reject passwords shorter than 8 characters', () => {
    expect(() => passwordService.hashPassword('short')).toThrow();
  });

  it('should generate and verify JWT session tokens', () => {
    const token = tokenService.generateToken('acc_123', 'user@example.com', 3600);
    const payload = tokenService.verifyToken(token);

    expect(payload.accountId).toBe('acc_123');
    expect(payload.email).toBe('user@example.com');
    expect(payload.exp).toBeGreaterThan(payload.iat);
  });

  it('should reject tampered or expired tokens', () => {
    const token = tokenService.generateToken('acc_123', 'user@example.com', -10); // expired 10s ago

    expect(() => tokenService.verifyToken(token)).toThrow(AuthenticationError);

    const validToken = tokenService.generateToken('acc_123', 'user@example.com', 3600);
    const tamperedToken = validToken.slice(0, -5) + 'abcde';
    expect(() => tokenService.verifyToken(tamperedToken)).toThrow(AuthenticationError);
  });
});
