import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CartProvider } from './Cart';
import { ToastProvider } from './Toast';
import { Layout } from './Layout';
import CartPage from './CartPage';
import Checkout from './Checkout';
import Home from './Home';
import { About, Contact, Delivery, NotFound, Privacy, Terms } from './Info';
import MyOrders from './MyOrders';
import ProductDetails from './ProductDetails';
import Shop from './Shop';

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
          <CartProvider>
              <Routes>
                <Route element={<Layout />}>
                  <Route index element={<Home />} />
                  <Route path="shop" element={<Shop />} />
                  <Route path="product/:slug" element={<ProductDetails />} />
                  <Route path="cart" element={<CartPage />} />
                  <Route path="checkout" element={<Checkout />} />
                  <Route path="about" element={<About />} />
                  <Route path="contact" element={<Contact />} />
                  <Route path="orders" element={<MyOrders />} />
                  <Route path="privacy" element={<Privacy />} />
                  <Route path="terms" element={<Terms />} />
                  <Route path="delivery" element={<Delivery />} />
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
          </CartProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
