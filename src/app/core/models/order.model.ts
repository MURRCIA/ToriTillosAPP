export type OrderStatus = 'delivered' | 'processing' | 'shipped' | 'cancelled';

export interface OrderItem {
  productId: number;
  name: string;
  brand: string;
  image: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  status: OrderStatus;
  total: number;
  items: OrderItem[];
}
