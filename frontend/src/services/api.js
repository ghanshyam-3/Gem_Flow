import axios from "axios"

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api"

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

// Auth API
export const authAPI = {
  setAuthToken: (token) => {
    if (token) {
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`
    } else {
      delete api.defaults.headers.common["Authorization"]
    }
  },

  login: (credentials) => api.post("/auth/login", credentials),
  register: (userData) => api.post("/auth/register", userData),
  getCurrentUser: () => api.get("/auth/me"),
}

// Diamond API
export const diamondAPI = {
  getPublicDiamonds: () => api.get("/diamonds/public"),
  getAllDiamonds: (params) => api.get("/diamonds", { params }),
  addDiamond: (diamondData) => api.post("/diamonds", diamondData),
  updateDiamond: (id, diamondData) => api.patch(`/diamonds/${id}`, diamondData),
  deleteDiamond: (id) => api.delete(`/diamonds/${id}`),
  approveDiamond: (id) => api.patch(`/diamonds/${id}/approve`),
  moveToMarketplace: (id, price) => api.patch(`/diamonds/${id}/marketplace`, { price }),
}

// User API
export const userAPI = {
  getAllUsers: (params) => api.get("/users", { params }),
  getEmployees: () => api.get("/users/employees"),
  updateUser: (id, userData) => api.patch(`/users/${id}`, userData),
}

// Polishing API
export const polishingAPI = {
  assignDiamond: (assignmentData) => api.post("/polishing/assign", assignmentData),
  getPolishingRecords: (params) => api.get("/polishing/records", { params }),
  completePolishing: (recordId) => api.patch(`/polishing/complete/${recordId}`),
  getEarnings: (params) => api.get("/polishing/earnings", { params }),
}

// Analytics API
export const analyticsAPI = {
  getDashboard: () => api.get("/analytics/dashboard"),
}

// Marketplace API
export const marketplaceAPI = {
  getMarketplaceDiamonds: (params) => api.get("/marketplace", { params }),
  getDiamondDetails: (id) => api.get(`/marketplace/${id}`),
}

export default api
