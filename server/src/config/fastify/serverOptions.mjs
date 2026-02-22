const serverOptions = {
    connectionTimeout: 120_000,
    keepAliveTimeout: 10_000,
    requestTimeout: 60_000,
    bodyLimit: 1_048_576,
    disableRequestLogging: false,
    exposeHeadRoutes: false,
    logger: {
        transport: {
            target: '@fastify/one-line-logger'
        }
    },
    requestIdHeader: false,
    allowErrorHandlerOverride: false
};

export default serverOptions;
