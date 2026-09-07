import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { createAppServer } from '../backend/src/api/server';
import { resetDatabaseForTesting } from '../backend/src/database/connection';

describe('Backend HTTP API Integration', () => {
  let app: ReturnType<typeof createAppServer>;
  let baseUrl: string;

  beforeAll(async () => {
    const db = resetDatabaseForTesting();
    // Port 0 tells the OS to assign an available ephemeral port
    app = createAppServer({ db, port: 0, enableRateLimit: false });
    const { port } = await app.listen();
    // If port returned is 0, query server.address()
    const addr = app.server.address();
    const actualPort = typeof addr === 'object' && addr ? addr.port : port;
    baseUrl = `http://127.0.0.1:${actualPort}`;
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /health should return 200 with service health', async () => {
    const res = await fetch(`${baseUrl}/health`);
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(body.status).toBe('ok');
    expect(body.service).toBe('persona-backend-api');
  });

  it('GET /readiness should return 200 with connected database', async () => {
    const res = await fetch(`${baseUrl}/readiness`);
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(body.status).toBe('ready');
    expect(body.database).toBe('connected');
  });

  it('POST /api/v1/auth/signup should create account and return JWT', async () => {
    const res = await fetch(`${baseUrl}/api/v1/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'agent@persona.local',
        password: 'Password123!',
        displayName: 'Secret Agent',
        activePersonaId: 'vigilante'
      })
    });

    expect(res.status).toBe(201);
    const body = await res.json();

    expect(body.token).toBeDefined();
    expect(body.account.email).toBe('agent@persona.local');
    expect(body.profile.displayName).toBe('Secret Agent');
  });

  it('POST /api/v1/auth/login should authenticate valid credentials', async () => {
    const res = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'agent@persona.local',
        password: 'Password123!'
      })
    });

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.token).toBeDefined();
    expect(body.account.email).toBe('agent@persona.local');
  });

  it('GET /api/v1/auth/me should reject unauthenticated requests with 401', async () => {
    const res = await fetch(`${baseUrl}/api/v1/auth/me`);
    expect(res.status).toBe(401);

    const body = await res.json();
    expect(body.error.code).toBe('AUTHENTICATION_REQUIRED');
  });

  it('GET /api/v1/auth/me should return user details with valid token', async () => {
    // Login to get token
    const loginRes = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'agent@persona.local',
        password: 'Password123!'
      })
    });
    const { token } = await loginRes.json();

    const meRes = await fetch(`${baseUrl}/api/v1/auth/me`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    expect(meRes.status).toBe(200);
    const meBody = await meRes.json();
    expect(meBody.account.email).toBe('agent@persona.local');
    expect(meBody.profile.displayName).toBe('Secret Agent');
  });

  it('PUT /api/v1/profile should update profile moniker and persona', async () => {
    const loginRes = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'agent@persona.local',
        password: 'Password123!'
      })
    });
    const { token } = await loginRes.json();

    const updateRes = await fetch(`${baseUrl}/api/v1/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        displayName: 'Agent 007',
        activePersonaId: 'strategist'
      })
    });

    expect(updateRes.status).toBe(200);
    const updated = await updateRes.json();
    expect(updated.displayName).toBe('Agent 007');
    expect(updated.activePersonaId).toBe('strategist');
  });

  it('POST /api/v1/sync/push & GET /api/v1/sync/pull should sync state correctly', async () => {
    const loginRes = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'agent@persona.local',
        password: 'Password123!'
      })
    });
    const { token } = await loginRes.json();

    // Push new mission
    const pushRes = await fetch(`${baseUrl}/api/v1/sync/push`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        operations: [
          {
            id: 'sync_op_999',
            entityType: 'mission',
            entityId: 'm_recon',
            operation: 'create',
            payload: {
              title: 'Reconnaissance Mission',
              category: 'focus',
              completed: true,
              xpReward: 75,
              personaId: 'strategist'
            },
            clientTimestamp: '2026-09-06T12:00:00Z'
          }
        ]
      })
    });

    expect(pushRes.status).toBe(200);
    const pushBody = await pushRes.json();
    expect(pushBody.processedIds).toContain('sync_op_999');

    // Pull synced state
    const pullRes = await fetch(`${baseUrl}/api/v1/sync/pull`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    expect(pullRes.status).toBe(200);
    const pullBody = await pullRes.json();
    expect(pullBody.missions).toHaveLength(1);
    expect(pullBody.missions[0].title).toBe('Reconnaissance Mission');
  });
});
