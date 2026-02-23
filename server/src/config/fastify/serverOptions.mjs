const serverOptions = {
    connectionTimeout: 4_000,
    keepAliveTimeout: 48_000,
    forceCloseConnections: 'idle',
    maxRequestsPerSocket: 512,
    requestTimeout: 44_000,
    bodyLimit: 1_048_576,
    onProtoPoisoning: 'error',
    onConstructorPoisoning: 'error',
    logger: {
        transport: {
            target: '@fastify/one-line-logger'
        }
    },
    disableRequestLogging: false,
    requestIdHeader: false,
    pluginTimeout: 4_000,
    exposeHeadRoutes: false,
    return503OnClosing: true,
    allowErrorHandlerOverride: false
};

export default serverOptions;
