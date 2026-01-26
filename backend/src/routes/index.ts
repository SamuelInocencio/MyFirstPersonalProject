import type { FastifyInstance } from 'fastify';
import usersRoutes from './user.routes';

async function routes(fastify: FastifyInstance): Promise<void> {
  fastify.get('/', async () => {
    return {
      status: 'ok',
      message:
        'Parabéns Samuel, o servidor está rodando normalmente. Você já um programador.',
    };
  });
  fastify.register(usersRoutes, { prefix: '/users' });
}

export default routes;
