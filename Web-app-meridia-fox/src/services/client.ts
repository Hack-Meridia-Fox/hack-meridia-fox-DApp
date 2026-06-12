/**
 * Shared Axios instance.
 * All domain services import from here — never create a second axios instance.
 */
import axios from 'axios';
import { AUTH_STORAGE_KEY } from '../constants/app';

const BASE_URL =
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_PUBLIC_API_URL ||
  'http://localhost:3001/api';

const client = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

client.interceptors.request.use((config) => {
  const raw = localStorage.getItem(AUTH_STORAGE_KEY);
  if (raw) {
    try {
      const token = JSON.parse(raw)?.state?.token;
      if (token) config.headers.Authorization = `Bearer ${token}`;
    } catch {
      // malformed storage — ignore
    }
  }
  return config;
});

client.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export default client;
