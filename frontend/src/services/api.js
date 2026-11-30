
import axios from "axios";

const API = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8000",
  timeout: 15000,
});

export async function fetchAnalysis() {
  const response = await API.get("/analyze");
  return response.data;
}

export async function fetchConflicts() {
  const response = await API.get("/conflicts");
  return response.data;
}

export async function fetchHealth() {
  const response = await API.get("/health");
  return response.data;
}

export default API;
