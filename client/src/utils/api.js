import axios from 'axios';

const API = axios.create({ baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5001' });

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('skybook_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authAPI = {
  login: (data) => API.post('/api/auth/login', data),
  register: (data) => API.post('/api/auth/register', data),
  me: () => API.get('/api/auth/me'),
  getUsers: () => API.get('/api/auth/users'),
};

export const flightAPI = {
  search: (params) => API.get('/api/flights', { params }),
  getAll: () => API.get('/api/flights/all'),
  getById: (id) => API.get(`/api/flights/${id}`),
  create: (data) => API.post('/api/flights', data),
  update: (id, data) => API.put(`/api/flights/${id}`, data),
  delete: (id) => API.delete(`/api/flights/${id}`),
};

export const bookingAPI = {
  create: (data) => API.post('/api/bookings', data),
  myBookings: () => API.get('/api/bookings/my'),
  allBookings: () => API.get('/api/bookings/all'),
  getById: (id) => API.get(`/api/bookings/${id}`),
  cancel: (id) => API.put(`/api/bookings/${id}/cancel`),
};

export default API;
