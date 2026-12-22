import chilli from './chilli.jpg';
import { ShoppingCart } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { canOrder, useCart } from './Cart';
import { useToast } from './Toast';
import type { Product } from './types';
import { money, slugify } from './format';

export function ProductCard({ product: p }: { product: Product }) {
  const { add } = useCart();
  const toast = useToast();
  const url = `/product/${slugify(p.name)}`;
  return (
    <article className="card">
      <Link to={url} className="card-img">
        <img src={p.image_url || chilli} alt={p.name} loading="lazy" />
      </Link>
      <div className="card-body">
        <small>{p.category}</small>
        <h3>
          <Link to={url}>{p.name}</Link>
        </h3>
        <p className="price">
          {money(p.price_per_kg)} {p.price_per_kg !== null && <span>/ KG</span>}
        </p>
        {canOrder(p) ? (
          <div className="row">
            <button className="btn" onClick={() => { add(p); toast(`${p.name} added to cart`); }}>
              <ShoppingCart size={16} /> Add
            </button>
            <Link className="btn wa" to={`/checkout?product=${p.id}&qty=${p.min_order_kg}`}>
              <FaWhatsapp size={19} /> WhatsApp
            </Link>
          </div>
        ) : (
          <p className="soldout">Currently unavailable</p>
        )}
      </div>
    </article>
  );
}

export function ProductGrid({ products, loading }: { products: Product[]; loading: boolean }) {
  if (loading)
    return (
      <div className="grid">
        {[1, 2, 3].map((n) => (
          <div key={n} className="card skeleton" />
        ))}
      </div>
    );
  if (!products.length) return <p className="empty">No products found.</p>;
  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
