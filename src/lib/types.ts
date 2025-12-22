export type Product = {
  id: string;
  createdAt: string;
  name: string;
  description: string | null;
  sku: string | null;
  stock: number;
  price: number;
  category: string | null;
  imageUrl: string | null;
  shopId: string; // Products belong to shops, not individual users
  userId: string; // Keep userId for ownership tracking
};

export type Sale = {
  id: string;
  createdAt: string;
  total: number;
  paymentMethod: string | null;
  shopId: string; // Sales belong to shops
  userId: string; // Keep userId for who created the sale
  saleItems: SaleItem[];
};

export type SaleItem = {
    id: string;
    saleId: string;
    productId: string;
    quantity: number;
    price: number;
};

export type UserRole = 'admin' | 'staff' | 'client';

export type UserProfile = {
  id: string;
  fullName: string | null;
  avatarUrl: string | null;
  role: UserRole;
  shopId: string | null; // Unique identifier for each client's shop
  shopName: string | null; // Name of the shop/business
};
