import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
  withCredentials: true,
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Only redirect on 401 if we actually have a token (not on initial load)
    if (error.response?.status === 401 && localStorage.getItem('pp_auth')) {
      localStorage.removeItem('pp_auth');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const roadmapProgressAPI = {
  get: (role) => api.get(`/roadmap-progress/${role}`),
  toggle: (role, data) => api.post(`/roadmap-progress/${role}/toggle`, data),
};

export const careerAPI = {
  get: () => api.get('/career'),
  save: (data) => api.post('/career', data),
};

export const problemsAPI = {
  getAll: (params) => api.get('/problems', { params }),
  add: (data) => api.post('/problems', data),
  update: (id, data) => api.put(`/problems/${id}`, data),
  delete: (id) => api.delete(`/problems/${id}`),
  getStats: () => api.get('/problems/stats'),
  getRevisions: () => api.get('/problems/revisions'),
  markRevised: (id) => api.post(`/problems/${id}/revise`),
};

export const platformsAPI = {
  connect: (platform, username) => api.post('/platforms/connect', { platform, username }),
  sync: (platform) => api.post(`/platforms/sync/${platform}`),
  getStats: () => api.get('/platforms/stats'),
  disconnect: (platform) => api.delete(`/platforms/${platform}`),
};

export const performanceAPI = {
  get: () => api.get('/performance'),
};

export const solutionsAPI = {
  getAll: (params) => api.get('/solutions', { params }),
  get: (id) => api.get(`/solutions/${id}`),
  create: (data) => api.post('/solutions', data),
  update: (id, data) => api.put(`/solutions/${id}`, data),
  delete: (id) => api.delete(`/solutions/${id}`),
};

export const assessmentsAPI = {
  getAll: () => api.get('/assessments'),
  generate: (config) => api.post('/assessments/generate', config),
  submit: (id, answers, timeTaken) => api.post(`/assessments/${id}/submit`, { answers, timeTaken }),
};

export const studyPlanAPI = {
  getToday: () => api.get('/study-plan/today'),
  getHistory: () => api.get('/study-plan/history'),
  updateTask: (planId, taskId, data) => api.put(`/study-plan/${planId}/tasks/${taskId}`, data),
};

export default api;
