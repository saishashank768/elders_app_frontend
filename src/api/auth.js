// src/api/auth.js
import apiClient, { setAuthToken } from "./apiClient"; // adjust path if your file is named apiClient.js

export const sendOtp = (phone) => apiClient.post("/auth/send-otp/", { phone });
export const verifyOtp = (phone, otp) => apiClient.post("/auth/verify-otp/", { phone, otp });

// If your backend exposes a /me or user endpoint:
export const me = () => apiClient.get("/auth/me/");

// helper to store token (use same key as apiClient)
export const loginWithToken = (token) => {
  setAuthToken(token); // this makes apiClient carry the token and writes localStorage
};
export const logout = () => setAuthToken(null);
