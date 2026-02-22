function onTimeout(request, reply) {
    const { method, url } = request;
    request.log.warn(`HTTP_504_ERR: ${method} ${url}`);
    reply.code(504).type('application/json;charset=utf-8').send({
        message: 'Gateway Timeout'
    });
}

function onCircuitOpen(request, reply) {
    const { method, url } = request;
    request.log.warn(`HTTP_502_ERR: ${method} ${url}`);
    reply.code(502).type('application/json;charset=utf-8').send({
        message: 'Bad Gateway'
    });
}

export default { onTimeout, onCircuitOpen };
