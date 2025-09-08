import axios from 'axios';

const API_URL = '/api/quizzes';

const quizService = {
  getAllQuizzes: async (filters = {}) => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` },
      params: filters
    };
    
    const response = await axios.get(API_URL, config);
    return response;
  },
  
  getQuizById: async (quizId) => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.get(`${API_URL}/${quizId}`, config);
    return response;
  },
  
  createQuiz: async (quizData) => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.post(API_URL, quizData, config);
    return response;
  },
  
  updateQuiz: async (quizId, quizData) => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.put(`${API_URL}/${quizId}`, quizData, config);
    return response;
  },
  
  deleteQuiz: async (quizId) => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.delete(`${API_URL}/${quizId}`, config);
    return response;
  },
  
  startQuizAttempt: async (quizId) => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.post(`${API_URL}/${quizId}/attempts`, {}, config);
    return response;
  },
  
  submitQuizAttempt: async (quizId, attemptId, answers) => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.post(`${API_URL}/${quizId}/attempts/${attemptId}/submit`, { answers }, config);
    return response;
  },
  
  getQuizResults: async (quizId, attemptId) => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.get(`${API_URL}/${quizId}/attempts/${attemptId}/results`, config);
    return response;
  },
  
  getStudentQuizAttempts: async () => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.get(`${API_URL}/attempts/student`, config);
    return response;
  },
  
  getRecentAttempts: async (limit = 5) => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` },
      params: { limit }
    };
    
    const response = await axios.get(`${API_URL}/attempts/recent`, config);
    return response;
  },
  
  getInstructorQuizzes: async () => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.get(`${API_URL}/instructor`, config);
    return response;
  },
  
  generateAIQuestions: async (topic, difficulty, count) => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.post(`${API_URL}/generate-questions`, {
      topic,
      difficulty,
      count
    }, config);
    return response;
  },
  
  getQuizStatistics: async (quizId) => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.get(`${API_URL}/${quizId}/statistics`, config);
    return response;
  }
};

export default quizService;