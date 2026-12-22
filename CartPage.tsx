import chilli from './chilli.jpg';
import { Trash2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { clampQty, useCart } from './Cart';
import { useCatalog } from './Catalog';
import { useSeo } from './useSeo';
import { money, orderTotal } from './format';

export default function CartPage() {
  useSeo('Shopping Cart', 'Your ChendakeMart cart.');
  const { items, setQty, remove } = useCart();
  const { products, loading } = useCatalog();
  const lines = items.flatMap((i) => {
    const p = products.find((x) => x.id === i.productId);
    return p ? [{ p, quantity: clampQty(p, i.quantity), name: p.name, price: p.price_per_kg }] : [];
  });
  const total = orderTotal(lines);

  if (loading) return <div className="wrap"><div className="card skeleton" /></div>;
  if (!lines.length)
    return (
      <div className="wrap empty">
        <h1>Your cart is empty</h1>
        <Link className="btn" to="/shop">Shop Now</Link>
      </div>
    );

  return (
    <section className="wrap narrow">
      <h1>Shopping Cart</h1>
      {lines.map(({ p, quantity }) => (
        <div key={p.id} className="line">
          <img src={p.image_url || chilli} alt="" />
          <div className="grow">
            <b>{p.name}</b>
            <div>{money(p.price_per_kg)}</div>
          </div>
          <div className="stepper">
            <button aria-label="Decrease" onClick={() => setQty(p, quantity - 10)}>−</button>
            <b>{quantity} KG</b>
            <button aria-label="Increase" onClick={() => setQty(p, quantity + 10)}>+</button>
          </div>
          <b>{p.price_per_kg === null ? '—' : money(p.price_per_kg * quantity)}</b>
          <button className="icon" aria-label={`Remove ${p.name}`} onClick={() => remove(p.id)}>
            <Trash2 size={18} />
          </button>
        </div>
      ))}
      <p className="total">Total: {total === null ? 'Confirmed on WhatsApp' : money(total)}</p>
      <Link className="btn wa wide" to="/checkout">
        <FaWhatsapp size={19} /> Checkout &amp; order on WhatsApp
      </Link>
    </section>
  );
}
