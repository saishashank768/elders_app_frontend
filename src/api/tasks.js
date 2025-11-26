// src/api/tasks.js
import apiClient from "./apiClient";

export const createTask = (payload) => apiClient.post("/tasks/", payload);
export const listTasks = (params = {}) => apiClient.get("/tasks/", { params });
export const updateTask = (id, payload) => apiClient.patch(`/tasks/${id}/`, payload);
