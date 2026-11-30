import { Link, useNavigate } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useToast } from '../contexts/ToastContext';
import { formatPrice } from '../utils/helpers';

export default function CartDrawer({ open, onClose }) {
  const { cart, totalItems, totalPrice, updateCartItem, removeFromCart } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();

  if (!open) return null;

  const freeShippingThreshold = 500;
  const remaining = Math.max(0, freeShippingThreshold - totalPrice);
  const progress = Math.min(100, (totalPrice / freeShippingThreshold) * 100);

  const handleQty = async (productId, qty) => {
    try {
      await updateCartItem(productId, qty);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleRemove = async (productId) => {
    try {
      await removeFromCart(productId);
      toast.info('Removed from bag');
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="drawer-overlay" onClick={e => e.target === e.currentTarget && onClose()} role="dialog" aria-modal="true" aria-label="Shopping Bag Drawer">
      <aside className="cart-drawer">
        <div className="os-titlebar strawberry" style={{ padding: '0.75rem 1rem' }}>
          <span>🛒 YOUR_BAG.EXE ({totalItems})</span>
          <button className="os-btn-box" onClick={onClose} aria-label="Close cart drawer" style={{ cursor: 'pointer' }}>
            ×
          </button>
        </div>

        {/* Free shipping progress */}
        <div style={{ padding: '0.9rem 1.1rem', background: 'var(--cream)', borderBottom: '2px solid var(--border)', color: '#1D1829' }}>
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '0.7rem', fontWeight: 700, marginBottom: '0.45rem' }}>
            {remaining === 0
              ? '🎉 FREE SHIPPING UNLOCKED!'
              : `🚚 Add ${formatPrice(remaining)} more for FREE shipping!`
            }
          </div>
          <div className="xp-bar-track">
            <div className="xp-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Items */}
        <div className="cart-drawer-body">
          {!cart?.items?.length ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
              <div style={{ fontSize: '3.5rem', marginBottom: '0.75rem', animation: 'float 3s ease-in-out infinite' }}>🛍️</div>
              <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '0.4rem' }}>Your bag is lonely 🥺</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                Explore our strawberry cottage &amp; pixel treasures!
              </p>
              <button
                className="btn btn-primary"
                onClick={() => { onClose(); navigate('/shop'); }}
              >
                Browse Shop ✨
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {cart.items.map(item => (
                <div key={item.product?._id || item._id} className="drawer-item">
                  <img
                    src={item.product?.image}
                    alt={item.product?.name}
                    style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '2px solid var(--border)', flexShrink: 0 }}
                    onError={e => { e.target.src = 'https://via.placeholder.com/64?text=W'; }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <Link
                      to={`/product/${item.product?._id}`}
                      onClick={onClose}
                      style={{ fontWeight: 800, fontSize: '0.9rem', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                    >
                      {item.product?.name}
                    </Link>
                    <div className="pixel-text" style={{ color: 'var(--hot-pink)', fontSize: '0.78rem', margin: '0.2rem 0 0.4rem' }}>
                      {formatPrice((item.product?.price || 0) * item.quantity)}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <button
                        className="qty-btn"
                        style={{ width: 26, height: 26, fontSize: '0.85rem' }}
                        onClick={() => handleQty(item.product?._id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="pixel-text" style={{ fontSize: '0.78rem', minWidth: 20, textAlign: 'center' }}>{item.quantity}</span>
                      <button
                        className="qty-btn"
                        style={{ width: 26, height: 26, fontSize: '0.85rem' }}
                        onClick={() => handleQty(item.product?._id, item.quantity + 1)}
                        disabled={item.quantity >= (item.product?.stock || 99)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                  <button
                    className="btn btn-danger btn-sm"
                    style={{ padding: '0.35rem' }}
                    onClick={() => handleRemove(item.product?._id)}
                    aria-label={`Remove ${item.product?.name}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart?.items?.length > 0 && (
          <div className="cart-drawer-footer">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <span className="pixel-text" style={{ fontSize: '0.8rem' }}>SUBTOTAL</span>
              <span className="pixel-text" style={{ fontSize: '1.15rem', color: 'var(--hot-pink)', fontWeight: 700 }}>
                {formatPrice(totalPrice)}
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <button
                className="btn btn-primary btn-block"
                onClick={() => { onClose(); navigate('/checkout'); }}
              >
                <ShoppingBag size={16} /> CHECKOUT NOW <ArrowRight size={16} />
              </button>
              <button
                className="btn btn-outline btn-block btn-sm"
                onClick={() => { onClose(); navigate('/cart'); }}
              >
                VIEW FULL CART
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
