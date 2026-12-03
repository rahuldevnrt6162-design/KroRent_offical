import apiClient from './api';

export const bookingService = {
  create: (data) => apiClient.post('/bookings', data),
  getMyBookings: () => apiClient.get('/bookings/my-bookings'),
  getById: (id) => apiClient.get(`/bookings/${id}`),
  updateStatus: (id, data) => apiClient.put(`/bookings/${id}/status`, data),
  getProviderRequests: () => apiClient.get('/bookings/provider/requests'),
};

