import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { api } from '../utils/api';
import { Upload, FileText, Link as LinkIcon, X } from 'lucide-react';
import toast from 'react-hot-toast';

const UploadForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '', description: '', category: 'notes', type: 'file',
    subject: '', semester: '', tags: '', link: ''
  });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const uploadData = new FormData();
      Object.keys(formData).forEach(key => uploadData.append(key, formData[key]));
      if (file) uploadData.append('file', file);

      await api.uploadResource(uploadData);
      toast.success('Resource uploaded successfully!');
      onSuccess();
    } catch (error) {
      toast.error('Upload failed');
    }
    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-8 rounded-2xl shadow-xl mb-8 border-t-4 border-primary"
    >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-poppins font-bold gradient-text">📄 Upload Resource</h2>
          <p className="text-gray-600 font-inter">Share your knowledge with the community</p>
        </div>
        <Upload className="h-8 w-8 text-primary" />
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">📝 Title</label>
            <input
              type="text"
              placeholder="Enter resource title..."
              required
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-colors font-inter"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">📁 Category</label>
            <select
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-colors font-inter"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            >
              <option value="notes">📝 Notes</option>
              <option value="assignments">📋 Assignments</option>
              <option value="books">📚 Books</option>
              <option value="papers">📄 Papers</option>
              <option value="links">🔗 Links</option>
              <option value="announcements">📢 Announcements</option>
            </select>
          </div>
        </div>
        
        <textarea
          placeholder="Description"
          className="w-full px-4 py-2 border rounded-lg"
          rows="3"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Subject"
            className="px-4 py-2 border rounded-lg"
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          />
          <input
            type="number"
            placeholder="Semester"
            className="px-4 py-2 border rounded-lg"
            value={formData.semester}
            onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
          />
          <select
            className="px-4 py-2 border rounded-lg"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          >
            <option value="file">File Upload</option>
            <option value="link">External Link</option>
          </select>
        </div>

        {formData.type === 'file' ? (
          <input
            type="file"
            className="w-full px-4 py-2 border rounded-lg"
            onChange={(e) => setFile(e.target.files[0])}
            required
          />
        ) : (
          <input
            type="url"
            placeholder="External Link URL"
            className="w-full px-4 py-2 border rounded-lg"
            value={formData.link}
            onChange={(e) => setFormData({ ...formData, link: e.target.value })}
            required
          />
        )}

        <input
          type="text"
          placeholder="Tags (comma separated)"
          className="w-full px-4 py-2 border rounded-lg"
          value={formData.tags}
          onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
        />

        <motion.button
          type="submit"
          disabled={loading}
          whileHover={{ scale: loading ? 1 : 1.02 }}
          whileTap={{ scale: loading ? 1 : 0.98 }}
          className="w-full bg-gradient-to-r from-primary to-secondary text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          {loading ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              />
              <span>Uploading...</span>
            </>
          ) : (
            <>
              <Upload className="h-5 w-5" />
              <span>🚀 Upload Resource</span>
            </>
          )}
        </motion.button>
      </form>
    </motion.div>
  );
};

export default UploadForm;