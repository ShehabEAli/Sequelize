import { Comment } from "../../DB/models/comment.model.js";
import { UserModel } from "../../DB/models/user.model.js";
import { Post } from "../../DB/models/post.model.js";
import { Op } from "sequelize";

export const createComments = async (data) => {
    const comment = await Comment.bulkCreate(data);
    return comment
}

export const UpdateContent = async (userId, commentId, content) => {
    const comment = await Comment.findByPk(commentId)
    if (!comment) {
        throw new Error("Comment not found")
    }
    if (comment.userId != userId) {
        throw new Error("you are not authorized to update this comment");
    }
    // const comment = await ;
    return await comment.update({ content });
}

export const findCreateComment = async (postId, userId, content) => {
    const [comment, created] = await Comment.findOrCreate({
        where: { postId, userId },
        defaults: {
            content,
        }
    });
    return { comment, created }
}

export const search = async (word) => {
    const { count, rows } = await Comment.findAndCountAll({
        where: {
            content: {
                [Op.substring]: word,
            },
        },
        offset: 0,
        limit: 4,
    });
    return { count, rows }
}

export const searchByDate = async (postId) => {
    const comments = await Comment.findAll({
        where: { postId },
        attributes: ['id', 'content', 'createdAt'],
        order: [['createdAt', 'DESC']],
        limit: 3,
    });
    return comments
}

export const allCommentInfo = async (id) => {
    const comment = await Comment.findByPk(id, {
        attributes: {
            exclude: ["createdAt", "updatedAt", "userId", "postId"]
        },
        include: [
            {
                model: UserModel,
                attributes: ["id", "name", "email"]
            },
            {
                model: Post,
                attributes: ["id", "title", "content"]
            }
        ]
    });
    if (!comment) {
        throw new Error("comment not found");
    }
    return comment
}