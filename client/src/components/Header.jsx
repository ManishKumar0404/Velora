import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Header({ onCartClick }) {
  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="site-header">
      <div className="brand-block">
        <Link to="/" className="brand-mark">
          <span className="brand-orb" />
          Velora Market
        </Link>
        <span className="brand-tagline">Responsive shopping, cart, payment, auth</span>
      </div>

      <nav className="top-nav">
        <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          Home
        </NavLink>
        <a href="#products" className="nav-link">
          Products
        </a>
        <NavLink to="/orders" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          Orders
        </NavLink>
        <NavLink to="/account" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          Account
        </NavLink>
      </nav>

      <div className="header-actions">
        <button type="button" className="ghost-button cart-button" onClick={onCartClick}>
          Cart
          {itemCount > 0 ? <span className="cart-badge">{itemCount}</span> : null}
        </button>
        {isAuthenticated ? (
          <>
            <span className="user-pill">{user?.name}</span>
            <button type="button" className="primary-button" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="ghost-button">
              Sign in
            </Link>
            <Link to="/register" className="primary-button">
              Register
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
