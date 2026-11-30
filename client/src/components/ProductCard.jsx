import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Eye, Heart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useToast } from '../contexts/ToastContext';
import { useAuth } from '../contexts/AuthContext';
import { useWishlist } from '../contexts/WishlistContext';
import { formatPrice, truncate, getCategoryEmoji } from '../utils/helpers';

export default function ProductCard({ product, onQuickView }) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  const saved = isWishlisted(product._id);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      toast.info('Login to add to cart 💌');
      navigate('/login');
      return;
    }
    if (product.stock === 0) {
      toast.error('Out of stock 😢');
      return;
    }
    try {
      await addToCart(product._id, 1);
      toast.success('Ooh, great pick bestie ✨');
    } catch (err) {
      toast.error(err.message || 'Could not add to cart');
    }
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    toast.info(saved ? 'Removed from saved' : 'Saved to wishlist ❤️');
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(product);
  };

  const stars = Math.round(product.rating || 4.5);

  return (
    <article className={`product-card${product.stock === 0 ? ' out-of-stock' : ''}`}>
      <Link to={`/product/${product._id}`} style={{ display: 'contents' }}>
        <div className="product-card-img">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={e => { e.target.src = 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=500&auto=format&fit=crop'; }}
          />
          {product.featured && (
            <div className="product-card-badge">
              <span className="badge badge-yellow">⭐ Featured</span>
            </div>
          )}
          {product.stock === 0 && (
            <div style={{
              position: 'absolute', inset: 0, background: 'rgba(30,22,43,0.55)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', fontWeight: 700, fontSize: '1.05rem'
            }}>
              Sold Out 😢
            </div>
          )}
          {/* Top-right sleek floating action pills */}
          <div className="product-card-actions">
            <button
              className={`product-card-action-btn${saved ? ' heart-pop' : ''}`}
              onClick={handleWishlist}
              aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
              title="Save to wishlist"
              style={saved ? { background: 'var(--hot-pink)', color: '#fff', borderColor: '#1E162B' } : undefined}
            >
              <Heart size={14} fill={saved ? 'currentColor' : 'none'} />
            </button>
            {onQuickView && (
              <button
                className="product-card-action-btn"
                onClick={handleQuickView}
                aria-label={`Quick view ${product.name}`}
                title="Quick view"
              >
                <Eye size={14} />
              </button>
            )}
          </div>
        </div>

        <div className="product-card-info">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.25rem' }}>
            <span className="product-card-category">
              {getCategoryEmoji(product.category)} {product.category}
            </span>
            <span style={{ fontSize: '0.72rem', color: 'var(--warning)', fontWeight: 800 }}>
              ★ {product.rating?.toFixed(1) || '4.8'}
            </span>
          </div>
          <h3 className="product-card-name">{truncate(product.name, 42)}</h3>
          <div className="product-card-footer">
            <span className="product-price">{formatPrice(product.price)}</span>
            <button
              className="btn btn-primary btn-sm"
              style={{ borderRadius: '9999px', padding: '0.32rem 0.78rem' }}
              onClick={handleAddToCart}
              aria-label={`Add ${product.name} to cart`}
              disabled={product.stock === 0}
            >
              <ShoppingBag size={12} /> {product.stock === 0 ? 'Sold' : 'Add'}
            </button>
          </div>
        </div>
      </Link>
    </article>
  );
}
