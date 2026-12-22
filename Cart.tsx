import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { CartItem, Product } from './types';

interface Cart {
  items: CartItem[];
  add: (p: Product, qty?: number) => void;
  setQty: (p: Product, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
}
const Ctx = createContext<Cart | null>(null);

export function useCart(): Cart {
  const v = useContext(Ctx);
  if (!v) throw new Error('CartProvider missing');
  return v;
}

export const maxQty = (p: Product) => Math.min(p.max_order_kg, p.stock_quantity ?? p.max_order_kg);
export const canOrder = (p: Product) => p.is_available && maxQty(p) >= p.min_order_kg;
export const clampQty = (p: Product, q: number) =>
  Math.min(maxQty(p), Math.max(p.min_order_kg, Number.isFinite(q) ? q : p.min_order_kg));

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('cm-cart') ?? '[]') as CartItem[];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem('cm-cart', JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items]);

  const upsert = (id: string, quantity: number) =>
    setItems((list) =>
      list.some((i) => i.productId === id)
        ? list.map((i) => (i.productId === id ? { ...i, quantity } : i))
        : [...list, { productId: id, quantity }],
    );

  const value: Cart = {
    items,
    add: (p, qty = p.min_order_kg) => {
      const current = items.find((i) => i.productId === p.id)?.quantity ?? 0;
      upsert(p.id, clampQty(p, current + qty));
    },
    setQty: (p, qty) => upsert(p.id, clampQty(p, qty)),
    remove: (id) => setItems((l) => l.filter((i) => i.productId !== id)),
    clear: () => setItems([]),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
