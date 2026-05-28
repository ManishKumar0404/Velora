import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatMoney, request } from '../lib/api';
import { publicUrl } from '../lib/publicUrl';

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const response = await request(`/products/${id}`);
        setProduct(response.product);
      } catch {
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) {
    return <div className="page-status">Loading product...</div>;
  }

  if (!product) {
    return (
      <div className="empty-panel">
        <p>That product does not exist.</p>
        <Link to="/" className="primary-button">
          Return to shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
    navigate('/cart');
  };

  return (
    <section className="product-detail">
      <div className="product-detail-media">
        <img src={publicUrl(product.image)} alt={product.title} />
      </div>
      <div className="product-detail-copy">
        <p className="eyebrow">{product.category}</p>
        <h1>{product.title}</h1>
        <p className="hero-text">{product.description}</p>
        <div className="detail-meta">
          <span>{product.rating.toFixed(1)} rating</span>
          <span>{product.countInStock} in stock</span>
          <span>{formatMoney(product.price)}</span>
        </div>
        <div className="quantity-row">
          <label htmlFor="quantity">Quantity</label>
          <input
            id="quantity"
            type="number"
            min="1"
            max={product.countInStock || 1}
            value={quantity}
            onChange={(event) => setQuantity(Number(event.target.value) || 1)}
          />
        </div>
        <div className="hero-actions">
          <button type="button" className="primary-button" onClick={handleAddToCart}>
            Add to cart
          </button>
          <button type="button" className="ghost-button" onClick={() => navigate('/cart')}>
            View cart
          </button>
        </div>
      </div>
    </section>
  );
}
