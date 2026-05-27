import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AccountPage() {
  const { user, logout } = useAuth();

  return (
    <section className="section-card account-panel">
      <p className="eyebrow">Account</p>
      <h1>{user?.name}</h1>
      <p className="hero-text">{user?.email}</p>

      <div className="account-grid">
        <div>
          <span className="meta-label">Role</span>
          <strong>{user?.role || 'customer'}</strong>
        </div>
        <div>
          <span className="meta-label">Saved addresses</span>
          <strong>{user?.addresses?.length || 0}</strong>
        </div>
      </div>

      <div className="hero-actions">
        <Link to="/orders" className="primary-button">
          View orders
        </Link>
        <button type="button" className="ghost-button" onClick={logout}>
          Logout
        </button>
      </div>
    </section>
  );
}
