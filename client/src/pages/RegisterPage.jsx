import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { useCart } from '../contexts/CartContext';
import { Eye, EyeOff, Sparkles } from 'lucide-react';
import MiniCatchGame from '../components/MiniCatchGame';
import WhimsiLogo from '../components/WhimsiLogo';
import ReactiveAuthMascot from '../components/ReactiveAuthMascot';

const AVATAR_SEEDS = ['Sakura', 'Mochi', 'PixelCat', 'Berry', 'Frog'];

export default function RegisterPage() {
  const { register } = useAuth();
  const { fetchCart } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [avatarSeed, setAvatarSeed] = useState('Sakura');
  const [agreed, setAgreed] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const [mood, setMood] = useState('idle');

  const getPasswordStrength = (pw) => {
    if (!pw) return { label: 'EMPTY', pct: 0, color: '#8B9D96' };
    let score = 0;
    if (pw.length >= 6) score += 1;
    if (pw.length >= 10) score += 1;
    if (/[A-Z]/.test(pw) || /[0-9]/.test(pw)) score += 1;
    if (/[^A-Za-z0-9]/.test(pw)) score += 1;
    if (score <= 1) return { label: 'WEAK 🌱', pct: 30, color: '#FF6B8B' };
    if (score === 2) return { label: 'COZY 🌸', pct: 65, color: '#FFE58F' };
    return { label: 'STRONG ✨', pct: 100, color: '#8CF0B2' };
  };

  const strength = getPasswordStrength(form.password);

  const validate = () => {
    const errs = {};
    if (!form.name || form.name.trim().length < 2) errs.name = 'Min 2 characters';
    if (!form.email) errs.email = 'Email required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Valid email required';
    if (!form.password || form.password.length < 6) errs.password = 'Min 6 characters';
    if (form.password !== form.confirm) errs.confirm = 'Passwords must match';
    if (!agreed) errs.agreed = 'Please accept terms';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); setMood('error'); return; }
    setErrors({});
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      setMood('success');
      await fetchCart();
      toast.success('Welcome to WhimsiCart! 🎉');
      navigate('/');
    } catch (err) {
      setMood('error');
      toast.error(err.message || 'Registration failed 🥺');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page page-enter" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '95px' }}>
      <div className="container" style={{ maxWidth: '980px' }}>
        <div className="wave-auth-card">
          {/* Left Scenic Botanical + Mini-Game + Avatar Picker */}
          <div className="wave-auth-left">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <img
                  src={`https://api.dicebear.com/7.x/fun-emoji/svg?seed=${avatarSeed}`}
                  alt="Selected player avatar"
                  style={{ width: 52, height: 52, borderRadius: '14px', border: '2px solid #1E162B', boxShadow: '3px 3px 0px #1E162B', background: '#FFFFFF' }}
                />
                <div>
                  <div className="pixel-text" style={{ fontSize: '0.65rem', color: '#2C4E37', letterSpacing: '0.12em' }}>
                    W E L C O M E
                  </div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 800, color: '#1E162B' }}>
                    Pick Avatar &amp; Play 🍓
                  </div>
                </div>
              </div>
              <WhimsiLogo size={46} />
            </div>

            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              {AVATAR_SEEDS.map(seed => (
                <button
                  key={seed}
                  type="button"
                  onClick={() => setAvatarSeed(seed)}
                  className="vibe-chip"
                  style={avatarSeed === seed ? { background: '#174E45', color: '#FFFFFF' } : undefined}
                >
                  {seed}
                </button>
              ))}
            </div>

            <MiniCatchGame compact />

            {/* Organic S-Wave SVG Divider */}
            <svg className="wave-auth-divider" viewBox="0 0 64 560" preserveAspectRatio="none" aria-hidden="true">
              <path d="M36,0 C4,140 62,265 28,395 C6,470 34,515 44,560 L64,560 L64,0 Z" fill="#174E45" />
            </svg>
          </div>

          {/* Right Deep-Emerald Gen-Z Sign Up Form */}
          <div className="wave-auth-right">
            <ReactiveAuthMascot
              mood={mood}
              gaze={Math.min(1, (form.name.length + form.email.length) / 28)}
              peeking={showPass}
            />
            <div style={{ marginBottom: '0.9rem', textAlign: 'center' }}>
              <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.85rem', fontWeight: 800, lineHeight: 1.12, marginBottom: '0.2rem' }}>
                Hello!
              </h1>
              <p style={{ color: '#CDE6C3', fontSize: '0.92rem', fontWeight: 600 }}>
                We are glad to see you :)
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {/* 2-Column Pill Inputs matching reference */}
              <div className="wave-grid-2" style={{ marginBottom: '0.85rem' }}>
                <div>
                  <label className="wave-label" htmlFor="name">NAME</label>
                  <input
                    id="name"
                    type="text"
                    className="wave-pill-input"
                    placeholder="Sakura Chan"
                    value={form.name}
                    onFocus={() => setMood('email')}
                    onBlur={() => setMood('idle')}
                    onChange={e => { setMood('email'); setForm(f => ({ ...f, name: e.target.value })); }}
                    aria-invalid={!!errors.name}
                    autoComplete="name"
                  />
                  {errors.name && <span className="form-error" style={{ color: '#FFB3C1', paddingLeft: '0.4rem' }}>{errors.name}</span>}
                </div>

                <div>
                  <label className="wave-label" htmlFor="email">EMAIL ADDRESS</label>
                  <input
                    id="email"
                    type="email"
                    className="wave-pill-input"
                    placeholder="you@email.com"
                    value={form.email}
                    onFocus={() => setMood('email')}
                    onBlur={() => setMood('idle')}
                    onChange={e => { setMood('email'); setForm(f => ({ ...f, email: e.target.value })); }}
                    aria-invalid={!!errors.email}
                    autoComplete="email"
                  />
                  {errors.email && <span className="form-error" style={{ color: '#FFB3C1', paddingLeft: '0.4rem' }}>{errors.email}</span>}
                </div>
              </div>

              <div className="wave-grid-2" style={{ marginBottom: '0.85rem' }}>
                <div>
                  <label className="wave-label" htmlFor="password">PASSWORD</label>
                  <div style={{ position: 'relative' }}>
                    <input
                      id="password"
                      type={showPass ? 'text' : 'password'}
                      className="wave-pill-input"
                      style={{ paddingRight: '2.4rem' }}
                      placeholder="••••••"
                      value={form.password}
                      onFocus={() => setMood('password')}
                      onBlur={() => setMood('idle')}
                      onChange={e => { setMood('password'); setForm(f => ({ ...f, password: e.target.value })); }}
                      aria-invalid={!!errors.password}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(s => !s)}
                      style={{ position: 'absolute', right: '0.8rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#CDE6C3' }}
                      aria-label={showPass ? 'Hide password' : 'Show password'}
                    >
                      {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                  {errors.password && <span className="form-error" style={{ color: '#FFB3C1', paddingLeft: '0.4rem' }}>{errors.password}</span>}
                </div>

                <div>
                  <label className="wave-label" htmlFor="confirm">REPEAT PASSWORD</label>
                  <input
                    id="confirm"
                    type={showPass ? 'text' : 'password'}
                    className="wave-pill-input"
                    placeholder="••••••"
                    value={form.confirm}
                    onFocus={() => setMood('password')}
                    onBlur={() => setMood('idle')}
                    onChange={e => { setMood('password'); setForm(f => ({ ...f, confirm: e.target.value })); }}
                    aria-invalid={!!errors.confirm}
                    autoComplete="new-password"
                  />
                  {errors.confirm && <span className="form-error" style={{ color: '#FFB3C1', paddingLeft: '0.4rem' }}>{errors.confirm}</span>}
                </div>
              </div>

              {form.password && (
                <div style={{ marginBottom: '0.85rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-pixel)', fontSize: '0.58rem', color: '#CDE6C3', marginBottom: '0.2rem' }}>
                    <span>PASSWORD POWER</span>
                    <span style={{ color: strength.color }}>{strength.label}</span>
                  </div>
                  <div className="xp-bar-track" style={{ height: 6, background: 'rgba(255,255,255,0.15)', borderColor: '#CDE6C3' }}>
                    <div style={{ width: `${strength.pct}%`, height: '100%', background: strength.color, transition: 'width 0.3s ease' }} />
                  </div>
                </div>
              )}

              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: '#CDE6C3', marginBottom: '1rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
                <span>I agree to the WhimsiCart <strong style={{ color: '#FFE58F' }}>Bazaar Rules</strong> ✨</span>
              </label>
              {errors.agreed && <div className="form-error" style={{ color: '#FFB3C1', marginTop: '-0.6rem', marginBottom: '0.75rem' }}>{errors.agreed}</div>}

              <button type="submit" className="wave-submit-btn" style={{ width: '100%' }} disabled={loading}>
                {loading
                  ? <><div className="spinner" style={{ width: 16, height: 16 }} /> CREATING...</>
                  : <><Sparkles size={15} /> SIGN UP</>
                }
              </button>
            </form>

            <p style={{ marginTop: '1.15rem', textAlign: 'center', color: '#CDE6C3', fontSize: '0.88rem' }}>
              Already a member?{' '}
              <Link to="/login" style={{ color: '#FFE58F', fontWeight: 800, textDecoration: 'underline' }}>
                Sign In ✨
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
