import chilli from './chilli.jpg';
import { ArrowRight, CheckCircle2, Leaf, PackagePlus, Sprout, Truck, Wheat, ShoppingBasket } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductGrid } from './ProductCard';
import { useCatalog } from './Catalog';
import { useSeo } from './useSeo';
import { waLink } from './format';

const steps = [
  [ShoppingBasket, 'Select Product'],
  [PackagePlus, 'Add To Cart'],
  [CheckCircle2, 'Check Out'],
  [Truck, 'Delivery'],
] as const;

const reasons = [
  [Sprout, 'Our own farm', 'We grow what we sell, so you know exactly where it comes from.'],
  [Leaf, 'Freshly harvested', 'Chillies are picked and sorted for your order.'],
  [Wheat, 'Direct to you', 'No middlemen between our field and your kitchen.'],
] as const;

const faqs = [
  ['How do I order?', 'Choose the quantity, fill in your address and press Confirm on WhatsApp. Then press send in WhatsApp.'],
  ['When is my order confirmed?', 'After we reply on WhatsApp and accept it.'],
  ['What about delivery charges and area?', 'We confirm the area, charges and timing with you on WhatsApp before dispatch.'],
] as const;

export default function Home() {
  useSeo('Farm Fresh Green Chillies', 'Order fresh green chillies direct from our farm on WhatsApp.');
  const { products, loading, error } = useCatalog();
  const [tab, setTab] = useState<'featured' | 'latest'>('featured');
  const shown = (
    tab === 'featured'
      ? products.filter((p) => p.is_available)
      : [...products].sort((a, b) => b.created_at.localeCompare(a.created_at))
  ).slice(0, 4);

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
            </div>
          </div>
          <div className="hero-art">
            <img src={chilli} alt="Long fresh green chillies" width="720" height="538" />
            <span className="chip c1"><Sprout size={18} /> Grown on our farm</span>
            <span className="chip c2"><Truck size={18} /> Farm to doorstep</span>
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

      <ol className="wrap steps" aria-label="How ordering works">
        {steps.map(([Icon, label], i) => (
          <li key={label} className={i % 2 ? 'up' : ''}>
            <span><Icon size={28} /></span>
            {label}
          </li>
        ))}
      </ol>

      <section className="wrap center">
        <p className="kicker">Our harvest</p>
        <h2>Fresh From The Field</h2>
        <div className="tabs">
          {(['featured', 'latest'] as const).map((t) => (
            <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>
              {t === 'featured' ? 'Featured' : 'Latest'}
            </button>
          ))}
        </div>
        {error ? <p className="empty">{error}</p> : <ProductGrid products={shown} loading={loading} />}
      </section>

      <section className="wrap story">
        <div className="story-art"><img src={chilli} alt="Fresh green chillies" loading="lazy" /></div>
        <div>
          <p className="kicker">About our farm</p>
          <h2>From Our Farm To Your Kitchen</h2>
          <p className="lead">ChendakeMart is our farm’s own shop. We start with green chillies and will add more vegetables as we harvest them.</p>
          <ul className="ticks">
            {['You buy directly from the grower', 'Order in KG, confirm on WhatsApp', 'Report any problem the same day'].map((t) => (
              <li key={t}><CheckCircle2 size={19} /> {t}</li>
            ))}
          </ul>
          <Link className="btn" to="/about">Know our farm <ArrowRight size={17} /></Link>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Freshness &amp; Quality</h2>
          <p>Store chillies dry, in an open or paper bag inside the fridge. Check your order on delivery and tell us on WhatsApp the same day if anything is wrong.</p>
        </div>
      </section>

      <section className="wrap center">
        <h2>Customer Reviews</h2>
        <p className="lead">Ordered from us? Tell us how it was.</p>
        <a className="btn wa" href={waLink('My feedback for ChendakeMart: ')} target="_blank" rel="noreferrer">
          <FaWhatsapp size={19} /> Share feedback on WhatsApp
        </a>
      </section>

      <section className="wrap narrow">
        <h2 className="mid">Common Questions</h2>
        {faqs.map(([q, a]) => (
          <details key={q} className="faq">
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
