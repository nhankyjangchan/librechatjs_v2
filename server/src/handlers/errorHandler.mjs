function errorHandler(error, request, reply) {
    const { statusCode = 500, message, validation = [], limits = null } = error;
    const { method, url } = request;

    request.log.error(`HTTP_${statusCode}_ERR: ${method} ${url} => ${message}`);
    reply
        .code(statusCode)
        .type('application/json;charset=utf-8')
        .send({
            message: message || 'Internal Server Error',
            ...(validation.length > 0 && { validation }),
            ...(Boolean(limits) && limits)
        });
}

export default errorHandler;
