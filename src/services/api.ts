import axios, { type InternalAxiosRequestConfig, type AxiosError } from "axios";
import env from "../config/env";
import { getToken, clearAuth } from "../utils/helpers";

const api = axios.create({
  baseURL: env.API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

// ── Attach JWT to every request ──
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Handle errors globally ──
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string }>) => {
    // Auto logout on 401
    if (error.response?.status === 401) {
      clearAuth();
      window.location.href = "/login";
    }

    // Extract backend error message
    const message =
      error.response?.data?.message || error.message || "Something went wrong";

    return Promise.reject(new Error(message));
  }
);

export default api;
