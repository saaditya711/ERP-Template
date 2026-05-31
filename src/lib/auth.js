/**
 * AuthStore — safe JWT management
 *
 * Strategy:
 *   - Token stored in sessionStorage (cleared on tab close, not shared across tabs).
 *   - All API calls also send credentials: 'include' so that HttpOnly cookies set by
 *     the .NET Core server are forwarded automatically (works for same-origin and CORS
 *     with AllowCredentials).
 *   - Mobile / React Native: swap sessionStorage calls for SecureStore (Expo) or
 *     Keychain (bare RN) — the rest of the API client stays identical.
 */
export const AuthStore = {
  setToken(token) {
    try { sessionStorage.setItem('erp_jwt', token); } catch (_) { /* private browsing */ }
  },
  getToken() {
    try { return sessionStorage.getItem('erp_jwt'); } catch (_) { return null; }
  },
  clearToken() {
    try { sessionStorage.removeItem('erp_jwt'); } catch (_) {}
  },
  getAuthHeaders() {
    const token = this.getToken();
    return {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  },
};

/**
 * Base URL — set REACT_APP_API_BASE_URL in .env.local to point at your .NET Core server.
 * Example .env.local:
 *   REACT_APP_API_BASE_URL=https://api.yourdomain.com
 */
const BASE = process.env.REACT_APP_API_BASE_URL || '';

function handle401() {
  AuthStore.clearToken();
  window.location.reload();
}

/**
 * api — thin fetch wrapper
 * All methods return parsed JSON.
 * On 401 the token is wiped and the page reloads (triggers login redirect).
 */
export const api = {
  async get(path, params) {
    const url = new URL(`${BASE}${path}`, window.location.href);
    if (params) Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
    const res = await fetch(url.toString(), {
      headers: AuthStore.getAuthHeaders(),
      credentials: 'include',
    });
    if (res.status === 401) { handle401(); return; }
    return res.json();
  },

  async post(path, body) {
    const res = await fetch(`${BASE}${path}`, {
      method: 'POST',
      headers: AuthStore.getAuthHeaders(),
      credentials: 'include',
      body: JSON.stringify(body),
    });
    if (res.status === 401) { handle401(); return; }
    return res.json();
  },

  async put(path, body) {
    const res = await fetch(`${BASE}${path}`, {
      method: 'PUT',
      headers: AuthStore.getAuthHeaders(),
      credentials: 'include',
      body: JSON.stringify(body),
    });
    if (res.status === 401) { handle401(); return; }
    return res.json();
  },

  async delete(path) {
    const res = await fetch(`${BASE}${path}`, {
      method: 'DELETE',
      headers: AuthStore.getAuthHeaders(),
      credentials: 'include',
    });
    if (res.status === 401) { handle401(); return; }
    return res.json();
  },

  /**
   * Login helper — posts credentials, stores returned JWT.
   * Your .NET Core endpoint should return { token: "...", expiresAt: "..." }
   */
  async login(username, password) {
    const res = await fetch(`${BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',       // lets server set HttpOnly cookie too
      body: JSON.stringify({ username, password }),
    });
    if (!res.ok) throw new Error('Invalid credentials');
    const data = await res.json();
    if (data.token) AuthStore.setToken(data.token);
    return data;
  },
};
