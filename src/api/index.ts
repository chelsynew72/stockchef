import { api } from './client';
import { ApiResponse, Paginated, Category, Supplier, Item, PurchaseOrder, StockMovement, Sale, DashboardStats } from '../types';
const r = <T>(p: Promise<any>): Promise<T> => p.then(res => res.data.data);

export const authApi = {
  register: (d: any) => r<any>(api.post('/auth/register', d)),
  login: (d: any) => r<{ accessToken: string; user: any }>(api.post('/auth/login', d)),
};
export const categoriesApi = {
  getAll: () => r<Category[]>(api.get('/categories')),
  create: (d: any) => r<Category>(api.post('/categories', d)),
  update: (id: string, d: any) => r<Category>(api.patch(`/categories/${id}`, d)),
  remove: (id: string) => api.delete(`/categories/${id}`),
};
export const suppliersApi = {
  getAll: (p?: any) => r<Paginated<Supplier>>(api.get('/suppliers', { params: p })),
  create: (d: any) => r<Supplier>(api.post('/suppliers', d)),
  update: (id: string, d: any) => r<Supplier>(api.patch(`/suppliers/${id}`, d)),
  remove: (id: string) => api.delete(`/suppliers/${id}`),
};
export const itemsApi = {
  getAll: (p?: any) => r<Paginated<Item>>(api.get('/items', { params: p })),
  getOne: (id: string) => r<Item>(api.get(`/items/${id}`)),
  create: (d: any) => r<Item>(api.post('/items', d)),
  update: (id: string, d: any) => r<Item>(api.patch(`/items/${id}`, d)),
  remove: (id: string) => api.delete(`/items/${id}`),
};
export const ordersApi = {
  getAll: (p?: any) => r<Paginated<PurchaseOrder>>(api.get('/purchase-orders', { params: p })),
  getOne: (id: string) => r<PurchaseOrder>(api.get(`/purchase-orders/${id}`)),
  create: (d: any) => r<PurchaseOrder>(api.post('/purchase-orders', d)),
  send: (id: string) => r<PurchaseOrder>(api.patch(`/purchase-orders/${id}/send`)),
  receive: (id: string) => r<PurchaseOrder>(api.patch(`/purchase-orders/${id}/receive`)),
  cancel: (id: string) => r<PurchaseOrder>(api.patch(`/purchase-orders/${id}/cancel`)),
};
export const movementsApi = {
  getAll: (p?: any) => r<Paginated<StockMovement>>(api.get('/stock-movements', { params: p })),
  create: (d: any) => r<StockMovement>(api.post('/stock-movements', d)),
};
export const salesApi = {
  getAll: (p?: any) => r<Paginated<Sale>>(api.get('/sales', { params: p })),
  create: (d: any) => r<Sale>(api.post('/sales', d)),
};
export const reportsApi = {
  getDashboard: () => r<DashboardStats>(api.get('/reports/dashboard')),
  getLowStock: () => r<Item[]>(api.get('/reports/low-stock')),
  getRevenue: (days?: number) => r<any[]>(api.get('/reports/revenue', { params: { days } })),
  getTopItems: () => r<any[]>(api.get('/reports/top-items')),
  getStockByCategory: () => r<any[]>(api.get('/reports/stock-by-category')),
};
