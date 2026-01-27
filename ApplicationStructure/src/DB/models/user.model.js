import { DataTypes, Model } from "sequelize"
import { sequelize } from "../database.connection.js";

export const UserModel = sequelize.define(
    'User',
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING(50),
            allowNull: false,
            validate: {
                checkNameLength(value) {
                    if (value.length <= 2) {
                        throw new Error(" name length must be greater than 2 characters")
                    }
                }
            }
        },
        email: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true,
            }
        },
        password: {
            type: DataTypes.STRING(200),
            validate: {
                checkPasswordLength(value) {
                    if (value.length <= 6) {
                        throw new Error(" password length must be greater than 6 characters")
                    }
                }
            }
        },
        role: {
            type: DataTypes.ENUM("user", "admin"),
            defaultValue: "user",
        },
        createdAt: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        updatedAt: {
            type: DataTypes.DATE,
            allowNull: false,
        },
    },
    {

    });

