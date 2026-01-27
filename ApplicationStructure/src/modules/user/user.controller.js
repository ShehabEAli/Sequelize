import { Router } from 'express'
import { findUser, RetrieveUserById, addUsers, update } from './user.service.js';

const router = Router()


router.post('/signup', async (req, res, next) => {
    
    const result = await addUsers(req.body);
    return res.status(201).json({ message: "user added successfully", result })
})

router.put('/:id', async (req, res, next) => {
    const { id } = req.params;
    const data = req.body;
    const skipValidation = req.query.skipValidation === "true";

    const result = await update(id, data, skipValidation); // need to test
    return res.status(201).json({ message: "User created or updated successfully", result })
})

router.get("/by-email", async (req, res, next) => {
    const email = req.query.email;
    if (!email) throw new Error("Email is required");

    const user = await findUser({ email });
    return res.status(200).json({ message: "User data", result: user });
});

router.get('/:id', async (req, res, next) => {
    const id = req.params.id;

    const result = await RetrieveUserById(id);
    return res.status(201).json({ message: "User Data", result })
})

export default router