import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Sparkles, Dices } from 'lucide-react';
import { api } from '../utils/api';
import { filterFallbackProducts } from '../data/fallbackProducts';
import { getCategoryEmoji } from '../utils/helpers';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import WhimsiLogo from '../components/WhimsiLogo';

const CATEGORIES = ['Stationery', 'Accessories', 'Home Decor', 'Fashion', 'Tech', 'Beauty', 'Toys', 'Food & Drinks'];

const WEEKLY_DROPS = [
  { day: 'MON', emoji: '✏️', title: 'Sakura Pens', cat: 'Stationery' },
  { day: 'TUE', emoji: '👁️', title: 'Uncanny Pins', cat: 'Accessories' },
  { day: 'WED', emoji: '🐠', title: 'Pixel Lamps', cat: 'Home Decor' },
  { day: 'THU', emoji: '🍓', title: 'Boba & Candy', cat: 'Food & Drinks' },
  { day: 'FRI', emoji: '🐱', title: 'Cozy Plushies', cat: 'Toys' },
  { day: 'SAT', emoji: '⌨️', title: 'Keycap Drops', cat: 'Tech' }
];

export default function HomePage({ onQuickView }) {
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState('Featured');
  const [loading, setLoading] = useState(true);
  const [heroQuery, setHeroQuery] = useState('');
  const { totalItems } = useCart();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();

  const xpPercent = Math.min(100, 20 + totalItems * 15 + wishlist.length * 10);

  useEffect(() => {
    setLoading(true);
    const endpoint = activeTab === 'Featured'
      ? '/products?featured=true&limit=8'
      : activeTab === 'All'
        ? '/products?limit=8'
        : `/products?category=${encodeURIComponent(activeTab)}&limit=8`;

    api(endpoint)
      .then(d => setProducts(d.products))
      .catch(() => {
        const fb = filterFallbackProducts({
          featured: activeTab === 'Featured' ? 'true' : '',
          category: activeTab !== 'Featured' && activeTab !== 'All' ? activeTab : '',
          limit: 8
        });
        setProducts(fb.products);
      })
      .finally(() => setLoading(false));
  }, [activeTab]);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const q = heroQuery.trim();
    navigate(q ? `/shop?search=${encodeURIComponent(q)}` : '/shop');
  };

  const handleSurpriseMe = () => {
    const inStock = products.filter(p => p.stock > 0);
    if (!inStock.length) {
      navigate('/shop');
      return;
    }
    const pick = inStock[Math.floor(Math.random() * inStock.length)];
    onQuickView?.(pick);
  };

  return (
    <div className="page page-enter" style={{ paddingTop: '70px', paddingBottom: 0 }}>
      {/* RPG Player HUD + Scrolling Pixel Marquee */}
      <div className="rpg-hud-bar">
        <div className="container rpg-hud-inner">
          <span className="pixel-text" style={{ fontSize: '0.68rem' }}>
            XP: BAZAAR LVL 03
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span className="pixel-text" style={{ fontSize: '0.68rem' }}>♥ VIBE</span>
            <div className="xp-bar-track" style={{ width: 110, height: 10 }}>
              <div className="xp-bar-fill" style={{ width: `${xpPercent}%` }} />
            </div>
            <span className="pixel-text" style={{ fontSize: '0.68rem' }}>PLAYER 01</span>
          </div>
        </div>
      </div>

      <div className="marquee-bar" aria-hidden="true">
        <div className="marquee-track">
          ★ WHIMSICART BAZAAR ★ FREE SHIPPING OVER ₹500 ★ 32 CURATED TREASURES ★ CASH ON DELIVERY ★ TAKE BREAKS &amp; DRINK WATER :3c ★ WHIMSICART BAZAAR ★ FREE SHIPPING OVER ₹500 ★ 32 CURATED TREASURES ★ CASH ON DELIVERY ★ TAKE BREAKS &amp; DRINK WATER :3c ★
        </div>
      </div>

      {/* Pixo-Inspired Centered Pixel Horizon Hero */}
      <section className="pixo-hero">
        <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
          <div className="hero-eyebrow" style={{ marginBottom: '1rem' }}>
            <span className="sparkle">🍓</span> GROTESQUELY BEAUTIFUL PIXEL BAZAAR
          </div>

          <h1 className="pixo-hero-title">
            Small pixels.<br />
            <span>Weirdly cute</span> treasures.
          </h1>

          <p className="pixo-hero-sub">
            A cozy strawberry cottage &amp; retro pixel bazaar for Swedish candy, uncanny pins, plushies, and botanical stationery.
          </p>

          {/* Center Mascot Showcase */}
          <div className="pixo-mascot-stage" style={{ padding: '0.75rem 5.5rem' }}>
            <span className="floating-pixel-deco" style={{ left: '4%', top: '8%' }} aria-hidden="true">✨</span>
            <span className="floating-pixel-deco" style={{ right: '4%', top: '12%', animationDelay: '0.7s' }} aria-hidden="true">🐠</span>
            <span className="floating-pixel-deco" style={{ left: '2%', bottom: '28%', animationDelay: '1.2s' }} aria-hidden="true">🍓</span>
            <span className="floating-pixel-deco" style={{ right: '2%', bottom: '28%', animationDelay: '0.4s' }} aria-hidden="true">🌿</span>

            <WhimsiLogo size={136} />
            <div className="pixel-speech-bubble" style={{ marginTop: '0.5rem' }}>
              take breaks! drink water :3c
            </div>
          </div>

          {/* Centered Instant Search Bar */}
          <form className="hero-search-form" onSubmit={handleHeroSearch} style={{ margin: '1.5rem auto 1rem' }}>
            <Search size={18} style={{ color: 'var(--text-muted)', flexShrink: 0 }} aria-hidden="true" />
            <input
              type="search"
              className="hero-search-input"
              placeholder="Search candy, plushies, lamps, pins..."
              value={heroQuery}
              onChange={e => setHeroQuery(e.target.value)}
              aria-label="Search WhimsiCart products"
            />
            <button type="submit" className="btn btn-primary btn-sm">
              SEARCH <ArrowRight size={14} />
            </button>
          </form>

          {/* Quick Vibe Chips + Surprise Me */}
          <div className="vibe-chips" style={{ justifyContent: 'center' }}>
            <button type="button" className="vibe-chip" style={{ background: 'var(--lavender)' }} onClick={handleSurpriseMe}>
              <Dices size={12} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} /> Surprise Me!
            </button>
            {[
              { label: '🍓 Sweet Treats', to: '/shop?category=Food+%26+Drinks' },
              { label: '✏️ Stationery', to: '/shop?category=Stationery' },
              { label: '🧸 Plushies', to: '/shop?category=Toys' },
              { label: '👁️ Accessories', to: '/shop?category=Accessories' }
            ].map(chip => (
              <button key={chip.label} type="button" className="vibe-chip" onClick={() => navigate(chip.to)}>
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        {/* Stepped Pixel Terrain Divider */}
        <div className="pixel-horizon-divider" aria-hidden="true">
          <svg viewBox="0 0 1200 56" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '56px' }}>
            <path
              d="M0,56 L0,36 L80,36 L80,20 L160,20 L160,36 L260,36 L260,12 L340,12 L340,28 L460,28 L460,40 L580,40 L580,16 L680,16 L680,32 L800,32 L800,12 L900,12 L900,36 L1020,36 L1020,22 L1120,22 L1120,38 L1200,38 L1200,56 Z"
              fill="#FF3B7F"
            />
          </svg>
        </div>
      </section>

      {/* Nectar-Inspired Cherry-Magenta Weekly Drop Band */}
      <section className="pixel-band" style={{ borderTop: 'none', paddingTop: '2rem' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
            <div className="pixel-text" style={{ fontSize: '0.72rem', opacity: 0.92, marginBottom: '0.3rem' }}>
              ★ WHERE TO CATCH THE CART ★
            </div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', color: '#FFFFFF' }}>
              Fresh Drops This Week 🍬
            </h2>
          </div>

          <div className="drop-calendar-grid">
            {WEEKLY_DROPS.map(drop => (
              <button
                key={drop.day}
                type="button"
                className="drop-day-card"
                onClick={() => navigate(`/shop?category=${encodeURIComponent(drop.cat)}`)}
              >
                <div className="pixel-text" style={{ fontSize: '0.68rem', color: 'var(--cherry)', marginBottom: '0.35rem' }}>
                  {drop.day}
                </div>
                <div style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>{drop.emoji}</div>
                <div style={{ fontWeight: 800, fontSize: '0.92rem' }}>{drop.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--gray-600)' }}>{drop.cat}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Live-Filter Specimen Showcase */}
      <section className="section">
        <div className="container">
          <div className="cabinet-showcase" style={{ position: 'relative' }}>
            <span className="floating-pixel-deco" style={{ top: '16px', left: '22px', fontSize: '1.35rem' }} aria-hidden="true">🦋</span>
            <span className="floating-pixel-deco" style={{ top: '18px', right: '24px', fontSize: '1.35rem', animationDelay: '0.6s' }} aria-hidden="true">🍓</span>

            <div className="section-header" style={{ marginBottom: '1.35rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                <WhimsiLogo size={36} />
                <span className="auth-kicker" style={{ margin: 0, background: 'var(--lavender)', color: '#1E162B' }}>
                  ✨ CURATED TREASURES
                </span>
              </div>
              <h2 className="section-title">Explore the Cabinet 🌟</h2>
              <p className="section-subtitle">Pick a vibe drawer, tap 👁️ for Quick View, or ❤️ to save</p>
            </div>

            {/* Live Category Filter Tabs */}
            <div className="live-tabs">
              {['Featured', 'All', ...CATEGORIES].map(tab => (
                <button
                  key={tab}
                  type="button"
                  className={`live-tab${activeTab === tab ? ' active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab === 'Featured' ? '⭐ Featured' : tab === 'All' ? '🌈 All' : `${getCategoryEmoji(tab)} ${tab}`}
                </button>
              ))}
            </div>

            <div className="product-grid">
              {loading
                ? Array.from({ length: 8 }, (_, i) => <SkeletonCard key={i} />)
                : products.map(p => <ProductCard key={p._id} product={p} onQuickView={onQuickView} />)
              }
            </div>

            <div style={{ textAlign: 'center', marginTop: '2.25rem' }}>
              <Link to={activeTab !== 'Featured' && activeTab !== 'All' ? `/shop?category=${encodeURIComponent(activeTab)}` : '/shop'} className="btn btn-primary btn-lg" style={{ borderRadius: '9999px' }}>
                VIEW ALL 32 TREASURES 🛍️
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="os-window">
            <div className="os-titlebar strawberry">
              <span>💌 club_invite.txt</span>
              <div className="os-controls" aria-hidden="true">
                <span className="os-btn-box">×</span>
              </div>
            </div>
            <div style={{
              background: 'linear-gradient(135deg, var(--cobalt) 0%, var(--ocean) 100%)',
              padding: '2.75rem 2rem',
              textAlign: 'center',
              color: '#FFF8E7'
            }}>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', marginBottom: '0.75rem', color: '#FFF8E7' }}>
                Join the Strawberry Cottage Club 🍓
              </h2>
              <p style={{ marginBottom: '1.5rem', opacity: 0.94 }}>
                Save your wishlist, unlock free shipping over ₹500, and collect rare drops.
              </p>
              <Link to="/register" className="btn btn-secondary btn-lg">
                <Sparkles size={16} /> CREATE ACCOUNT
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
