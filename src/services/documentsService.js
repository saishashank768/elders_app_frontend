// src/services/documentsService.js
import apiClient from '@api/apiClient';

// Named export
export const documentsService = {
  upload: (formData) =>
    apiClient.post('/documents/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  list: () => apiClient.get('/documents/'),
};

// Default export (so both import styles work)
export default documentsService;
