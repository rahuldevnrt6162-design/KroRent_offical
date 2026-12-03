import apiClient from './api';

export const paymentService = {
  createOrder: (data) => apiClient.post('/payments/create-order', data),
  verify: (data) => apiClient.post('/payments/verify', data),
  getHistory: () => apiClient.get('/payments/history'),
};

