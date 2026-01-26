import type { FastifyInstance } from 'fastify';
import Fastify from 'fastify';
import { env } from './config/env';

const app: FastifyInstance = Fastify({
  logger: {
    level: env.NODE_ENV === 'dev' ? 'info' : 'error',
  },
});

export default app;
