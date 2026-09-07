import { randomUUID } from 'node:crypto';
import { DatabaseConnection, getDatabase } from '../database/connection';
import { AccountRepository } from '../infrastructure/repositories/accountRepository';
import { ProfileRepository } from '../infrastructure/repositories/profileRepository';
import { ProgressionRepository } from '../infrastructure/repositories/progressionRepository';
import { PreferencesRepository } from '../infrastructure/repositories/preferencesRepository';
import { MissionRepository } from '../infrastructure/repositories/missionRepository';
import { passwordService, PasswordService } from '../auth/passwordService';
import { tokenService, TokenService } from '../auth/tokenService';
import type { Account, AccountPublicDto } from '../domain/account';
import type { CloudProfile, CloudProfileDto } from '../domain/cloudProfile';
import {
  BadRequestError,
  ConflictError,
  AuthenticationError
} from '../domain/errors';
import { validateProgressionIntegrity } from '../domain/progression';
import type { PersonaExportV1 } from '../../../src/core/types/profile';

export interface SignupResult {
  token: string;
  account: AccountPublicDto;
  profile: CloudProfileDto;
}

export interface LoginResult {
  token: string;
  account: AccountPublicDto;
  profile: CloudProfileDto;
}

export class AuthService {
  private db: DatabaseConnection;
  private accountRepo: AccountRepository;
  private profileRepo: ProfileRepository;
  private progressionRepo: ProgressionRepository;
  private preferencesRepo: PreferencesRepository;
  private missionRepo: MissionRepository;
  private passwordSvc: PasswordService;
  private tokenSvc: TokenService;

  constructor(
    db?: DatabaseConnection,
    accountRepo?: AccountRepository,
    profileRepo?: ProfileRepository,
    progressionRepo?: ProgressionRepository,
    preferencesRepo?: PreferencesRepository,
    missionRepo?: MissionRepository,
    pwdSvc?: PasswordService,
    tokSvc?: TokenService
  ) {
    this.db = db || getDatabase();
    this.accountRepo = accountRepo || new AccountRepository(this.db);
    this.profileRepo = profileRepo || new ProfileRepository(this.db);
    this.progressionRepo = progressionRepo || new ProgressionRepository(this.db);
    this.preferencesRepo = preferencesRepo || new PreferencesRepository(this.db);
    this.missionRepo = missionRepo || new MissionRepository(this.db);
    this.passwordSvc = pwdSvc || passwordService;
    this.tokenSvc = tokSvc || tokenService;
  }

