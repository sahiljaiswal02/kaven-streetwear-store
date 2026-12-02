export type CategorySlug =
  | 'all'
  | 'hoodies'
  | 'knitwear'
  | 't-shirts'
  | 'outerwear'
  | 'accessories';

export interface ColorOption {
  name: string;
  hex: string;
  image?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  category: Exclude<CategorySlug, 'all'>;
  categoryLabel: string;
  description: string;
  fabricDetails: string;
  fitNotes: string;
  image: string;
  colors: ColorOption[];
  sizes: string[];
  isNewArrival?: boolean;
  badge?: string;
  stockCount?: number;
}

export interface CategoryCard {
  slug: Exclude<CategorySlug, 'all'>;
  name: string;
  description: string;
  image: string;
}

export interface CartItem {
  id: string; // composite key: productId-color-size
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  selectedColor: ColorOption;
  selectedSize: string;
  quantity: number;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface Order {
  id: string;
  createdAt: string;
  status: 'Confirmed' | 'Preparing Shipment' | 'Dispatched';
  items: CartItem[];
  subtotal: number;
  discount: number;
  promoCode?: string;
  shippingCost: number;
  shippingMethod: 'standard' | 'express';
  tax: number;
  total: number;
  shippingAddress: ShippingAddress;
  paymentLast4: string;
  paymentMethod: 'card' | 'express_pay' | 'cod';
  estimatedDelivery: string;
}
