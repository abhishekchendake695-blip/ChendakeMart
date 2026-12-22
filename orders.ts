import type { Order, OrderLine, PaymentMethod } from './types';
import { orderTotal } from './format';

const KEY = 'cm-orders';

/** Order history is kept only in this browser; the real order is the WhatsApp message. */
export function getMyOrders(): Order[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]') as Order[];
  } catch {
    return [];
  }
}

export function rememberOrder(lines: OrderLine[], payment: PaymentMethod) {
  const order: Order = {
    id: String(Date.now()),
    created_at: new Date().toISOString(),
    payment_method: payment,
    total_amount: orderTotal(lines),
    items: lines.map(({ name, quantity }) => ({ name, quantity })),
  };
  try {
    localStorage.setItem(KEY, JSON.stringify([order, ...getMyOrders()].slice(0, 30)));
  } catch {
    /* storage unavailable */
  }
}
