import { UserModel } from "./user.model.js";
import { Post } from "./post.model.js";
import { Comment } from "./comment.model.js";

// User → Posts
UserModel.hasMany(Post, {
  foreignKey: "userId",
  onDelete: "CASCADE",
});
Post.belongsTo(UserModel, {
  foreignKey: "userId",
});

// User → Comments
UserModel.hasMany(Comment, {
  foreignKey: "userId",
  onDelete: "CASCADE",
});
Comment.belongsTo(UserModel, {
  foreignKey: "userId",
});

// Post → Comments
Post.hasMany(Comment, {
  foreignKey: "postId",
  onDelete: "CASCADE",
});
Comment.belongsTo(Post, {
  foreignKey: "postId",
});

export { UserModel, Post, Comment };
