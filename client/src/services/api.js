import axios from 'axios';

// ─── Axios instance ───────────────────────────────────────────────────────────
//
// VITE_API_BASE_URL comes from client/.env
//   Development → "/api"  (Vite proxy forwards to localhost:5000)
//   Production  → "https://api.yourdomain.com"  (real backend URL)
//
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
});

// Attach JWT token to every request automatically.
// The token is stored in localStorage after login/register.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;


// ─── Auth ─────────────────────────────────────────────────────────────────────

export const registerUser = (data) =>
  api.post('/auth/register', data);

export const loginUser = (data) =>
  api.post('/auth/login', data);

export const fetchCurrentUser = () =>
  api.get('/auth/me');


// ─── Profile ──────────────────────────────────────────────────────────────────

export const fetchProfile = () =>
  api.get('/profile');

export const updateProfile = (data) =>
  api.put('/profile', data);

export const updateTemplate = (templateId) =>
  api.put('/profile/template', { templateId });

export const updateCustomDomain = (customDomain) =>
  api.put('/profile/custom-domain', { customDomain });


// ─── Projects ─────────────────────────────────────────────────────────────────

export const addProject = (data) =>
  api.post('/profile/projects', data);

export const editProject = (id, data) =>
  api.put(`/profile/projects/${id}`, data);

export const removeProject = (id) =>
  api.delete(`/profile/projects/${id}`);


// ─── Skills ───────────────────────────────────────────────────────────────────

export const addSkill = (data) =>
  api.post('/profile/skills', data);

export const removeSkill = (id) =>
  api.delete(`/profile/skills/${id}`);


// ─── Public portfolio ─────────────────────────────────────────────────────────

export const fetchPublicPortfolio = (username) =>
  api.get(`/users/portfolio/${username}`);


// ─── Contact ──────────────────────────────────────────────────────────────────

export const sendContactMessage = (username, data) =>
  api.post(`/contact/${username}`, data);
