import fastifyEnv from '@fastify/env';
import fp from 'fastify-plugin';

const envPlugin = (function () {
    const pluginMetadata = Object.freeze({
        name: 'env-plugin'
    });

    async function pluginImplementation(fastify) {
        const pluginOptions = {
            confKey: 'env',
            dotenv: true,
            data: process.env,
            schema: {
                type: 'object',
                required: [
                    'NODE_ENV',
                    'PORT',
                    'HOST',
                    'DB_URI',
                    'JWT_SECRET',
                    'BCRYPT_ROUNDS',
                    'ALLOWED_ORIGIN'
                ],
                properties: {
                    NODE_ENV: {
                        type: 'string'
                    },
                    PORT: {
                        type: 'number'
                    },
                    HOST: {
                        type: 'string'
                    },
                    DB_URI: {
                        type: 'string'
                    },
                    JWT_SECRET: {
                        type: 'string'
                    },
                    BCRYPT_ROUNDS: {
                        type: 'number'
                    },
                    ALLOWED_ORIGIN: {
                        type: 'string'
                    }
                }
            }
        };

        await fastify.register(fastifyEnv, pluginOptions);
    }

    return fp(pluginImplementation, pluginMetadata);
})();

export default envPlugin;
