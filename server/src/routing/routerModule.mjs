import authRoutes from '#routing/routes/authRoutes.mjs';
import postRoutes from '#routing/routes/postRoutes.mjs';
import userRoutes from '#routing/routes/userRoutes.mjs';

async function routerModule(fastify) {
    await fastify.register(authRoutes, { prefix: '/auth' });
    await fastify.register(postRoutes, { prefix: '/post' });
    await fastify.register(userRoutes, { prefix: '/user' });
}

export default routerModule;
