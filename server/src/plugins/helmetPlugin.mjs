import fastifyHelmet from '@fastify/helmet';
import fp from 'fastify-plugin';

const helmetPlugin = (function () {
    const pluginMetadata = Object.freeze({
        name: 'helmet-plugin'
    });

    async function pluginImplementation(fastify) {
        const pluginOptions = {
            global: true
        };

        await fastify.register(fastifyHelmet, pluginOptions);
    }

    return fp(pluginImplementation, pluginMetadata);
})();

export default helmetPlugin;
