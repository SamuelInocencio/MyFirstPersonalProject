import { FastifyReply, FastifyRequest } from 'fastify';
import { createUsersBody } from '../../schemas/users.schema';

const createUsers = async (
  request: FastifyRequest<{
    Body: createUsersBody;
  }>,
  reply: FastifyReply,
): Promise<void> => {};

export default createUsers;
