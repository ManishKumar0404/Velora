import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { formatMoney, request } from '../lib/api';

const initialAddress = {
  fullName: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  state: '',
  postalCode: '',
  country: 'India',
  phone: ''
};

export default function CheckoutPage() {
  const { user, token } = useAuth();
  const { items, subtotal, shipping, tax, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [shippingAddress, setShippingAddress] = useState({
    ...initialAddress,
    fullName: user?.name || '',
    phone: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [saving, setSaving] = useState(false);
  const [successOrder, setSuccessOrder] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setShippingAddress((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');

    try {
      const response = await request('/orders/checkout', {
        method: 'POST',
        token,
        body: {
          items: items.map((item) => ({ product: item._id, quantity: item.quantity })),
          shippingAddress,
          paymentMethod
        }
      });

      clearCart();
      setSuccessOrder(response.order);
    } catch (checkoutError) {
      setError(checkoutError.message);
    } finally {
      setSaving(false);
    }
  };

  if (items.length === 0 && !successOrder) {
    return (
      <div className="empty-panel">
        <p>No items in your cart yet.</p>
        <Link to="/" className="primary-button">
          Shop products
        </Link>
      </div>
    );
  }

  if (successOrder) {
    return (
      <div className="section-card checkout-success">
        <p className="eyebrow">Order confirmed</p>
        <h1>Thanks, {user?.name || 'there'}.</h1>
        <p className="hero-text">
          Your order {successOrder._id.slice(-8).toUpperCase()} is now {successOrder.status}.
        </p>
        <div className="summary-row total">
          <span>Paid total</span>
          <strong>{formatMoney(successOrder.totalPrice)}</strong>
        </div>
        <div className="hero-actions">
          <button type="button" className="primary-button" onClick={() => navigate('/orders')}>
            View orders
          </button>
          <Link to="/" className="ghost-button">
            Back to shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-layout">
      <section className="section-card checkout-form-panel">
        <div className="section-heading compact">
          <div>
            <p className="eyebrow">Checkout</p>
            <h1>Shipping details</h1>
          </div>
        </div>

        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              Full name
              <input name="fullName" value={shippingAddress.fullName} onChange={handleChange} required />
            </label>
            <label>
              Phone
              <input name="phone" value={shippingAddress.phone} onChange={handleChange} required />
            </label>
            <label className="wide-field">
              Address line 1
              <input name="addressLine1" value={shippingAddress.addressLine1} onChange={handleChange} required />
            </label>
            <label className="wide-field">
              Address line 2
              <input name="addressLine2" value={shippingAddress.addressLine2} onChange={handleChange} />
            </label>
            <label>
              City
              <input name="city" value={shippingAddress.city} onChange={handleChange} required />
            </label>
            <label>
              State
              <input name="state" value={shippingAddress.state} onChange={handleChange} required />
            </label>
            <label>
              Postal code
              <input name="postalCode" value={shippingAddress.postalCode} onChange={handleChange} required />
            </label>
            <label>
              Country
              <input name="country" value={shippingAddress.country} onChange={handleChange} required />
            </label>
          </div>

          <div className="payment-grid">
            <label className="payment-option">
              <input
                type="radio"
                name="paymentMethod"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={(event) => setPaymentMethod(event.target.value)}
              />
              <span>
                <strong>Card</strong>
                <small>Instant demo payment</small>
              </span>
            </label>
            <label className="payment-option">
              <input
                type="radio"
                name="paymentMethod"
                value="cod"
                checked={paymentMethod === 'cod'}
                onChange={(event) => setPaymentMethod(event.target.value)}
              />
              <span>
                <strong>Cash on delivery</strong>
                <small>Marked as processing</small>
              </span>
            </label>
          </div>

          {error ? <p className="error-message">{error}</p> : null}
          <button type="submit" className="primary-button full-width" disabled={saving}>
            {saving ? 'Placing order...' : 'Place order'}
          </button>
        </form>
      </section>

      <aside className="section-card summary-panel">
        <p className="eyebrow">Review</p>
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
        <p className="checkout-note">
          Demo checkout is connected to the API and saves a real order document in MongoDB.
        </p>
      </aside>
    </div>
  );
}
