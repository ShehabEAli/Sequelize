import { UserModel } from "../../DB/models/index.js";

// export const signup = async (data) => {
//     const { name, email, password } = data;
//     const user =new UserModel({ name, email, password })
//     await user.save()
//     return user
// }

export const login = async (data) => {
    const { email, password } = data;
}