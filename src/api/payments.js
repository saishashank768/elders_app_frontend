// src/api/payments.js
import apiClient from "./apiClient";

export const createPayment = (payload) => apiClient.post("/payments/", payload);
export const getPayment = (id) => apiClient.get(`/payments/${id}/`);
