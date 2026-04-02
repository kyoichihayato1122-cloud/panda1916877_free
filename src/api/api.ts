import axios from "axios";

// Axios インスタンス作成
export const api = axios.create({
  baseURL: "http://localhost:4000/api", // バックエンド API の URL
  headers: {
    "Content-Type": "application/json",
  },
});

// JWT トークンをローカルストレージから自動付与するインターセプター
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});