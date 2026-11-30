import { useState, useEffect } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { api } from '../utils/api';
import { formatPrice } from '../utils/helpers';
import Confetti from '../components/Confetti';

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    fullName: user?.name || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zip: user?.address?.zip || '',
    country: user?.address?.country || 'India',
    phone: ''
  });

  const shippingPrice = totalPrice >= 500 ? 0 : 49;
  const finalTotal = totalPrice + shippingPrice;

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name required';
    if (!form.street.trim()) errs.street = 'Street address required';
    if (!form.city.trim()) errs.city = 'City required';
    if (!form.state.trim()) errs.state = 'State required';
    if (!form.zip.trim()) errs.zip = 'ZIP code required';
    if (!form.country.trim()) errs.country = 'Country required';
    if (!form.phone.trim()) errs.phone = 'Phone number required';
    else if (!/^\d{10}$/.test(form.phone.replace(/\s/g, ''))) errs.phone = 'Enter valid 10-digit phone';
    return errs;
  };

  const handleChange = (field, val) => {
    setForm(f => ({ ...f, [field]: val }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    if (!cart?.items?.length) { toast.error('Cart is empty!'); return; }

    setLoading(true);
    try {
      const data = await api('/orders', {
        method: 'POST',
        body: JSON.stringify({ shippingAddress: form })
      });
      await clearCart();
      setConfetti(true);
      setTimeout(() => {
        navigate(`/order-success/${data.order._id}`);
      }, 1200);
    } catch (err) {
      toast.error(err.message || 'Order failed 🥺');
    } finally {
      setLoading(false);
    }
  };

  if (!cart?.items?.length && !loading) {
    return <Navigate to="/cart" replace />;
  }

  return (
    <div className="page page-enter">
      <Confetti active={confetti} />
      <div className="container">
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 800, marginBottom: '2rem' }}>
          Checkout 🛍️
        </h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '2rem', alignItems: 'start' }}>
          {/* Form */}
          <div className="card card-body">
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', marginBottom: '1.5rem' }}>
              📦 Shipping Address
            </h2>
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="fullName">Full Name</label>
                <input id="fullName" type="text" className="form-input" value={form.fullName} onChange={e => handleChange('fullName', e.target.value)} placeholder="Sakura Chan" aria-invalid={!!errors.fullName} />
                {errors.fullName && <span className="form-error">{errors.fullName}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="phone">Phone Number</label>
                <input id="phone" type="tel" className="form-input" value={form.phone} onChange={e => handleChange('phone', e.target.value)} placeholder="9876543210" aria-invalid={!!errors.phone} />
                {errors.phone && <span className="form-error">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="street">Street Address</label>
                <input id="street" type="text" className="form-input" value={form.street} onChange={e => handleChange('street', e.target.value)} placeholder="123 Pastel Lane" aria-invalid={!!errors.street} />
                {errors.street && <span className="form-error">{errors.street}</span>}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="city">City</label>
                  <input id="city" type="text" className="form-input" value={form.city} onChange={e => handleChange('city', e.target.value)} placeholder="Mumbai" aria-invalid={!!errors.city} />
                  {errors.city && <span className="form-error">{errors.city}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="state">State</label>
                  <input id="state" type="text" className="form-input" value={form.state} onChange={e => handleChange('state', e.target.value)} placeholder="Maharashtra" aria-invalid={!!errors.state} />
                  {errors.state && <span className="form-error">{errors.state}</span>}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="zip">ZIP Code</label>
                  <input id="zip" type="text" className="form-input" value={form.zip} onChange={e => handleChange('zip', e.target.value)} placeholder="400001" aria-invalid={!!errors.zip} />
                  {errors.zip && <span className="form-error">{errors.zip}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="country">Country</label>
                  <input id="country" type="text" className="form-input" value={form.country} onChange={e => handleChange('country', e.target.value)} placeholder="India" aria-invalid={!!errors.country} />
                  {errors.country && <span className="form-error">{errors.country}</span>}
                </div>
              </div>

              {/* Payment */}
              <div style={{ background: 'var(--mint)', border: '2px solid #2D8E6A', borderRadius: 'var(--radius-md)', padding: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ fontWeight: 700, marginBottom: '0.4rem' }}>💵 Payment Method</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <input type="radio" id="cod" name="payment" defaultChecked readOnly />
                  <label htmlFor="cod" style={{ fontWeight: 600 }}>Cash on Delivery (COD)</label>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.4rem' }}>
                  Pay when your package arrives! Easy peasy 🎉
                </p>
              </div>

              <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={loading}>
                {loading
                  ? <><div className="spinner" style={{ width: 20, height: 20 }} /> Placing order...</>
                  : `Place Order 🎉 — ${formatPrice(finalTotal)}`
                }
              </button>
            </form>
          </div>

          {/* Summary */}
          <aside>
            <div className="cart-summary">
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem' }}>
                Order Summary ✨
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
                {cart?.items?.map(item => (
                  <div key={item.product?._id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <img
                      src={item.product?.image}
                      alt={item.product?.name}
                      style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border)' }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.product?.name}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>x{item.quantity}</div>
                    </div>
                    <div style={{ fontWeight: 700, color: 'var(--hot-pink)' }}>
                      {formatPrice((item.product?.price || 0) * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span style={{ color: shippingPrice === 0 ? 'var(--success)' : 'inherit' }}>
                  {shippingPrice === 0 ? '🎉 FREE' : formatPrice(shippingPrice)}
                </span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span className="value">{formatPrice(finalTotal)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
