import UserModel from '#models/userModel.mjs';
import * as errors from '#config/http/httpErrors.mjs';

class AuthController {
    static async login(request, reply) {
        const data = request.body;
        const userModel = new UserModel(request.dbm.user);

        const user = await userModel.getUserViaName(data.username);
        if (user === null)
            throw new errors.UnauthorizedError('Invalid username or password');

        const { id: userId, username, password, isAdmin } = user;

        const isCorrectPass = await request.bcryptCompare(
            data.password,
            password
        );
        if (!isCorrectPass)
            throw new errors.UnauthorizedError('Invalid username or password');

        const payload = { userId, username, isAdmin };
        const jwt = await reply.jwtSign(payload);

        reply.code(200).type('application/json;charset=utf-8').send({
            jwt,
            user: payload
        });
    }
}

export default AuthController;
