import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Opcional (pro): interceptores para logs/errores
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Aquí puedes mapear mensajes bonitos o manejar 401/403
    return Promise.reject(error);
  }
);

