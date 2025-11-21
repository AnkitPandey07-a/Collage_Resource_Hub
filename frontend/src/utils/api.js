import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

axios.defaults.baseURL = API_BASE_URL;
axios.defaults.timeout = 10000;

// Add request interceptor for debugging
axios.interceptors.request.use(
  (config) => {
    console.log('API Request:', config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => Promise.reject(error)
);

// Add response interceptor for error handling
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const api = {
  // Resources
  getResources: (params) => axios.get('/api/resources', { params }),
  uploadResource: (formData) => axios.post('/api/resources', formData),
  downloadResource: (id) => axios.get(`/api/resources/${id}/download`),
  getPendingResources: () => axios.get('/api/resources/pending'),
  approveResource: (id) => axios.patch(`/api/resources/${id}/approve`),

  // Events
  getEvents: () => axios.get('/api/events'),
  createEvent: (eventData) => axios.post('/api/events', eventData),
  joinEvent: (id) => axios.post(`/api/events/${id}/join`),

  // Forum
  getForumPosts: () => axios.get('/api/forum'),
  createForumPost: (postData) => axios.post('/api/forum', postData),
  addReply: (id, content) => axios.post(`/api/forum/${id}/reply`, { content }),
  likePost: (id) => axios.post(`/api/forum/${id}/like`)
};