
import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ||
    "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

// Hər request-dən əvvəl tokeni yoxla
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("ecohub_admin_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Authentication xətalarını idarə et
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      sessionStorage.removeItem("ecohub_admin_token");
    }

    return Promise.reject(error);
  }
);

export default api;
