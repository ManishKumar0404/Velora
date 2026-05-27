import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import Header from './Header';
import CartDrawer from './CartDrawer';

export default function Layout() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <div className="app-shell">
      <Header onCartClick={() => setCartOpen(true)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <main className="app-main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div>
          <Link to="/" className="footer-brand">
            Velora Market
          </Link>
          <p>Fast, polished shopping for a modern storefront experience.</p>
        </div>
        <div className="footer-meta">
          <span>Built with React, Express, and MongoDB.</span>
          <span>Demo payment and authentication included.</span>
        </div>
      </footer>
    </div>
  );
}
