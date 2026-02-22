import fastifyCircuitBreaker from '@fastify/circuit-breaker';
import hooks from '#plugins/hooks/circuitBreakerHooks.mjs';
import fp from 'fastify-plugin';

const circuitBreakerPlugin = (function () {
    const pluginMetadata = Object.freeze({
        name: 'circuit-breaker-plugin'
    });

    async function pluginImplementation(fastify) {
        const pluginOptions = {
            threshold: 4,
            timeout: 4_000,
            resetTimeout: 4_000,
            onTimeout: hooks.onTimeout,
            onCircuitOpen: hooks.onCircuitOpen,
            cache: 512
        };

        await fastify.register(fastifyCircuitBreaker, pluginOptions);
    }

    return fp(pluginImplementation, pluginMetadata);
})();

export default circuitBreakerPlugin;
