import { config } from './env';
import type { Customer, OrderLine, PaymentMethod } from './types';

export const money = (n: number | null): string =>
  n === null ? 'Price on WhatsApp' : `₹${n.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

export const slugify = (s: string): string =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const orderTotal = (lines: OrderLine[]): number | null =>
  lines.every((l) => l.price !== null)
    ? lines.reduce((sum, l) => sum + (l.price ?? 0) * l.quantity, 0)
    : null;

export const waLink = (text: string): string =>
  `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(text)}`;

export function orderMessage(
  c: Customer,
  lines: OrderLine[],
  payment: PaymentMethod,
): string {
  const total = orderTotal(lines);
  const items = lines
    .map((l) => `Product: ${l.name}\nQuantity: ${l.quantity} KG\nPrice per KG: ${money(l.price)}`)
    .join('\n\n');
  return [
    'CHENDAKEMART – NEW ORDER',
    '',
    `Customer Name: ${c.name}`,
    `Mobile Number: ${c.phone}`,
    '',
    items,
    '',
    `Total Amount: ${total === null ? 'Please confirm' : money(total)}`,
    `Payment: ${{ whatsapp: 'Confirm on WhatsApp', cod: 'Cash on Delivery', upi: 'UPI (not yet verified)' }[payment]}`,
    `Delivery Address: ${c.address}, ${c.city}, Dist. ${c.district} - ${c.pincode}`,
    `Additional Instructions: ${c.notes || '-'}`,
  ].join('\n');
}

export type Errors = Partial<Record<keyof Customer, string>>;

export function validateCustomer(c: Customer): Errors {
  const e: Errors = {};
  if (c.name.trim().length < 2) e.name = 'Enter your full name';
  if (!/^[6-9]\d{9}$/.test(c.phone)) e.phone = 'Enter a 10-digit mobile number';
  if (c.address.trim().length < 8) e.address = 'Enter the complete address';
  if (!c.city.trim()) e.city = 'Enter village or city';
  if (!c.district.trim()) e.district = 'Enter district';
  if (!/^\d{6}$/.test(c.pincode)) e.pincode = 'Enter a 6-digit pincode';
  return e;
}
