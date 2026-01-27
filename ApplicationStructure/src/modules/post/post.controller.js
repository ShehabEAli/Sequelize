import { Router } from "express";
import { createPost, deletePost, getAllPosts, getCommentsCount } from "./post.service.js";


const router = Router()

router.post('', async (req, res, next) => {
    const result = await createPost(req.body);
    return res.status(201).json({ message: "post added successfully", result })
})

router.delete('/:postId', async (req, res, next) => {
    const { postId } = req.params
    const { userId } = req.body
    const result = await deletePost(postId, userId);
    return res.status(201).json({ message: "post deleted successfully", result })
})

router.get('/details', async (req, res, next) => {
    const result = await getAllPosts();
    return res.status(201).json({ message: "Post with all comments", result })
})

router.get('/comment-count', async (req, res, next) => {
    const result = await getCommentsCount();
    return res.status(201).json({ result })
})

export default router