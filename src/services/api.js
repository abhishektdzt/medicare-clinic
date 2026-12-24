const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const ASSET_BASE = API_BASE.replace(/\/api\/?$/, '');

export function getToken() {
  return localStorage.getItem('medicare_token');
}

export function setSession(token, user) {
  localStorage.setItem('medicare_token', token);
  localStorage.setItem('medicare_user', JSON.stringify(user));
}

export function clearSession() {
  localStorage.removeItem('medicare_token');
  localStorage.removeItem('medicare_user');
}

export function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem('medicare_user') || 'null');
  } catch {
    return null;
  }
}

export function resolveUploadUrl(url) {
  if (!url) return '';
  if (url.startsWith('http')) return url;
  return `${ASSET_BASE}${url.startsWith('/') ? '' : '/'}${url}`;
}

export async function apiRequest(endpoint, { method = 'GET', body, isForm = false } = {}) {
  const token = getToken();
  const headers = {};

  if (token) headers.Authorization = `Bearer ${token}`;
  if (!isForm && body !== undefined) headers['Content-Type'] = 'application/json';

  const res = await fetch(`${API_BASE}${endpoint}`, {
    method,
    headers,
    body: isForm ? body : body !== undefined ? JSON.stringify(body) : undefined
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
}

export const authApi = {
  register: (payload) => apiRequest('/auth/register', { method: 'POST', body: payload }),
  login: (payload) => apiRequest('/auth/login', { method: 'POST', body: payload }),
  me: () => apiRequest('/auth/me')
};

export const doctorsApi = {
  list: (all = false) => apiRequest(`/doctors${all ? '?all=true' : ''}`),
  create: (payload) => apiRequest('/doctors', { method: 'POST', body: payload }),
  update: (id, payload) => apiRequest(`/doctors/${id}`, { method: 'PATCH', body: payload })
};

export const patientsApi = {
  list: () => apiRequest('/patients'),
  getById: (id) => apiRequest(`/patients/${id}`)
};

export const appointmentsApi = {
  list: () => apiRequest('/appointments'),
  create: (payload) => apiRequest('/appointments', { method: 'POST', body: payload }),
  updateStatus: (id, payload) =>
    apiRequest(`/appointments/${id}/status`, { method: 'PATCH', body: payload })
};

export const uploadApi = {
  photo: (file) => {
    const fd = new FormData();
    fd.append('photo', file);
    return apiRequest('/upload', { method: 'POST', body: fd, isForm: true });
  }
};
