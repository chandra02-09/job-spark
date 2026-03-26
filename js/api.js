// ============================================
//  JobSpark — Frontend API Client
//  Replaces direct localStorage data access
//  with calls to the Node.js/Express backend.
// ============================================

const API_BASE = 'http://localhost:5000/api';

// ── Token helpers ─────────────────────────────────────────────
const Token = {
  get: ()        => localStorage.getItem('jp_token'),
  set: (t)       => localStorage.setItem('jp_token', t),
  remove: ()     => localStorage.removeItem('jp_token')
};

// ── Base fetch wrapper ────────────────────────────────────────
async function apiFetch(path, options = {}) {
  const token = Token.get();
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
  return data;
}

// ── Auth ──────────────────────────────────────────────────────
const Auth = {
  async register(payload) {
    const data = await apiFetch('/auth/register', { method: 'POST', body: JSON.stringify(payload) });
    Token.set(data.token);
    return data.user;
  },

  async login(email, password) {
    const data = await apiFetch('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
    Token.set(data.token);
    return data.user;
  },

  async me() {
    const data = await apiFetch('/auth/me');
    return data.user;
  },

  logout() {
    Token.remove();
    localStorage.removeItem('jp_current_user');
    window.location.href = 'index.html';
  }
};

// ── Jobs ──────────────────────────────────────────────────────
const Jobs = {
  list: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return apiFetch(`/jobs${qs ? '?' + qs : ''}`);
  },
  get:    (id)   => apiFetch(`/jobs/${id}`),
  create: (body) => apiFetch('/jobs', { method: 'POST', body: JSON.stringify(body) }),
  update: (id, body) => apiFetch(`/jobs/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  delete: (id)   => apiFetch(`/jobs/${id}`, { method: 'DELETE' })
};

// ── Companies ─────────────────────────────────────────────────
const Companies = {
  list: ()   => apiFetch('/companies'),
  get:  (id) => apiFetch(`/companies/${id}`)
};

// ── Applications ──────────────────────────────────────────────
const Applications = {
  apply:      (jobId, coverLetter) => apiFetch('/applications', { method: 'POST', body: JSON.stringify({ jobId, coverLetter }) }),
  mine:       ()      => apiFetch('/applications/mine'),
  forJob:     (jobId) => apiFetch(`/applications/job/${jobId}`),
  forCompany: ()      => apiFetch('/applications/company'),
  all:        ()      => apiFetch('/applications/all'),
  updateStatus: (id, status, notes) => apiFetch(`/applications/${id}/status`, { method: 'PUT', body: JSON.stringify({ status, notes }) })
};

// ── Users ─────────────────────────────────────────────────────
const Users = {
  me:         ()      => apiFetch('/users/me'),
  update:     (body)  => apiFetch('/users/me', { method: 'PUT', body: JSON.stringify(body) }),
  toggleSave: (jobId) => apiFetch(`/users/saved/${jobId}`, { method: 'POST' }),
  saved:      ()      => apiFetch('/users/saved'),
  list:       ()      => apiFetch('/users'),
  delete:     (id)    => apiFetch(`/users/${id}`, { method: 'DELETE' })
};

// ── getCurrentUser (compat shim for existing app.js code) ─────
async function getCurrentUser() {
  const token = Token.get();
  if (!token) return null;
  try {
    return await Auth.me();
  } catch {
    Token.remove();
    return null;
  }
}

// ── Expose globally ───────────────────────────────────────────
window.API    = { Auth, Jobs, Companies, Applications, Users };
window.Token  = Token;
