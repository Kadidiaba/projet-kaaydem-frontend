import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "http://localhost:8000/api/v1";

const client = axios.create({
  baseURL,
  headers: { Accept: "application/json" },
});

// Injecte le token Sanctum sur chaque requête
client.interceptors.request.use((config) => {
  const token = localStorage.getItem("kaaydem_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Déconnexion automatique si le token est invalide/expiré
client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("kaaydem_token");
      localStorage.removeItem("kaaydem_user");
      if (!window.location.pathname.startsWith("/connexion")) {
        window.location.href = "/connexion";
      }
    }
    return Promise.reject(error);
  }
);

export default client;

/**
 * Extrait un message d'erreur lisible depuis une réponse d'erreur Laravel
 * (422 validation, 403, 404, 409 exceptions métier, etc.)
 */
export function extractErrorMessage(error) {
  const data = error?.response?.data;
  if (!data) return "Une erreur réseau est survenue.";
  if (data.errors) {
    return Object.values(data.errors).flat().join(" ");
  }
  return data.message || "Une erreur est survenue.";
}
