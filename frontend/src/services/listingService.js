import apiClient from './api';

export const listingService = {
  getAll: (params) => apiClient.get('/listings', { params }),
  getById: (id) => apiClient.get(`/listings/${id}`),
  create: (data) => apiClient.post('/listings', data),
  update: (id, data) => apiClient.put(`/listings/${id}`, data),
  delete: (id) => apiClient.delete(`/listings/${id}`),
  getMyListings: () => apiClient.get('/listings/provider/my-listings'),
};

