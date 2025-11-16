import apiClient from '@api/apiClient';

export const notificationService = {
  // Get all notifications
  getNotifications: async (params = {}) => {
    const response = await apiClient.get('/notifications/', { params });
    return response.data;
  },

  // Get unread notifications count
  getUnreadCount: async () => {
    const response = await apiClient.get('/notifications/unread-count/');
    return response.data;
  },

  // Mark notification as read
  markAsRead: async (id) => {
    const response = await apiClient.patch(`/notifications/${id}/`, { read: true });
    return response.data;
  },

  // Mark all as read
  markAllAsRead: async () => {
    const response = await apiClient.post('/notifications/mark-all-read/');
    return response.data;
  },

  // Delete notification
  deleteNotification: async (id) => {
    const response = await apiClient.delete(`/notifications/${id}/`);
    return response.data;
  },

  // Subscribe to notifications (WebSocket or polling endpoint)
  subscribeToNotifications: async () => {
    // This would typically use WebSocket
    // For now, returning a polling endpoint
    return '/notifications/stream/';
  },
};

export default notificationService;
