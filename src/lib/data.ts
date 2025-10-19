import type { Product, Sale, User } from './types';

export const users: { [key: string]: User } = {
  admin: {
    name: 'Admin User',
    email: 'admin@stockflow.com',
    avatarUrl: 'https://i.pravatar.cc/150?u=admin',
    role: 'admin',
  },
  staff: {
    name: 'Staff User',
    email: 'staff@stockflow.com',
    avatarUrl: 'https://i.pravatar.cc/150?u=staff',
    role: 'staff',
  },
};

export const products: Product[] = [
  {
    id: 'ergonomic-chair',
    name: 'Ergonomic Chair',
    sku: 'SKU-CH-001',
    stock: 25,
    price: 350.0,
    category: 'Furniture',
    imageUrl: 'https://picsum.photos/seed/1/400/400',
    imageHint: 'office chair',
    description: 'A comfortable and stylish ergonomic office chair designed for long hours of work. Features adjustable height, lumbar support, and breathable mesh back.',
  },
  {
    id: 'wireless-keyboard',
    name: 'Wireless Keyboard',
    sku: 'SKU-KB-002',
    stock: 8,
    price: 120.0,
    category: 'Electronics',
    imageUrl: 'https://picsum.photos/seed/2/400/400',
    imageHint: 'wireless keyboard',
    description: 'A sleek and responsive mechanical wireless keyboard with customizable RGB backlighting. Connects via Bluetooth or USB-C.',
  },
  {
    id: 'desk-lamp',
    name: 'LED Desk Lamp',
    sku: 'SKU-LP-003',
    stock: 50,
    price: 60.0,
    category: 'Lighting',
    imageUrl: 'https://picsum.photos/seed/3/400/400',
    imageHint: 'desk lamp',
    description: 'A modern LED desk lamp with adjustable brightness and color temperature. Includes a built-in USB charging port for your devices.',
  },
  {
    id: 'noise-cancelling-headphones',
    name: 'Noise-Cancelling Headphones',
    sku: 'SKU-HP-004',
    stock: 15,
    price: 250.0,
    category: 'Electronics',
    imageUrl: 'https://picsum.photos/seed/4/400/400',
    imageHint: 'headphones',
    description: 'Immerse yourself in sound with these over-ear noise-cancelling headphones. Features high-fidelity audio, 30-hour battery life, and a comfortable fit.',
  },
  {
    id: 'smart-mug',
    name: 'Smart Mug',
    sku: 'SKU-MG-005',
    stock: 4,
    price: 130.0,
    category: 'Kitchenware',
    imageUrl: 'https://picsum.photos/seed/5/400/400',
    imageHint: 'smart mug',
    description: 'Keep your coffee or tea at the perfect temperature with this temperature-controlled smart mug. Control it with your smartphone.',
  },
  {
    id: 'standing-desk',
    name: 'Adjustable Standing Desk',
    sku: 'SKU-DK-006',
    stock: 12,
    price: 500.0,
    category: 'Furniture',
    imageUrl: 'https://picsum.photos/seed/6/400/400',
    imageHint: 'standing desk',
    description: 'Switch between sitting and standing with this electric adjustable standing desk. Features a spacious work surface and memory presets.',
  },
];

export const sales: Sale[] = [
  {
    id: 'SALE-001',
    date: '2024-07-22T10:30:00Z',
    items: [
      { productId: 'ergonomic-chair', quantity: 1, price: 350.0 },
      { productId: 'wireless-keyboard', quantity: 1, price: 120.0 },
    ],
    total: 470.0,
    paymentMethod: 'Card',
  },
  {
    id: 'SALE-002',
    date: '2024-07-21T14:00:00Z',
    items: [{ productId: 'desk-lamp', quantity: 2, price: 60.0 }],
    total: 120.0,
    paymentMethod: 'Cash',
  },
  {
    id: 'SALE-003',
    date: '2024-07-20T11:45:00Z',
    items: [{ productId: 'noise-cancelling-headphones', quantity: 1, price: 250.0 }],
    total: 250.0,
    paymentMethod: 'Mobile',
  },
];

export const salesDataForChart = [
  { date: 'Jan', sales: 4000 },
  { date: 'Feb', sales: 3000 },
  { date: 'Mar', sales: 5000 },
  { date: 'Apr', sales: 4500 },
  { date: 'May', sales: 6000 },
  { date: 'Jun', sales: 5500 },
  { date: 'Jul', sales: 7000 },
];
