import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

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
  // Start scraping
  scrapeUrls: (urls, usePuppeteer = false) => 
    api.post('/scrape', { urls, usePuppeteer }),
  
  // Get scrape status
  getScrapeStatus: () => 
    api.get('/scrape/status'),
};

export default api;
