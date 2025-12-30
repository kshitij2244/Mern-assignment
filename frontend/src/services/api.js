import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API calls
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getCurrentUser: () => api.get('/auth/me'),
};

// Movie API calls
export const movieAPI = {
  getAllMovies: (page = 1, limit = 10) => 
    api.get('/movies', { params: { page, limit } }),
  
  getMovieById: (id) => api.get(`/movies/${id}`),
  
  searchMovies: (query, page = 1, limit = 10) => 
    api.get('/movies/search', { params: { query, page, limit } }),
  
  getSortedMovies: (sortBy = 'title', order = 'asc', page = 1, limit = 10) => 
    api.get('/movies/sorted', { params: { sortBy, order, page, limit } }),
  
  createMovie: (data) => api.post('/movies', data),
  
  updateMovie: (id, data) => api.put(`/movies/${id}`, data),
  
  deleteMovie: (id) => api.delete(`/movies/${id}`),
};

export default api;
