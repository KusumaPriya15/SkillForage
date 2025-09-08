import axios from 'axios';

const API_URL = '/api/admin';

const adminService = {
  getPlatformStats: async () => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.get(`${API_URL}/stats`, config);
    return response;
  },
  
  getUserDistribution: async () => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.get(`${API_URL}/users/distribution`, config);
    return response;
  },
  
  getActivityTrend: async (period = 'month') => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.get(`${API_URL}/activity?period=${period}`, config);
    return response;
  },
  
  getRecentUsers: async (limit = 5) => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.get(`${API_URL}/users/recent?limit=${limit}`, config);
    return response;
  },
  
  getCoursesStats: async () => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.get(`${API_URL}/courses/stats`, config);
    return response;
  },
  
  getQuizzesStats: async () => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.get(`${API_URL}/quizzes/stats`, config);
    return response;
  }
};

export default adminService;