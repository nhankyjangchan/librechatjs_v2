import { DataTypes } from 'sequelize';

function definePostDbModel(sequelize) {
    return sequelize.define(
        'post',
        {
            id: {
                primaryKey: true,
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4
            },
            title: {
                type: DataTypes.STRING,
                unique: false,
                allowNull: false,
                validate: {
                    notNull: true,
                    notEmpty: true,
                    len: [4, 48]
                }
            },
            body: {
                type: DataTypes.TEXT,
                unique: false,
                allowNull: false,
                validate: {
                    notNull: true,
                    notEmpty: true,
                    len: [16, 256]
                }
            },
            owner: {
                type: DataTypes.STRING,
                unique: false,
                allowNull: false,
                validate: {
                    notNull: true,
                    notEmpty: true,
                    len: [4, 16]
                }
            },
            ownerId: {
                type: DataTypes.UUID,
                unique: false,
                allowNull: false,
                validate: {
                    notNull: true,
                    notEmpty: true
                }
            }
        },
        {
            tableName: 'posts',
            timestamps: true,
            updatedAt: false
        }
    );
}

export default definePostDbModel;
