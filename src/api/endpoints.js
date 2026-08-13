import api from './client';

export const authApi = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  me: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data),
  changePassword: (data) => api.put('/auth/password', data)
};

export const templatesApi = {
  list: () => api.get('/templates'),
  create: (data) => api.post('/templates', data),
  update: (id, data) => api.put(`/templates/${id}`, data),
  remove: (id) => api.delete(`/templates/${id}`)
};

export const aiApi = {
  generate: (data) => api.post('/ai/generate', data)
};

export const generationsApi = {
  list: (params) => api.get('/generations', { params }),
  get: (id) => api.get(`/generations/${id}`),
  remove: (id) => api.delete(`/generations/${id}`),
  toggleFavorite: (id) => api.patch(`/generations/${id}/favorite`),
  export: () => api.get('/generations/export', { responseType: 'blob' })
};

export const projectsApi = {
  list: () => api.get('/projects'),
  create: (data) => api.post('/projects', data),
  update: (id, data) => api.put(`/projects/${id}`, data),
  remove: (id) => api.delete(`/projects/${id}`)
};

export const usageApi = {
  get: () => api.get('/usage')
};

export const dashboardApi = {
  stats: () => api.get('/dashboard/stats')
};

export const subscriptionsApi = {
  list: () => api.get('/subscriptions'),
  checkout: (plan) => api.post('/subscriptions/checkout', { plan })
};