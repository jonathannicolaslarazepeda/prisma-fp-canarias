import {
    Model,
    DataTypes,
    InferAttributes,
    InferCreationAttributes,
    CreationOptional
} from "sequelize";

import { sequelize } from "../../config/database.js";

export class RoleUser extends Model<
InferAttributes<RoleUser>,
InferCreationAttributes<RoleUser>
> {
    declare id: CreationOptional<number>;
    declare roleId: number;
    declare userId: number;
    declare assignedAt: CreationOptional<Date>;
}

RoleUser.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        roleId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        assignedAt: {type: DataTypes.DATE},
    },
    {
        sequelize,
        tableName: "role_users", modelName: "RoleUser", timestamps: false
    }
);