import express from 'express'
import { authRouter, commentRouter, postRouter, userRouter } from './modules/index.js';
import { NODE_ENV, PORT } from '../config/config.service.js';
import { checkDBconnection, sequelize } from './DB/database.connection.js';
import './DB/models/index.js';

async function bootstrap() {
    const app = express()

    app.use(express.json())
    app.get('/', (req, res) => res.send('Hello world!'));

    //module routing
    app.use('/auth', authRouter)
    app.use('/user', userRouter)
    app.use('/posts', postRouter)
    app.use('/comments', commentRouter)



    //DB
    await checkDBconnection()
    await sequelize.sync({ alter: false, force: false })

    //invalid routing
    app.use('{/*dummy}', (req, res) => {
        return res.status(404).json({ message: "Invalid application routing" })
    })

    // error-handling
    app.use((error, req, res, next) => {
        const status = error.cause?.status ?? 500
        return res.status(status).json({
            error_message:
                status == 500 ? 'something went wrong' : error.message ?? 'something went wrong',
            stack: NODE_ENV == "development" ? error.stack : undefined
        })
    })

    app.listen(PORT, () => console.log(`Server app listening on port ${PORT}🚀🚀!`))
}
export default bootstrap