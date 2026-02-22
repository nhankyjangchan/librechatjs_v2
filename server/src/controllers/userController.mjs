import UserModel from '#models/userModel.mjs';
import * as errors from '#config/http/httpErrors.mjs';

class UserController {
    static async createUser(request, reply) {
        const { username, password } = request.body;
        const userModel = new UserModel(request.dbm.user);

        const isExists = await userModel.checkIfUserExistsViaName(username);
        if (isExists)
            throw new errors.ConflictError(
                `User with name '${username}' already exists!`
            );

        const hashedPassword = await request.bcryptHash(password);

        const user = await userModel.createUser(username, hashedPassword);
        if (!user) throw new errors.BadRequestError('User not created!');

        reply
            .code(201)
            .type('application/json;charset=utf-8')
            .send({
                message: `Account with name ${user.username} successfully created!`
            });
    }

    static async deleteUser(request, reply) {
        const { userId, isAdmin } = request.user;
        const userIdForDelete = request.params.id;
        const userModel = new UserModel(request.dbm.user);

        if (userId !== userIdForDelete && !isAdmin)
            throw new errors.ForbiddenError(
                'You can delete only your own account!'
            );

        const wasDeleted = await userModel.deleteUser(userIdForDelete);
        if (!wasDeleted)
            throw new errors.NotFoundError('User with current name not found!');

        reply.code(204).send();
    }
}

export default UserController;
