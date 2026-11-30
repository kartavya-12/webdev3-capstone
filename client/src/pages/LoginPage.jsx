import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { useCart } from '../contexts/CartContext';
import { Eye, EyeOff, Sparkles, Crown, User as UserIcon } from 'lucide-react';
import MiniCatchGame from '../components/MiniCatchGame';
import WhimsiLogo from '../components/WhimsiLogo';
import ReactiveAuthMascot from '../components/ReactiveAuthMascot';

export default function LoginPage() {
  const { login } = useAuth();
  const { fetchCart } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const [mood, setMood] = useState('idle');

  const validate = () => {
    const errs = {};
    if (!form.email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.password) errs.password = 'Password is required';
    return errs;
  };

  const fillDemo = (email, password, label) => {
    setForm({ email, password });
    setErrors({});
    toast.info(`Filled ${label} credentials! ✨`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); setMood('error'); return; }
    setErrors({});
    setLoading(true);
    try {
      const data = await login(form.email, form.password);
      setMood('success');
      await fetchCart();
      toast.success(data.message || 'Welcome back! ✨');
      navigate(data.user.role === 'admin' ? '/admin' : from, { replace: true });
    } catch (err) {
      setMood('error');
      toast.error(err.message || 'Login failed 🥺');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page page-enter" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '95px' }}>
      <div className="container" style={{ maxWidth: '960px' }}>
        <div className="wave-auth-card">
          {/* Left Scenic Botanical + Mini-Game Side */}
          <div className="wave-auth-left">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
              <div>
                <div className="pixel-text" style={{ fontSize: '0.7rem', color: '#2C4E37', letterSpacing: '0.16em' }}>
                  W E L C O M E
                </div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', fontWeight: 800, color: '#1E162B' }}>
                  WhimsiCart Valley 🍓
                </div>
              </div>
              <WhimsiLogo size={54} />
            </div>

            <MiniCatchGame compact />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', fontWeight: 700, color: '#2C4E37' }}>
              <span>🌿 Use ← → or mouse</span>
              <span>✨ Catch drops, dodge 🍄</span>
            </div>

            {/* Organic S-Wave SVG Divider */}
            <svg className="wave-auth-divider" viewBox="0 0 64 540" preserveAspectRatio="none" aria-hidden="true">
              <path d="M36,0 C4,135 62,250 28,380 C6,455 34,500 44,540 L64,540 L64,0 Z" fill="#174E45" />
            </svg>
          </div>

          {/* Right Deep-Emerald Gen-Z Form Side */}
          <div className="wave-auth-right">
            <ReactiveAuthMascot
              mood={mood}
              gaze={Math.min(1, form.email.length / 26)}
              peeking={showPass}
            />
            <div style={{ marginBottom: '1rem', textAlign: 'center' }}>
              <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.85rem', fontWeight: 800, lineHeight: 1.12, marginBottom: '0.2rem' }}>
                Hello!
              </h1>
              <p style={{ color: '#CDE6C3', fontSize: '0.92rem', fontWeight: 600 }}>
                We are glad to see you back :3c
              </p>
            </div>

            {/* Quick Demo Pills (inspired by social pills row) */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              <button
                type="button"
                className="wave-ghost-pill"
                style={{ background: 'rgba(205, 230, 195, 0.2)', borderColor: '#CDE6C3' }}
                onClick={() => fillDemo('sakura@whimsicart.com', 'customer123', 'Customer')}
              >
                <UserIcon size={12} /> Demo Customer
              </button>
              <button
                type="button"
                className="wave-ghost-pill"
                onClick={() => fillDemo('admin@whimsicart.com', 'admin123', 'Admin')}
              >
                <Crown size={12} /> Demo Admin
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.1rem', color: 'rgba(205,230,195,0.6)', fontSize: '0.78rem' }}>
              <span style={{ flex: 1, height: 1, background: 'rgba(205,230,195,0.25)' }} />
              <span className="pixel-text" style={{ fontSize: '0.62rem' }}>OR SIGN IN</span>
              <span style={{ flex: 1, height: 1, background: 'rgba(205,230,195,0.25)' }} />
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label className="wave-label" htmlFor="email">EMAIL ADDRESS</label>
                <input
                  id="email"
                  type="email"
                  className="wave-pill-input"
                  placeholder="sakura@whimsicart.com"
                  value={form.email}
                  onFocus={() => setMood('email')}
                  onBlur={() => setMood('idle')}
                  onChange={e => { setMood('email'); setForm(f => ({ ...f, email: e.target.value })); }}
                  aria-invalid={!!errors.email}
                  autoComplete="email"
                />
                {errors.email && <span className="form-error" style={{ color: '#FFB3C1', paddingLeft: '0.4rem' }}>{errors.email}</span>}
              </div>

              <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                <label className="wave-label" htmlFor="password">PASSWORD</label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="password"
                    type={showPass ? 'text' : 'password'}
                    className="wave-pill-input"
                    style={{ paddingRight: '2.7rem' }}
                    placeholder="••••••••"
                    value={form.password}
                    onFocus={() => setMood('password')}
                    onBlur={() => setMood('idle')}
                    onChange={e => { setMood('password'); setForm(f => ({ ...f, password: e.target.value })); }}
                    aria-invalid={!!errors.password}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(s => !s)}
                    style={{ position: 'absolute', right: '0.9rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#CDE6C3' }}
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && <span className="form-error" style={{ color: '#FFB3C1', paddingLeft: '0.4rem' }}>{errors.password}</span>}
              </div>

              <button type="submit" className="wave-submit-btn" style={{ width: '100%' }} disabled={loading}>
                {loading
                  ? <><div className="spinner" style={{ width: 16, height: 16 }} /> LOGGING IN...</>
                  : <><Sparkles size={15} /> SIGN IN</>
                }
              </button>
            </form>

            <p style={{ marginTop: '1.25rem', textAlign: 'center', color: '#CDE6C3', fontSize: '0.88rem' }}>
              New to WhimsiCart?{' '}
              <Link to="/register" style={{ color: '#FFE58F', fontWeight: 800, textDecoration: 'underline' }}>
                Create an account ✨
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
