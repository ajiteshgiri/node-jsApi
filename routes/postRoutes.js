const express = require('express');
const router = express.Router();
const Post = require('../models/post');

// CREATE (Save post)
router.post('/saveBlog', async (req, res) => {
  try {
    const post = await Post.create(req.body);
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET all posts
router.get('/getAllBlog', async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

// GET single post by ID (Mongo _id)
router.get('/getById/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// UPDATE post
// POST - Update post using _id from body (no URL param)
router.post('/updateBlog', async (req, res) => {
  const { _id, ...updateData } = req.body;

  if (!_id) {
    return res.status(400).json({ error: 'Missing _id in request body' });
  }

  try {
    const updatedPost = await Post.findByIdAndUpdate(_id, updateData, { new: true });

    if (!updatedPost) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.json(updatedPost);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


//getbyurl
router.get('/getByurl/:titleUrl', async (req, res) => {
  try {
    const post = await Post.findOne({ titleUrl: req.params.titleUrl });
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE post
router.delete('/:id', async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json({ message: 'Post deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/all', async (req, res) => {
  try {
    const posts = await Post.find();

    // Optional: Check if posts are found
    if (!posts || posts.length === 0) {
      return res.status(404).json({ error: 'No posts found' });
    }

    // Send the actual data
    res.status(200).json({
      message: 'Data fetch successful',
      data: posts
    });
  } catch (err) {
    // Use 500 for server errors, not 200
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;
