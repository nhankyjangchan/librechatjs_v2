function onExceeding(request, key) {
    const { method, url } = request;
    request.log.warn(`onExceeding: User [${key}] => ${method} ${url}`);
}

function onExceeded(request, key) {
    const { method, url } = request;
    request.log.error(`onExceeded: User [${key}] => ${method} ${url}`);
}

function onBanReach(request, key) {
    const { method, url } = request;
    request.log.error(`onBanReach: User [${key}] => ${method} ${url}`);
}

function errorResponseBuilder(request, context) {
    return {
        statusCode: context.statusCode,
        message: `Rate limit exceeded, retry in ${context.after}`,
        limits: {
            ban: context.ban,
            after: context.after,
            max: context.max,
            ttl: context.ttl
        }
    };
}

export default { onExceeding, onExceeded, onBanReach, errorResponseBuilder };
