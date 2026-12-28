import { CONFIG } from './config.js';

const local = ['localhost', '127.0.0.1'].includes(location.hostname);
const BASE = local && window.__API_BASE ? window.__API_BASE : CONFIG.API_BASE;

export async function api(method, path, body, token) {
  let res;
  try {
    res = await fetch(BASE + path, {
      method,
      headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw Object.assign(new Error('No connection. Check your internet and try again. Nothing you typed was lost.'), { status: 0 });
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || 'Something went wrong. Please try again.'), { status: res.status, data });
  return data;
}
