import fastifyJwt from '@fastify/jwt';
import fp from 'fastify-plugin';

const jwtPlugin = (function () {
    const pluginMetadata = Object.freeze({
        name: 'jwt-plugin'
    });

    async function pluginImplementation(fastify) {
        const pluginOptions = {
            secret: fastify.env.JWT_SECRET,
            sign: {
                expiresIn: '24h',
                algorithm: 'HS256',
                notBefore: '1s'
            },
            verify: {
                cache: true,
                cacheTTL: 300000,
                algorithms: ['HS256']
            }
        };

        await fastify.register(fastifyJwt, pluginOptions);
    }

    return fp(pluginImplementation, pluginMetadata);
})();

export default jwtPlugin;
