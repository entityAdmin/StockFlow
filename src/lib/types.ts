export type Product = {
  id: string;
  name: string;
  sku: string;
  stock: number;
  price: number;
  category: string;
  imageUrl: string;
  imageHint: string;
  description: string;
};

export type Sale = {
  id: string;
  date: string;
  items: { productId: string; quantity: number; price: number }[];
  total: number;
  paymentMethod: 'Card' | 'Cash' | 'Mobile';
};

export type UserRole = 'admin' | 'staff';

export type User = {
  name: string;
  email: string;
  avatarUrl: string;
  role: UserRole;
};
