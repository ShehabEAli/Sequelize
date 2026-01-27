import { UserModel } from "../../DB/models/user.model.js";


export const addUsers = async (data) => {
    const { name, email, password } = data;

    const isExist = await UserModel.findOne({
        where: { email }
    });

    if (isExist) {
        throw new Error("Email already exists");
    }

    const user = UserModel.build({ name, email, password });
    await user.save();

    return user;
}

export const update = async (id, data, skipValidation = false) => {

    const user = await UserModel.upsert({ id, ...data }, { validate: !skipValidation, returning: true })
    return user
}

export const findUser = async (data) => {
    const user = await UserModel.findOne({
        where: { ...data },
        attributes: ["id", "name", "email", "role"]
    });

    if (!user) {
        throw new Error("No user found");
    }

    return user;
}

export const RetrieveUserById = async (id) => {

    const user = await UserModel.findByPk(id, {
        attributes: { exclude: ["role"] }
    })
    if (!user) {
        throw new Error("no user found")
    }
    return user
}

