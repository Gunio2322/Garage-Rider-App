const BlogPost = require('../models/BlogPost');

exports.getAllPosts = async (req, res) => {
  const posts = await BlogPost.find().sort({ createdAt: -1 });
  res.json(posts);
};

exports.createPost = async (req, res) => {
  const { title, content } = req.body;
  const post = new BlogPost({ title, content });
  await post.save();
  res.status(201).json(post);
};

exports.updatePost = async (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;
  const post = await BlogPost.findByIdAndUpdate(id, { title, content }, { new: true });
  res.json(post);
};

exports.deletePost = async (req, res) => {
  const { id } = req.params;
  await BlogPost.findByIdAndDelete(id);
  res.status(204).end();
};

exports.getPostById = async (req, res) => {
  const post = await BlogPost.findById(req.params.id);
  if (!post) return res.status(404).json({ error: 'Not found' });
  res.json(post);
};