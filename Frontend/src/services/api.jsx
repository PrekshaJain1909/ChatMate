// frontend/services/api.js
import axios from "axios";

// Base URL of your backend server
const API = axios.create({
  baseURL: "http://localhost:5000/api", // update when deploying
});

// Add token automatically to requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ---------------- AUTH ---------------- //
export const loginUser = (email, password) =>
  API.post("/auth/login", { email, password });

export const registerUser = (name, email, password) =>
  API.post("/auth/register", { name, email, password });

// ---------------- USERS ---------------- //
export const fetchUsers = () => API.get("/users");

// ---------------- MESSAGES ---------------- //
export const fetchMessages = (chatId) => API.get(`/messages/${chatId}`);

export const sendMessage = (chatId, content) =>
  API.post(`/messages/${chatId}`, { content });

export default API;
