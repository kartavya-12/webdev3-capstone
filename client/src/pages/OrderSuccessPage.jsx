import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../utils/api';
import { formatPrice, formatDate } from '../utils/helpers';
import Confetti from '../components/Confetti';

export default function OrderSuccessPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [confetti, setConfetti] = useState(true);

  useEffect(() => {
    api(`/orders/${id}`)
      .then(d => setOrder(d.order))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="page">
      <div className="loading-screen" style={{ minHeight: '60vh' }}>
        <div className="loading-mascot">🎉</div>
        <div className="loading-text">Loading your order...</div>
      </div>
    </div>
  );

  return (
    <div className="page page-enter">
      <Confetti active={confetti} onDone={() => setConfetti(false)} />
      <div className="container" style={{ maxWidth: '640px' }}>
        <div className="card card-body" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
          <div style={{ fontSize: '5rem', marginBottom: '1rem', animation: 'bounce 1s ease-in-out infinite' }}>🎉</div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', fontWeight: 800, color: 'var(--hot-pink)', marginBottom: '0.5rem' }}>
            Order Placed!!
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2rem' }}>
            Yassss bestie!! Your cute haul is on its way 🛍️✨
          </p>

          {order && (
            <div style={{ background: 'var(--pink)', borderRadius: 'var(--radius-md)', border: '2px solid var(--plum)', padding: '1.5rem', marginBottom: '2rem', textAlign: 'left' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.85rem' }}>ORDER ID</div>
                  <div style={{ fontWeight: 700, fontFamily: 'var(--font-heading)', fontSize: '1rem' }}>#{order._id.slice(-8).toUpperCase()}</div>
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.85rem' }}>DATE</div>
                  <div style={{ fontWeight: 700 }}>{formatDate(order.createdAt)}</div>
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.85rem' }}>TOTAL</div>
                  <div style={{ fontWeight: 700, color: 'var(--hot-pink)', fontFamily: 'var(--font-heading)', fontSize: '1.1rem' }}>{formatPrice(order.totalPrice)}</div>
                </div>
              </div>

              <div style={{ borderTop: '2px dashed var(--plum)', paddingTop: '1rem' }}>
                <div style={{ fontWeight: 700, marginBottom: '0.5rem' }}>📦 Delivering to:</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  {order.shippingAddress.fullName}, {order.shippingAddress.street},<br />
                  {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.zip}
                </div>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/orders" className="btn btn-primary btn-lg">📦 Track Order</Link>
            <Link to="/shop" className="btn btn-secondary btn-lg">🛍️ Keep Shopping</Link>
          </div>

          <p style={{ marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            💌 Cash on Delivery — pay when your package arrives!
          </p>
        </div>
      </div>
    </div>
  );
}
