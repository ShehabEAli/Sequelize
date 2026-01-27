import { DB_HOST, DB_NAME, DB_PASSWORD, DB_PORT, DB_USER } from '../../config/config.service.js';
import { Sequelize } from "sequelize";

export const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
    host: DB_HOST,
    dialect: 'mysql',
    port: DB_PORT
});

export const checkDBconnection = async () => {
    try {
        await sequelize.authenticate();
        // await sequelize.sync({ alter: false, force: true })
        console.log('Connection has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

