export type Role = 'MANAGER' | 'EMPLOYEE';

export type OrderStatus = 'PENDING' | 'PICKING' | 'DELIVERING' | 'COMPLETED';

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  promotionalPrice?: number;
  stock: number;
  imageUrl: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerAddress: string;
  total: number;
  status: OrderStatus;
  items: { productName: string; quantity: number }[];
  paymentMethod: 'CREDIT_CARD' | 'PIX' | 'USDT';
  transactionHash?: string; // For USDT
  createdAt: string;
}

export interface StoreSettings {
  freeShippingThreshold: number;
  cryptoWalletAddress: string;
}

export interface ViewState {
  view: 'DASHBOARD' | 'PRODUCTS' | 'ORDERS' | 'SETTINGS';
  data?: any; // For passing IDs to edit forms etc.
}