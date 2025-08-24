export interface InventoryItem {
  id: string;
  name: string;
  description: string;
  barcode: string;
  category: string;
  quantity: number;
  quantityType: 'units' | 'kg' | 'liters' | 'meters';
  minThreshold: number;
  imageUrl: string;
  lastUpdated: string;
}

export interface Student {
  id: string;
  name: string;
  qrCode: string;
}

export interface AppUser {
  id: string;
  email: string;
  role: 'admin' | 'storekeeper';
}

export interface CheckoutLog {
  id: string;
  studentId: string;
  itemId: string;
  quantity: number;
  date: string;
  storeKeeperId: string;
}
