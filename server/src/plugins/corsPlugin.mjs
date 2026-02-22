import fastifyCors from '@fastify/cors';
import fp from 'fastify-plugin';

const corsPlugin = (function () {
    const pluginMetadata = Object.freeze({
        name: 'cors-plugin'
    });

    async function pluginImplementation(fastify) {
        const pluginOptions = {
            origin: fastify.env.ALLOWED_ORIGIN,
            allowedHeaders: [
                'Content-Type',
                'Authorization',
                'Accept',
                'X-Requested-With',
                'Content-Length',
                'Accept-Encoding',
                'Accept-Language',
                'Cache-Control',
                'X-CSRF-Token',
                'X-Api-Key'
            ],
            exposedHeaders: [
                'X-Total-Count',
                'X-Pagination-Total',
                'X-Pagination-Page',
                'X-Pagination-Limit',
                'X-RateLimit-Limit',
                'X-RateLimit-Remaining',
                'X-RateLimit-Reset',
                'Content-Disposition',
                'Retry-After'
            ],
            methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
            credentials: true,
            maxAge: 86400,
            preflightContinue: false,
            optionsSuccessStatus: 204
        };

        await fastify.register(fastifyCors, pluginOptions);
    }

    return fp(pluginImplementation, pluginMetadata);
})();

export default corsPlugin;
