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
