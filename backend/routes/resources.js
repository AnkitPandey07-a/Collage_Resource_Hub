const express = require('express');
const multer = require('multer');
const path = require('path');
const Resource = require('../models/Resource');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// File upload configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

// Get all approved resources
router.get('/', async (req, res) => {
  try {
    const { category, subject, search } = req.query;
    let query = { approved: true };
    
    if (category) query.category = category;
    if (subject) query.subject = subject;
    if (search) query.title = { $regex: search, $options: 'i' };

    const resources = await Resource.find(query)
      .populate('uploadedBy', 'name')
      .sort({ createdAt: -1 });
    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Upload resource
router.post('/', auth, upload.single('file'), async (req, res) => {
  try {
    const { title, description, category, type, link, subject, semester, tags } = req.body;
    
    const resourceData = {
      title, description, category, type, subject, semester,
      uploadedBy: req.user._id,
      tags: tags ? tags.split(',') : []
    };

    if (type === 'file' && req.file) {
      resourceData.fileUrl = `/uploads/${req.file.filename}`;
      resourceData.fileName = req.file.originalname;
      resourceData.fileSize = req.file.size;
    } else if (type === 'link') {
      resourceData.link = link;
    }

    const resource = new Resource(resourceData);
    await resource.save();
    res.status(201).json(resource);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: Get pending resources
router.get('/pending', auth, adminAuth, async (req, res) => {
  try {
    const resources = await Resource.find({ approved: false })
      .populate('uploadedBy', 'name email');
    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin: Approve resource
router.patch('/:id/approve', auth, adminAuth, async (req, res) => {
  try {
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      { approved: true },
      { new: true }
    );
    res.json(resource);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Download resource
router.get('/:id/download', async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).json({ message: 'Resource not found' });
    
    resource.downloads += 1;
    await resource.save();
    
    if (resource.type === 'file') {
      res.download(path.join(__dirname, '..', resource.fileUrl));
    } else {
      res.json({ link: resource.link });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;