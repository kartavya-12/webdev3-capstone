import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Truck, Shield, RefreshCw } from 'lucide-react';
import { api } from '../utils/api';
import { FALLBACK_PRODUCTS } from '../data/fallbackProducts';
import { useCart } from '../contexts/CartContext';
import { useToast } from '../contexts/ToastContext';
import { useAuth } from '../contexts/AuthContext';
import { formatPrice, getCategoryEmoji } from '../utils/helpers';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    setLoading(true);
    api(`/products/${id}`)
      .then(d => setProduct(d.product))
      .catch(() => {
        const fb = FALLBACK_PRODUCTS.find(p => p._id === id) || null;
        setProduct(fb);
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.info('Login to add to cart 💌');
      navigate('/login');
      return;
    }
    setAddingToCart(true);
    try {
      await addToCart(product._id, quantity);
      toast.success(`Added ${quantity}x to your cart! ✨`);
    } catch (err) {
      toast.error(err.message || 'Could not add to cart');
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) return (
    <div className="page">
      <div className="container">
        <div className="product-detail" style={{ marginTop: '2rem' }}>
          <div className="skeleton" style={{ aspectRatio: '1', borderRadius: 'var(--radius-lg)' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="skeleton" style={{ height: '20px', width: '30%' }} />
            <div className="skeleton" style={{ height: '36px', width: '80%' }} />
            <div className="skeleton" style={{ height: '48px', width: '40%' }} />
            <div className="skeleton" style={{ height: '80px', width: '100%' }} />
          </div>
        </div>
      </div>
    </div>
  );

  if (!product) return (
    <div className="page">
      <div className="container">
        <div className="empty-state">
          <div className="empty-emoji">🥺</div>
          <h2 className="empty-title">Product not found</h2>
          <p className="empty-subtitle">This cutie might have sold out or wandered off...</p>
          <Link to="/shop" className="btn btn-primary">Back to Shop ✨</Link>
        </div>
      </div>
    </div>
  );

  const stars = Math.round(product.rating || 4.5);
  const isOutOfStock = product.stock === 0;

  return (
    <div className="page page-enter">
      <div className="container">
        {/* Back */}
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => navigate(-1)}
          style={{ marginBottom: '1.5rem' }}
          aria-label="Go back"
        >
          <ArrowLeft size={16} /> Back
        </button>

        <div className="product-detail">
          {/* Image */}
          <div className="product-detail-img">
            <img
              src={product.image}
              alt={product.name}
              onError={e => { e.target.src = 'https://via.placeholder.com/600x600?text=🛍️'; }}
            />
          </div>

          {/* Info */}
          <div className="product-detail-info">
            <div>
              <span className="badge badge-pink" style={{ marginBottom: '0.75rem', display: 'inline-block' }}>
                {getCategoryEmoji(product.category)} {product.category}
              </span>
              {product.featured && (
                <span className="badge badge-yellow" style={{ marginBottom: '0.75rem', display: 'inline-block', marginLeft: '0.5rem' }}>
                  ⭐ Featured
                </span>
              )}
            </div>

            <h1 className="product-detail-title">{product.name}</h1>

            {/* Rating */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem', color: 'var(--warning)' }}>
              {'★'.repeat(stars)}{'☆'.repeat(5 - stars)}
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                {product.rating?.toFixed(1)} ({product.numReviews} reviews)
              </span>
            </div>

            <div className="product-detail-price">{formatPrice(product.price)}</div>

            <p className="product-detail-desc">{product.description}</p>

            {/* Tags */}
            {product.tags?.length > 0 && (
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {product.tags.map(tag => (
                  <span key={tag} className="badge badge-lavender">#{tag}</span>
                ))}
              </div>
            )}

            {/* Stock */}
            <div>
              {isOutOfStock ? (
                <span className="badge badge-error" style={{ fontSize: '0.9rem', padding: '0.4rem 1rem' }}>
                  😢 Out of Stock
                </span>
              ) : (
                <span className="badge badge-success" style={{ fontSize: '0.9rem', padding: '0.4rem 1rem' }}>
                  ✅ {product.stock} in Stock
                </span>
              )}
            </div>

            {/* Quantity */}
            {!isOutOfStock && (
              <div>
                <div className="form-label" style={{ marginBottom: '0.5rem' }}>Quantity</div>
                <div className="qty-control">
                  <button
                    className="qty-btn"
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    disabled={quantity <= 1}
                  >−</button>
                  <span className="qty-value">{quantity}</span>
                  <button
                    className="qty-btn"
                    onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                    aria-label="Increase quantity"
                    disabled={quantity >= product.stock}
                  >+</button>
                </div>
              </div>
            )}

            {/* Add to Cart */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button
                className="btn btn-primary btn-lg"
                onClick={handleAddToCart}
                disabled={isOutOfStock || addingToCart}
                style={{ flex: 1 }}
              >
                {addingToCart ? (
                  <><div className="spinner" style={{ width: 20, height: 20 }} /> Adding...</>
                ) : isOutOfStock ? (
                  'Out of Stock 😢'
                ) : (
                  <><ShoppingBag size={20} /> Add to Cart</>
                )}
              </button>
              {isAuthenticated && !isOutOfStock && (
                <button
                  className="btn btn-secondary btn-lg"
                  onClick={async () => {
                    await handleAddToCart();
                    navigate('/cart');
                  }}
                  style={{ flex: 1 }}
                >
                  Buy Now ✨
                </button>
              )}
            </div>

            {/* Features */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
              {[
                { icon: <Truck size={16} />, text: 'Free shipping on orders over ₹500' },
                { icon: <Shield size={16} />, text: '7-day easy returns' },
                { icon: <RefreshCw size={16} />, text: 'Secure checkout via COD' }
              ].map(item => (
                <div key={item.text} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  <span style={{ color: 'var(--hot-pink)' }}>{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
