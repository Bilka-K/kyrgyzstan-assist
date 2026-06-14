import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/";
const TOKEN_KEY = "tj-token";

const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

export function mapPlace(row) {
  return {
    id: String(row.id),
    name: row.name,
    category: row.category_slug,
    address: row.address || "",
    phone: row.phone || "",
    lat: row.latitude,
    lng: row.longitude,
    city: row.city || "Бишкек",
    openNow: row.is_24_7,
    hours: row.hours || "",
  };
}

function toApiPayload(place) {
  return {
    name: place.name,
    category_slug_write: place.category,
    address: place.address,
    phone: place.phone,
    latitude: Number(place.lat),
    longitude: Number(place.lng),
    city: place.city,
    is_24_7: place.openNow,
    hours: place.hours,
  };
}

export async function fetchPlaces() {
  const { data } = await api.get("places/");
  const rows = Array.isArray(data) ? data : data.results || [];
  return rows.map(mapPlace).sort((a, b) => a.name.localeCompare(b.name));
}

export async function createPlace(place) {
  const { data } = await api.post("places/", toApiPayload(place));
  return mapPlace(data);
}

export async function updatePlace(id, place) {
  const { data } = await api.put(`places/${id}/`, toApiPayload(place));
  return mapPlace(data);
}

export async function deletePlace(id) {
  await api.delete(`places/${id}/`);
}

export async function register(email, password) {
  const { data } = await api.post("register/", { email, password });
  localStorage.setItem(TOKEN_KEY, data.token);
  return data;
}

export async function login(email, password) {
  const { data } = await api.post("login/", { email, password });
  localStorage.setItem(TOKEN_KEY, data.token);
  return data;
}

export async function logout() {
  try {
    await api.post("logout/");
  } catch {
    /* token may already be invalid */
  }
  localStorage.removeItem(TOKEN_KEY);
}

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export default api;
