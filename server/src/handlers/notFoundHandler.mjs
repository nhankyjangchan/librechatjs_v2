function notFoundHandler(request, reply) {
    const { method, url } = request;
    reply
        .code(404)
        .type('application/json;charset=utf-8')
        .send({
            message: `${method} ${url} Not found`
        });
}

export default notFoundHandler;
