import { Hono } from 'hono';
import type { Context } from 'hono';
import type { AppContext, UserRow } from '../types';
import { toPublicUser } from '../types';
import { hashPassword, verifyPassword } from '../lib/password';
import {
  signAccessToken,
  generateRefreshToken,
  hashToken,
  ACCESS_TOKEN_TTL,
  REFRESH_TOKEN_TTL,
} from '../lib/tokens';
import { fail } from '../lib/responses';
import { requireAuth } from '../middleware/auth';

export const auth = new Hono<AppContext>();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface Credentials {
  email?: unknown;
  password?: unknown;
  displayName?: unknown;
  deviceName?: unknown;
  platform?: unknown;
}

function now(): number {
  return Math.floor(Date.now() / 1000);
}

/** Creates a session row and returns the access + refresh token pair. */
async function issueSession(
  c: Context<AppContext>,
  user: UserRow,
  deviceName?: string,
  platform?: string,
) {
  const accessToken = await signAccessToken(c.env.JWT_SECRET, user.id, user.role);
  const refreshToken = generateRefreshToken();
  const refreshHash = await hashToken(refreshToken);
  const ts = now();

  let deviceId: string | null = null;
  if (deviceName || platform) {
    deviceId = crypto.randomUUID();
    await c.env.DB.prepare(
      `INSERT INTO devices (id, user_id, name, platform, last_seen_at, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`,
    )
      .bind(deviceId, user.id, deviceName ?? null, platform ?? null, ts, ts)
      .run();
  }

  await c.env.DB.prepare(
    `INSERT INTO sessions (id, user_id, refresh_token_hash, device_id, user_agent, ip, expires_at, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
  )
    .bind(
      crypto.randomUUID(),
      user.id,
      refreshHash,
      deviceId,
      c.req.header('User-Agent') ?? null,
      c.req.header('CF-Connecting-IP') ?? null,
      ts + REFRESH_TOKEN_TTL,
      ts,
    )
    .run();

  return {
    user: toPublicUser(user),
    accessToken,
    refreshToken,
    accessTokenExpiresIn: ACCESS_TOKEN_TTL,
    tokenType: 'Bearer' as const,
  };
}

// POST /auth/register
auth.post('/register', async (c) => {
  const body = await c.req.json<Credentials>().catch(() => null);
  if (!body) return fail(c, 400, 'bad_request', 'Invalid JSON body');

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const displayName = typeof body.displayName === 'string' ? body.displayName.trim() : null;

  if (!EMAIL_RE.test(email)) return fail(c, 400, 'invalid_email', 'A valid email is required');
  if (password.length < 8) return fail(c, 400, 'weak_password', 'Password must be at least 8 characters');

  const existing = await c.env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(email).first();
  if (existing) return fail(c, 409, 'email_taken', 'An account with this email already exists');

  const ts = now();
  const user: UserRow = {
    id: crypto.randomUUID(),
    email,
    email_verified: 0,
    password_hash: await hashPassword(password),
    display_name: displayName,
    role: 'registered',
    status: 'active',
    created_at: ts,
    updated_at: ts,
  };

  await c.env.DB.prepare(
    `INSERT INTO users (id, email, email_verified, password_hash, display_name, role, status, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  )
    .bind(
      user.id,
      user.email,
      user.email_verified,
      user.password_hash,
      user.display_name,
      user.role,
      user.status,
      user.created_at,
      user.updated_at,
    )
    .run();

  const deviceName = typeof body.deviceName === 'string' ? body.deviceName : undefined;
  const platform = typeof body.platform === 'string' ? body.platform : undefined;
  return c.json(await issueSession(c, user, deviceName, platform), 201);
});

// POST /auth/login
auth.post('/login', async (c) => {
  const body = await c.req.json<Credentials>().catch(() => null);
  if (!body) return fail(c, 400, 'bad_request', 'Invalid JSON body');

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  if (!email || !password) return fail(c, 400, 'bad_request', 'Email and password are required');

  const user = await c.env.DB.prepare('SELECT * FROM users WHERE email = ?')
    .bind(email)
    .first<UserRow>();

  // Always run a verify to reduce timing-based user enumeration.
  const valid = user
    ? await verifyPassword(password, user.password_hash)
    : await verifyPassword(password, 'pbkdf2$100000$AAAA$AAAA');

  if (!user || !valid) return fail(c, 401, 'invalid_credentials', 'Incorrect email or password');
  if (user.status !== 'active') return fail(c, 403, 'account_disabled', 'This account is not active');

  const deviceName = typeof body.deviceName === 'string' ? body.deviceName : undefined;
  const platform = typeof body.platform === 'string' ? body.platform : undefined;
  return c.json(await issueSession(c, user, deviceName, platform));
});

// POST /auth/refresh  — rotates the refresh token
auth.post('/refresh', async (c) => {
  const body = await c.req.json<{ refreshToken?: unknown }>().catch(() => null);
  const refreshToken = body && typeof body.refreshToken === 'string' ? body.refreshToken : '';
  if (!refreshToken) return fail(c, 400, 'bad_request', 'refreshToken is required');

  const refreshHash = await hashToken(refreshToken);
  const session = await c.env.DB.prepare(
    `SELECT * FROM sessions WHERE refresh_token_hash = ? AND revoked_at IS NULL`,
  )
    .bind(refreshHash)
    .first<{ id: string; user_id: string; expires_at: number }>();

  if (!session || session.expires_at < now()) {
    return fail(c, 401, 'invalid_refresh', 'Refresh token is invalid or expired');
  }

  const user = await c.env.DB.prepare('SELECT * FROM users WHERE id = ?')
    .bind(session.user_id)
    .first<UserRow>();
  if (!user || user.status !== 'active') {
    return fail(c, 401, 'invalid_refresh', 'Account is no longer active');
  }

  // Rotate: revoke the used session, issue a fresh one.
  await c.env.DB.prepare('UPDATE sessions SET revoked_at = ? WHERE id = ?').bind(now(), session.id).run();
  return c.json(await issueSession(c, user));
});

// POST /auth/logout  — revokes a single refresh token
auth.post('/logout', async (c) => {
  const body = await c.req.json<{ refreshToken?: unknown }>().catch(() => null);
  const refreshToken = body && typeof body.refreshToken === 'string' ? body.refreshToken : '';
  if (refreshToken) {
    const refreshHash = await hashToken(refreshToken);
    await c.env.DB.prepare('UPDATE sessions SET revoked_at = ? WHERE refresh_token_hash = ? AND revoked_at IS NULL')
      .bind(now(), refreshHash)
      .run();
  }
  return c.json({ ok: true });
});

// GET /auth/me  — current user (protected)
auth.get('/me', requireAuth, async (c) => {
  const user = await c.env.DB.prepare('SELECT * FROM users WHERE id = ?')
    .bind(c.get('userId'))
    .first<UserRow>();
  if (!user) return fail(c, 404, 'not_found', 'User not found');
  return c.json({ user: toPublicUser(user) });
});
