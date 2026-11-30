import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useToast } from '../contexts/ToastContext';
import { formatPrice } from '../utils/helpers';

export default function CartPage() {
  const { cart, cartLoading, totalItems, totalPrice, updateCartItem, removeFromCart, clearCart } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleUpdate = async (productId, qty) => {
    try {
      await updateCartItem(productId, qty);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleRemove = async (productId, name) => {
    try {
      await removeFromCart(productId);
      toast.info(`Removed from cart!`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const shippingPrice = totalPrice >= 500 ? 0 : 49;
  const finalTotal = totalPrice + shippingPrice;

  if (cartLoading) return (
    <div className="page">
      <div className="container">
        <div className="loading-screen" style={{ minHeight: '50vh' }}>
          <div className="loading-mascot">🛒</div>
          <div className="loading-text">Loading your cart...</div>
        </div>
      </div>
    </div>
  );

  if (!cart?.items?.length) return (
    <div className="page page-enter">
      <div className="container">
        <div className="empty-state">
          <div className="empty-emoji">🛒</div>
          <h2 className="empty-title">Your bag is lonely 🥺</h2>
          <p className="empty-subtitle">Fill it up with some cute stuff! Your future self will thank you ✨</p>
          <Link to="/shop" className="btn btn-primary btn-lg">Start Shopping 🛍️</Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="page page-enter">
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 800 }}>
            Your Cart 🛒 <span style={{ color: 'var(--text-muted)', fontSize: '1.2rem', fontWeight: 400 }}>({totalItems} items)</span>
          </h1>
          <button
            className="btn btn-ghost btn-sm"
            onClick={async () => { await clearCart(); toast.info('Cart cleared!'); }}
            style={{ color: 'var(--error)' }}
          >
            <Trash2 size={16} /> Clear all
          </button>
        </div>

        <div className="cart-layout">
          {/* Items */}
          <div className="cart-items">
            {cart.items.map(item => (
              <div key={item.product?._id || item._id} className="cart-item">
                <Link to={`/product/${item.product?._id}`}>
                  <img
                    src={item.product?.image}
                    alt={item.product?.name}
                    className="cart-item-img"
                    onError={e => { e.target.src = 'https://via.placeholder.com/90?text=🛍️'; }}
                  />
                </Link>

                <div className="cart-item-info">
                  <Link to={`/product/${item.product?._id}`}>
                    <div className="cart-item-name">{item.product?.name}</div>
                  </Link>
                  <div className="cart-item-price">{formatPrice(item.product?.price || 0)}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    Subtotal: <strong style={{ color: 'var(--plum)' }}>{formatPrice((item.product?.price || 0) * item.quantity)}</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.75rem', flexShrink: 0 }}>
                  {/* Qty */}
                  <div className="qty-control" style={{ gap: '0.5rem' }}>
                    <button
                      className="qty-btn"
                      onClick={() => handleUpdate(item.product?._id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      aria-label="Decrease"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="qty-value" style={{ fontSize: '1rem' }}>{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => handleUpdate(item.product?._id, item.quantity + 1)}
                      disabled={item.quantity >= (item.product?.stock || 99)}
                      aria-label="Increase"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  {/* Remove */}
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleRemove(item.product?._id, item.product?.name)}
                    aria-label={`Remove ${item.product?.name}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <aside className="cart-summary">
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 700, marginBottom: '1rem' }}>
              Order Summary ✨
            </h2>

            <div className="summary-row">
              <span>Subtotal ({totalItems} items)</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span style={{ color: shippingPrice === 0 ? 'var(--success)' : 'inherit' }}>
                {shippingPrice === 0 ? '🎉 FREE' : formatPrice(shippingPrice)}
              </span>
            </div>
            {shippingPrice > 0 && (
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '-0.5rem' }}>
                Add {formatPrice(500 - totalPrice)} more for free shipping!
              </p>
            )}
            <div className="summary-row total">
              <span>Total</span>
              <span className="value">{formatPrice(finalTotal)}</span>
            </div>

            <button
              className="btn btn-primary btn-block btn-lg"
              onClick={() => navigate('/checkout')}
              style={{ marginTop: '1rem' }}
            >
              <ShoppingBag size={20} /> Proceed to Checkout
            </button>

            <Link to="/shop" className="btn btn-outline btn-block" style={{ marginTop: '0.75rem', justifyContent: 'center' }}>
              Continue Shopping 🛍️
            </Link>

            {/* COD note */}
            <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'var(--mint)', borderRadius: 'var(--radius-md)', fontSize: '0.85rem', textAlign: 'center' }}>
              💵 Cash on Delivery available
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
