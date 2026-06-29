import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import type { AppContext } from './types';
import { health } from './routes/health';
import { auth } from './routes/auth';

const app = new Hono<AppContext>();

app.use('*', logger());
app.use('*', cors());

// Routes
app.route('/', health);
app.route('/auth', auth);

app.notFound((c) => c.json({ error: { code: 'not_found', message: 'Route not found' } }, 404));

app.onError((err, c) => {
  console.error('Unhandled error:', err);
  const message = c.env.ENVIRONMENT === 'development' ? err.message : 'Internal server error';
  return c.json({ error: { code: 'internal_error', message } }, 500);
});

export default app;
