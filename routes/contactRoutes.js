const express = require('express');
const router = express.Router();
const Contact = require('../models/contact');

// ✅ POST - Submit contact form
router.post('/save', async (req, res) => {
  try {
    const contact = await Contact.create(req.body);
    res.status(201).json(contact);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ GET - All contact messages (newest first)
router.get('/getall', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
