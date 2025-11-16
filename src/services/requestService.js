import apiClient from '@api/apiClient';

export const requestService = {
  // Get all requests with filters
  getRequests: async (params = {}) => {
    const response = await apiClient.get('/requests/', { params });
    return response.data;
  },

  // Get single request
  getRequest: async (id) => {
    const response = await apiClient.get(`/requests/${id}/`);
    return response.data;
  },

  // Create request
  createRequest: async (formData) => {
    const response = await apiClient.post('/requests/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Update request
  updateRequest: async (id, data) => {
    const response = await apiClient.put(`/requests/${id}/`, data);
    return response.data;
  },

  // Delete request
  deleteRequest: async (id) => {
    const response = await apiClient.delete(`/requests/${id}/`);
    return response.data;
  },

  // Get requests by category
  getRequestsByCategory: async (category, params = {}) => {
    const response = await apiClient.get('/requests/', {
      params: { ...params, category },
    });
    return response.data;
  },

  // Get nearby requests
  getNearbyRequests: async (lat, lng, radius = 10) => {
    const response = await apiClient.get('/requests/nearby/', {
      params: { latitude: lat, longitude: lng, radius },
    });
    return response.data;
  },

  // Search requests
  searchRequests: async (query) => {
    const response = await apiClient.get('/requests/search/', {
      params: { q: query },
    });
    return response.data;
  },

  // Get request status
  getRequestStatus: async (id) => {
    const response = await apiClient.get(`/requests/${id}/status/`);
    return response.data;
  },

  // Update request status
  updateRequestStatus: async (id, status) => {
    const response = await apiClient.patch(`/requests/${id}/status/`, { status });
    return response.data;
  },

  // Export requests to CSV
  exportRequests: async (params = {}) => {
    const response = await apiClient.get('/requests/export/', {
      params,
      responseType: 'blob',
    });
    return response.data;
  },
};

export default requestService;
