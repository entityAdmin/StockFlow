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
  userId: string;
};

export type Sale = {
  id: string;
  createdAt: string;
  total: number;
  paymentMethod: string | null;
  userId: string;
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
};
