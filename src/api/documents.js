// src/api/documents.js
import apiClient from "./apiClient";

export const uploadDocument = (formData) =>
  apiClient.post("/documents/", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
