// src/services/paymentsService.js
import apiClient from '@api/apiClient';

export const paymentsService = {
  create: (payload) => apiClient.post('/payments/', payload),
  get: (id) => apiClient.get(`/payments/${id}/`),
};

export default paymentsService;
