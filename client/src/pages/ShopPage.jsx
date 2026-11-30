import { useState, useEffect, Fragment } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, Dices, Sparkles } from 'lucide-react';
import { api } from '../utils/api';
import { filterFallbackProducts } from '../data/fallbackProducts';
import { getCategoryEmoji } from '../utils/helpers';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import WhimsiLogo from '../components/WhimsiLogo';

const CATEGORIES = ['Stationery', 'Accessories', 'Home Decor', 'Fashion', 'Tech', 'Beauty', 'Toys', 'Food & Drinks'];
const SORT_OPTIONS = [
  { label: '✨ Newest Drops', value: 'createdAt-desc' },
  { label: '💸 Price: Low → High', value: 'price-asc' },
  { label: '💎 Price: High → Low', value: 'price-desc' },
  { label: '⭐ Top Rated', value: 'rating-desc' }
];

export default function ShopPage({ onQuickView }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Filters from URL
  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || 'createdAt-desc';
  const page = parseInt(searchParams.get('page') || '1');
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const featured = searchParams.get('featured') || '';

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([k, v]) => {
      if (v === '' || v === null || v === undefined) next.delete(k);
      else next.set(k, v);
    });
    if (!('page' in updates)) next.set('page', '1');
    setSearchParams(next, { replace: true });
  };

  useEffect(() => {
    setLoading(true);
    const [sortField, sortOrder] = sort.split('-');
    const params = new URLSearchParams({
      ...(search && { search }),
      ...(category && { category }),
      ...(minPrice && { minPrice }),
      ...(maxPrice && { maxPrice }),
      ...(featured === 'true' && { featured: 'true' }),
      sort: sortField,
      order: sortOrder,
      page,
      limit: 12
    });

    api(`/products?${params}`)
      .then(d => {
        setProducts(d.products);
        setPagination(d.pagination);
      })
      .catch(() => {
        const fb = filterFallbackProducts({
          search, category, minPrice, maxPrice, featured,
          sort: sortField, order: sortOrder, page, limit: 12
        });
        setProducts(fb.products);
        setPagination(fb.pagination);
      })
      .finally(() => setLoading(false));
  }, [search, category, sort, page, minPrice, maxPrice, featured]);

  const clearFilters = () => {
    setSearchParams({});
  };

  const handleMysteryPick = () => {
    const inStock = products.filter(p => p.stock > 0);
    if (!inStock.length) return;
    const pick = inStock[Math.floor(Math.random() * inStock.length)];
    onQuickView?.(pick);
  };

  const hasFilters = search || category || minPrice || maxPrice || featured === 'true';

  return (
    <div className="page page-enter">
      <div className="container">
        {/* Whimsical Pastel Shop Banner */}
        <div className="shop-hero-banner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.1rem', flexWrap: 'wrap' }}>
            <WhimsiLogo size={68} />
            <div>
              <span className="auth-kicker" style={{ marginBottom: '0.35rem', background: 'var(--cream)', color: '#1E162B' }}>
                🍓 CURATED BAZAAR
              </span>
              <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.75rem, 3.5vw, 2.35rem)', fontWeight: 800, lineHeight: 1.1 }}>
                Shop Everything ✨
              </h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '0.2rem' }}>
                {pagination.total} whimsical treasures waiting for a cozy home 🛍️
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ borderRadius: '9999px' }}
              onClick={handleMysteryPick}
              disabled={!products.length}
            >
              <Dices size={16} /> Mystery Pick!
            </button>
            <button
              type="button"
              className={`btn ${featured === 'true' ? 'btn-primary' : 'btn-outline'}`}
              style={{ borderRadius: '9999px' }}
              onClick={() => updateParams({ featured: featured === 'true' ? '' : 'true' })}
            >
              <Sparkles size={15} /> Featured Only
            </button>
          </div>
        </div>

        <div className="shop-layout">
          {/* Cute Pastel Sidebar */}
          <aside className={`shop-sidebar whimsical-sidebar${sidebarOpen ? ' open' : ''}`}>
            <div className="sidebar-title">
              <span>🎀 Filter by Vibe</span>
              {hasFilters && (
                <button className="btn btn-ghost btn-sm" onClick={clearFilters} style={{ marginLeft: 'auto', fontSize: '0.72rem' }}>
                  Reset
                </button>
              )}
            </div>

            {/* Category */}
            <div className="filter-section">
              <div className="filter-label">CATEGORY DRAWERS</div>
              <div className="category-filter-list">
                <div
                  className={`category-filter-item${!category ? ' active' : ''}`}
                  onClick={() => updateParams({ category: '' })}
                >
                  <span>🌈 All Categories</span>
                </div>
                {CATEGORIES.map(cat => (
                  <div
                    key={cat}
                    className={`category-filter-item${category === cat ? ' active' : ''}`}
                    onClick={() => updateParams({ category: cat })}
                  >
                    <span>{getCategoryEmoji(cat)} {cat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Price Chips + Custom Range */}
            <div className="filter-section">
              <div className="filter-label">PRICE RANGE</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.75rem' }}>
                <button
                  type="button"
                  className="vibe-chip"
                  style={maxPrice === '500' && !minPrice ? { background: 'var(--hot-pink)', color: '#fff' } : undefined}
                  onClick={() => updateParams({ minPrice: '', maxPrice: maxPrice === '500' ? '' : '500' })}
                >
                  💸 Under ₹500
                </button>
                <button
                  type="button"
                  className="vibe-chip"
                  style={minPrice === '500' && maxPrice === '1000' ? { background: 'var(--hot-pink)', color: '#fff' } : undefined}
                  onClick={() => updateParams(minPrice === '500' && maxPrice === '1000' ? { minPrice: '', maxPrice: '' } : { minPrice: '500', maxPrice: '1000' })}
                >
                  🌸 ₹500–₹1k
                </button>
              </div>
              <div className="price-inputs">
                <div className="form-group" style={{ margin: 0 }}>
                  <input
                    type="number"
                    className="form-input"
                    style={{ borderRadius: '12px' }}
                    placeholder="Min ₹"
                    value={minPrice}
                    onChange={e => updateParams({ minPrice: e.target.value })}
                    min={0}
                    aria-label="Minimum price"
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <input
                    type="number"
                    className="form-input"
                    style={{ borderRadius: '12px' }}
                    placeholder="Max ₹"
                    value={maxPrice}
                    onChange={e => updateParams({ maxPrice: e.target.value })}
                    min={0}
                    aria-label="Maximum price"
                  />
                </div>
              </div>
            </div>
          </aside>

          {/* Main */}
          <main>
            {/* Pill-Shaped Toolbar */}
            <div className="shop-toolbar">
              <div className="shop-search">
                <Search size={18} className="search-icon" aria-hidden />
                <input
                  type="search"
                  className="form-input"
                  style={{ borderRadius: '9999px', paddingLeft: '2.75rem' }}
                  placeholder="Search candy, plushies, stationery... 🔍"
                  value={search}
                  onChange={e => updateParams({ search: e.target.value })}
                  aria-label="Search products"
                />
              </div>

              <div className="shop-controls">
                <span className="badge badge-lavender">
                  {pagination.total} items
                </span>
                <select
                  className="form-select"
                  style={{ width: 'auto', borderRadius: '9999px' }}
                  value={sort}
                  onChange={e => updateParams({ sort: e.target.value })}
                  aria-label="Sort products"
                >
                  {SORT_OPTIONS.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
                <button
                  className="btn btn-outline btn-sm mobile-filter-btn"
                  style={{ borderRadius: '9999px' }}
                  onClick={() => setSidebarOpen(o => !o)}
                  aria-label="Toggle filters"
                  id="filter-toggle"
                >
                  <SlidersHorizontal size={16} /> Filters
                </button>
              </div>
            </div>

            {/* Active filters */}
            {hasFilters && (
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.15rem' }}>
                {featured === 'true' && (
                  <span className="badge badge-yellow" style={{ cursor: 'pointer', gap: '0.3rem', borderRadius: '9999px' }} onClick={() => updateParams({ featured: '' })}>
                    ⭐ Featured <X size={12} />
                  </span>
                )}
                {category && (
                  <span className="badge badge-pink" style={{ cursor: 'pointer', gap: '0.3rem', borderRadius: '9999px' }} onClick={() => updateParams({ category: '' })}>
                    {getCategoryEmoji(category)} {category} <X size={12} />
                  </span>
                )}
                {search && (
                  <span className="badge badge-lavender" style={{ cursor: 'pointer', gap: '0.3rem', borderRadius: '9999px' }} onClick={() => updateParams({ search: '' })}>
                    "{search}" <X size={12} />
                  </span>
                )}
                {(minPrice || maxPrice) && (
                  <span className="badge badge-mint" style={{ cursor: 'pointer', gap: '0.3rem', borderRadius: '9999px' }} onClick={() => updateParams({ minPrice: '', maxPrice: '' })}>
                    ₹{minPrice || '0'} – ₹{maxPrice || '∞'} <X size={12} />
                  </span>
                )}
              </div>
            )}

            {/* Products */}
            {loading ? (
              <div className="product-grid">
                {Array.from({ length: 12 }, (_, i) => <SkeletonCard key={i} />)}
              </div>
            ) : products.length === 0 ? (
              <div className="empty-state">
                <div className="empty-emoji">🔍</div>
                <h2 className="empty-title">No treasures found</h2>
                <p className="empty-subtitle">Try a different search or vibe — we promise we have cute stuff!</p>
                <button className="btn btn-primary" style={{ borderRadius: '9999px' }} onClick={clearFilters}>Clear Filters ✨</button>
              </div>
            ) : (
              <>
                <div className="product-grid">
                  {products.map(p => <ProductCard key={p._id} product={p} onQuickView={onQuickView} />)}
                </div>

                {/* Pagination */}
                {pagination.pages > 1 && (
                  <div className="pagination">
                    <button
                      className="page-btn"
                      disabled={page <= 1}
                      onClick={() => updateParams({ page: page - 1 })}
                      aria-label="Previous page"
                    >
                      ←
                    </button>
                    {Array.from({ length: pagination.pages }, (_, i) => i + 1)
                      .filter(p => p === 1 || p === pagination.pages || Math.abs(p - page) <= 2)
                      .map((p, idx, arr) => (
                        <Fragment key={p}>
                          {idx > 0 && arr[idx - 1] !== p - 1 && (
                            <span style={{ padding: '0 0.25rem', color: 'var(--text-muted)' }}>…</span>
                          )}
                          <button
                            className={`page-btn${page === p ? ' active' : ''}`}
                            onClick={() => updateParams({ page: p })}
                            aria-label={`Page ${p}`}
                            aria-current={page === p ? 'page' : undefined}
                          >
                            {p}
                          </button>
                        </Fragment>
                      ))
                    }
                    <button
                      className="page-btn"
                      disabled={page >= pagination.pages}
                      onClick={() => updateParams({ page: page + 1 })}
                      aria-label="Next page"
                    >
                      →
                    </button>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
