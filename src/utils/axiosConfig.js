// FILE: frontend/src/utils/axiosConfig.js
// PURPOSE: Configured Axios instance for API calls

import axios from 'axios';

// Get API URL from environment variables
// VITE_API_URL is set in .env file
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

/**
 * Create Axios instance with default configuration
 * 
 *  Child Explanation:
 * This creates a special messenger (axios) that already knows
 * the kitchen's address (API_URL). We don't have to write the
 * address every time we send a message!
 * 
 *  Technical Explanation:
 * Axios instance with pre-configured baseURL, timeout, and headers.
 * Interceptors add logging and handle authentication (future).
 */
const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - logs outgoing requests in development
apiClient.interceptors.request.use(
  (config) => {
    if (import.meta.env.DEV) {
      console.log(`📤 [${config.method?.toUpperCase()}] ${config.url}`);
    }
    return config;
  },
  (error) => {
    console.error('📤 Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor - logs incoming responses and handles errors
apiClient.interceptors.response.use(
  (response) => {
    if (import.meta.env.DEV) {
      console.log(`📥 [${response.status}] ${response.config.url}`);
    }
    return response;
  },
  (error) => {
    // Handle network errors (backend is down)
    if (error.code === 'ECONNABORTED') {
      console.error(' Request timeout - backend may be offline');
      error.userMessage = 'Request timeout. Please check if backend server is running.';
    } else if (error.response) {
      // Server responded with error status
      console.error(` API Error ${error.response.status}:`, error.response.data);
      error.userMessage = error.response.data?.message || 'An error occurred';
    } else if (error.request) {
      // Request was made but no response received
      console.error(' No response from server. Is backend running?');
      error.userMessage = 'Cannot connect to backend server. Please ensure it is running.';
    } else {
      // Something else happened
      console.error(' Request error:', error.message);
      error.userMessage = error.message;
    }
    
    return Promise.reject(error);
  }
);

export default apiClient;