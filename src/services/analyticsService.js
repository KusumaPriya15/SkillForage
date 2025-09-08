import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const analyticsService = {
  // Get overview statistics
  getOverviewStats: async (timeRange = 'month') => {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await axios.get(`${API_URL}/analytics/overview`, {
      params: { timeRange },
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  // Get monthly trends data
  getMonthlyTrends: async (year = new Date().getFullYear()) => {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await axios.get(`${API_URL}/analytics/monthly-trends`, {
      params: { year },
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  // Get course performance data
  getCoursePerformance: async (limit = 10) => {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await axios.get(`${API_URL}/analytics/course-performance`, {
      params: { limit },
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  // Get quiz performance data
  getQuizPerformance: async (limit = 10) => {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await axios.get(`${API_URL}/analytics/quiz-performance`, {
      params: { limit },
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  // Get student engagement metrics
  getStudentEngagement: async (timeRange = 'month') => {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await axios.get(`${API_URL}/analytics/student-engagement`, {
      params: { timeRange },
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  // Get learning path progress data
  getLearningPathProgress: async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No authentication token found');
    }

    const response = await axios.get(`${API_URL}/analytics/learning-path-progress`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  // Get instructor performance data
  getInstructorPerformance: async (instructorId = null) => {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No authentication token found');
    }

    const url = instructorId 
      ? `${API_URL}/analytics/instructor-performance/${instructorId}`
      : `${API_URL}/analytics/instructor-performance`;

    const response = await axios.get(url, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  }
};

export default analyticsService;