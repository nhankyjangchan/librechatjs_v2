class UserModel {
    #dbModel;

    constructor(dbModel) {
        this.#dbModel = dbModel;
    }

    async checkIfUserExistsViaId(id) {
        const user = await this.#dbModel.findByPk(id);
        return user !== null;
    }

    async checkIfUserExistsViaName(username) {
        const user = await this.#dbModel.findOne({
            where: { username }
        });
        return user !== null;
    }

    async getUserViaName(username) {
        return await this.#dbModel.findOne({
            where: { username }
        });
    }

    async createUser(username, password) {
        const user = await this.#dbModel.create({
            username,
            password
        });
        return user;
    }

    async deleteUser(id) {
        const destroyedRowsNum = await this.#dbModel.destroy({
            where: { id }
        });
        return destroyedRowsNum === 1;
    }
}

export default UserModel;
