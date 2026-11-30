import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlist } from '../contexts/WishlistContext';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { formatPrice } from '../utils/helpers';

export default function WishlistDrawer({ open, onClose }) {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  if (!open) return null;

  const handleMoveToBag = async (item) => {
    if (!isAuthenticated) {
      onClose();
      toast.info('Login to add to cart 💌');
      navigate('/login');
      return;
    }
    try {
      await addToCart(item._id, 1);
      toast.success(`Added ${item.name} to bag! ✨`);
    } catch (err) {
      toast.error(err.message || 'Could not add to bag');
    }
  };

  return (
    <div className="drawer-overlay" onClick={e => e.target === e.currentTarget && onClose()} role="dialog" aria-modal="true" aria-label="Saved Wishlist Drawer">
      <aside className="cart-drawer">
        <div className="os-titlebar" style={{ padding: '0.75rem 1rem', background: 'var(--cobalt)' }}>
          <span>❤️ SAVED_TREASURES.EXE ({wishlist.length})</span>
          <button className="os-btn-box" onClick={onClose} aria-label="Close wishlist" style={{ cursor: 'pointer' }}>×</button>
        </div>

        <div className="cart-drawer-body">
          {!wishlist.length ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
              <div style={{ fontSize: '3.5rem', marginBottom: '0.75rem', animation: 'float 3s ease-in-out infinite' }}>💝</div>
              <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '0.4rem' }}>No saved items yet</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                Tap the heart on any treasure to save it for later!
              </p>
              <button className="btn btn-primary" onClick={() => { onClose(); navigate('/shop'); }}>
                Explore Shop ✨
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {wishlist.map(item => (
                <div key={item._id} className="drawer-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: 62, height: 62, objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '2px solid var(--border)', flexShrink: 0 }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <Link
                      to={`/product/${item._id}`}
                      onClick={onClose}
                      style={{ fontWeight: 800, fontSize: '0.9rem', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                    >
                      {item.name}
                    </Link>
                    <div className="pixel-text" style={{ color: 'var(--hot-pink)', fontSize: '0.78rem', margin: '0.2rem 0 0.45rem' }}>
                      {formatPrice(item.price)}
                    </div>
                    <button
                      className="btn btn-primary btn-sm"
                      style={{ fontSize: '0.66rem', padding: '0.28rem 0.6rem' }}
                      onClick={() => handleMoveToBag(item)}
                    >
                      <ShoppingBag size={12} /> ADD TO BAG
                    </button>
                  </div>
                  <button
                    className="btn btn-danger btn-sm"
                    style={{ padding: '0.35rem' }}
                    onClick={() => toggleWishlist(item)}
                    aria-label={`Remove ${item.name} from wishlist`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
