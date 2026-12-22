import { useSearchParams } from 'react-router-dom';
import { ProductGrid } from './ProductCard';
import { useCatalog } from './Catalog';
import { useSeo } from './useSeo';

export default function Shop() {
  useSeo('Shop', 'Browse farm-fresh vegetables from ChendakeMart.');
  const { products, loading, error } = useCatalog();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const category = params.get('category') ?? '';
  const sort = params.get('sort') ?? '';

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const list = products.filter(
    (p) => p.name.toLowerCase().includes(q.toLowerCase()) && (!category || p.category === category),
  );
  if (sort) list.sort((a, b) => ((a.price_per_kg ?? 0) - (b.price_per_kg ?? 0)) * (sort === 'low' ? 1 : -1));

  return (
    <section className="wrap">
      <h1>Shop</h1>
      <div className="filters">
        <input aria-label="Search" placeholder="Search products" value={q} onChange={(e) => set('q', e.target.value)} />
        <select aria-label="Category" value={category} onChange={(e) => set('category', e.target.value)}>
          <option value="">All categories</option>
          {[...new Set(products.map((p) => p.category))].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select aria-label="Sort by price" value={sort} onChange={(e) => set('sort', e.target.value)}>
          <option value="">Default order</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>
      {error ? <p className="empty">{error}</p> : <ProductGrid products={list} loading={loading} />}
    </section>
  );
}
