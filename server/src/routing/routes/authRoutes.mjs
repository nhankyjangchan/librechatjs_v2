import Controller from '#controllers/authController.mjs';
import * as options from '#routing/options/authOptions.mjs';

async function authRoutes(fastify) {
    fastify.post(
        '/',
        { ...options.postRequestOptions, preHandler: fastify.circuitBreaker() },
        Controller.login
    );
}

export default authRoutes;
