// Example change inside src/services/tasksService.js
export const tasksService = {
  create: (payload) => apiClient.post('/tasks/', payload),
  list: (params = {}) => apiClient.get('/tasks/', { params }),
  update: (id, data) => apiClient.patch(`/tasks/${id}/`, data),
};

export default tasksService;
