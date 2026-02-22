import { Sequelize } from 'sequelize';
import definePostDbModel from '#database/models/postDbmodel.mjs';
import defineUserDbModel from '#database/models/userDbmodel.mjs';
import fp from 'fastify-plugin';

const databaseModule = (function () {
    const pluginMetadata = Object.freeze({
        name: 'database-plugin'
    });

    async function pluginImplementation(fastify) {
        const sequelize = new Sequelize(fastify.env.DB_URI, { logging: false });

        const PostDbModel = definePostDbModel(sequelize);
        const UserDbModel = defineUserDbModel(sequelize);

        UserDbModel.hasMany(PostDbModel, {
            foreignKey: 'ownerId',
            as: 'posts',
            onDelete: 'CASCADE'
        });

        PostDbModel.belongsTo(UserDbModel, {
            foreignKey: 'ownerId',
            as: 'user'
        });

        await sequelize.authenticate();
        await sequelize.sync();

        fastify.decorateRequest('dbm', {
            getter() {
                return {
                    post: PostDbModel,
                    user: UserDbModel
                };
            }
        });

        fastify.addHook('onClose', async () => {
            await sequelize.close();
        });
    }

    return fp(pluginImplementation, pluginMetadata);
})();

export default databaseModule;
