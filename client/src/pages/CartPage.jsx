import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatMoney } from '../lib/api';

export default function CartPage() {
  const { items, subtotal, shipping, tax, total, updateQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <div className="empty-panel">
        <p>Your cart is empty.</p>
        <Link to="/" className="primary-button">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      <section className="section-card cart-items-panel">
        <div className="section-heading compact">
          <div>
            <p className="eyebrow">Cart</p>
            <h1>Your items</h1>
          </div>
        </div>
        <div className="cart-items-list">
          {items.map((item) => (
            <article key={item._id} className="cart-item">
              <img src={item.image} alt={item.title} />
              <div className="cart-item-copy">
                <Link to={`/products/${item._id}`}>
                  <h3>{item.title}</h3>
                </Link>
                <p>{formatMoney(item.price)}</p>
                <div className="quantity-row inline">
                  <label htmlFor={`qty-${item._id}`}>Qty</label>
                  <input
                    id={`qty-${item._id}`}
                    type="number"
                    min="1"
                    max={item.countInStock || 99}
                    value={item.quantity}
                    onChange={(event) => updateQuantity(item._id, Number(event.target.value) || 1)}
                  />
                </div>
              </div>
              <button type="button" className="text-button" onClick={() => removeItem(item._id)}>
                Remove
              </button>
            </article>
          ))}
        </div>
      </section>

      <aside className="section-card summary-panel">
        <p className="eyebrow">Summary</p>
        <h2>{items.length} items</h2>
        <div className="summary-row">
          <span>Subtotal</span>
          <strong>{formatMoney(subtotal)}</strong>
        </div>
        <div className="summary-row">
          <span>Shipping</span>
          <strong>{formatMoney(shipping)}</strong>
        </div>
        <div className="summary-row">
          <span>Tax</span>
          <strong>{formatMoney(tax)}</strong>
        </div>
        <div className="summary-row total">
          <span>Total</span>
          <strong>{formatMoney(total)}</strong>
        </div>
        <Link to="/checkout" className="primary-button full-width">
          Continue to checkout
        </Link>
      </aside>
    </div>
  );
}
