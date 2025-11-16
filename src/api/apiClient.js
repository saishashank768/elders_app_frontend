import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api';
const useMock = import.meta.env.VITE_MOCK === 'true';

export const apiClient = axios.create({
  baseURL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Set auth token in header
export const setAuthToken = (token) => {
  if (token) {
    apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    localStorage.setItem('auth_token', token);
  } else {
    delete apiClient.defaults.headers.common['Authorization'];
    localStorage.removeItem('auth_token');
  }
};

// Initialize token from localStorage on app load
const savedToken = localStorage.getItem('auth_token');
if (savedToken) {
  setAuthToken(savedToken);
}

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    if (import.meta.env.DEV && !useMock) {
      console.log(`🔵 [API Request] ${config.method?.toUpperCase()} ${config.url}`);
    }
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    if (import.meta.env.DEV && !useMock) {
      console.log(`🟢 [API Response] ${response.status} ${response.config.url}`);
    }
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Clear auth on 401
      setAuthToken(null);
      window.location.href = '/login';
      return Promise.reject(new Error('Session expired. Please login again.'));
    }

    if (error.response?.status === 403) {
      console.error('🔴 Forbidden:', error.response.data);
      return Promise.reject(new Error('You do not have permission to perform this action.'));
    }

    if (error.response?.status === 404) {
      console.error('🔴 Not found:', error.response.data);
      return Promise.reject(new Error('Resource not found.'));
    }

    if (error.response?.status >= 500) {
      console.error('🔴 Server error:', error.response.data);
      return Promise.reject(new Error('Server error. Please try again later.'));
    }

    console.error('🔴 API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default apiClient;
