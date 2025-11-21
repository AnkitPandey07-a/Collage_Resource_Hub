const express = require('express');
const router = express.Router();

// Mock data for demonstration
const mockUsers = [
  { id: '1', name: 'Demo Student', email: 'student@demo.com', role: 'student' },
  { id: '2', name: 'Demo Admin', email: 'admin@demo.com', role: 'admin' },
  { id: '3', name: 'Dr. Sarah Johnson', email: 'sarah@demo.com', role: 'admin' }
];

const mockResources = [
  {
    _id: '1',
    title: 'Advanced Calculus Notes',
    description: 'Comprehensive calculus notes with examples',
    category: 'notes',
    type: 'file',
    subject: 'Mathematics',
    semester: 3,
    uploadedBy: { name: 'Dr. Sarah Johnson' },
    downloads: 245,
    approved: true,
    createdAt: new Date()
  }
];

// Mock login
router.post('/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = mockUsers.find(u => u.email === email);
  
  if (user) {
    const token = 'mock-token-' + Date.now();
    res.json({ token, user });
  } else {
    res.status(400).json({ message: 'Invalid credentials' });
  }
});

// Mock register
router.post('/auth/register', (req, res) => {
  const { name, email, role } = req.body;
  const newUser = {
    id: Date.now().toString(),
    name,
    email,
    role: role || 'student'
  };
  
  const token = 'mock-token-' + Date.now();
  res.status(201).json({ token, user: newUser });
});

// Mock resources
router.get('/resources', (req, res) => {
  res.json(mockResources);
});

// Mock events
router.get('/events', (req, res) => {
  res.json([]);
});

// Mock forum
router.get('/forum', (req, res) => {
  res.json([]);
});

module.exports = router;