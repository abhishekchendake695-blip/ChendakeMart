import { MessageCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { canOrder, clampQty, useCart } from './Cart';
import { useCatalog } from './Catalog';
import { useSeo } from './useSeo';
import { rememberOrder } from './orders';
import type { Customer, PaymentMethod } from './types';
import { money, orderMessage, orderTotal, validateCustomer, waLink, type Errors } from './format';

const blank: Customer = { name: '', phone: '', address: '', city: '', district: '', pincode: '', notes: '' };
const fields: [keyof Customer, string, string][] = [
  ['name', 'Full name', 'name'],
  ['phone', 'Mobile number', 'tel-national'],
  ['address', 'Complete delivery address', 'street-address'],
  ['city', 'Village / City', 'address-level2'],
  ['district', 'District', 'address-level1'],
  ['pincode', 'Pincode', 'postal-code'],
  ['notes', 'Additional instructions (optional)', 'off'],
];

export default function Checkout() {
  useSeo('Checkout', 'Confirm your ChendakeMart order on WhatsApp.');
  const { items, clear } = useCart();
  const { products, settings, loading } = useCatalog();
  const [params] = useSearchParams();
  const [form, setForm] = useState(blank);
  const [errors, setErrors] = useState<Errors>({});
  const [payment, setPayment] = useState<PaymentMethod>('whatsapp');
  const [directQty, setDirectQty] = useState(Number(params.get('qty')) || 0);
  const [sent, setSent] = useState('');

  const directId = params.get('product');
  const source = directId ? [{ productId: directId, quantity: directQty }] : items;
  const chosen = source.flatMap((i) => {
    const p = products.find((x) => x.id === i.productId);
    return p && canOrder(p) ? [{ p, quantity: clampQty(p, i.quantity), name: p.name, price: p.price_per_kg }] : [];
  });
  const total = orderTotal(chosen);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateCustomer(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    const link = waLink(orderMessage(form, chosen, payment));
    rememberOrder(chosen, payment);
    setSent(link);
    if (!directId) clear();
    window.location.assign(link);
  };

  if (sent)
    return (
      <div className="wrap empty">
        <h1>One last step</h1>
        <p>Press send in WhatsApp to confirm your order.</p>
        <a className="btn wa" href={sent}>Open WhatsApp again</a>
      </div>
    );
  if (loading) return <div className="wrap"><div className="card skeleton" /></div>;
  if (!chosen.length)
    return <div className="wrap empty"><h1>Nothing to check out</h1><Link className="btn" to="/shop">Go to shop</Link></div>;

  const upiLink = `upi://pay?pa=${encodeURIComponent(settings.upi_id)}&pn=ChendakeMart&cu=INR${total ? `&am=${total.toFixed(2)}` : ''}`;

  return (
    <section className="wrap split">
      <form onSubmit={submit} noValidate>
        <h1>Checkout</h1>
        {fields.map(([key, label, auto]) => (
          <label key={key} className="field">
            {label}
            {key === 'address' || key === 'notes' ? (
              <textarea rows={2} maxLength={300} autoComplete={auto} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
            ) : (
              <input
                maxLength={key === 'phone' ? 10 : key === 'pincode' ? 6 : 80}
                inputMode={key === 'phone' || key === 'pincode' ? 'numeric' : 'text'}
                autoComplete={auto}
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                aria-invalid={!!errors[key]}
              />
            )}
            {errors[key] && <em role="alert">{errors[key]}</em>}
          </label>
        ))}
        <label className="field">
          Payment
          <select value={payment} onChange={(e) => setPayment(e.target.value as PaymentMethod)}>
            <option value="whatsapp">Confirm on WhatsApp</option>
            {settings.cod_enabled && <option value="cod">Cash on Delivery</option>}
            {settings.upi_id && <option value="upi">UPI</option>}
          </select>
        </label>
        {payment === 'upi' && (
          <p className="panel">
            UPI ID: <b>{settings.upi_id}</b> · <a href={upiLink}>Open UPI app</a>
            <br />Payment counts only after we verify it. Send the screenshot on WhatsApp.
          </p>
        )}
        <button className="btn wa wide">
          <MessageCircle size={16} /> Confirm on WhatsApp
        </button>
      </form>
      <aside className="panel">
        <h2>Order summary</h2>
        {chosen.map((c) => (
          <p key={c.p.id}>
            {c.name} × {c.quantity} KG <b>{c.price === null ? '' : money(c.price * c.quantity)}</b>
          </p>
        ))}
        {directId && (
          <label className="field">
            Quantity (KG)
            <input type="number" min={chosen[0]?.p.min_order_kg} max={chosen[0]?.p.max_order_kg} value={directQty || chosen[0]?.quantity} onChange={(e) => setDirectQty(Number(e.target.value))} />
          </label>
        )}
        <p className="total">{total === null ? 'Total confirmed on WhatsApp' : `Total: ${money(total)}`}</p>
      </aside>
    </section>
  );
}
