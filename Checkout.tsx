import { useState, type FormEvent } from 'react';
import { Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Link, useSearchParams } from 'react-router-dom';
import { canOrder, clampQty, maxQty, useCart } from './Cart';
import { useCatalog } from './Catalog';
import { useSeo } from './useSeo';
import { rememberOrder } from './orders';
import type { Customer, PaymentMethod } from './types';
import { callLink, money, orderMessage, orderTotal, validateCustomer, waLink, type Errors } from './format';

const blank: Customer = { name: '', phone: '', address: '', city: '', district: '', pincode: '', notes: '' };
const SAVED = 'cm-customer';

const loadCustomer = (): Customer => {
  try {
    return { ...blank, ...(JSON.parse(localStorage.getItem(SAVED) ?? '{}') as Partial<Customer>), notes: '' };
  } catch {
    return blank;
  }
};

const fields = [
  ['name', 'नाव / Name', 'name', 'text', 80],
  ['phone', 'मोबाईल नंबर / Mobile', 'tel-national', 'numeric', 18],
  ['city', 'गाव / शहर / Village', 'address-level2', 'text', 80],
  ['address', 'पूर्ण पत्ता (ऐच्छिक) / Address', 'street-address', 'text', 200],
] as const;

export default function Checkout() {
  useSeo('Checkout', 'Confirm your ChendakeMart order on WhatsApp.');
  const { items, clear } = useCart();
  const { products, settings } = useCatalog();
  const [params] = useSearchParams();
  const [form, setForm] = useState(loadCustomer);
  const [errors, setErrors] = useState<Errors>({});
  const [payment, setPayment] = useState<PaymentMethod>('whatsapp');
  const [directQty, setDirectQty] = useState(params.get('qty') ?? '');
  const [sent, setSent] = useState('');

  const directId = params.get('product');
  const source = directId ? [{ productId: directId, quantity: Number(directQty) }] : items;
  const chosen = source.flatMap((i) => {
    const p = products.find((x) => x.id === i.productId);
    return p && canOrder(p) ? [{ p, quantity: clampQty(p, i.quantity), name: p.name, price: p.price_per_kg }] : [];
  });
  const total = orderTotal(chosen);
  const first = chosen[0];

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateCustomer(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    const link = waLink(orderMessage(form, chosen, payment));
    try {
      localStorage.setItem(SAVED, JSON.stringify(form));
    } catch {
      /* storage unavailable */
    }
    rememberOrder(chosen, payment);
    setSent(link);
    if (!directId) clear();
    window.location.assign(link);
  };

  if (sent)
    return (
      <div className="wrap empty">
        <h1>शेवटची एक step</h1>
        <p>WhatsApp मध्ये <b>Send</b> दाबा, मग order आम्हाला मिळेल.</p>
        <a className="btn wa" href={sent}><FaWhatsapp size={19} /> WhatsApp उघडा</a>
      </div>
    );
  if (!first)
    return <div className="wrap empty"><h1>Cart रिकामी आहे</h1><Link className="btn" to="/shop">Shop</Link></div>;

  return (
    <section className="wrap order">
      <h1>Order करा</h1>
      <form onSubmit={submit} noValidate className="order-card">
        {directId ? (
          <div className="field">
            किती KG? ({first.name})
            <div className="chips">
              {[50, 100, 200, 500].map((n) => (
                <button type="button" key={n} className={first.quantity === clampQty(first.p, n) ? 'on' : ''} onClick={() => setDirectQty(String(n))}>
                  {n} KG
                </button>
              ))}
            </div>
            <input type="number" inputMode="numeric" aria-label="Quantity in KG" min={first.p.min_order_kg} max={maxQty(first.p)}
              value={directQty} onChange={(e) => setDirectQty(e.target.value)} onBlur={() => setDirectQty(String(first.quantity))} />
          </div>
        ) : (
          chosen.map((c) => <p key={c.p.id}><b>{c.name} × {c.quantity} KG</b></p>)
        )}

        {fields.map(([key, label, auto, mode, max]) => (
          <label key={key} className="field">
            {label}
            <input
              maxLength={max}
              inputMode={mode}
              autoComplete={auto}
              value={form[key]}
              aria-invalid={!!errors[key]}
              onChange={(e) =>
                setForm({ ...form, [key]: key === 'phone' ? e.target.value.replace(/\D/g, '').slice(-10) : e.target.value })
              }
            />
            {errors[key] && <em role="alert">{errors[key]}</em>}
          </label>
        ))}

        {(settings.cod_enabled || settings.upi_id) && (
          <label className="field">
            Payment
            <select value={payment} onChange={(e) => setPayment(e.target.value as PaymentMethod)}>
              <option value="whatsapp">WhatsApp वर ठरवू</option>
              {settings.cod_enabled && <option value="cod">Cash on Delivery</option>}
              {settings.upi_id && <option value="upi">UPI</option>}
            </select>
          </label>
        )}
        {payment === 'upi' && (
          <p className="panel">UPI ID: <b>{settings.upi_id}</b><br />आम्ही तपासल्यावरच payment मिळाले असे धरले जाईल.</p>
        )}

        <p className="total">{total === null ? 'भाव WhatsApp वर कळवू' : `एकूण: ${money(total)}`}</p>
        <button className="btn wa wide"><FaWhatsapp size={20} /> WhatsApp वर Order पाठवा</button>
        <a className="btn ghost wide call" href={callLink}><Phone size={18} /> फोन करून Order द्या</a>
      </form>
    </section>
  );
}
