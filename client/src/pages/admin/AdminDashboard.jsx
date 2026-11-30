import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../utils/api';
import { formatPrice, formatDate, getStatusColor, getStatusEmoji } from '../../utils/helpers';
import { TrendingUp, Package, ShoppingBag, Users, AlertTriangle } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api('/admin/stats')
      .then(d => setStats(d.stats))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="loading-screen" style={{ minHeight: '50vh' }}>
      <div className="loading-mascot">📊</div>
      <div className="loading-text">Loading dashboard...</div>
    </div>
  );

  const statCards = [
    { label: 'Total Revenue', value: formatPrice(stats?.totalRevenue || 0), icon: '💰', color: 'var(--hot-pink)' },
    { label: 'Total Orders', value: stats?.totalOrders || 0, icon: '📦', color: 'var(--lavender)' },
    { label: 'Total Products', value: stats?.totalProducts || 0, icon: '🛍️', color: 'var(--mint)' },
    { label: 'Customers', value: stats?.totalUsers || 0, icon: '👥', color: 'var(--yellow)' }
  ];

  return (
    <div>
      {/* Stats */}
      <div className="stats-grid">
        {statCards.map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Recent Orders */}
        <div className="card card-body">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 700 }}>Recent Orders 📦</h3>
            <Link to="/admin/orders" className="btn btn-ghost btn-sm" style={{ fontSize: '0.8rem' }}>View all →</Link>
          </div>
          {stats?.recentOrders?.length ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {stats.recentOrders.map(order => (
                <div key={order._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.6rem 0', borderBottom: '1px dashed var(--gray-200)' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>#{order._id.slice(-6).toUpperCase()}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{order.user?.name}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className={`badge ${getStatusColor(order.status)}`} style={{ marginBottom: '0.25rem', display: 'block' }}>
                      {getStatusEmoji(order.status)} {order.status}
                    </span>
                    <div style={{ fontWeight: 700, color: 'var(--hot-pink)', fontSize: '0.9rem' }}>
                      {formatPrice(order.totalPrice)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '1rem' }}>No orders yet!</p>
          )}
        </div>

        {/* Low Stock */}
        <div className="card card-body">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 700 }}>
              <AlertTriangle size={16} style={{ color: 'var(--warning)', display: 'inline', marginRight: 4 }} />
              Low Stock Alert
            </h3>
            <Link to="/admin/products" className="btn btn-ghost btn-sm" style={{ fontSize: '0.8rem' }}>Manage →</Link>
          </div>
          {stats?.lowStockProducts?.length ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {stats.lowStockProducts.map(product => (
                <div key={product._id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.6rem 0', borderBottom: '1px dashed var(--gray-200)' }}>
                  <img src={product.image} alt={product.name} style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} onError={e => { e.target.src = 'https://via.placeholder.com/40?text=🛍️'; }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{product.name}</div>
                  </div>
                  <span className={`badge ${product.stock === 0 ? 'badge-error' : 'badge-warning'}`}>
                    {product.stock === 0 ? 'Out of stock' : `${product.stock} left`}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: 'var(--success)', textAlign: 'center', padding: '1rem', fontWeight: 700 }}>
              ✅ All products well-stocked!
            </p>
          )}
        </div>
      </div>

      {/* Quick links */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '1.5rem' }}>
        <Link to="/admin/products" className="btn btn-secondary btn-block" style={{ justifyContent: 'center' }}>
          <Package size={18} /> Manage Products
        </Link>
        <Link to="/admin/orders" className="btn btn-secondary btn-block" style={{ justifyContent: 'center' }}>
          <ShoppingBag size={18} /> Manage Orders
        </Link>
        <Link to="/admin/sales" className="btn btn-secondary btn-block" style={{ justifyContent: 'center' }}>
          <TrendingUp size={18} /> Sales Report
        </Link>
      </div>
    </div>
  );
}
