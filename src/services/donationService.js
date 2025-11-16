import apiClient from '@api/apiClient';

export const donationService = {
  // Create donation
  createDonation: async (donationData) => {
    const response = await apiClient.post('/donations/', donationData);
    return response.data;
  },

  // Get donation
  getDonation: async (id) => {
    const response = await apiClient.get(`/donations/${id}/`);
    return response.data;
  },

  // Get all donations
  getDonations: async (params = {}) => {
    const response = await apiClient.get('/donations/', { params });
    return response.data;
  },

  // Get donations for request
  getRequestDonations: async (requestId) => {
    const response = await apiClient.get(`/requests/${requestId}/donations/`);
    return response.data;
  },

  // Update donation status
  updateDonationStatus: async (id, status) => {
    const response = await apiClient.patch(`/donations/${id}/`, { status });
    return response.data;
  },

  // Get donation stats
  getDonationStats: async () => {
    const response = await apiClient.get('/donations/stats/');
    return response.data;
  },

  // Create Razorpay payment order
  createPaymentOrder: async (amount, description) => {
    const response = await apiClient.post('/payments/create-order/', {
      amount,
      description,
    });
    return response.data;
  },

  // Verify payment
  verifyPayment: async (paymentData) => {
    const response = await apiClient.post('/payments/verify/', paymentData);
    return response.data;
  },

  // Get payment history
  getPaymentHistory: async (params = {}) => {
    const response = await apiClient.get('/payments/', { params });
    return response.data;
  },
};

export default donationService;
