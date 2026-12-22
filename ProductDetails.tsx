import chilli from './chilli.jpg';
import { ShoppingCart } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { canOrder, clampQty, maxQty, useCart } from './Cart';
import { useCatalog } from './Catalog';
import { useToast } from './Toast';
import { useSeo } from './useSeo';
import { money, slugify } from './format';

export default function ProductDetails() {
  const { slug } = useParams();
  const { products, loading } = useCatalog();
  const { add } = useCart();
  const toast = useToast();
  const [qty, setQty] = useState(0);
  const p = products.find((x) => slugify(x.name) === slug);
  useSeo(p?.name ?? 'Product', p?.description ?? 'Farm-fresh produce');

  if (loading) return <div className="wrap"><div className="card skeleton" /></div>;
  if (!p) return <div className="wrap empty">Product not found. <Link to="/shop">Back to shop</Link></div>;
  const q = clampQty(p, qty || p.min_order_kg);

  return (
    <section className="wrap split">
      <img className="big" src={p.image_url || chilli} alt={p.name} />
      <div>
        <small>{p.category}</small>
        <h1>{p.name}</h1>
        <p className="price">{money(p.price_per_kg)} {p.price_per_kg !== null && <span>/ KG</span>}</p>
        <p>{p.description}</p>
        {canOrder(p) ? (
          <>
            <p>Order {p.min_order_kg}–{maxQty(p)} KG</p>
            <div className="stepper">
              <button aria-label="Decrease" onClick={() => setQty(clampQty(p, q - 10))}>−</button>
              <b>{q} KG</b>
              <button aria-label="Increase" onClick={() => setQty(clampQty(p, q + 10))}>+</button>
            </div>
            <div className="row">
              <button className="btn" onClick={() => { add(p, q); toast('Added to cart'); }}>
                <ShoppingCart size={16} /> Add to cart
              </button>
              <Link className="btn wa" to={`/checkout?product=${p.id}&qty=${q}`}>
                <FaWhatsapp size={19} /> Order on WhatsApp
              </Link>
            </div>
          </>
        ) : (
          <p className="soldout">Currently unavailable</p>
        )}
      </div>
    </section>
  );
}
