import { Hono } from 'hono';
import type { AppContext } from '../types';

export const health = new Hono<AppContext>();

health.get('/', (c) =>
  c.json({
    name: 'Ndovera Media Suite API',
    status: 'ok',
    version: '0.1.0',
    environment: c.env.ENVIRONMENT,
  }),
);

health.get('/health', (c) => c.json({ status: 'ok', time: new Date().toISOString() }));
