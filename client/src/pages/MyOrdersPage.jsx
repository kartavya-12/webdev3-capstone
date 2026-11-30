import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../utils/api';
import { formatPrice, formatDate, getStatusColor, getStatusEmoji } from '../utils/helpers';

const STATUS_STEPS = ['placed', 'confirmed', 'shipped', 'delivered'];

function StatusTracker({ status }) {
  const currentIdx = STATUS_STEPS.indexOf(status);
  if (status === 'cancelled') return (
    <div style={{ padding: '0.75rem', background: '#FEE2E2', borderRadius: 'var(--radius-md)', textAlign: 'center', fontWeight: 700, color: 'var(--error)' }}>
      ❌ Order Cancelled
    </div>
  );
  return (
    <div className="status-tracker" role="list">
      {STATUS_STEPS.map((step, idx) => (
        <div
          key={step}
          className={`status-step${idx < currentIdx ? ' done' : ''}${idx === currentIdx ? ' active' : ''}`}
          role="listitem"
          aria-label={`${step}: ${idx <= currentIdx ? 'completed' : 'pending'}`}
        >
          <div className={`status-dot${idx < currentIdx ? ' done' : ''}${idx === currentIdx ? ' active' : ''}`}>
            {idx < currentIdx ? '✓' : getStatusEmoji(step)}
          </div>
          <div className="status-label">{step.charAt(0).toUpperCase() + step.slice(1)}</div>
        </div>
      ))}
    </div>
  );
}

export default function MyOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    api('/orders')
      .then(d => setOrders(d.orders))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="page">
      <div className="loading-screen" style={{ minHeight: '60vh' }}>
        <div className="loading-mascot">📦</div>
        <div className="loading-text">Loading your orders...</div>
      </div>
    </div>
  );

  if (!orders.length) return (
    <div className="page page-enter">
      <div className="container">
        <div className="empty-state">
          <div className="empty-emoji">📦</div>
          <h2 className="empty-title">No orders yet!</h2>
          <p className="empty-subtitle">Your first order is just a few clicks away bestie 🛍️</p>
          <Link to="/shop" className="btn btn-primary btn-lg">Shop Now ✨</Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="page page-enter">
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 800, marginBottom: '2rem' }}>
          My Orders 📦
        </h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {orders.map(order => (
            <div key={order._id} className="card">
              {/* Order Header */}
              <div
                style={{ padding: '1.25rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}
                onClick={() => setExpanded(expanded === order._id ? null : order._id)}
                role="button"
                aria-expanded={expanded === order._id}
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && setExpanded(expanded === order._id ? null : order._id)}
              >
                <div>
                  <div style={{ fontWeight: 700, fontFamily: 'var(--font-heading)', fontSize: '1.05rem' }}>
                    Order #{order._id.slice(-8).toUpperCase()}
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    {formatDate(order.createdAt)} · {order.items.length} item{order.items.length > 1 ? 's' : ''}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span className={`badge ${getStatusColor(order.status)}`}>
                    {getStatusEmoji(order.status)} {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                  <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, color: 'var(--hot-pink)', fontSize: '1.1rem' }}>
                    {formatPrice(order.totalPrice)}
                  </span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>
                    {expanded === order._id ? '▲' : '▼'}
                  </span>
                </div>
              </div>

              {/* Expanded */}
              {expanded === order._id && (
                <div style={{ borderTop: '2px dashed var(--border)', padding: '1.25rem' }}>
                  {/* Status tracker */}
                  <StatusTracker status={order.status} />

                  {/* Items */}
                  <div style={{ marginTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {order.items.map(item => (
                      <div key={item._id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                        <img
                          src={item.image}
                          alt={item.name}
                          style={{ width: 55, height: 55, objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border)' }}
                          onError={e => { e.target.src = 'https://via.placeholder.com/55?text=🛍️'; }}
                        />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 700 }}>{item.name}</div>
                          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                            {formatPrice(item.price)} × {item.quantity}
                          </div>
                        </div>
                        <div style={{ fontWeight: 700, color: 'var(--hot-pink)' }}>
                          {formatPrice(item.price * item.quantity)}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Address */}
                  <div style={{ marginTop: '1.25rem', background: 'var(--pink)', borderRadius: 'var(--radius-md)', padding: '1rem', fontSize: '0.9rem' }}>
                    <strong>📦 Delivered to:</strong><br />
                    {order.shippingAddress.fullName}, {order.shippingAddress.street},<br />
                    {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.zip}, {order.shippingAddress.country}
                  </div>

                  <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      💵 Payment: {order.paymentMethod}
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
