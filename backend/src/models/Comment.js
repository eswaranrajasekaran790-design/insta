const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  postId: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', index: true },
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  parentCommentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Comment' },
  content: String
}, { timestamps: true });

module.exports = mongoose.model('Comment', commentSchema);
