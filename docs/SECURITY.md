# Security Architecture & Threat Model

This document outlines the security controls, cryptographic standards, threat mitigations, and privacy protections implemented in **Persona**.

---

## 1. Cryptographic Standards

### Password Storage
- **Algorithm:** Node.js native `crypto.scryptSync`.
- **Parameters:**
  - Salt: 16 bytes of cryptographically random entropy via `crypto.randomBytes(16)`.
  - Cost ($N$): 16,384.
  - Block Size ($r$): 8.
  - Parallelization ($p$): 1.
  - Key Length: 64 bytes.
- **Verification:** Uses `crypto.timingSafeEqual` across both salt and key buffers to prevent side-channel timing attacks.
- **Plaintext Invariant:** Plaintext passwords are never persisted to disk, logged in debug files, or emitted in error details.

### Session Token Signing
- **Algorithm:** HMAC-SHA256 with 256-bit cryptographically secure secret (`JWT_SECRET`).
- **Structure:** Encoded Base64URL header, claims payload (`accountId`, `email`, `iat`, `exp`), and 256-bit HMAC signature.
- **Signature Verification:** Uses `crypto.timingSafeEqual` to verify incoming signatures in constant time.
- **Replay & Expiry:** Enforces expiration timestamps (`exp`); expired tokens immediately trigger `401 AUTHENTICATION_REQUIRED`.

---

## 2. Authorization & Ownership Enforcements (Task 9)

- **Identity Derivation:** Protected API endpoints resolve the requesting user identity **strictly** from the verified bearer token (`req.user.accountId`).
- **Zero Client Identity Trust:** Clients cannot supply an `accountId` in request bodies or query parameters to access another user's records.
- **Multi-Tenant Isolation:** All database queries in `ProfileRepository`, `MissionRepository`, `ProgressionRepository`, and `PreferencesRepository` include `WHERE account_id = ?` parameterization.

---

## 3. Defense-in-Depth Defenses

### 3.1 Rate Limiting (Task 38)
The server deploys an in-memory sliding window rate limiter tracking client IP addresses:
- **General Endpoints:** 120 requests / minute.
- **Auth Endpoints (`/api/v1/auth/*`):** 15 requests / minute.
- **Sync Endpoints (`/api/v1/sync/*`):** 60 requests / minute.
- Exceeding limits triggers `429 RATE_LIMIT_EXCEEDED` and returns `X-RateLimit-Reset` headers.

### 3.2 CORS Restrictions (Task 63)
- Wildcards (`Access-Control-Allow-Origin: *`) are forbidden.
- Allowed origins are restricted to configured browser hosts (e.g. `http://localhost:5173`) and Chrome Extension origins (`chrome-extension://<id>`).

### 3.3 Request Size Limiting (Task 10)
- The request body parser enforces a strict `1 MB` maximum payload ceiling (`SECURITY_CONFIG.MAX_BODY_BYTES`). Excess payloads immediately close the connection with `400 BAD_REQUEST`.

### 3.4 Structured Log Redaction (Task 39)
The structured JSON logger automatically sanitizes keys containing `password`, `token`, `secret`, `authorization`, or `cookie`, replacing sensitive values with `[REDACTED]`.

---

## 4. Privacy & Data Ownership Guarantees (Task 51)

- **Zero Third-Party Telemetry:** No analytics scripts, behavioral trackers, or third-party monitoring SDKs are embedded.
- **Data Portability:** Users retain full sovereignty over their data via standardized `PersonaExportV1` JSON backups.
- **Complete Deletion:** Users can permanently delete their cloud account via `DELETE /api/v1/profile` with the confirmation phrase `"DELETE MY CLOUD ACCOUNT"`. All database records cascade and delete immediately.
