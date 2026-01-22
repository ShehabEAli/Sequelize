import { Router } from "express";

const router = Router();

router.post('/signup', async (req, res, next) => {
    const result = await signup(req.body);
    return res.status(201).json({ message: "Done signup", result })
})

router.post('/login', async (req, res, next) => {
    const result = await login(req.body);
    return res.status(201).json({ message: "Done signup", result })
})
export default router