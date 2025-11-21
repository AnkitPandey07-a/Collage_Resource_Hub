const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  category: { 
    type: String, 
    required: true,
    enum: ['notes', 'assignments', 'books', 'papers', 'links', 'announcements']
  },
  type: { type: String, enum: ['file', 'link'], required: true },
  fileUrl: String,
  fileName: String,
  fileSize: Number,
  link: String,
  subject: String,
  semester: Number,
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  approved: { type: Boolean, default: false },
  downloads: { type: Number, default: 0 },
  tags: [String]
}, { timestamps: true });

module.exports = mongoose.model('Resource', resourceSchema);