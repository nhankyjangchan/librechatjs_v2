import fastifyBcrypt from 'fastify-bcrypt';
import fp from 'fastify-plugin';

const bcryptPlugin = (function () {
    const pluginMetadata = Object.freeze({
        name: 'bcrypt-plugin'
    });

    async function pluginImplementation(fastify) {
        const pluginOptions = {
            saltWorkFactor: fastify.env.BCRYPT_ROUNDS
        };

        await fastify.register(fastifyBcrypt, pluginOptions);
    }

    return fp(pluginImplementation, pluginMetadata);
})();

export default bcryptPlugin;
