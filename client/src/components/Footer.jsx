import { Link } from 'react-router-dom';
import WhimsiLogo from './WhimsiLogo';

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--bg-card)',
      borderTop: '2.5px solid var(--border)',
      padding: '3rem 0 1.5rem',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontFamily: 'var(--font-pixel)', fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.75rem' }}>
              <WhimsiLogo size={36} />
              <span>WhimsiCart</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
              A grotesquely beautiful pixel-botanical bazaar for curious, cozy, and uncanny treasures. 🍓👁️🌿
            </p>
            <div className="pixel-speech-bubble" style={{ marginTop: '0.9rem', fontSize: '0.68rem' }}>
              take breaks! drink water · rest your eyes :3c
            </div>
          </div>
          <div>
            <h4 style={{ marginBottom: '0.75rem', fontFamily: 'var(--font-pixel)', fontSize: '0.85rem' }}>SYSTEM // LINKS</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Link to="/" style={{ fontWeight: 700, opacity: 0.85 }}>🏠 Home</Link>
              <Link to="/shop" style={{ fontWeight: 700, opacity: 0.85 }}>🛍️ Shop</Link>
              <Link to="/cart" style={{ fontWeight: 700, opacity: 0.85 }}>🛒 Cart</Link>
              <Link to="/orders" style={{ fontWeight: 700, opacity: 0.85 }}>📦 Orders</Link>
            </div>
          </div>
          <div>
            <h4 style={{ marginBottom: '0.75rem', fontFamily: 'var(--font-pixel)', fontSize: '0.85rem' }}>ITEMS // VIBES</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {['Stationery', 'Accessories', 'Home Decor', 'Fashion', 'Tech', 'Beauty'].map(cat => (
                <Link key={cat} to={`/shop?category=${encodeURIComponent(cat)}`} style={{ fontWeight: 700, opacity: 0.85 }}>
                  🌿 {cat}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 style={{ marginBottom: '0.75rem', fontFamily: 'var(--font-pixel)', fontSize: '0.85rem' }}>VIBE CHECK ✨</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.75 }}>
              🍓 Free shipping on orders over ₹500<br />
              🐠 Pixel-packed with care<br />
              🌿 Botanical eco-friendly wraps<br />
              👁️ Fresh uncanny drops weekly
            </p>
          </div>
        </div>
        <div style={{
          borderTop: '2px dashed var(--border)',
          paddingTop: '1.25rem',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontFamily: 'var(--font-pixel)',
          fontSize: '0.72rem',
          fontWeight: 700
        }}>
          WHIMSICART.EXE © {new Date().getFullYear()} — GROTESQUELY BEAUTIFUL THINGS 🍓👁️🌿
        </div>
      </div>
    </footer>
  );
}
