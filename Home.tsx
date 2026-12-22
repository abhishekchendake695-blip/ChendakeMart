import chilli from './chilli.jpg';
import { useState } from 'react';
import { ArrowRight, Leaf, Phone, ShoppingCart, Sprout, Truck, Wheat } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { canOrder, clampQty, useCart } from './Cart';
import { useCatalog } from './Catalog';
import { ProductGrid } from './ProductCard';
import { useToast } from './Toast';
import type { Product } from './types';
import { useSeo } from './useSeo';
import { callLink, money, waLink } from './format';

const reasons = [
  [Sprout, 'Our own farm', 'We grow what we sell.'],
  [Leaf, 'Freshly harvested', 'Picked and sorted for orders.'],
  [Wheat, 'Direct to you', 'No middlemen in between.'],
] as const;

const journey = [
  ['Choose', 'Pick your quantity, 50 KG or more.'],
  ['Confirm', 'Send the order on WhatsApp. We reply with price and delivery details.'],
  ['Harvest', 'Your chillies are picked and sorted.'],
  ['Deliver', 'Fresh produce reaches your doorstep.'],
] as const;

const faqs = [
  ['How do I order?', 'Choose the quantity, fill in your address and press Confirm on WhatsApp. Then press send in WhatsApp.'],
  ['When is my order confirmed?', 'After we reply on WhatsApp and accept it.'],
  ['What about delivery charges and area?', 'We confirm the area, charges and timing with you on WhatsApp before dispatch.'],
  ['How should I store chillies?', 'Keep them dry, in an open or paper bag inside the fridge.'],
] as const;

function Spotlight({ p }: { p: Product }) {
  const { add } = useCart();
  const toast = useToast();
  const [qty, setQty] = useState(p.min_order_kg);
  const choices = [...new Set([50, 100, 200, 500].map((n) => clampQty(p, n)))];
  return (
    <div className="spot">
      <img src={p.image_url} alt={p.name} loading="lazy" />
      <div className="spot-body">
        <p className="kicker">{p.category}</p>
        <h3>{p.name}</h3>
        <p>{p.description}</p>
        <p className="price">
          {money(p.price_per_kg)} {p.price_per_kg !== null && <span>/ KG</span>}
        </p>
        {canOrder(p) ? (
          <>
            <div className="chips" role="group" aria-label="Quantity">
              {choices.map((n) => (
                <button key={n} aria-pressed={n === qty} className={n === qty ? 'on' : ''} onClick={() => setQty(n)}>
                  {n} KG
                </button>
              ))}
            </div>
            <div className="row">
              <Link className="btn wa" to={`/checkout?product=${p.id}&qty=${qty}`}>
                <FaWhatsapp size={19} /> Order {qty} KG
              </Link>
              <button className="btn ghost" onClick={() => { add(p, qty); toast('Added to cart'); }}>
                <ShoppingCart size={17} /> Add to cart
              </button>
            </div>
          </>
        ) : (
          <p className="soldout">Currently unavailable</p>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  useSeo('Farm Fresh Green Chillies', 'Order fresh green chillies direct from our farm on WhatsApp.');
  const { products, loading } = useCatalog();

  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <p className="pill"><Leaf size={15} /> Farm Fresh – Direct From Our Farm</p>
            <h1>Fresh From Our Farm, <span>Straight To Your Home.</span></h1>
            <p>Enjoy farm-fresh produce, carefully harvested and delivered directly to your doorstep.</p>
            <div className="row">
              <Link className="btn lime" to="/shop">Shop Now <ArrowRight size={17} /></Link>
              <a className="btn glass" href={waLink('Hello ChendakeMart, I want to order fresh green chillies.')} target="_blank" rel="noreferrer">
                <FaWhatsapp size={19} /> Order on WhatsApp
              </a>
              <a className="btn glass" href={callLink}><Phone size={18} /> Call करा</a>
            </div>
          </div>
          <div className="hero-art">
            <img src={chilli} alt="Long fresh green chillies" width="720" height="538" />
          </div>
        </div>
      </section>

      <div className="wrap trust">
        {reasons.map(([Icon, title, text]) => (
          <div key={title}>
            <span><Icon size={24} /></span>
            <div><h3>{title}</h3><p>{text}</p></div>
          </div>
        ))}
      </div>

      <section className="wrap">
        <div className="head">
          <p className="kicker">Our harvest</p>
          <h2>Fresh from the field</h2>
        </div>
        {products.length === 1 ? <Spotlight p={products[0]!} /> : <ProductGrid products={products} loading={loading} />}
      </section>

      <section className="soft">
        <div className="wrap">
          <div className="head">
            <p className="kicker">How ordering works</p>
            <h2>From our farm to your kitchen</h2>
          </div>
          <ol className="journey">
            {journey.map(([title, text], i) => (
              <li key={title}>
                <b>{i + 1}</b>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap narrow">
        <div className="head">
          <p className="kicker">Help</p>
          <h2>Common questions</h2>
        </div>
        {faqs.map(([q, a]) => (
          <details key={q} className="faq">
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>

      <section className="wrap">
        <div className="cta">
          <div>
            <h2>Want fresh chillies?</h2>
            <p>Message us on WhatsApp for orders and feedback.</p>
          </div>
          <a className="btn lime" href={waLink('Hello ChendakeMart, I want to place an order.')} target="_blank" rel="noreferrer">
            <FaWhatsapp size={19} /> Chat on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
