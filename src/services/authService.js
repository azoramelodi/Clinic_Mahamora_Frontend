import { apiClient } from './api';

export const authService = {
  login: async (credentials) => {
    console.log('[authService] Requesting login:', credentials.email);
    const response = await apiClient.post('/auth/login', credentials);
    return {
      success: true,
      token: 'mock-jwt-token-xyz',
      user: { email: credentials.email, name: 'Aesthetic Patient' }
    };
  },

  register: async (userData) => {
    console.log('[authService] Requesting registration:', userData.email);
    const response = await apiClient.post('/auth/register', userData);
    return {
      success: true,
      message: 'Registration successful.'
    };
  }
};
