/**
 * User Account Domain Entity
 * Separates core authentication identity from profile/gamification state.
 */

export type AccountStatus = 'active' | 'suspended' | 'pending_verification';

export interface Account {
  id: string;             // Secure UUID or prefixed ID (e.g., 'acc_...')
  email: string;          // Normalized lowercase unique email
  passwordHash: string;   // Salted scrypt password hash
  status: AccountStatus;
  createdAt: string;      // ISO 8601
  updatedAt: string;      // ISO 8601
  lastLoginAt?: string;   // ISO 8601
}

export interface AccountPublicDto {
  id: string;
  email: string;
  status: AccountStatus;
  createdAt: string;
}
