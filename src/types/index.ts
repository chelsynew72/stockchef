export type UserRole = 'admin' | 'staff' | 'supplier';
export type ItemUnit = 'kg' | 'liter' | 'piece' | 'box' | 'bottle' | 'bag';
export type OrderStatus = 'draft' | 'sent' | 'received' | 'cancelled';
export type MovementType = 'IN' | 'OUT' | 'adjustment';

export interface User { id: string; name: string; email: string; role: UserRole }
export interface Category { id: string; name: string; color: string; description?: string }
export interface Supplier { id: string; name: string; email: string; phone?: string; address?: string; isActive: boolean; createdAt: string }
export interface Item { id: string; name: string; sku: string; description?: string; unit: ItemUnit; quantity: number; minQuantity: number; costPrice: number; sellingPrice: number; isActive: boolean; category?: Category; supplier?: Supplier; createdAt: string }
export interface PurchaseOrderItem { id: string; itemId: string; item: Item; quantity: number; unitPrice: number; receivedQuantity: number }
export interface PurchaseOrder { id: string; orderNumber: string; supplierId: string; supplier: Supplier; status: OrderStatus; totalAmount: number; notes?: string; expectedDate?: string; receivedAt?: string; items: PurchaseOrderItem[]; createdAt: string }
export interface StockMovement { id: string; itemId: string; item: Item; type: MovementType; quantity: number; reason?: string; reference?: string; createdBy: User; createdAt: string }
export interface SaleItem { id: string; itemId: string; item: Item; quantity: number; unitPrice: number }
export interface Sale { id: string; totalAmount: number; notes?: string; items: SaleItem[]; createdBy: User; createdAt: string }
export interface DashboardStats { totalItems: number; lowStockItems: number; pendingOrders: number; stockValue: number; revenueToday: number; revenueThisMonth: number }
export interface Paginated<T> { data: T[]; meta: { total: number; page: number; limit: number; totalPages: number } }
export interface ApiResponse<T> { success: boolean; data: T; timestamp: string }
