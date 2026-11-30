import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu, X, Sun, Moon, User, LogOut, LayoutDashboard, Heart } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import WhimsiLogo from './WhimsiLogo';

export default function Navbar({ darkMode, toggleDark, onOpenCart, onOpenWishlist }) {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { totalItems, isShaking } = useCart();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
    setMenuOpen(false);
    setDropOpen(false);
  };

  useEffect(() => {
    setMenuOpen(false);
  }, [window.location.pathname]);

  return (
    <>
      <nav className="navbar" role="navigation" aria-label="Main navigation">
        <div className="container navbar-inner">
          {/* Logo */}
          <Link to="/" className="nav-logo" aria-label="WhimsiCart Home">
            <WhimsiLogo size={40} />
            <span>WhimsiCart</span>
          </Link>

          {/* Desktop nav */}
          <div className="nav-links">
            <NavLink to="/" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} end>🏠 Home</NavLink>
            <NavLink to="/shop" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>🛍️ Shop</NavLink>
            {isAdmin && (
              <NavLink to="/admin" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>👑 Admin</NavLink>
            )}
          </div>

          {/* Actions */}
          <div className="nav-actions">
            {/* Theme toggle */}
            <button
              className="theme-toggle"
              onClick={toggleDark}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Light mode' : 'Dark mode'}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Wishlist */}
            <button
              type="button"
              onClick={onOpenWishlist}
              className="cart-btn"
              aria-label={`Open wishlist with ${wishlist.length} saved items`}
              title="Saved wishlist"
            >
              <Heart size={20} fill={wishlist.length > 0 ? 'var(--hot-pink)' : 'none'} color={wishlist.length > 0 ? 'var(--hot-pink)' : 'currentColor'} />
              {wishlist.length > 0 && (
                <span className="cart-count" style={{ background: 'var(--cobalt)' }}>{wishlist.length}</span>
              )}
            </button>

            {/* Cart */}
            {isAuthenticated && (
              <button
                type="button"
                onClick={onOpenCart}
                className={`cart-btn${isShaking ? ' shake' : ''}`}
                aria-label={`Open cart drawer with ${totalItems} items`}
              >
                <ShoppingBag size={22} />
                {totalItems > 0 && (
                  <span className="cart-count" key={totalItems}>{totalItems}</span>
                )}
              </button>
            )}

            {/* User menu */}
            {isAuthenticated ? (
              <div style={{ position: 'relative' }}>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => setDropOpen(o => !o)}
                  aria-expanded={dropOpen}
                  aria-haspopup="true"
                >
                  <User size={16} />
                  {user?.name?.split(' ')[0]}
                </button>
                {dropOpen && (
                  <div
                    style={{
                      position: 'absolute', right: 0, top: 'calc(100% + 8px)',
                      background: 'var(--bg)', border: '2px solid var(--border)',
                      borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-md)',
                      minWidth: '180px', zIndex: 100, overflow: 'hidden'
                    }}
                    role="menu"
                  >
                    <Link to="/profile" className="mobile-nav-link" style={{ padding: '0.75rem 1rem', fontSize: '0.9rem' }} onClick={() => setDropOpen(false)} role="menuitem">
                      <User size={16} /> My Profile
                    </Link>
                    <Link to="/orders" className="mobile-nav-link" style={{ padding: '0.75rem 1rem', fontSize: '0.9rem' }} onClick={() => setDropOpen(false)} role="menuitem">
                      📦 My Orders
                    </Link>
                    {isAdmin && (
                      <Link to="/admin" className="mobile-nav-link" style={{ padding: '0.75rem 1rem', fontSize: '0.9rem' }} onClick={() => setDropOpen(false)} role="menuitem">
                        <LayoutDashboard size={16} /> Admin Panel
                      </Link>
                    )}
                    <button
                      className="mobile-nav-link"
                      style={{ width: '100%', padding: '0.75rem 1rem', fontSize: '0.9rem', color: 'var(--error)', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}
                      onClick={handleLogout}
                      role="menuitem"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                )}
                {dropOpen && (
                  <div
                    style={{ position: 'fixed', inset: 0, zIndex: 99 }}
                    onClick={() => setDropOpen(false)}
                    aria-hidden
                  />
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Link to="/login" className="btn btn-outline btn-sm">Login</Link>
                <Link to="/register" className="btn btn-primary btn-sm">Sign up ✨</Link>
              </div>
            )}

            {/* Hamburger */}
            <button
              className="hamburger"
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Toggle mobile menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile nav */}
      <div className={`mobile-nav${menuOpen ? ' open' : ''}`} role="dialog" aria-label="Mobile navigation">
        <Link to="/" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>🏠 Home</Link>
        <Link to="/shop" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>🛍️ Shop</Link>
        {isAuthenticated && (
          <>
            <Link to="/cart" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>🛒 Cart {totalItems > 0 && `(${totalItems})`}</Link>
            <Link to="/orders" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>📦 My Orders</Link>
            <Link to="/profile" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>👤 Profile</Link>
          </>
        )}
        {isAdmin && (
          <Link to="/admin" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>👑 Admin Panel</Link>
        )}
        {!isAuthenticated ? (
          <>
            <Link to="/login" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>🔑 Login</Link>
            <Link to="/register" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>✨ Sign Up</Link>
          </>
        ) : (
          <button
            className="mobile-nav-link"
            style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', color: 'var(--error)' }}
            onClick={handleLogout}
          >
            👋 Logout
          </button>
        )}
      </div>
    </>
  );
}
