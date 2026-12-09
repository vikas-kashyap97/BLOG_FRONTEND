import axios from "axios";

// Base URL of the backend API. Override at build time with VITE_API_URL
// (e.g. in Netlify > Site configuration > Environment variables).
export const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://blog-backend-deployment.onrender.com/api/v1"
).replace(/\/+$/, "");

// Readable message for a failed axios request (also covers network/CORS errors,
// where error.response is undefined).
export const getErrorMessage = (error) =>
  (error && error.response && error.response.data && error.response.data.message) ||
  (error && error.message) ||
  "Something went wrong. Please try again.";

// ---- Login token ----
// The backend sets a login cookie, but it lives on another domain, so browsers
// that block third-party cookies (Chrome with tracking protection, Safari,
// Firefox strict) drop it and the user looks logged out right after logging in.
// So the token from login/register is also kept here and sent as an
// "Authorization: Bearer" header with every request to the backend.
const TOKEN_KEY = "echoverse_token";

const readToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
};
const writeToken = (token) => {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Storage unavailable (e.g. private mode): fall back to the cookie only.
  }
};

const isApiRequest = (config) =>
  Boolean(config && typeof config.url === "string" && config.url.startsWith(API_URL));

axios.interceptors.request.use((config) => {
  const token = readToken();
  if (token && isApiRequest(config)) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axios.interceptors.response.use(
  (response) => {
    if (isApiRequest(response.config)) {
      if (response.data && response.data.token) writeToken(response.data.token);
      if (/\/logout\/?$/.test(response.config.url || "")) writeToken(null);
    }
    return response;
  },
  (error) => {
    // An expired or invalid token: forget it so the user can log in again.
    if (error && error.response && error.response.status === 401 && isApiRequest(error.config)) {
      writeToken(null);
    }
    return Promise.reject(error);
  }
);
