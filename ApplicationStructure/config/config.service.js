import { resolve } from 'node:path'
import { config } from 'dotenv'

export const NODE_ENV = process.env.NODE_ENV
const envPaths = {
    development: '.env.development',
    production: '.env.production'
}

config({ path: resolve(`./config/${envPaths[NODE_ENV]}`) })

console.log(process.env);
export const PORT = process.env.PORT ?? 5000
export const DB_PORT = parseInt(process.env.DB_PORT)
export const DB_NAME = process.env.DB_NAME
export const DB_HOST = process.env.DB_HOST
export const DB_USER = process.env.DB_USER
export const DB_PASSWORD = process.env.DB_PASSWORD







