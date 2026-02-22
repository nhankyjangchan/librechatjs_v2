import fastifyRateLimit from '@fastify/rate-limit';
import hooks from '#plugins/hooks/rateLimitHooks.mjs';
import fp from 'fastify-plugin';

const rateLimitPlugin = (function () {
    const pluginMetadata = Object.freeze({
        name: 'rate-limit-plugin'
    });

    async function pluginImplementation(fastify) {
        const pluginOptions = {
            global: true,
            max: 16,
            ban: 4,
            timeWindow: 60_000,
            cache: 1024,
            hook: 'onRequest',
            onExceeding: hooks.onExceeding,
            onExceeded: hooks.onExceeded,
            onBanReach: hooks.onBanReach,
            errorResponseBuilder: hooks.errorResponseBuilder,
            addHeadersOnExceeding: {
                'x-ratelimit-limit': true,
                'x-ratelimit-remaining': true,
                'x-ratelimit-reset': true
            },
            addHeaders: {
                'x-ratelimit-limit': true,
                'x-ratelimit-remaining': true,
                'x-ratelimit-reset': true,
                'retry-after': true
            }
        };

        await fastify.register(fastifyRateLimit, pluginOptions);
    }

    return fp(pluginImplementation, pluginMetadata);
})();

export default rateLimitPlugin;
