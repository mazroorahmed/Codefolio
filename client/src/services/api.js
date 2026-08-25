import axios from 'axios';

// Create a single axios instance used everywhere in the app.
// baseURL is empty because vite.config.js proxies /api to localhost:5000
const api = axios.create({
  baseURL: '/api',
});

// Interceptor: before every request, attach the JWT token if it exists in localStorage.
// This way we don't have to manually add the Authorization header in every API call.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
