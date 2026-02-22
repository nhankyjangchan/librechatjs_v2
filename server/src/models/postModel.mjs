class PostModel {
    #dbModel;

    constructor(dbModel) {
        this.#dbModel = dbModel;
    }

    async getPosts(offset) {
        const safeOffset = Math.max(0, Number.parseInt(offset) || 0);
        return await this.#dbModel.findAll({
            limit: 4,
            offset: safeOffset,
            order: [['createdAt', 'DESC']]
        });
    }

    async createPost(title, body, owner, ownerId) {
        const post = await this.#dbModel.create({
            title,
            body,
            owner,
            ownerId
        });
        return post;
    }

    async getPostOwnerIdViaPostId(id) {
        const post = await this.#dbModel.findByPk(id);
        return post?.ownerId;
    }

    async deletePost(id) {
        const destroyedRowsNum = await this.#dbModel.destroy({
            where: { id }
        });
        return destroyedRowsNum === 1;
    }
}

export default PostModel;
