import { create } from 'zustand';
import api from '../services/api';

// Manual localStorage persistence — no Zustand persist middleware
// Zustand v5 persist has breaking changes; this is simpler and more reliable

const STORAGE_KEY = 'pp_auth';

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { user: null, token: null };
    return JSON.parse(raw);
  } catch {
    return { user: null, token: null };
  }
}

function saveToStorage(user, token) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ user, token }));
  } catch {}
}

function clearStorage() {
  try { localStorage.removeItem(STORAGE_KEY); } catch {}
}

// Load initial state from localStorage immediately
const initial = loadFromStorage();
if (initial.token) {
  api.defaults.headers.common['Authorization'] = `Bearer ${initial.token}`;
}

const useAuthStore = create((set, get) => ({
  user: initial.user,
  token: initial.token,
  isAuthenticated: !!initial.token,
  loading: false,
  error: null,

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const { data } = await api.post('/auth/login', { email, password });
      api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
      saveToStorage(data.user, data.token);
      set({ user: data.user, token: data.token, isAuthenticated: true, loading: false });
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed';
      set({ loading: false, error: msg });
      return { success: false, message: msg };
    }
  },

  register: async (name, email, password, college) => {
    set({ loading: true, error: null });
    try {
      const { data } = await api.post('/auth/register', { name, email, password, college });
      api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
      saveToStorage(data.user, data.token);
      set({ user: data.user, token: data.token, isAuthenticated: true, loading: false });
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed';
      set({ loading: false, error: msg });
      return { success: false, message: msg };
    }
  },

  logout: () => {
    clearStorage();
    delete api.defaults.headers.common['Authorization'];
    set({ user: null, token: null, isAuthenticated: false });
  },

  updateUser: (userData) => {
    const updated = { ...get().user, ...userData };
    saveToStorage(updated, get().token);
    set({ user: updated });
  },

  // Refresh user from server (call after streak-updating actions)
  refreshUser: async () => {
    try {
      const { data } = await api.get('/auth/me');
      const updated = data.user;
      saveToStorage(updated, get().token);
      set({ user: updated });
    } catch {}
  },

  initAuth: () => {
    // Already handled at module load time above
    const { token } = get();
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
  },
}));

export default useAuthStore;
