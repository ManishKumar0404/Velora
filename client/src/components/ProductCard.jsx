import { Link } from 'react-router-dom';
import { formatMoney } from '../lib/api';
import { publicUrl } from '../lib/publicUrl';

function ratingLabel(value) {
  return `${value.toFixed(1)} / 5`;
}

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <Link to={`/products/${product._id}`} className="product-image-wrap">
        <img src={publicUrl(product.image)} alt={product.title} className="product-image" />
      </Link>
      <div className="product-card-body">
        <div className="product-card-top">
          <span className="chip">{product.category}</span>
          {product.featured ? <span className="featured-pill">Featured</span> : null}
        </div>
        <Link to={`/products/${product._id}`} className="product-title-link">
          <h3>{product.title}</h3>
        </Link>
        <p className="product-description">{product.description}</p>
        <div className="product-meta">
          <span>{ratingLabel(product.rating)}</span>
          <span>{product.countInStock} in stock</span>
        </div>
        <div className="product-card-footer">
          <strong>{formatMoney(product.price)}</strong>
          <button type="button" className="primary-button" onClick={() => onAdd(product)}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
