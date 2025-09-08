import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const learningPathService = {
  // Get all learning paths
  getAllLearningPaths: async () => {
    const response = await axios.get(`${API_URL}/learning-paths`);
    return response.data;
  },

  // Get learning path by ID
  getLearningPathById: async (pathId) => {
    const response = await axios.get(`${API_URL}/learning-paths/${pathId}`);
    return response.data;
  },

  // Create new learning path (admin/instructor only)
  createLearningPath: async (pathData) => {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await axios.post(`${API_URL}/learning-paths`, pathData, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  // Update learning path (admin/instructor only)
  updateLearningPath: async (pathId, pathData) => {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await axios.put(`${API_URL}/learning-paths/${pathId}`, pathData, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  // Delete learning path (admin/instructor only)
  deleteLearningPath: async (pathId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await axios.delete(`${API_URL}/learning-paths/${pathId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  // Enroll in a learning path
  enrollInLearningPath: async (pathId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await axios.post(`${API_URL}/learning-paths/${pathId}/enroll`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  // Get user's enrolled learning paths
  getUserLearningPaths: async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await axios.get(`${API_URL}/learning-paths/user`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  // Get user's progress in a specific learning path
  getLearningPathProgress: async (pathId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await axios.get(`${API_URL}/learning-paths/${pathId}/progress`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  // Update user's progress in a learning path
  updateLearningPathProgress: async (pathId, progressData) => {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await axios.put(`${API_URL}/learning-paths/${pathId}/progress`, progressData, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  // Get recommended learning paths based on user profile
  getRecommendedPaths: async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await axios.get(`${API_URL}/learning-paths/recommended`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  }
};

export default learningPathService;