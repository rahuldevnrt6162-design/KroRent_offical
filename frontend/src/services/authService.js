import apiClient from './api';

export const authService = {
  login: (credentials) => apiClient.post('/auth/login', credentials),
  register: (data) => apiClient.post('/auth/register', data),
  sendOtp: (phone) => apiClient.post('/auth/otp/send', { phone }),
  verifyOtp: (phone, otp) => apiClient.post('/auth/otp/verify', { phone, otp }),
  getMe: () => apiClient.get('/auth/me'),
  completeProfile: (data) => apiClient.post('/auth/complete-profile', data),
  logout: () => apiClient.post('/auth/logout'),
};

