import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, ExternalLink, Plus, Minus } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { useWishlist } from '../contexts/WishlistContext';
import { formatPrice, getCategoryEmoji } from '../utils/helpers';

export default function QuickViewModal({ product, onClose }) {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);

  if (!product) return null;

  const saved = isWishlisted(product._id);

  const handleAdd = async () => {
    if (!isAuthenticated) {
      onClose();
      toast.info('Login to add to cart 💌');
      navigate('/login');
      return;
    }
    setAdding(true);
    try {
      await addToCart(product._id, qty);
      toast.success(`Added ${qty}x to your bag! ✨`);
      onClose();
    } catch (err) {
      toast.error(err.message || 'Could not add to cart');
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()} role="dialog" aria-modal="true" aria-label={`Quick view ${product.name}`}>
      <div className="modal" style={{ maxWidth: '720px' }}>
        <div className="modal-header">
          <span className="modal-title">👁️ QUICK_VIEW.EXE — {product.category}</span>
          <button className="os-btn-box" onClick={onClose} aria-label="Close quick view" style={{ cursor: 'pointer' }}>×</button>
        </div>

        <div className="modal-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', alignItems: 'center' }}>
          <div style={{ borderRadius: 'var(--radius-sm)', overflow: 'hidden', border: '2.5px solid var(--border)', aspectRatio: '1' }}>
            <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <span className="badge badge-lavender" style={{ alignSelf: 'flex-start' }}>
              {getCategoryEmoji(product.category)} {product.category}
            </span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', lineHeight: 1.2 }}>{product.name}</h2>
            <div className="pixel-text" style={{ fontSize: '1.5rem', color: 'var(--hot-pink)', fontWeight: 700 }}>
              {formatPrice(product.price)}
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6 }}>
              {product.description}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div className="qty-control">
                <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Decrease">
                  <Minus size={14} />
                </button>
                <span className="qty-value">{qty}</span>
                <button className="qty-btn" onClick={() => setQty(q => Math.min(product.stock, q + 1))} disabled={qty >= product.stock} aria-label="Increase">
                  <Plus size={14} />
                </button>
              </div>
              <span className={`badge ${product.stock > 0 ? 'badge-success' : 'badge-error'}`}>
                {product.stock > 0 ? `${product.stock} left` : 'Sold out'}
              </span>
            </div>

            <div style={{ display: 'flex', gap: '0.6rem', marginTop: '0.25rem' }}>
              <button
                className="btn btn-primary"
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={handleAdd}
                disabled={product.stock === 0 || adding}
              >
                <ShoppingBag size={16} /> {adding ? 'ADDING...' : 'ADD TO BAG'}
              </button>
              <button
                className={`btn ${saved ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => {
                  toggleWishlist(product);
                  toast.info(saved ? 'Removed from wishlist' : 'Saved to wishlist ❤️');
                }}
                aria-label="Toggle wishlist"
              >
                <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
              </button>
            </div>

            <Link
              to={`/product/${product._id}`}
              onClick={onClose}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-pixel)', fontSize: '0.72rem', color: 'var(--cobalt)', fontWeight: 700 }}
            >
              OPEN FULL DETAILS <ExternalLink size={13} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
