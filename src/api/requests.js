// src/api/requests.js
import apiClient from "./apiClient";

export const listRequests = (params = {}) => apiClient.get("/requests/", { params });
export const getRequest = (id) => apiClient.get(`/requests/${id}/`);
export const createRequest = (payload) => apiClient.post("/requests/", payload);
export const updateRequest = (id, payload) => apiClient.patch(`/requests/${id}/`, payload);
export const deleteRequest = (id) => apiClient.delete(`/requests/${id}/`);
