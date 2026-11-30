import { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import { useToast } from '../../contexts/ToastContext';
import { formatPrice, formatDate, getStatusColor, getStatusEmoji } from '../../utils/helpers';

const STATUSES = ['placed', 'confirmed', 'shipped', 'delivered', 'cancelled'];

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 1 });
  const [expanded, setExpanded] = useState(null);
  const [updating, setUpdating] = useState(null);
  const { toast } = useToast();

  const fetchOrders = () => {
    setLoading(true);
    const params = new URLSearchParams({ page, limit: 15, ...(filterStatus && { status: filterStatus }) });
    api(`/orders/admin/all?${params}`)
      .then(d => { setOrders(d.orders); setPagination(d.pagination); })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { setPage(1); }, [filterStatus]);
  useEffect(() => { fetchOrders(); }, [page, filterStatus]);

  const handleStatusUpdate = async (orderId, status) => {
    setUpdating(orderId);
    try {
      await api(`/orders/${orderId}/status`, {
        method: 'PUT',
        body: JSON.stringify({ status })
      });
      toast.success(`Order updated to "${status}" ✨`);
      fetchOrders();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUpdating(null);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700 }}>Manage Orders 📦</h2>
        <select
          className="form-select"
          style={{ width: 'auto' }}
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
          aria-label="Filter by status"
        >
          <option value="">All Statuses</option>
          {STATUSES.map(s => <option key={s} value={s}>{getStatusEmoji(s)} {s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
      </div>

      <div style={{ marginBottom: '0.75rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        {pagination.total} order{pagination.total !== 1 ? 's' : ''} found
      </div>

      {loading ? (
        <div className="loading-screen" style={{ minHeight: '40vh' }}>
          <div className="loading-mascot">📦</div>
          <div className="loading-text">Loading orders...</div>
        </div>
      ) : orders.length === 0 ? (
        <div className="empty-state" style={{ padding: '3rem' }}>
          <div className="empty-emoji">📭</div>
          <h3 className="empty-title">No orders found</h3>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {orders.map(order => (
            <div key={order._id} className="card">
              <div
                style={{ padding: '1rem 1.25rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}
                onClick={() => setExpanded(expanded === order._id ? null : order._id)}
              >
                <div>
                  <div style={{ fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
                    #{order._id.slice(-8).toUpperCase()}
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    {order.user?.name} · {order.user?.email} · {formatDate(order.createdAt)}
                  </div>
                  <div style={{ fontSize: '0.85rem', marginTop: '0.25rem' }}>
                    {order.items.length} item{order.items.length > 1 ? 's' : ''}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                  <span className={`badge ${getStatusColor(order.status)}`}>
                    {getStatusEmoji(order.status)} {order.status}
                  </span>
                  <span style={{ fontWeight: 800, color: 'var(--hot-pink)', fontFamily: 'var(--font-heading)' }}>
                    {formatPrice(order.totalPrice)}
                  </span>
                  <span>{expanded === order._id ? '▲' : '▼'}</span>
                </div>
              </div>

              {expanded === order._id && (
                <div style={{ borderTop: '2px dashed var(--border)', padding: '1.25rem' }}>
                  {/* Items */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.25rem' }}>
                    {order.items.map(item => (
                      <div key={item._id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                        <img src={item.image} alt={item.name} style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} onError={e => { e.target.src = 'https://via.placeholder.com/44?text=🛍️'; }} />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{item.name}</div>
                          <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>x{item.quantity} @ {formatPrice(item.price)}</div>
                        </div>
                        <div style={{ fontWeight: 700 }}>{formatPrice(item.price * item.quantity)}</div>
                      </div>
                    ))}
                  </div>

                  {/* Shipping */}
                  <div style={{ background: 'var(--pink)', borderRadius: 'var(--radius-md)', padding: '0.75rem', fontSize: '0.85rem', marginBottom: '1rem' }}>
                    <strong>📦 Ship to:</strong> {order.shippingAddress.fullName}, {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.zip}, {order.shippingAddress.country}<br />
                    <strong>📱</strong> {order.shippingAddress.phone}
                  </div>

                  {/* Status Update */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Update Status:</span>
                    {STATUSES.filter(s => s !== order.status).map(s => (
                      <button
                        key={s}
                        className="btn btn-outline btn-sm"
                        onClick={() => handleStatusUpdate(order._id, s)}
                        disabled={updating === order._id}
                        style={{ fontSize: '0.8rem' }}
                      >
                        {updating === order._id ? '...' : `${getStatusEmoji(s)} ${s}`}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination.pages > 1 && (
        <div className="pagination" style={{ marginTop: '1.5rem' }}>
          <button className="page-btn" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>←</button>
          {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(p => (
            <button key={p} className={`page-btn${page === p ? ' active' : ''}`} onClick={() => setPage(p)}>{p}</button>
          ))}
          <button className="page-btn" disabled={page >= pagination.pages} onClick={() => setPage(p => p + 1)}>→</button>
        </div>
      )}
    </div>
  );
}
