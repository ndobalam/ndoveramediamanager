import { createMiddleware } from 'hono/factory';
import type { AppContext, UserRole } from '../types';
import { verifyAccessToken } from '../lib/tokens';
import { fail } from '../lib/responses';

/** Requires a valid Bearer access token; sets userId/userRole on context. */
export const requireAuth = createMiddleware<AppContext>(async (c, next) => {
  const header = c.req.header('Authorization');
  if (!header || !header.startsWith('Bearer ')) {
    return fail(c, 401, 'unauthorized', 'Missing bearer token');
  }
  const token = header.slice('Bearer '.length).trim();
  const claims = await verifyAccessToken(c.env.JWT_SECRET, token);
  if (!claims) {
    return fail(c, 401, 'unauthorized', 'Invalid or expired token');
  }
  c.set('userId', claims.sub);
  c.set('userRole', claims.role);
  await next();
});

const ROLE_RANK: Record<UserRole, number> = {
  guest: 0,
  registered: 1,
  premium: 2,
  support: 3,
  moderator: 4,
  admin: 5,
  super_admin: 6,
};

/** Requires the authenticated user to have at least the given role. Use after requireAuth. */
export function requireRole(min: UserRole) {
  return createMiddleware<AppContext>(async (c, next) => {
    const role = c.get('userRole');
    if (!role || ROLE_RANK[role] < ROLE_RANK[min]) {
      return fail(c, 403, 'forbidden', 'Insufficient permissions');
    }
    await next();
  });
}
