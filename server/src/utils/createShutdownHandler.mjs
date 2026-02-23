function createShutdownHandler(fastify) {
    let alreadyCalled = false;

    function setTimerForShutdown(callback) {
        return setTimeout(callback, 8_000).unref();
    }

    /**
     * Напоминание самому себе:
     * Чаще используй замыкания, они бывают весьма полезны;
     */
    return function () {
        if (alreadyCalled) return;
        alreadyCalled = true;

        const timer = setTimerForShutdown(() => {
            fastify.log.error('Shutdown timeout! Forcing exit.');
            process.exit(1);
        });

        fastify.log.warn('Initiating graceful shutdown...');
        fastify
            .close()
            .then(() => {
                fastify.log.info('Graceful shutdown resolved!');
                process.exitCode = 0;
            })
            .catch((err) => {
                fastify.log.error(`Graceful shutdown rejected: ${err.message}`);
                process.exitCode = 1;
            })
            .finally(() => {
                clearTimeout(timer);
                process.exit();
            });
    };
}

export default createShutdownHandler;
