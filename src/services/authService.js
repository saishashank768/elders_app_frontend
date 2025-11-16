import apiClient from '@api/apiClient';

export const authService = {
  sendOTP: async (phone) => {
    const response = await apiClient.post('/auth/send-otp/', { phone });
    return response.data;
  },

  verifyOTP: async (otpToken, otp, role) => {
    const response = await apiClient.post('/auth/verify-otp/', {
      otp_token: otpToken,
      otp,
      role,
    });
    return response.data;
  },

  resendOTP: async (otpToken) => {
    const response = await apiClient.post('/auth/resend-otp/', {
      otp_token: otpToken,
    });
    return response.data;
  },

  getUserProfile: async () => {
    const response = await apiClient.get('/auth/profile/');
    return response.data;
  },

  updateUserProfile: async (userData) => {
    const response = await apiClient.put('/auth/profile/', userData);
    return response.data;
  },

  logout: async () => {
    const response = await apiClient.post('/auth/logout/');
    return response.data;
  },
};

export default authService;
