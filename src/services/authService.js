// src/services/authService.js
import apiClient, { setAuthToken } from '@api/apiClient'; // <- use named setAuthToken exported in apiClient

export const authService = {
  sendOTP: async (identifier) => {
    // detect email vs phone and post the appropriate key to backend
    const payload = identifier && typeof identifier === 'string' && identifier.includes('@')
      ? { email: identifier }
      : { phone: identifier };

    const response = await apiClient.post('/auth/send-otp/', payload);
    return response.data;
  },

  verifyOTP: async (otpToken, otp, role) => {
    const response = await apiClient.post('/auth/verify-otp/', {
      otp_token: otpToken,
      otp,
      role,
    });

    // Normalize token detection: backend may return access_token OR token OR access
    const token =
      response.data?.access_token ||
      response.data?.access ||
      response.data?.token ||
      response.data?.auth_token;

    if (token) {
      setAuthToken(token); // sets header + localStorage (apiClient's setAuthToken)
    }

    return response.data;
  },

  resendOTP: async (otpToken) => {
    const response = await apiClient.post('/auth/resend-otp/', { otp_token: otpToken });
    return response.data;
  },

  // Development helper: bypass OTP verification when backend supports DEBUG bypass.
  // Pass phoneOrEmail and role. Backend will create/get user and return tokens when DEBUG + bypass_otp.
  devBypassLogin: async (phoneOrEmail, role) => {
    const response = await apiClient.post('/auth/verify-otp/', {
      bypass_otp: true,
      phone: phoneOrEmail,
      role,
    });

    const token =
      response.data?.access_token || response.data?.access || response.data?.token || response.data?.auth_token || response.data?.access;

    if (token) setAuthToken(token);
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
    // hit backend logout if required, then clear client token
    try {
      const response = await apiClient.post('/auth/logout/');
      setAuthToken(null);
      return response.data;
    } catch (err) {
      // still clear token client-side
      setAuthToken(null);
      throw err;
    }
  },
};

export default authService;
