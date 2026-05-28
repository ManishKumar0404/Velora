import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { request } from '../lib/api';
import { publicUrl } from '../lib/publicUrl';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const { addItem } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await request('/products');
        setProducts(response.products);
      } catch (error) {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const categories = useMemo(() => ['All', ...new Set(products.map((product) => product.category))], [products]);

  const visibleProducts = products.filter((product) => {
    const matchesSearch = [product.title, product.description, product.category]
      .join(' ')
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory = category === 'All' || product.category === category;
    return matchesSearch && matchesCategory;
  });

  const featuredProducts = visibleProducts.filter((product) => product.featured).slice(0, 3);

  return (
    <div className="page-stack">
      <section className="hero-strip">
        <div>
          <p className="eyebrow">Simple store</p>
          <h1>Products first, register easy, checkout simple.</h1>
          <p className="hero-text">A basic shopping page with local product images and a direct sign up path.</p>
        </div>
        <div className="hero-actions hero-strip-actions">
          <button type="button" className="ghost-button" onClick={() => navigate('/register')}>
            Register
          </button>
          <button type="button" className="primary-button" onClick={() => navigate('/cart')}>
            Cart
          </button>
        </div>
      </section>

      <section className="section-card mini-featured">
        <div className="section-heading compact">
          <div>
            <p className="eyebrow">Featured</p>
            <h2>Some products</h2>
          </div>
          <button type="button" className="ghost-button" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
            View all
          </button>
        </div>
        <div className="featured-list">
          {featuredProducts.map((product) => (
            <article key={product._id} className="featured-item">
              <img src={publicUrl(product.image)} alt={product.title} />
              <div>
                <h3>{product.title}</h3>
                <p>{product.category}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-card" id="products">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Products</p>
            <h2>All products</h2>
          </div>
          <input
            className="search-input"
            type="search"
            placeholder="Search products"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="chip-row">
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              className={`chip-button${category === item ? ' active' : ''}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="page-status">Loading products...</div>
        ) : visibleProducts.length === 0 ? (
          <div className="empty-panel">
            <p>No products match your search.</p>
          </div>
        ) : (
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <ProductCard key={product._id} product={product} onAdd={addItem} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
