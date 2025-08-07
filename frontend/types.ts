
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  unit: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export enum OrderStatus {
  Pending = 'Pending',
  Confirmed = 'Confirmed',
  OutOfDelivery = 'Out for Delivery',
  Delivered = 'Delivered',
  Cancelled = 'Cancelled'
}

export enum SubscriptionFrequency {
    Daily = 'Daily',
    Weekly = 'Weekly',
    Monthly = 'Monthly'
}

export interface Subscription {
    id: string;
    userId: string;
    items: { productId: string; quantity: number }[];
    frequency: SubscriptionFrequency;
    nextDelivery: string; // ISO Date string
    isActive: boolean;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  orderDate: string; // ISO Date string
  deliveryAddress: string;
  subscription?: {
      frequency: SubscriptionFrequency;
  }
}

export interface User {
  id: string;
  phone: string;
  name: string;
  address: string;
}