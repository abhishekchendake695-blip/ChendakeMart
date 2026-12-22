import chilli from './chilli.jpg';
import type { Product, Settings } from './types';

// भाव, उपलब्धता आणि माहिती इथे बदला. GitHub वर Commit केल्यावर Vercel आपोआप update करते.
export const products: Product[] = [
  {
    id: 'fresh-green-chilli',
    name: 'Fresh Green Chilli',
    description: 'Freshly harvested long green chillies, direct from our own farm.',
    price_per_kg: null, // भाव: उदा. 60  (null = "Price on WhatsApp")
    stock_quantity: null, // शिल्लक KG (null = मर्यादा नाही)
    image_url: chilli,
    category: 'Vegetables',
    is_available: true, // संपली तर false
    min_order_kg: 50,
    max_order_kg: 5000,
    created_at: '2026-01-01',
  },
];

export const settings: Settings = {
  cod_enabled: false, // Cash on Delivery देत असाल तर true
  upi_id: '', // उदा. 'name@bank'
  farm_address: '',
  delivery_info: 'Delivery area, charges and timing are confirmed with you on WhatsApp.',
};
