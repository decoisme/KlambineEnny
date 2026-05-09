import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor untuk menambahkan token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor untuk handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired atau invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data: any) => api.put('/auth/profile', data),
};

// Products API
export const productsAPI = {
  getAll: (params?: any) => api.get('/products', { params }),
  getById: (id: string) => api.get(`/products/${id}`),
  checkAvailability: (id: string, params: any) => 
    api.get(`/products/${id}/availability`, { params }),
  getRegions: () => api.get('/regions'),
  getCategories: () => api.get('/categories'),
};

// Bookings API
export const bookingsAPI = {
  create: (data: any) => api.post('/bookings', data),
  getAll: () => api.get('/bookings'),
  getById: (id: string) => api.get(`/bookings/${id}`),
  cancel: (id: string) => api.put(`/bookings/${id}/cancel`),
  markReturned: (id: string) => api.put(`/bookings/${id}/return`),
};

// Payments API
export const paymentsAPI = {
  create: (data: any) => api.post('/payments/create', data),
  uploadProof: (bookingId: string, formData: FormData) => 
    api.post('/payments/upload-proof', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }),
  getStatus: (bookingId: string) => api.get(`/payments/${bookingId}`),
};

// Reviews API
export const reviewsAPI = {
  create: (data: any) => api.post('/reviews', data),
  getByProduct: (productId: string) => api.get(`/reviews/product/${productId}`),
  update: (id: string, data: any) => api.put(`/reviews/${id}`, data),
  delete: (id: string) => api.delete(`/reviews/${id}`),
};

// Notifications API
export const notificationsAPI = {
  getAll: () => api.get('/notifications'),
  markAsRead: (id: string) => api.put(`/notifications/${id}/read`),
  markAllAsRead: () => api.put('/notifications/read-all'),
};

// Admin API
export const adminAPI = {
  // Products
  createProduct: (data: any) => api.post('/admin/products', data),
  updateProduct: (id: string, data: any) => api.put(`/admin/products/${id}`, data),
  deleteProduct: (id: string) => api.delete(`/admin/products/${id}`),
  uploadProductImages: (id: string, formData: FormData) => 
    api.post(`/admin/products/${id}/images`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }),
  
  // Bookings
  getAllBookings: (params?: any) => api.get('/admin/bookings', { params }),
  confirmBooking: (id: string) => api.put(`/admin/bookings/${id}/confirm`),
  completeBooking: (id: string) => api.put(`/admin/bookings/${id}/complete`),
  
  // Payments
  getAllPayments: (params?: any) => api.get('/admin/payments', { params }),
  verifyPayment: (id: string) => api.put(`/admin/payments/${id}/verify`),
  
  // Users
  getAllUsers: (params?: any) => api.get('/admin/users', { params }),
  toggleUserStatus: (id: string) => api.put(`/admin/users/${id}/toggle-status`),
  
  // Dashboard
  getDashboardStats: () => api.get('/admin/dashboard/stats'),
};

export default api;
