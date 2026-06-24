import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});

// optional: auto attach token (IMPORTANT)
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


// =====================
// ROLES (Admin panel)
// =====================

export const getRoles = () =>
  API.get("/roles");

export const createRole = (data) =>
  API.post("/roles", data);

export const deleteRole = (id) =>
  API.delete(`/roles/${id}`);


// =====================
// JOBS (if needed later)
// =====================

export const getJobs = (params = "") =>
  API.get(`/jobs${params ? `?${params}` : ""}`);

export const getJobById = (id) =>
  API.get(`/jobs/${id}`);