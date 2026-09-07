import { DatabaseConnection, getDatabase } from '../database/connection';
import { ProfileRepository } from '../infrastructure/repositories/profileRepository';
import { AccountRepository } from '../infrastructure/repositories/accountRepository';
import type { CloudProfileDto } from '../domain/cloudProfile';
import { NotFoundError, BadRequestError } from '../domain/errors';

export class CloudProfileService {
  private db: DatabaseConnection;
  private profileRepo: ProfileRepository;
  private accountRepo: AccountRepository;

  constructor(
    db?: DatabaseConnection,
    profileRepo?: ProfileRepository,
    accountRepo?: AccountRepository
  ) {
    this.db = db || getDatabase();
    this.profileRepo = profileRepo || new ProfileRepository(this.db);
    this.accountRepo = accountRepo || new AccountRepository(this.db);
  }

  async getProfile(accountId: string): Promise<CloudProfileDto> {
    const profile = this.profileRepo.findByAccountId(accountId);
    if (!profile) {
      throw new NotFoundError('Profile not found.');
    }
    return {
      id: profile.id,
      accountId: profile.accountId,
      displayName: profile.displayName,
      tier: profile.tier,
      activePersonaId: profile.activePersonaId,
      createdAt: profile.createdAt,
      updatedAt: profile.updatedAt
    };
  }

  async updateProfile(
    accountId: string,
    updates: { displayName?: string; activePersonaId?: string }
  ): Promise<CloudProfileDto> {
    const profile = this.profileRepo.findByAccountId(accountId);
    if (!profile) {
      throw new NotFoundError('Profile not found.');
    }

    if (updates.displayName !== undefined) {
      const trimmed = updates.displayName.trim();
      if (!trimmed || trimmed.length > 32) {
        throw new BadRequestError('Display name must be between 1 and 32 characters.');
      }
      profile.displayName = trimmed;
    }

    if (updates.activePersonaId !== undefined) {
      profile.activePersonaId = updates.activePersonaId;
    }

    profile.updatedAt = new Date().toISOString();
    this.profileRepo.update(profile);

    return {
      id: profile.id,
      accountId: profile.accountId,
      displayName: profile.displayName,
      tier: profile.tier,
      activePersonaId: profile.activePersonaId,
      createdAt: profile.createdAt,
      updatedAt: profile.updatedAt
    };
  }

  /**
   * Permanently deletes user account and all cascading data from the database.
   * Requires explicit confirmation string.
   */
  async deleteAccount(accountId: string, confirmation: string): Promise<void> {
    if (confirmation !== 'DELETE MY CLOUD ACCOUNT') {
      throw new BadRequestError('Account deletion requires explicit confirmation string "DELETE MY CLOUD ACCOUNT".');
    }

    const account = this.accountRepo.findById(accountId);
    if (!account) {
      throw new NotFoundError('Account not found.');
    }

    this.accountRepo.delete(accountId);
  }
}
