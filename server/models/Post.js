const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
  title: String,
  excerpt: String,
  content: String,
  author: String,
  category: String,
  date: String,
  readTime: String,
  featured: Boolean,
});

module.exports = mongoose.model('Post', PostSchema);