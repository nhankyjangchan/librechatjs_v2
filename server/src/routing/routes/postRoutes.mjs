import Controller from '#controllers/postController.mjs';
import * as options from '#routing/options/postOptions.mjs';

async function postRoutes(fastify) {
    fastify.get(
        '/:offset',
        { ...options.getRequestOptions, preHandler: fastify.circuitBreaker() },
        Controller.getPosts
    );
    fastify.post(
        '/',
        { ...options.postRequestOptions, preHandler: fastify.circuitBreaker() },
        Controller.createPost
    );
    fastify.delete(
        '/:id',
        {
            ...options.deleteRequestOptions,
            preHandler: fastify.circuitBreaker()
        },
        Controller.deletePost
    );
}

export default postRoutes;
