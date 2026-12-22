import favicon from './favicon.svg';
import { Home, LayoutGrid, Leaf, Menu, Store, Moon, Search, ShoppingCart, Sun, X, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useEffect, useState, type FormEvent } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from './Cart';
import { useCatalog } from './Catalog';
import { callLink, waLink } from './format';

const links = [
  ['/', 'Home'],
  ['/shop', 'Shop'],
  ['/about', 'About Our Farm'],
  ['/delivery', 'Delivery'],
  ['/orders', 'My Orders'],
  ['/contact', 'Contact'],
] as const;

export const Logo = () => (
  <Link to="/" className="logo">
    <img src={favicon} alt="" width="34" height="34" />
    <span>
      Chendake<b>Mart</b>
    </span>
  </Link>
);

export function Layout() {
  const { items } = useCart();
  const { products } = useCatalog();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [term, setTerm] = useState('');
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('cm-theme') ?? 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('cm-theme', theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  const search = (e: FormEvent) => {
    e.preventDefault();
    navigate(`/shop?q=${encodeURIComponent(term)}`);
  };
  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <>
      <div className="notice"><Leaf size={14} /> Direct from our farm · Minimum order 50 KG</div>
      <header>
        <div className="wrap top">
          <Logo />
          <nav className={open ? 'open' : ''}>
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === '/'}>
                {label}
              </NavLink>
            ))}
          </nav>
          <button className="icon" aria-label="Toggle theme" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <a href={callLink} className="icon" aria-label="Call us">
            <Phone size={20} />
          </a>
          <Link to="/cart" className="icon cart" aria-label={`Cart, ${items.length} items`}>
            <ShoppingCart size={20} />
            <i>{items.length}</i>
          </Link>
          <button className="icon menu" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <div className="wrap sub">
          <label className="cats">
            <LayoutGrid size={16} />
            <select
              aria-label="All categories"
              value=""
              onChange={(e) => navigate(`/shop?category=${encodeURIComponent(e.target.value)}`)}
            >
              <option value="" disabled>
                All Categories
              </option>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <form className="search" onSubmit={search} role="search">
            <input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search chilli, vegetables…" aria-label="Search products" />
            <button aria-label="Search">
              <Search size={16} />
            </button>
          </form>
        </div>
      </header>

      <main key={pathname}>
        <Outlet />
      </main>

      <div className="dock" aria-label="Quick links">
        <NavLink to="/" end><Home size={21} />Home</NavLink>
        <NavLink to="/shop"><Store size={21} />Shop</NavLink>
        <NavLink to="/cart"><ShoppingCart size={21} />Cart ({items.length})</NavLink>
        <a href={callLink}><Phone size={21} />Call</a>
        <a className="dock-wa" href={waLink('Hello ChendakeMart, I want to place an order.')} target="_blank" rel="noreferrer"><FaWhatsapp size={22} />WhatsApp</a>
      </div>

      <a className="fab" href={waLink('Hello ChendakeMart, I want to place an order.')} target="_blank" rel="noreferrer" aria-label="Order on WhatsApp">
        <FaWhatsapp size={28} />
        <span>Order on WhatsApp</span>
      </a>

      <footer>
        <div className="wrap foot">
          <div>
            <Logo />
            <p>Farm Fresh – Direct From Our Farm</p>
          </div>
          <div>
            <h4>Explore</h4>
            {links.map(([to, label]) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h4>Help</h4>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
            <Link to="/delivery">Delivery Information</Link>
          </div>
          <div>
            <h4>Order</h4>
            <a href={waLink('Hello ChendakeMart!')} target="_blank" rel="noreferrer">
              WhatsApp us
            </a>
          </div>
        </div>
        <p className="copy">© {new Date().getFullYear()} ChendakeMart</p>
      </footer>
    </>
  );
}
