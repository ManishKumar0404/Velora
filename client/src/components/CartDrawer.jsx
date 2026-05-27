import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatMoney } from '../lib/api';

export default function CartDrawer({ open, onClose }) {
  const { items, subtotal, removeItem } = useCart();

  return (
    <>
      <button type="button" className={`drawer-backdrop${open ? ' open' : ''}`} aria-label="Close cart" onClick={onClose} />
      <aside className={`cart-drawer${open ? ' open' : ''}`} aria-hidden={!open}>
        <div className="drawer-header">
          <div>
            <p className="eyebrow">Quick cart</p>
            <h2>Shopping bag</h2>
          </div>
          <button type="button" className="ghost-button" onClick={onClose}>
            Close
          </button>
        </div>

        <div className="drawer-items">
          {items.length === 0 ? (
            <div className="empty-panel">
              <p>Your cart is empty.</p>
              <Link to="/" className="primary-button" onClick={onClose}>
                Browse products
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <article key={item._id} className="drawer-item">
                <img src={item.image} alt={item.title} />
                <div>
                  <h3>{item.title}</h3>
                  <p>
                    {item.quantity} x {formatMoney(item.price)}
                  </p>
                  <button type="button" className="text-button" onClick={() => removeItem(item._id)}>
                    Remove
                  </button>
                </div>
              </article>
            ))
          )}
        </div>

        {items.length > 0 ? (
          <div className="drawer-footer">
            <div className="drawer-total">
              <span>Subtotal</span>
              <strong>{formatMoney(subtotal)}</strong>
            </div>
            <div className="drawer-actions">
              <Link to="/cart" className="ghost-button" onClick={onClose}>
                View cart
              </Link>
              <Link to="/checkout" className="primary-button" onClick={onClose}>
                Checkout
              </Link>
            </div>
          </div>
        ) : null}
      </aside>
    </>
  );
}