  /**
   * Registers a new cloud account.
   * If anonymousState is supplied, performs atomic Anonymous -> Account migration.
   */
  async signup(
    email: string,
    password: string,
    displayName = 'Operative',
    activePersonaId = 'vigilante',
    anonymousState?: PersonaExportV1
  ): Promise<SignupResult> {
    const normalizedEmail = email.toLowerCase().trim();
    if (!normalizedEmail || !normalizedEmail.includes('@')) {
      throw new BadRequestError('A valid email address is required.');
    }

    if (!password || password.length < 8) {
      throw new BadRequestError('Password must be at least 8 characters long.');
    }

    const existing = this.accountRepo.findByEmail(normalizedEmail);
    if (existing) {
      throw new ConflictError('An account with this email address already exists.');
    }

    const now = new Date().toISOString();
    const accountId = `acc_${randomUUID().replace(/-/g, '')}`;
    const profileId = `prof_${randomUUID().replace(/-/g, '')}`;
    const progressionId = `prog_${randomUUID().replace(/-/g, '')}`;

    const passwordHash = this.passwordSvc.hashPassword(password);

    const account: Account = {
      id: accountId,
      email: normalizedEmail,
      passwordHash,
      status: 'active',
      createdAt: now,
      updatedAt: now,
      lastLoginAt: now
    };

    // Determine initial profile and progression based on anonymousState migration or defaults
    const finalDisplayName = anonymousState?.profile?.displayName || displayName || 'Operative';
    const finalPersonaId = anonymousState?.profile?.activePersonaId || activePersonaId || 'vigilante';

    let initialXp = 0;
    let initialStreak = 0;
    let longestStreak = 0;

    if (anonymousState?.progression) {
      const checked = validateProgressionIntegrity(
        anonymousState.progression.totalXp,
        anonymousState.progression.level,
        anonymousState.progression.currentStreak,
        anonymousState.progression.longestStreak
      );
      initialXp = checked.validTotalXp;
      initialStreak = checked.validCurrentStreak;
      longestStreak = checked.validLongestStreak;
    }

    const initialLevel = Math.floor(Math.sqrt(initialXp / 100)) + 1;

    const profile: CloudProfile = {
      id: profileId,
      accountId,
      displayName: finalDisplayName,
      tier: 'free',
      activePersonaId: finalPersonaId,
      createdAt: now,
      updatedAt: now
    };

    // Perform atomic creation
    this.db.transaction(() => {
      this.accountRepo.create(account);
      this.profileRepo.create(profile);

      this.progressionRepo.upsert({
        id: progressionId,
        accountId,
        totalXp: initialXp,
        level: initialLevel,
        currentStreak: initialStreak,
        longestStreak: longestStreak,
        lastActiveDate: now.split('T')[0] || now,
        completedMissionsCount: 0,
        updatedAt: now
      });

      // If anonymous preferences exist, migrate them
      if (anonymousState?.preferences) {
        this.preferencesRepo.save(accountId, JSON.stringify(anonymousState.preferences), now);
      }

      // If anonymous missions exist, migrate them
      if (anonymousState?.missions && Array.isArray(anonymousState.missions)) {
        for (const m of anonymousState.missions) {
          if (m && m.id && m.title) {
            this.missionRepo.upsert({
              id: `mis_${randomUUID().replace(/-/g, '')}`,
              accountId,
              clientMissionId: m.id,
              title: m.title,
              description: m.description,
              category: m.category || 'daily',
              completed: !!m.completed,
              completedAt: m.completedAt,
              xpReward: m.xpReward || 50,
              personaId: m.personaId || finalPersonaId,
              isDailyPreset: !!m.isDailyPreset,
              createdAt: m.createdAt || now,
              updatedAt: now
            });
          }
        }
      }
    });

    const token = this.tokenSvc.generateToken(accountId, normalizedEmail);

    return {
      token,
      account: {
        id: account.id,
        email: account.email,
        status: account.status,
        createdAt: account.createdAt
      },
      profile: {
        id: profile.id,
        accountId: profile.accountId,
        displayName: profile.displayName,
        tier: profile.tier,
        activePersonaId: profile.activePersonaId,
        createdAt: profile.createdAt,
        updatedAt: profile.updatedAt
      }
    };
  }

  /**
   * Authenticates an existing user and returns a signed session token.
   */
  async login(email: string, password: string): Promise<LoginResult> {
    const normalizedEmail = email.toLowerCase().trim();
    const account = this.accountRepo.findByEmail(normalizedEmail);

    if (!account) {
      throw new AuthenticationError('Invalid email or password.');
    }

    if (account.status !== 'active') {
      throw new AuthenticationError('Account is not active.');
    }

    const isValid = this.passwordSvc.verifyPassword(password, account.passwordHash);
    if (!isValid) {
      throw new AuthenticationError('Invalid email or password.');
    }

    const now = new Date().toISOString();
    this.accountRepo.updateLastLogin(account.id, now);

    let profile = this.profileRepo.findByAccountId(account.id);
    if (!profile) {
      // Graceful backfill if profile row was missing
      profile = {
        id: `prof_${randomUUID().replace(/-/g, '')}`,
        accountId: account.id,
        displayName: 'Operative',
        tier: 'free',
        activePersonaId: 'vigilante',
        createdAt: now,
        updatedAt: now
      };
      this.profileRepo.create(profile);
    }

    const token = this.tokenSvc.generateToken(account.id, account.email);

    return {
      token,
      account: {
        id: account.id,
        email: account.email,
        status: account.status,
        createdAt: account.createdAt
      },
      profile: {
        id: profile.id,
        accountId: profile.accountId,
        displayName: profile.displayName,
        tier: profile.tier,
        activePersonaId: profile.activePersonaId,
        createdAt: profile.createdAt,
        updatedAt: profile.updatedAt
      }
    };
  }

  /**
   * Resolves currently authenticated account and profile.
   */
  async getMe(accountId: string): Promise<{ account: AccountPublicDto; profile: CloudProfileDto }> {
    const account = this.accountRepo.findById(accountId);
    if (!account) {
      throw new AuthenticationError('Account not found.');
    }

    const profile = this.profileRepo.findByAccountId(accountId);
    if (!profile) {
      throw new AuthenticationError('Profile not found.');
    }

    return {
      account: {
        id: account.id,
        email: account.email,
        status: account.status,
        createdAt: account.createdAt
      },
      profile: {
        id: profile.id,
        accountId: profile.accountId,
        displayName: profile.displayName,
        tier: profile.tier,
        activePersonaId: profile.activePersonaId,
        createdAt: profile.createdAt,
        updatedAt: profile.updatedAt
      }
    };
  }
}
