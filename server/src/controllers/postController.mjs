import PostModel from '#models/postModel.mjs';
import * as errors from '#config/http/httpErrors.mjs';

class PostController {
    static async getPosts(request, reply) {
        const model = new PostModel(request.dbm.post);
        const posts = await model.getPosts(request.params.offset);

        reply.code(200).type('application/json;charset=utf-8').send({ posts });
    }

    static async createPost(request, reply) {
        const { userId, username } = request.user;
        const { title, body } = request.body;
        const postModel = new PostModel(request.dbm.post);

        const post = await postModel.createPost(title, body, username, userId);
        if (!post) throw new errors.BadRequestError('Post not created!');

        reply.code(201).type('application/json;charset=utf-8').send({
            id: post.id,
            message: 'Post successfully created!'
        });
    }

    static async deletePost(request, reply) {
        const { userId, isAdmin } = request.user;
        const postIdForDelete = request.params.id;
        const postModel = new PostModel(request.dbm.post);

        const ownerId =
            await postModel.getPostOwnerIdViaPostId(postIdForDelete);
        if (userId !== ownerId && !isAdmin)
            throw new errors.ForbiddenError('You can delete only your post!');

        const wasDeleted = await postModel.deletePost(postIdForDelete);
        if (!wasDeleted) throw new errors.NotFoundError('Post not found!');

        reply.code(204).send();
    }
}

export default PostController;
