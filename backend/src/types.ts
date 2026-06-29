import type { D1Database, KVNamespace } from '@cloudflare/workers-types';

/** Bindings configured in wrangler.jsonc + secrets. */
export interface Env {
  DB: D1Database;
  SETTINGS: KVNamespace;
  JWT_SECRET: string;
  ENVIRONMENT: string;
}

/** Per-request values set by middleware (e.g. auth). */
export interface Variables {
  userId: string;
  userRole: UserRole;
}

export type AppContext = {
  Bindings: Env;
  Variables: Variables;
};

export type UserRole =
  | 'guest'
  | 'registered'
  | 'premium'
  | 'moderator'
  | 'support'
  | 'admin'
  | 'super_admin';

export interface UserRow {
  id: string;
  email: string;
  email_verified: number;
  password_hash: string;
  display_name: string | null;
  role: UserRole;
  status: 'active' | 'suspended' | 'deleted';
  created_at: number;
  updated_at: number;
}

/** Shape returned to clients (never includes password_hash). */
export interface PublicUser {
  id: string;
  email: string;
  emailVerified: boolean;
  displayName: string | null;
  role: UserRole;
  status: string;
  createdAt: number;
}

export function toPublicUser(row: UserRow): PublicUser {
  return {
    id: row.id,
    email: row.email,
    emailVerified: row.email_verified === 1,
    displayName: row.display_name,
    role: row.role,
    status: row.status,
    createdAt: row.created_at,
  };
}
