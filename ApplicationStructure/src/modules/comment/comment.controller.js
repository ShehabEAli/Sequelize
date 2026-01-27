import { Router } from "express";
import { allCommentInfo, createComments, findCreateComment, search, searchByDate, UpdateContent } from "./comment.service.js";
const router = Router()


router.post('', async (req, res, next) => {
    const { comments } = req.body
    const result = await createComments(comments)
    return res.status(201).json({ message: "Comments created successfully", result })
})

router.patch('/:commentId', async (req, res, next) => {
    const { userId, content } = req.body
    const { commentId } = req.params

    const result = await UpdateContent(userId, commentId, content)
    return res.status(201).json({ message: "Comment updated successfully", result })
})

router.post('/find-or-create', async (req, res, next) => {
    const { postId, userId, Content } = req.body
    const comment = await findCreateComment(postId, userId, Content)
    return res.status(201).json(comment)
})

router.get('/search', async (req, res, next) => {
    const { word } = req.query
    const result = await search(word)
    return res.status(201).json(result)
})

router.get('/newest/:postId', async (req, res, next) => {
    const { postId } = req.params
    const result = await searchByDate(postId)
    return res.status(201).json(result)
})

router.get('/details/:id', async (req, res, next) => {
    const {id} = req.params
    const result = await allCommentInfo(id)
    return res.status(201).json(result)
})


export default router