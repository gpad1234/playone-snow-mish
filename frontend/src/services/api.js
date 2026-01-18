import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/'; // Redirect to login
    }
    return Promise.reject(error);
  }
);

// Authentication API calls
export const authAPI = {
  login: (username, password) =>
    api.post('/auth/login', { username, password }),
  
  register: (username, email, password) =>
    api.post('/auth/register', { username, email, password }),
  
  getCurrentUser: () =>
    api.get('/auth/me'),
};

// Behavior API calls
export const behaviorAPI = {
  // Get all behaviors with filters
  getAllBehaviors: (params = {}) => 
    api.get('/behaviors', { params }),
  
  // Get behavior by ID
  getBehaviorById: (id) => 
    api.get(`/behaviors/${id}`),
  
  // Get behaviors by species
  getBehaviorsBySpecies: (species) => 
    api.get(`/behaviors/species/${species}`),
  
  // Get list of all species
  getSpeciesList: () => 
    api.get('/behaviors/species'),
  
  // Get statistics
  getStatistics: () => 
    api.get('/behaviors/stats'),
  
  // Get AI summary
  getSummary: (params = {}) => 
    api.get('/behaviors/summary', { params }),
  
  // Delete behavior
  deleteBehavior: (id) => 
    api.delete(`/behaviors/${id}`),
};

// Scraping API calls
export const scrapeAPI = {
  // Scrape single URL
  scrapeUrl: (url) => 
    api.post('/scrape', { url }),
  
  // Scrape multiple URLs
  scrapeUrls: (urls, usePuppeteer = false) => 
    api.post('/scrape/multiple', { urls, usePuppeteer }),
  
  // Get scrape status
  getScrapeStatus: () => 
    api.get('/scrape/status'),
};

export default api;
