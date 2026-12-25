/**
 * Centralized API helper.
 * During local dev, Vite proxies '/api' requests to http://localhost:5000.
 * Set VITE_API_BASE_URL in .env when deploying to a separate backend host.
 */
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

async function request(path) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: Failed to fetch ${path}`);
  }

  return response.json();
}

export function fetchHealthStatus() {
  return request('/api/health');
}

export function fetchPlatformMeta() {
  return request('/api/meta');
}

export function fetchCodeRuntimes() {
  return request('/api/code/runtimes');
}

export async function executeCode({ language, code, stdin = '' }) {
  const response = await fetch(`${API_BASE_URL}/api/code/run`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ language, code, stdin }),
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message || `HTTP ${response.status}: Execution failed`);
  }

  return data;
}

async function authRequest(path, { method = 'GET', body, token } = {}) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    ...(body !== undefined && { body: JSON.stringify(body) }),
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message || `HTTP ${response.status}: Request failed`);
  }
  return data;
}

export function registerUser(payload) {
  return authRequest('/api/auth/register', { method: 'POST', body: payload });
}

export function loginUser(payload) {
  return authRequest('/api/auth/login', { method: 'POST', body: payload });
}

export function fetchMe(token) {
  return authRequest('/api/auth/me', { token });
}

export function fetchServerProgress(token) {
  return authRequest('/api/progress', { token });
}

export function saveServerProgress(token, progress) {
  return authRequest('/api/progress', { method: 'PUT', body: progress, token });
}
