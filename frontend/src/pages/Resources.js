import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { api } from '../utils/api';
import { Download, Upload, Search, Filter, BookOpen, FileText, Link as LinkIcon, Star, Eye, TrendingUp, FileImage, Play } from 'lucide-react';
import { Chip, Fab, Badge } from '@mui/material';
import { CloudUpload as CloudUploadIcon } from '@mui/icons-material';
import toast from 'react-hot-toast';
import UploadForm from '../components/UploadForm';

const Resources = () => {
  const [resources, setResources] = useState([]);
  const [filteredResources, setFilteredResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showUpload, setShowUpload] = useState(false);
  const [filters, setFilters] = useState({ category: '', subject: '', search: '' });
  
  // Sample data for demonstration
  const sampleResources = [
    {
      _id: '1',
      title: '📚 Advanced Mathematics Notes - Calculus II',
      description: 'Comprehensive notes covering derivatives, integrals, and applications. Perfect for exam preparation.',
      category: 'notes',
      type: 'file',
      subject: 'Mathematics',
      semester: 3,
      uploadedBy: { name: 'Dr. Sarah Johnson' },
      downloads: 245,
      approved: true,
      tags: ['calculus', 'derivatives', 'integrals'],
      createdAt: new Date('2024-01-15'),
      fileSize: 2.5 * 1024 * 1024,
      fileName: 'Calculus_II_Complete_Notes.pdf',
      fileUrl: '/sample-files/calculus-notes.pdf',
      previewAvailable: true
    },
    {
      _id: '2',
      title: '💻 JavaScript ES6+ Complete Guide',
      description: 'Modern JavaScript features, async/await, promises, and best practices for web development.',
      category: 'books',
      type: 'link',
      link: 'https://javascript.info',
      subject: 'Computer Science',
      semester: 4,
      uploadedBy: { name: 'Prof. Mike Chen' },
      downloads: 189,
      approved: true,
      tags: ['javascript', 'es6', 'programming'],
      createdAt: new Date('2024-01-10')
    },
    {
      _id: '3',
      title: '🧪 Chemistry Lab Assignment - Organic Synthesis',
      description: 'Step-by-step lab procedures for organic compound synthesis with safety guidelines.',
      category: 'assignments',
      type: 'file',
      subject: 'Chemistry',
      semester: 5,
      uploadedBy: { name: 'Dr. Emily Rodriguez' },
      downloads: 156,
      approved: true,
      tags: ['organic', 'synthesis', 'lab'],
      createdAt: new Date('2024-01-08'),
      fileSize: 1.8 * 1024 * 1024,
      fileName: 'Organic_Chemistry_Lab_Manual.pdf',
      fileUrl: '/sample-files/chemistry-lab.pdf',
      previewAvailable: true
    },
    {
      _id: '4',
      title: '📢 Important: Semester Exam Schedule Released',
      description: 'Final examination timetable for all departments. Please check your exam dates and venues.',
      category: 'announcements',
      type: 'link',
      link: '#',
      subject: 'General',
      uploadedBy: { name: 'Academic Office' },
      downloads: 423,
      approved: true,
      tags: ['exams', 'schedule', 'important'],
      createdAt: new Date('2024-01-20')
    },
    {
      _id: '5',
      title: '📊 Data Structures & Algorithms Research Paper',
      description: 'Latest research on optimization techniques in sorting algorithms and their real-world applications.',
      category: 'papers',
      type: 'file',
      subject: 'Computer Science',
      semester: 6,
      uploadedBy: { name: 'Dr. Alex Kumar' },
      downloads: 98,
      approved: true,
      tags: ['algorithms', 'research', 'optimization'],
      createdAt: new Date('2024-01-05'),
      fileSize: 3.2 * 1024 * 1024,
      fileName: 'DSA_Research_Paper_2024.pdf',
      fileUrl: '/sample-files/dsa-research.pdf',
      previewAvailable: true
    }
  ];

  useEffect(() => {
    fetchResources();
  }, []);

  useEffect(() => {
    filterResources();
  }, [resources, filters]);

  const fetchResources = async () => {
    try {
      const response = await api.getResources();
      // Combine API data with sample data for demonstration
      const combinedResources = [...sampleResources, ...response.data];
      setResources(combinedResources);
    } catch (error) {
      // Use sample data if API fails
      setResources(sampleResources);
      toast.success('Loaded sample resources for demonstration');
    }
    setLoading(false);
  };

  const filterResources = () => {
    let filtered = resources;
    
    if (filters.category) {
      filtered = filtered.filter(r => r.category === filters.category);
    }
    if (filters.subject) {
      filtered = filtered.filter(r => r.subject?.toLowerCase().includes(filters.subject.toLowerCase()));
    }
    if (filters.search) {
      filtered = filtered.filter(r => 
        r.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        r.description?.toLowerCase().includes(filters.search.toLowerCase())
      );
    }
    
    setFilteredResources(filtered);
  };

  const handleDownload = async (resource) => {
    try {
      if (resource.type === 'link') {
        window.open(resource.link, '_blank');
      } else {
        window.open(`http://localhost:5000${resource.fileUrl}`, '_blank');
      }
    } catch (error) {
      toast.error('Download failed');
    }
  };

  const categories = ['notes', 'assignments', 'books', 'papers', 'links', 'announcements'];

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full"
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 bg-white rounded-2xl p-6 shadow-lg"
        >
          <div>
            <h1 className="text-4xl font-poppins font-bold gradient-text mb-2">
              📚 Resource Library
            </h1>
            <p className="text-gray-600 font-inter">
              Discover <span className="font-semibold text-primary">{filteredResources.length}</span> curated academic resources
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowUpload(!showUpload)}
            className="mt-4 md:mt-0 bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-full flex items-center space-x-2 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <CloudUploadIcon className="h-5 w-5" />
            <span className="font-semibold">Upload Resource</span>
          </motion.button>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-2xl shadow-lg mb-8"
        >
          <div className="flex items-center mb-4">
            <Filter className="h-5 w-5 text-primary mr-2" />
            <h2 className="text-lg font-poppins font-semibold text-gray-800">Filter Resources</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="🔍 Search resources, topics, or authors..."
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-colors font-inter"
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              />
            </div>
            <select
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-colors font-inter"
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            >
              <option value="">📁 All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat === 'notes' && '📝'}
                  {cat === 'assignments' && '📋'}
                  {cat === 'books' && '📚'}
                  {cat === 'papers' && '📄'}
                  {cat === 'links' && '🔗'}
                  {cat === 'announcements' && '📢'}
                  {' '}{cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="🎯 Subject (e.g., Mathematics, CS)"
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-colors font-inter"
              value={filters.subject}
              onChange={(e) => setFilters({ ...filters, subject: e.target.value })}
            />
          </div>
        </motion.div>

        {/* Upload Form */}
        {showUpload && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8"
          >
            <UploadForm onSuccess={() => { setShowUpload(false); fetchResources(); }} />
          </motion.div>
        )}

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource, index) => (
            <ResourceCard 
              key={resource._id} 
              resource={resource} 
              onDownload={handleDownload}
              delay={index * 0.1}
            />
          ))}
        </div>

        {filteredResources.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-poppins font-semibold text-gray-600 mb-2">No resources found</h3>
            <p className="text-gray-500 font-inter">Try adjusting your search filters or upload a new resource!</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

const ResourceCard = ({ resource, onDownload, delay }) => {
  const getCategoryIcon = (category) => {
    const icons = {
      notes: <FileText className="h-5 w-5" />,
      assignments: <BookOpen className="h-5 w-5" />,
      books: <BookOpen className="h-5 w-5" />,
      papers: <FileText className="h-5 w-5" />,
      links: <LinkIcon className="h-5 w-5" />,
      announcements: <TrendingUp className="h-5 w-5" />
    };
    return icons[category] || <FileText className="h-5 w-5" />;
  };

  const getCategoryColor = (category) => {
    const colors = {
      notes: 'from-blue-400 to-blue-600',
      assignments: 'from-green-400 to-green-600',
      books: 'from-purple-400 to-purple-600',
      papers: 'from-red-400 to-red-600',
      links: 'from-yellow-400 to-yellow-600',
      announcements: 'from-pink-400 to-pink-600'
    };
    return colors[category] || 'from-gray-400 to-gray-600';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
    >
      <div className={`h-2 bg-gradient-to-r ${getCategoryColor(resource.category)}`}></div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-poppins font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-primary transition-colors">
              {resource.title}
            </h3>
            <Chip
              icon={getCategoryIcon(resource.category)}
              label={resource.category.charAt(0).toUpperCase() + resource.category.slice(1)}
              size="small"
              className={`bg-gradient-to-r ${getCategoryColor(resource.category)} text-white font-semibold`}
            />
          </div>
        </div>
        
        <p className="text-gray-600 font-inter mb-4 line-clamp-3">{resource.description}</p>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {resource.tags?.slice(0, 3).map((tag, index) => (
            <span key={index} className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs font-medium">
              #{tag}
            </span>
          ))}
        </div>
        
        <div className="space-y-3 mb-4">
          <div className="flex justify-between items-center text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <span className="font-medium">By:</span>
              <span className="text-primary font-semibold">{resource.uploadedBy.name}</span>
            </div>
            <div className="flex items-center space-x-3">
              <Badge badgeContent={resource.downloads} color="primary">
                <Eye className="h-4 w-4" />
              </Badge>
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 text-yellow-500" />
                <span className="font-medium">4.8</span>
              </div>
            </div>
          </div>
          
          {resource.type === 'file' && (
            <div className="flex justify-between items-center text-xs text-gray-500">
              <span>📄 {resource.fileName}</span>
              <span>📊 {(resource.fileSize / (1024 * 1024)).toFixed(1)} MB</span>
            </div>
          )}
          
          {resource.subject && (
            <div className="flex items-center space-x-2 text-xs">
              <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
                📚 {resource.subject}
              </span>
              {resource.semester && (
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full">
                  🎓 Sem {resource.semester}
                </span>
              )}
            </div>
          )}
        </div>
        
        <div className="flex space-x-2">
          {resource.type === 'file' && resource.previewAvailable && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => window.open(`/preview/${resource._id}`, '_blank')}
              className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl flex items-center justify-center space-x-2 font-semibold hover:bg-gray-200 transition-all duration-300"
            >
              <FileImage className="h-4 w-4" />
              <span>👁️ Preview</span>
            </motion.button>
          )}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onDownload(resource)}
            className={`${resource.previewAvailable && resource.type === 'file' ? 'flex-1' : 'w-full'} bg-gradient-to-r ${getCategoryColor(resource.category)} text-white py-3 rounded-xl flex items-center justify-center space-x-2 font-semibold shadow-lg hover:shadow-xl transition-all duration-300`}
          >
            {resource.type === 'link' ? <LinkIcon className="h-4 w-4" /> : <Download className="h-4 w-4" />}
            <span>{resource.type === 'link' ? '🔗 Open Link' : '⬇️ Download'}</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default Resources;