import { sequelize } from "../../DB/database.connection.js";
import { Comment } from "../../DB/models/comment.model.js";
import { Post } from "../../DB/models/post.model.js";
import { UserModel } from "../../DB/models/user.model.js";

export const createPost = async (data) => {
    return await Post.create(data);
}

export const deletePost = async (postId, userId) => {
    const post = await Post.findByPk(postId);

    if (!post) {
        throw new Error("Post not found");
    }
    if (post.userId != userId) {
        throw new Error("you are not authorized to delete this post");
    }

    return await post.destroy()
}

export const getAllPosts = async () => {
    const posts = await Post.findAll({
        attributes: ["id", "title"],
        include: [
            {
                model: UserModel,
                attributes: ["id", "name"]
            },
            {
                model: Comment,
                attributes: ["id", "content"]
            }
        ]
    });

    return posts;
}

export const getCommentsCount = async () => {
    const posts = await Post.findAll({
        attributes: [
            "id",
            "title",
            [sequelize.fn("COUNT", sequelize.col("Comments.id")), "commentsCount"]
        ],
        include: [
            {
                model: Comment,
                attributes: []
            }
        ],
        group: ["Post.id"]
    });

    return posts;
}
