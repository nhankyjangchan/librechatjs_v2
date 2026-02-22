import Fastify from 'fastify';
import serverOptions from '#config/fastify/serverOptions.mjs';
import createShutdownHandler from '#utils/createShutdownHandler.mjs';
import appModule from '#src/appModule.mjs';

const fastify = Fastify(serverOptions);
const shutdown = createShutdownHandler(fastify);

async function main() {
    try {
        await fastify.register(appModule);
        await fastify.ready();
        await fastify.listen({
            host: fastify.env.HOST,
            port: fastify.env.PORT
        });
    } catch (err) {
        fastify.log.fatal(`FATAL_ERROR: ${err.message}`);
        shutdown();
    }
}

const events = ['SIGINT', 'SIGTERM', 'unhandledRejection', 'uncaughtException'];

events.forEach((signal) => {
    process.on(signal, shutdown);
});

main();
