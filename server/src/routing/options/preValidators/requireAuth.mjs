async function requireAuth(request, reply) {
    try {
        await request.jwtVerify();
    } catch {
        reply.code(401).type('application/json;charset=utf-8').send({
            message: 'Unauthorized',
            custom: true
        });
    }
}

export default requireAuth;
