import apiClient from './api';

export const adminService = {
  getDashboard: () => apiClient.get('/admin/dashboard'),
  getUsers: () => apiClient.get('/admin/users'),
  updateUserStatus: (id, status) => apiClient.put(`/admin/users/${id}/status`, { status }),
  getProviders: () => apiClient.get('/admin/providers'),
  updateKycStatus: (id, data) => apiClient.put(`/admin/providers/${id}/kyc`, data),
  getListings: () => apiClient.get('/admin/listings'),
  updateListingStatus: (id, status) => apiClient.put(`/admin/listings/${id}/status`, { status }),
  getBookings: () => apiClient.get('/admin/bookings'),
  getCoupons: () => apiClient.get('/admin/coupons'),
  createCoupon: (data) => apiClient.post('/admin/coupons', data),
  getTickets: () => apiClient.get('/admin/tickets'),
  updateTicket: (id, data) => apiClient.put(`/admin/tickets/${id}`, data),
};

