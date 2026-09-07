# Persona REST API Specification (v1)

Base URL: `http://localhost:3001` (or deployed HTTPS endpoint)

---

## 1. Authentication & Headers

Protected routes require the `Authorization` header with a valid Bearer token:
```http
Authorization: Bearer <jwt_token>
```

### Standard Error Format:
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human-readable error description.",
    "details": {}
  }
}
```

---

## 2. Health & Telemetry

### `GET /health`
Returns basic service uptime and status.
- **Auth:** Public
- **Response `200 OK`:**
  ```json
  {
    "status": "ok",
    "service": "persona-backend-api",
    "uptimeSeconds": 1420,
    "timestamp": "2026-09-06T12:00:00.000Z"
  }
  ```

### `GET /readiness`
Verifies database connectivity.
- **Auth:** Public
- **Response `200 OK`:**
  ```json
  {
    "status": "ready",
    "database": "connected",
    "timestamp": "2026-09-06T12:00:00.000Z"
  }
  ```

---

## 3. Authentication Routes (`/api/v1/auth`)

### `POST /api/v1/auth/signup`
Creates a new account and profile, with optional anonymous state migration.
- **Auth:** Public
- **Request Body:**
  ```json
  {
    "email": "agent@persona.me",
    "password": "Password123!",
    "displayName": "Shadow Wolf",
    "activePersonaId": "ronin",
    "anonymousState": { /* Optional PersonaExportV1 */ }
  }
  ```
- **Response `201 Created`:**
  ```json
  {
    "token": "eyJhbGciOi...",
    "account": {
      "id": "acc_a1b2c3d4",
      "email": "agent@persona.me",
      "status": "active",
      "createdAt": "2026-09-06T12:00:00.000Z"
    },
    "profile": {
      "id": "prof_e5f6g7h8",
      "accountId": "acc_a1b2c3d4",
      "displayName": "Shadow Wolf",
      "tier": "free",
      "activePersonaId": "ronin",
      "createdAt": "2026-09-06T12:00:00.000Z",
      "updatedAt": "2026-09-06T12:00:00.000Z"
    }
  }
  ```

### `POST /api/v1/auth/login`
Authenticates with email and password.
- **Auth:** Public
- **Request Body:**
  ```json
  {
    "email": "agent@persona.me",
    "password": "Password123!"
  }
  ```
- **Response `200 OK`:** Same structure as signup response.

### `POST /api/v1/auth/logout`
Acknowledges client session logout.
- **Auth:** Public
- **Response `200 OK`:**
  ```json
  {
    "success": true,
    "message": "Logged out successfully."
  }
  ```

### `GET /api/v1/auth/me`
Resolves current user identity and profile.
- **Auth:** Bearer Token
- **Response `200 OK`:** Returns `{ account, profile }`.

---

## 4. Profile Routes (`/api/v1/profile`)

### `GET /api/v1/profile`
Retrieves user cloud profile.
- **Auth:** Bearer Token
- **Response `200 OK`:** Returns `CloudProfileDto`.

### `PUT /api/v1/profile`
Updates profile moniker or active archetype.
- **Auth:** Bearer Token
- **Request Body:**
  ```json
  {
    "displayName": "Ghost Ronin",
    "activePersonaId": "ronin"
  }
  ```
- **Response `200 OK`:** Returns updated `CloudProfileDto`.

### `DELETE /api/v1/profile`
Permanently deletes account and cascades to all user records.
- **Auth:** Bearer Token
- **Request Body:**
  ```json
  {
    "confirmation": "DELETE MY CLOUD ACCOUNT"
  }
  ```
- **Response `200 OK`:**
  ```json
  {
    "success": true,
    "message": "Cloud account and all associated data permanently deleted."
  }
  ```

---

## 5. Progression Routes (`/api/v1/progression`)

### `GET /api/v1/progression`
Retrieves verified user progression metrics.
- **Auth:** Bearer Token
- **Response `200 OK`:**
  ```json
  {
    "totalXp": 950,
    "level": 4,
    "currentLevelFloorXp": 900,
    "nextLevelFloorXp": 1600,
    "progressPercent": 7,
    "currentStreak": 5,
    "longestStreak": 12,
    "lastActiveDate": "2026-09-06",
    "completedMissionsCount": 9,
    "updatedAt": "2026-09-06T12:00:00.000Z"
  }
  ```

### `PUT /api/v1/progression`
Updates progression telemetry with server-side validation.
- **Auth:** Bearer Token
- **Request Body:**
  ```json
  {
    "totalXp": 1050,
    "currentStreak": 6,
    "lastActiveDate": "2026-09-06"
  }
  ```
- **Response `200 OK`:** Returns verified `CloudProgressionDto`.

---

## 6. Synchronization Routes (`/api/v1/sync`)

### `POST /api/v1/sync/push`
Pushes queued local operations to cloud storage.
- **Auth:** Bearer Token
- **Request Body:**
  ```json
  {
    "operations": [
      {
        "id": "op_987654321",
        "entityType": "mission",
        "entityId": "m_deep_work",
        "operation": "create",
        "payload": {
          "title": "2 Hours Deep Work",
          "category": "focus",
          "completed": true,
          "xpReward": 100,
          "personaId": "vigilante"
        },
        "clientTimestamp": "2026-09-06T12:00:00.000Z"
      }
    ]
  }
  ```
- **Response `200 OK`:**
  ```json
  {
    "processedIds": ["op_987654321"],
    "conflicts": [],
    "serverTimestamp": "2026-09-06T12:00:01.000Z"
  }
  ```

### `GET /api/v1/sync/pull`
Retrieves complete canonical user cloud state.
- **Auth:** Bearer Token
- **Response `200 OK`:**
  ```json
  {
    "profile": { /* CloudProfileDto */ },
    "preferences": { /* AppPreferences */ },
    "missions": [ /* CloudMissionDto[] */ ],
    "progression": { /* CloudProgressionDto */ },
    "serverTimestamp": "2026-09-06T12:00:01.000Z"
  }
  ```

### `POST /api/v1/sync/batch`
Combines push of local changes and pull of cloud state in a single round-trip.
- **Auth:** Bearer Token
- **Request Body:**
  ```json
  {
    "push": { "operations": [ ... ] },
    "pull": true
  }
  ```
- **Response `200 OK`:**
  ```json
  {
    "pushResult": { "processedIds": [...], "conflicts": [] },
    "pullResult": { "profile": {...}, "missions": [...], "progression": {...} },
    "serverTimestamp": "2026-09-06T12:00:01.000Z"
  }
  ```
