const Post = require('../models/Post');

exports.createPost = async (req, res) => {
  const post = await Post.create({ ...req.body, authorId: req.user.sub });
  res.status(201).json(post);
};

exports.feed = async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 20);
  const posts = await Post.find({ isArchived: false }).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit);
  res.json({ data: posts, page, limit });
};
