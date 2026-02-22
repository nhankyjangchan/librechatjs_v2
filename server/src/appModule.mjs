import fp from 'fastify-plugin';
import envPlugin from '#plugins/envPlugin.mjs';
import underPressurePlugin from '#plugins/underPressurePlugin.mjs';
import rateLimitPlugin from '#plugins/rateLimitPlugin.mjs';
import circuitBreakerPlugin from '#plugins/circuitBreakerPlugin.mjs';
import helmetPlugin from '#plugins/helmetPlugin.mjs';
import corsPlugin from '#plugins/corsPlugin.mjs';
import bcryptPlugin from '#plugins/bcryptPlugin.mjs';
import jwtPlugin from '#plugins/jwtPlugin.mjs';
import errorHandler from '#handlers/errorHandler.mjs';
import notFoundHandler from '#handlers/notFoundHandler.mjs';
import databaseModule from '#database/database.module.mjs';
import routerModule from '#routing/routerModule.mjs';

const appModule = (function () {
    const pluginMetadata = Object.freeze({
        name: 'app-plugin'
    });

    async function pluginImplementation(fastify) {
        await fastify.register(envPlugin);
        await fastify.register(underPressurePlugin);
        await fastify.register(rateLimitPlugin);
        await fastify.register(circuitBreakerPlugin);
        await fastify.register(helmetPlugin);
        await fastify.register(corsPlugin);
        await fastify.register(bcryptPlugin);
        await fastify.register(jwtPlugin);

        fastify.setErrorHandler(errorHandler);
        fastify.setNotFoundHandler(
            { preHandler: fastify.rateLimit({ max: 4, timeWindow: 480_000 }) },
            notFoundHandler
        );

        await fastify.register(databaseModule);
        await fastify.register(routerModule, { prefix: '/api' });
    }

    return fp(pluginImplementation, pluginMetadata);
})();

export default appModule;
