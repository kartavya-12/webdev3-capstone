import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    avatar: user?.avatar || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zip: user?.address?.zip || '',
    country: user?.address?.country || ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile({
        name: form.name,
        avatar: form.avatar,
        address: {
          street: form.street,
          city: form.city,
          state: form.state,
          zip: form.zip,
          country: form.country
        }
      });
      toast.success('Profile updated! Looking cute ✨');
    } catch (err) {
      toast.error(err.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page page-enter">
      <div className="container" style={{ maxWidth: '640px' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 800, marginBottom: '2rem' }}>
          My Profile 👤
        </h1>

        <div className="card card-body">
          {/* Avatar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
            <img
              src={form.avatar || `https://api.dicebear.com/7.x/fun-emoji/svg?seed=${user?.name}`}
              alt={user?.name}
              className="profile-avatar"
              onError={e => { e.target.src = `https://api.dicebear.com/7.x/fun-emoji/svg?seed=${user?.name}`; }}
            />
            <div>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700 }}>{user?.name}</h2>
              <p style={{ color: 'var(--text-muted)' }}>{user?.email}</p>
              <span className={`badge ${user?.role === 'admin' ? 'badge-yellow' : 'badge-pink'}`}>
                {user?.role === 'admin' ? '👑 Admin' : '✨ Customer'}
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '1rem' }}>Personal Info</h3>

            <div className="form-group">
              <label className="form-label" htmlFor="name">Display Name</label>
              <input id="name" type="text" className="form-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email-ro">Email</label>
              <input id="email-ro" type="email" className="form-input" value={user?.email} disabled style={{ opacity: 0.7, cursor: 'not-allowed' }} />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="avatar">Avatar URL</label>
              <input id="avatar" type="url" className="form-input" value={form.avatar} onChange={e => setForm(f => ({ ...f, avatar: e.target.value }))} placeholder="https://..." />
            </div>

            <h3 style={{ fontFamily: 'var(--font-heading)', margin: '1.5rem 0 1rem' }}>Shipping Address</h3>

            <div className="form-group">
              <label className="form-label" htmlFor="street">Street</label>
              <input id="street" type="text" className="form-input" value={form.street} onChange={e => setForm(f => ({ ...f, street: e.target.value }))} placeholder="123 Pastel Lane" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="city">City</label>
                <input id="city" type="text" className="form-input" value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="state">State</label>
                <input id="state" type="text" className="form-input" value={form.state} onChange={e => setForm(f => ({ ...f, state: e.target.value }))} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="zip">ZIP</label>
                <input id="zip" type="text" className="form-input" value={form.zip} onChange={e => setForm(f => ({ ...f, zip: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="country">Country</label>
                <input id="country" type="text" className="form-input" value={form.country} onChange={e => setForm(f => ({ ...f, country: e.target.value }))} />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={loading}>
              {loading ? <><div className="spinner" style={{ width: 20, height: 20 }} /> Saving...</> : 'Save Changes ✨'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
