import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { MessageCircle, Heart, Reply, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

const Forum = () => {
  const [posts, setPosts] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // Sample forum posts
  const samplePosts = [
    {
      _id: '1',
      title: '🤔 Help with Data Structures Assignment - Binary Trees',
      content: 'I\'m struggling with implementing a binary search tree in Java. Can someone explain the insertion and deletion operations? I understand the concept but having trouble with the recursive implementation.',
      author: { name: 'Ankit Pandey', _id: 'user1' },
      category: 'Computer Science',
      createdAt: new Date('2024-01-20'),
      likes: ['user2', 'user3', 'user4'],
      views: 45,
      replies: [
        {
          content: 'Sure! For insertion, you compare the new value with the current node. If it\'s smaller, go left; if larger, go right. Here\'s a simple recursive approach: \n\n```java\npublic Node insert(Node root, int key) {\n    if (root == null) return new Node(key);\n    if (key < root.data) root.left = insert(root.left, key);\n    else root.right = insert(root.right, key);\n    return root;\n}\n```',
          author: { name: 'Dr. Sonika Jindal', _id: 'faculty1' },
          createdAt: new Date('2024-01-20T10:30:00'),
          _id: 'reply1'
        },
        {
          content: 'Thanks Ma\'am! That helps a lot. What about deletion? That seems more complex.',
          author: { name: 'Ankit Pandey', _id: 'user1' },
          createdAt: new Date('2024-01-20T11:00:00'),
          _id: 'reply2'
        }
      ]
    },
    {
      _id: '2',
      title: '🧪 Chemistry Lab Safety - Important Reminders',
      content: 'Please remember to follow all safety protocols in the chemistry lab. Always wear safety goggles, lab coats, and closed-toe shoes. Report any accidents immediately to the lab instructor.',
      author: { name: 'Dr. Lalit Sir', _id: 'faculty2' },
      category: 'Chemistry',
      createdAt: new Date('2024-01-19'),
      likes: ['user1', 'user3', 'user5'],
      views: 78,
      replies: [
        {
          content: 'Thanks for the reminder! Should we also bring our own safety equipment or is it provided?',
          author: { name: 'Maria Garcia', _id: 'user3' },
          createdAt: new Date('2024-01-19T14:20:00'),
          _id: 'reply3'
        }
      ]
    },
    {
      _id: '3',
      title: '📊 Study Group for Statistics Exam',
      content: 'Looking to form a study group for the upcoming Statistics midterm. We can meet in the library and go through practice problems together. Anyone interested?',
      author: { name: 'Ankit Pandey', _id: 'user4' },
      category: 'Mathematics',
      createdAt: new Date('2024-01-18'),
      likes: ['user1', 'user2'],
      views: 32,
      replies: [
        {
          content: 'I\'m interested! When are you planning to meet?',
          author: { name: 'Daksh Pal', _id: 'user5' },
          createdAt: new Date('2024-01-18T16:45:00'),
          _id: 'reply4'
        },
        {
          content: 'Count me in too! I\'m struggling with hypothesis testing.',
          author: { name: 'Aditya Kumar', _id: 'user6' },
          createdAt: new Date('2024-01-18T17:10:00'),
          _id: 'reply5'
        }
      ]
    }
  ];

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await api.getForumPosts();
      const combinedPosts = [...samplePosts, ...response.data];
      setPosts(combinedPosts);
    } catch (error) {
      setPosts(samplePosts);
      toast.success('Loaded sample discussions for demonstration');
    }
    setLoading(false);
  };

  const handleLike = async (postId) => {
    try {
      await api.likePost(postId);
      fetchPosts();
    } catch (error) {
      toast.error('Failed to like post');
    }
  };

  const handleReply = async (postId, content) => {
    try {
      await api.addReply(postId, content);
      fetchPosts();
      toast.success('Reply added successfully!');
    } catch (error) {
      toast.error('Failed to add reply');
    }
  };

  if (loading) return <div className="flex justify-center p-8">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Discussion Forum</h1>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="bg-primary text-white px-4 py-2 rounded-lg flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>New Post</span>
        </button>
      </div>

      {showCreateForm && (
        <CreatePostForm 
          onSuccess={() => { setShowCreateForm(false); fetchPosts(); }} 
        />
      )}

      <div className="space-y-6">
        {posts.map(post => (
          <ForumPost 
            key={post._id} 
            post={post} 
            onLike={handleLike}
            onReply={handleReply}
          />
        ))}
      </div>
    </div>
  );
};

const ForumPost = ({ post, onLike, onReply }) => {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyContent, setReplyContent] = useState('');

  const handleReplySubmit = (e) => {
    e.preventDefault();
    if (replyContent.trim()) {
      onReply(post._id, replyContent);
      setReplyContent('');
      setShowReplyForm(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <span>By: {post.author.name}</span>
            <span>{new Date(post.createdAt).toLocaleDateString()}</span>
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
              {post.category}
            </span>
          </div>
        </div>
      </div>

      <p className="text-gray-700 mb-4">{post.content}</p>

      <div className="flex items-center space-x-4 mb-4">
        <button
          onClick={() => onLike(post._id)}
          className="flex items-center space-x-1 text-gray-500 hover:text-red-500"
        >
          <Heart className="h-4 w-4" />
          <span>{post.likes.length}</span>
        </button>
        <button
          onClick={() => setShowReplyForm(!showReplyForm)}
          className="flex items-center space-x-1 text-gray-500 hover:text-blue-500"
        >
          <Reply className="h-4 w-4" />
          <span>Reply</span>
        </button>
        <div className="flex items-center space-x-1 text-gray-500">
          <MessageCircle className="h-4 w-4" />
          <span>{post.replies.length} replies</span>
        </div>
      </div>

      {showReplyForm && (
        <form onSubmit={handleReplySubmit} className="mb-4">
          <textarea
            placeholder="Write your reply..."
            className="w-full px-4 py-2 border rounded-lg mb-2"
            rows="3"
            value={replyContent}
            onChange={(e) => setReplyContent(e.target.value)}
            required
          />
          <div className="flex space-x-2">
            <button
              type="submit"
              className="bg-primary text-white px-4 py-2 rounded-lg"
            >
              Post Reply
            </button>
            <button
              type="button"
              onClick={() => setShowReplyForm(false)}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {post.replies.length > 0 && (
        <div className="border-t pt-4">
          <h3 className="font-semibold mb-3">Replies</h3>
          <div className="space-y-3">
            {post.replies.map((reply, index) => (
              <div key={index} className="bg-gray-50 p-3 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-medium text-sm">{reply.author.name}</span>
                  <span className="text-xs text-gray-500">
                    {new Date(reply.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-gray-700">{reply.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const CreatePostForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '', content: '', category: 'general'
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.createForumPost(formData);
      toast.success('Post created successfully!');
      onSuccess();
    } catch (error) {
      toast.error('Failed to create post');
    }
    setLoading(false);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow mb-6">
      <h2 className="text-xl font-bold mb-4">Create New Post</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Post Title"
            required
            className="px-4 py-2 border rounded-lg"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />
          <input
            type="text"
            placeholder="Category"
            className="px-4 py-2 border rounded-lg"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          />
        </div>
        
        <textarea
          placeholder="What's on your mind?"
          className="w-full px-4 py-2 border rounded-lg"
          rows="5"
          required
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary text-white py-2 rounded-lg disabled:opacity-50"
        >
          {loading ? 'Creating...' : 'Create Post'}
        </button>
      </form>
    </div>
  );
};

export default Forum;