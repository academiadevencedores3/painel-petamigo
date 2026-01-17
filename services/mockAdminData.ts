import { Product, Order, StoreSettings, OrderStatus } from '../types';

// Initial Mock Data
let PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Ração Premium Adulto 15kg',
    description: 'Ração de alta qualidade para cães adultos de médio porte.',
    category: 'Alimentação',
    price: 189.90,
    promotionalPrice: 169.90,
    stock: 45,
    imageUrl: 'https://picsum.photos/200/200?random=1'
  },
  {
    id: '2',
    name: 'Brinquedo Mordedor Resistente',
    description: 'Borracha natural, ideal para cães com mordida forte.',
    category: 'Brinquedos',
    price: 35.00,
    stock: 12,
    imageUrl: 'https://picsum.photos/200/200?random=2'
  },
  {
    id: '3',
    name: 'Cama Nuvem G',
    description: 'Conforto extremo para seu pet dormir nas nuvens.',
    category: 'Conforto',
    price: 120.00,
    stock: 3, // Low stock simulation
    imageUrl: 'https://picsum.photos/200/200?random=3'
  }
];

let ORDERS: Order[] = [
  {
    id: 'ORD-001',
    customerName: 'Carlos Silva',
    customerAddress: 'Rua das Flores, 123 - Centro, SP',
    total: 204.90,
    status: 'PENDING',
    items: [{ productName: 'Ração Premium', quantity: 1 }, { productName: 'Mordedor', quantity: 1 }],
    paymentMethod: 'PIX',
    createdAt: new Date().toISOString()
  },
  {
    id: 'ORD-002',
    customerName: 'Ana Souza',
    customerAddress: 'Av. Paulista, 1000 - Bela Vista, SP',
    total: 50.00,
    status: 'PICKING',
    items: [{ productName: 'Shampoo Pet', quantity: 2 }],
    paymentMethod: 'USDT',
    transactionHash: '0x123abc...789',
    createdAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: 'ORD-003',
    customerName: 'Roberto Lima',
    customerAddress: 'Rua Augusta, 500',
    total: 120.00,
    status: 'DELIVERING',
    items: [{ productName: 'Cama Nuvem G', quantity: 1 }],
    paymentMethod: 'CREDIT_CARD',
    createdAt: new Date(Date.now() - 172800000).toISOString()
  }
];

let SETTINGS: StoreSettings = {
  freeShippingThreshold: 200.00,
  cryptoWalletAddress: '0xWalletAddressHere123456789'
};

// Simulation Delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const adminService = {
  // Products
  getProducts: async (): Promise<Product[]> => {
    await delay(300);
    return [...PRODUCTS];
  },
  
  saveProduct: async (product: Omit<Product, 'id'> & { id?: string }): Promise<Product> => {
    await delay(500);
    if (product.id) {
      // Edit
      const index = PRODUCTS.findIndex(p => p.id === product.id);
      if (index !== -1) {
        PRODUCTS[index] = { ...PRODUCTS[index], ...product } as Product;
        return PRODUCTS[index];
      }
    } 
    // Create
    const newProduct: Product = {
      ...product,
      id: Math.random().toString(36).substr(2, 9),
      imageUrl: product.imageUrl || `https://picsum.photos/200/200?random=${Math.floor(Math.random() * 100)}`
    };
    PRODUCTS.push(newProduct);
    return newProduct;
  },

  deleteProduct: async (id: string): Promise<void> => {
    await delay(300);
    PRODUCTS = PRODUCTS.filter(p => p.id !== id);
  },

  // Orders
  getOrders: async (): Promise<Order[]> => {
    await delay(300);
    return [...ORDERS];
  },

  updateOrderStatus: async (id: string, status: OrderStatus): Promise<void> => {
    await delay(300);
    const order = ORDERS.find(o => o.id === id);
    if (order) {
      order.status = status;
    }
  },

  // Settings
  getSettings: async (): Promise<StoreSettings> => {
    await delay(200);
    return { ...SETTINGS };
  },

  updateSettings: async (newSettings: StoreSettings): Promise<StoreSettings> => {
    await delay(500);
    SETTINGS = { ...SETTINGS, ...newSettings };
    return SETTINGS;
  },

  // Dashboard Stats
  getDashboardStats: async () => {
    await delay(300);
    const today = new Date().toDateString();
    const salesToday = ORDERS.filter(o => new Date(o.createdAt).toDateString() === today)
                             .reduce((acc, curr) => acc + curr.total, 0);
    
    return {
      salesToday,
      pendingOrders: ORDERS.filter(o => o.status === 'PENDING').length,
      lowStockProducts: PRODUCTS.filter(p => p.stock < 5).length
    };
  }
};