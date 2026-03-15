import api from './api';

// Auth endpoints
export const authService = {
  register: (data) =>
    api.post('/auth/register', data),
  login: (data) =>
    api.post('/auth/login', data),
  logout: () =>
    api.post('/auth/logout'),
  getMe: () =>
    api.get('/auth/me'),
  getAllUsers: () =>
    api.get('/auth/users'),
};

// Tarot card endpoints
export const cardService = {
  getAllCards: (page = 1, limit = 10) =>
    api.get('/cards', { params: { page, limit } }),
  getCardById: (id) =>
    api.get(`/cards/${id}`),
  createCard: (data) =>
    api.post('/cards', data),
  updateCard: (id, data) =>
    api.patch(`/cards/${id}`, data),
  deleteCard: (id, hardDelete = false) =>
    api.delete(`/cards/${id}`, { params: { hard: hardDelete } }),
};

// Reading endpoints
export const readingService = {
  drawCard: (notes = '') =>
    api.post('/readings/draw', { notes }),
  getHistory: (page = 1, limit = 10) =>
    api.get('/readings', { params: { page, limit } }),
  getReadingById: (id) =>
    api.get(`/readings/${id}`),
  deleteReading: (id, hardDelete = false) =>
    api.delete(`/readings/${id}`, { params: { hard: hardDelete } }),
  getStatistics: () =>
    api.get('/readings/stats/me'),
  getGlobalStatistics: () =>
    api.get('/readings/stats/global'),
};

// Comment endpoints
export const commentService = {
  createComment: (readingId, data) =>
    api.post(`/comments/${readingId}`, data),
  getComments: (readingId) =>
    api.get(`/comments/${readingId}`),
  deleteComment: (commentId, hardDelete = false) =>
    api.delete(`/comments/${commentId}`, { params: { hard: hardDelete } }),
};

// System endpoints
export const systemService = {
  getSystemInfo: () =>
    api.get('/system/info'),
};
