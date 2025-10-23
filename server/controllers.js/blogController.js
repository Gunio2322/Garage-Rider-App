const Post = require('../models/Post');

exports.getPosts = async (req, res) => {
  res.json(await Post.find().sort({ createdAt: -1 }));
};

exports.createPost = async (req, res) => {
  res.json(await Post.create(req.body));
};

exports.updatePost = async (req, res) => {
  res.json(await Post.findByIdAndUpdate(req.params.id, req.body, { new: true }));
};

exports.deletePost = async (req, res) => {
  res.json(await Post.findByIdAndDelete(req.params.id));
};