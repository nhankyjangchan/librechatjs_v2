import Controller from '#controllers/userController.mjs';
import * as options from '#routing/options/userOptions.mjs';

async function userRoutes(fastify) {
    fastify.post(
        '/',
        { ...options.postRequestOptions, preHandler: fastify.circuitBreaker() },
        Controller.createUser
    );
    fastify.delete(
        '/:id',
        {
            ...options.deleteRequestOptions,
            preHandler: fastify.circuitBreaker()
        },
        Controller.deleteUser
    );
}

export default userRoutes;
