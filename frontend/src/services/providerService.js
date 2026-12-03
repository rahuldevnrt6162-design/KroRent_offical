import apiClient from './api';

export const providerService = {
  getDashboard: () => apiClient.get('/providers/dashboard'),
  getPayouts: () => apiClient.get('/providers/payouts'),
  requestPayout: (data) => apiClient.post('/providers/payouts', data),
  submitKyc: (data) => apiClient.post('/providers/kyc', data),
};

