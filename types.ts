export interface Product {
  id: string;
  name: string;
  description: string;
  price_per_kg: number | null;
  stock_quantity: number | null;
  image_url: string;
  category: string;
  is_available: boolean;
  min_order_kg: number;
  max_order_kg: number;
  created_at: string;
}
export interface CartItem {
  productId: string;
  quantity: number;
}
export interface Customer {
  name: string;
  phone: string;
  address: string;
  city: string;
  district: string;
  pincode: string;
  notes: string;
}
export type PaymentMethod = 'whatsapp' | 'cod' | 'upi';
export interface OrderLine {
  name: string;
  quantity: number;
  price: number | null;
}
export interface Order {
  id: string;
  created_at: string;
  payment_method: PaymentMethod;
  total_amount: number | null;
  items: { name: string; quantity: number }[];
}
export interface Settings {
  cod_enabled: boolean;
  upi_id: string;
  farm_address: string;
  delivery_info: string;
}
