import { DataTypes } from "sequelize"
import { sequelize } from "../database.connection.js";

export const UserModel = sequelize.define(
    'User',
    {
        firstName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        
    },
    {

    }
)