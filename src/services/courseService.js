import axios from 'axios';

const API_URL = '/api/courses';

const courseService = {
  getAllCourses: async (filters = {}) => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` },
      params: filters
    };
    
    const response = await axios.get(API_URL, config);
    return response;
  },
  
  getCourseById: async (courseId) => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.get(`${API_URL}/${courseId}`, config);
    return response;
  },
  
  createCourse: async (courseData) => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.post(API_URL, courseData, config);
    return response;
  },
  
  updateCourse: async (courseId, courseData) => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.put(`${API_URL}/${courseId}`, courseData, config);
    return response;
  },
  
  deleteCourse: async (courseId) => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.delete(`${API_URL}/${courseId}`, config);
    return response;
  },
  
  enrollInCourse: async (courseId) => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.post(`${API_URL}/${courseId}/enroll`, {}, config);
    return response;
  },
  
  getInstructorCourses: async () => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.get(`${API_URL}/instructor`, config);
    return response;
  },
  
  getStudentCourses: async () => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.get(`${API_URL}/student`, config);
    return response;
  },
  
  getEnrolledCourses: async () => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.get(`${API_URL}/enrolled`, config);
    return response;
  },
  
  getSuggestedContent: async () => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.get(`${API_URL}/suggested`, config);
    return response;
  },
  
  getCourseModules: async (courseId) => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.get(`${API_URL}/${courseId}/modules`, config);
    return response;
  },
  
  getCourseReviews: async (courseId) => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.get(`${API_URL}/${courseId}/reviews`, config);
    return response;
  },
  
  submitCourseReview: async (courseId, reviewData) => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };
    
    const response = await axios.post(`${API_URL}/${courseId}/reviews`, reviewData, config);
    return response;
  }
};

export default courseService;