import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { formatMoney, request } from '../lib/api';

export default function OrdersPage() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const response = await request('/orders/mine', { token });
        setOrders(response.orders);
      } catch {
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, [token]);

  if (loading) {
    return <div className="page-status">Loading orders...</div>;
  }

  if (orders.length === 0) {
    return (
      <div className="empty-panel">
        <p>No orders yet.</p>
        <Link to="/" className="primary-button">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <section className="section-card orders-panel">
      <div className="section-heading compact">
        <div>
          <p className="eyebrow">Orders</p>
          <h1>Recent purchases</h1>
        </div>
      </div>
      <div className="orders-list">
        {orders.map((order) => (
          <article key={order._id} className="order-card">
            <div>
              <h3>Order {order._id.slice(-8).toUpperCase()}</h3>
              <p>{new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            <div>
              <strong>{formatMoney(order.totalPrice)}</strong>
              <span className={`status-pill ${order.status}`}>{order.status}</span>
            </div>
            <div>
              <p>{order.items.length} item(s)</p>
              <p>{order.paymentMethod}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
