// Base API Client Configuration
// This is structured to connect to a future Laravel API easily.

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.mahamora-clinic.com/api';

export const apiClient = {
  get: async (endpoint, options = {}) => {
    // If we want real Axios later, we can swap this easily
    console.log(`[API GET] Request to: ${API_BASE_URL}${endpoint}`);
    // Simulate delay
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { data: [] };
  },

  post: async (endpoint, data, options = {}) => {
    console.log(`[API POST] Request to: ${API_BASE_URL}${endpoint}`, data);
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { success: true, data };
  }
};
