import axios from 'axios';
const BASE = process.env.REACT_APP_API_URL || 'http://localhost:3000/api/v1';
export const api = axios.create({ baseURL: BASE, headers: { 'Content-Type': 'application/json' } });
api.interceptors.request.use(cfg => { const t = localStorage.getItem('sc_token'); if (t) cfg.headers.Authorization = `Bearer ${t}`; return cfg; });
api.interceptors.response.use(r => r, err => { if (err.response?.status === 401) { localStorage.removeItem('sc_token'); window.location.href = '/login'; } return Promise.reject(err); });
