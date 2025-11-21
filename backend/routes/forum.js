const express = require('express');
const ForumPost = require('../models/ForumPost');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Get all forum posts
router.get('/', async (req, res) => {
  try {
    const posts = await ForumPost.find()
      .populate('author', 'name')
      .populate('replies.author', 'name')
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create forum post
router.post('/', auth, async (req, res) => {
  try {
    const post = new ForumPost({
      ...req.body,
      author: req.user._id
    });
    await post.save();
    await post.populate('author', 'name');
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add reply
router.post('/:id/reply', auth, async (req, res) => {
  try {
    const post = await ForumPost.findById(req.params.id);
    post.replies.push({
      content: req.body.content,
      author: req.user._id
    });
    await post.save();
    await post.populate('replies.author', 'name');
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Like post
router.post('/:id/like', auth, async (req, res) => {
  try {
    const post = await ForumPost.findById(req.params.id);
    const likeIndex = post.likes.indexOf(req.user._id);
    
    if (likeIndex > -1) {
      post.likes.splice(likeIndex, 1);
    } else {
      post.likes.push(req.user._id);
    }
    
    await post.save();
    res.json({ likes: post.likes.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;