function pressureHandler(request, reply, type, value) {
    request.log.warn(`HTTP_503_ERR: ${type} => ${value}`);
    reply
        .code(503)
        .header('Retry-After', 32)
        .type('application/json;charset=utf-8')
        .send({
            message: 'Service Unavailable',
            custom: true
        });
}

export default pressureHandler;
