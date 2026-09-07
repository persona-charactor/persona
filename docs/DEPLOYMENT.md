# Backend Deployment & Operations Architecture

This document defines the deployment instructions, environment management, database backup routines, and operational procedures for **Persona Backend**.

---

## 1. Production Architecture Topology

```
+───────────────────────────────────────────────────────+
|                 Clients (Chrome, Web)                 |
+───────────────────────────────────────────────────────+
                           │
                           ▼ HTTPS / TLS 1.3
+───────────────────────────────────────────────────────+
|             Reverse Proxy / Load Balancer             |
|              (Cloudflare, Nginx, Caddy)               |
|            - TLS Termination, DDoS Shield             |
|            - Explicit Origin Forwarding               |
+───────────────────────────────────────────────────────+
                           │
                           ▼ HTTP (Internal VPC)
+───────────────────────────────────────────────────────+
|               Node.js 22 Runtime Process              |
|                   (backend/src/index.ts)              |
|        - In-Process Router & Auth Services            |
|        - Migration Runner on Startup                  |
+───────────────────────────────────────────────────────+
                           │
                           ▼ Persistent Volume Mount
+───────────────────────────────────────────────────────+
|             SQLite Database (WAL Mode)                |
|             ./persona_backend.sqlite                  |
|        - PRAGMA journal_mode = WAL                    |
|        - PRAGMA foreign_keys = ON                     |
+───────────────────────────────────────────────────────+
```

---

## 2. Environment Variables Configuration

Deployments require environment variables defined via `.env` or container orchestrator secrets:

| Variable | Required | Default | Purpose |
| :--- | :--- | :--- | :--- |
| `NODE_ENV` | Yes | `production` | Enables strict production security assertions. |
| `PORT` | No | `3001` | TCP port the Node server listens on. |
| `HOST` | No | `0.0.0.0` | Host interface binding. |
| `JWT_SECRET` | **YES (Prod)** | None | Min 32-character 256-bit secret key for HMAC token signing. |
| `DATABASE_PATH`| No | `./persona_backend.sqlite`| Absolute or relative path to SQLite database file. |
| `ALLOWED_ORIGINS`| Yes | None | Comma-separated list of allowed origins for CORS. |
| `LOG_LEVEL` | No | `info` | Logging verbosity (`debug`, `info`, `warn`, `error`). |

---

## 3. Database Migration & Rollback Procedure

- **Startup Automation:** `MigrationRunner` automatically initializes the `schema_migrations` table and applies unapplied migrations within an atomic transaction.
- **Verification Command:**
  ```bash
  node --experimental-strip-types backend/src/index.ts
  ```
- **Rollback Consideration:** In the event of a faulty migration, the database transaction rolls back automatically without corrupting existing records. Database backups should be taken before major schema revisions.

---

## 4. Production Database Backup Strategy (Task 43)

SQLite with WAL mode supports online atomic backups using SQLite's native backup API or the `.backup` shell command without locking read/write transactions:

### 4.1 Automated Daily Backup Routine
```bash
# Atomic online backup script
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
sqlite3 ./persona_backend.sqlite ".backup './backups/persona_backup_${TIMESTAMP}.sqlite'"
gzip "./backups/persona_backup_${TIMESTAMP}.sqlite"
```

### 4.2 Retention & Disaster Recovery
- **Snapshot Frequency:** Nightly full backups + hourly WAL archiving.
- **Retention:** 7 daily snapshots, 4 weekly snapshots, 12 monthly snapshots.
- **Disaster Recovery Testing:** Monthly automated restore verification test in staging.

---

## 5. Health Checks & Monitoring

- **Liveness Probe:** `GET /health` (Expects HTTP 200).
- **Readiness Probe:** `GET /readiness` (Executes `SELECT 1` on database; expects HTTP 200).
