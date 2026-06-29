# NMS Backend — Cloudflare Workers

Ndovera Media Suite API. Built with [Hono](https://hono.dev) on Cloudflare Workers, with D1 (SQL) and KV.

## Stack

- **Runtime:** Cloudflare Workers (TypeScript)
- **Framework:** Hono
- **Database:** Cloudflare D1 (`DB` binding)
- **KV:** feature flags / settings (`SETTINGS` binding)
- **Auth:** JWT access tokens (15 min) + opaque, rotating refresh tokens (30 days) stored hashed in D1

## First-time setup

```bash
cd backend
npm install

# 1. Create the D1 database, then paste the returned database_id into wrangler.jsonc
npm run db:create

# 2. Create the KV namespace, then paste the returned id into wrangler.jsonc
npm run kv:create

# 3. Local secret for `wrangler dev`
cp .dev.vars.example .dev.vars   # then edit JWT_SECRET

# 4. Apply migrations
npm run db:migrate:local     # local dev DB
# npm run db:migrate:remote  # production DB

# 5. Run
npm run dev
```

For production, set the secret once: `wrangler secret put JWT_SECRET`.

## API (v0.1)

| Method | Path             | Auth   | Description                         |
| ------ | ---------------- | ------ | ----------------------------------- |
| GET    | `/`              | —      | Service info                        |
| GET    | `/health`        | —      | Health check                        |
| POST   | `/auth/register` | —      | Create account, returns tokens      |
| POST   | `/auth/login`    | —      | Log in, returns tokens              |
| POST   | `/auth/refresh`  | —      | Rotate refresh token, new tokens    |
| POST   | `/auth/logout`   | —      | Revoke a refresh token              |
| GET    | `/auth/me`       | Bearer | Current user                        |

### Token response shape

```json
{
  "user": { "id": "...", "email": "...", "role": "registered", "...": "..." },
  "accessToken": "<jwt>",
  "refreshToken": "<opaque>",
  "accessTokenExpiresIn": 900,
  "tokenType": "Bearer"
}
```

## Project layout

```
backend/
├── migrations/        # D1 SQL migrations (0001_init.sql = auth foundation)
├── src/
│   ├── index.ts       # Hono app entry
│   ├── types.ts       # Env bindings + domain types
│   ├── routes/        # health, auth (more per feature module)
│   ├── middleware/    # requireAuth, requireRole
│   └── lib/           # password (PBKDF2), tokens (JWT), responses
├── wrangler.jsonc
├── tsconfig.json
└── package.json
```
