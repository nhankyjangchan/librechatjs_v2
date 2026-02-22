import fastifyUnderPressure from '@fastify/under-pressure';
import pressureHandler from '#handlers/pressureHandler.mjs';
import fp from 'fastify-plugin';

const underPressurePlugin = (function () {
    const pluginMetadata = Object.freeze({
        name: 'under-pressure-plugin'
    });

    async function pluginImplementation(fastify) {
        const pluginOptions = {
            maxEventLoopDelay: 1_000,
            maxEventLoopUtilization: 0.96,
            maxHeapUsedBytes: 128_000_000,
            maxRssBytes: 256_000_000,
            pressureHandler,
            sampleInterval: 1_000
        };

        await fastify.register(fastifyUnderPressure, pluginOptions);
    }

    return fp(pluginImplementation, pluginMetadata);
})();

export default underPressurePlugin;
