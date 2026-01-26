import { FastifyInstance } from 'fastify';
import { zodToJsonSchema } from 'zod-to-json-schema';
import createUsers from '../controllers/users/create.Users.controller';
import { createUsersSchema } from '../schemas/users.schema';

const usersRoutes = async (fastify: FastifyInstance) => {
  //criação de usuários
  fastify.route({
    method: 'POST',
    url: '/',
    schema: {
      body: zodToJsonSchema(createUsersSchema),
    },
    handler: createUsers,
  });
  //Busca de usuários
  // fastify.route({
  //     method: "GET",
  //     url: "/",
  //     schema: {
  //         querystring: zodToJsonSchema(),
  //     },
  //     handler:
  // })
  //edição de usuários
  //   fastify.route({
  //       method: "PUT",
  //       url: "/",
  //       schema: {
  //           body: zodToJsonSchema(),
  //       },
  //       handler:
  //   })
  //deletar usuários
  // fastify.route({
  //     method: "POST",
  //     url: "/",
  //     schema: {
  //         params: zodToJsonSchema(),
  //     },
  //     handler:
  // })
};

export default usersRoutes;
