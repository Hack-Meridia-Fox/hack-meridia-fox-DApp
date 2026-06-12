import axios from "axios";
import { useAuthStore } from "../stores/authStore";

// For physical device on same WiFi: http://192.168.X.X:3001
// For Android emulator: http://10.0.2.2:3001
// For iOS simulator: http://localhost:3001
const BASE_URL = "http://localhost:3001";

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

// Auto-attach JWT token
apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auto-logout on 401
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);

export default apiClient;
