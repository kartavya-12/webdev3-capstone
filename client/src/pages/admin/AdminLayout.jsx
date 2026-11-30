import { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingBag, BarChart3, Users } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const ADMIN_LINKS = [
  { to: '/admin', icon: <LayoutDashboard size={18} />, label: 'Dashboard', end: true },
  { to: '/admin/products', icon: <Package size={18} />, label: 'Products' },
  { to: '/admin/orders', icon: <ShoppingBag size={18} />, label: 'Orders' },
  { to: '/admin/sales', icon: <BarChart3 size={18} />, label: 'Sales Report' }
];

export default function AdminLayout() {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  if (!isAdmin) {
    navigate('/');
    return null;
  }

  return (
    <div className="page page-enter">
      <div className="container">
        <div style={{ marginBottom: '1.5rem' }}>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', fontWeight: 800 }}>
            👑 Admin Panel
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>Welcome back, {user?.name}!</p>
        </div>

        <div className="admin-layout">
          {/* Sidebar */}
          <aside className="admin-sidebar" role="navigation" aria-label="Admin navigation">
            {ADMIN_LINKS.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) => `admin-nav-link${isActive ? ' active' : ''}`}
              >
                {link.icon} {link.label}
              </NavLink>
            ))}
          </aside>

          {/* Content */}
          <main>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
