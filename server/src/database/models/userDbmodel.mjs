import { DataTypes } from 'sequelize';

function defineUserDbModel(sequelize) {
    return sequelize.define(
        'user',
        {
            id: {
                primaryKey: true,
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4
            },
            username: {
                type: DataTypes.STRING,
                unique: true,
                allowNull: false,
                validate: {
                    notNull: true,
                    notEmpty: true,
                    len: [4, 16]
                }
            },
            password: {
                type: DataTypes.STRING,
                unique: false,
                allowNull: false,
                validate: {
                    notNull: true,
                    notEmpty: true,
                    len: [16, 128]
                }
            },
            isAdmin: {
                type: DataTypes.BOOLEAN,
                unique: false,
                defaultValue: false,
                allowNull: false
            }
        },
        {
            tableName: 'users',
            timestamps: true,
            updatedAt: false
        }
    );
}

export default defineUserDbModel;
