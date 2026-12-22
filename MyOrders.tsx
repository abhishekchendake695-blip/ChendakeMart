import { Link } from 'react-router-dom';
import { useSeo } from './useSeo';
import { getMyOrders } from './orders';
import { money } from './format';

export default function MyOrders() {
  useSeo('My Orders', 'Order requests made from this device.');
  const orders = getMyOrders();
  return (
    <section className="wrap narrow">
      <h1>My Orders</h1>
      <p className="panel">Order requests made from this device. Confirmation and delivery updates come in your WhatsApp chat.</p>
      {!orders.length && (
        <p className="empty">
          No orders yet. <Link to="/shop">Go to shop</Link>
        </p>
      )}
      {orders.map((o) => (
        <div key={o.id} className="panel">
          <b>{new Date(o.created_at).toLocaleDateString('en-IN')}</b>
          {o.items.map((i) => (
            <p key={i.name}>{i.name} × {i.quantity} KG</p>
          ))}
          <b>{money(o.total_amount)}</b>
        </div>
      ))}
    </section>
  );
}
