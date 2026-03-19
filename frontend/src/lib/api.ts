import axios from "axios";

const API_BASE = "http://localhost:8000/api/v1";

const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("access_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && typeof window !== "undefined") {
      localStorage.removeItem("access_token");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

// ---------- Auth ----------
export const authApi = {
  login: (email: string, password: string) =>
    api.post("/auth/login", new URLSearchParams({ username: email, password }), {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    }),
  register: (data: { email: string; password: string; role?: string }) =>
    api.post("/auth/register", data),
  me: () => api.get("/auth/me"),
};

// ---------- Patients ----------
export const patientsApi = {
  list: (params?: { skip?: number; limit?: number; search?: string }) =>
    api.get("/patients/", { params }),
  get: (id: number) => api.get(`/patients/${id}`),
  create: (data: Record<string, unknown>) => api.post("/patients/", data),
  update: (id: number, data: Record<string, unknown>) => api.put(`/patients/${id}`, data),
  delete: (id: number) => api.delete(`/patients/${id}`),
};

// ---------- Doctors ----------
export const doctorsApi = {
  list: (params?: { skip?: number; limit?: number; specialty?: string; search?: string }) =>
    api.get("/doctors/", { params }),
  get: (id: number) => api.get(`/doctors/${id}`),
  create: (data: Record<string, unknown>) => api.post("/doctors/", data),
  update: (id: number, data: Record<string, unknown>) => api.put(`/doctors/${id}`, data),
  delete: (id: number) => api.delete(`/doctors/${id}`),
};

// ---------- Appointments ----------
export const appointmentsApi = {
  list: (params?: Record<string, unknown>) => api.get("/appointments/", { params }),
  upcoming: () => api.get("/appointments/upcoming"),
  get: (id: number) => api.get(`/appointments/${id}`),
  create: (data: Record<string, unknown>) => api.post("/appointments/", data),
  update: (id: number, data: Record<string, unknown>) => api.put(`/appointments/${id}`, data),
  cancel: (id: number) => api.delete(`/appointments/${id}`),
  stats: () => api.get("/appointments/stats/summary"),
};

export default api;
