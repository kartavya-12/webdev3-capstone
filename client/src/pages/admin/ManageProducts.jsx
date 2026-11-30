import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Eye } from 'lucide-react';
import { api } from '../../utils/api';
import { useToast } from '../../contexts/ToastContext';
import { formatPrice, getCategoryEmoji } from '../../utils/helpers';

const CATEGORIES = ['Stationery', 'Accessories', 'Home Decor', 'Fashion', 'Tech', 'Beauty', 'Toys', 'Food & Drinks'];

const EMPTY_FORM = {
  name: '', description: '', price: '', stock: '', category: 'Stationery',
  image: '', featured: false, tags: ''
};

function ProductModal({ product, onClose, onSave }) {
  const [form, setForm] = useState(product ? {
    name: product.name,
    description: product.description,
    price: product.price,
    stock: product.stock,
    category: product.category,
    image: product.image,
    featured: product.featured || false,
    tags: (product.tags || []).join(', ')
  } : EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { toast } = useToast();

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name required';
    if (!form.description.trim() || form.description.length < 10) errs.description = 'Description must be at least 10 chars';
    if (!form.price || isNaN(form.price) || form.price <= 0) errs.price = 'Valid price required';
    if (form.stock === '' || isNaN(form.stock) || form.stock < 0) errs.stock = 'Valid stock required';
    if (!form.image.trim()) errs.image = 'Image URL required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : []
      };
      if (product) {
        const data = await api(`/products/${product._id}`, { method: 'PUT', body: JSON.stringify(payload) });
        toast.success('Product updated! ✨');
        onSave(data.product);
      } else {
        const data = await api('/products', { method: 'POST', body: JSON.stringify(payload) });
        toast.success('Product created! 🎉');
        onSave(data.product);
      }
      onClose();
    } catch (err) {
      toast.error(err.message || 'Save failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{product ? '✏️ Edit Product' : '✨ New Product'}</h2>
          <button className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Name *</label>
              <input type="text" className="form-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="🌸 Product Name" />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Description *</label>
              <textarea className="form-textarea" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Describe the magic..." rows={3} />
              {errors.description && <span className="form-error">{errors.description}</span>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Price (₹) *</label>
                <input type="number" className="form-input" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} min={0} step={0.01} />
                {errors.price && <span className="form-error">{errors.price}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Stock *</label>
                <input type="number" className="form-input" value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))} min={0} />
                {errors.stock && <span className="form-error">{errors.stock}</span>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Category *</label>
              <select className="form-select" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                {CATEGORIES.map(c => <option key={c} value={c}>{getCategoryEmoji(c)} {c}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Image URL *</label>
              <input type="url" className="form-input" value={form.image} onChange={e => setForm(f => ({ ...f, image: e.target.value }))} placeholder="https://..." />
              {errors.image && <span className="form-error">{errors.image}</span>}
              {form.image && (
                <img src={form.image} alt="Preview" style={{ width: '100%', maxHeight: 160, objectFit: 'cover', borderRadius: 'var(--radius-md)', marginTop: '0.5rem', border: '2px solid var(--border)' }} onError={e => { e.target.style.display = 'none'; }} />
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Tags (comma-separated)</label>
              <input type="text" className="form-input" value={form.tags} onChange={e => setForm(f => ({ ...f, tags: e.target.value }))} placeholder="cute, pastel, kawaii" />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <input type="checkbox" id="featured" checked={form.featured} onChange={e => setForm(f => ({ ...f, featured: e.target.checked }))} />
              <label htmlFor="featured" style={{ fontWeight: 600, cursor: 'pointer' }}>⭐ Featured Product</label>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={onClose} disabled={loading}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <><div className="spinner" style={{ width: 18, height: 18 }} /> Saving...</> : (product ? 'Update ✨' : 'Create 🎉')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const { toast } = useToast();

  const fetchProducts = () => {
    setLoading(true);
    const params = new URLSearchParams({ page, limit: 15, ...(search && { search }) });
    api(`/products?${params}`)
      .then(d => { setProducts(d.products); setPagination(d.pagination); })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchProducts(); }, [page, search]);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone!`)) return;
    try {
      await api(`/products/${id}`, { method: 'DELETE' });
      toast.success('Product deleted!');
      fetchProducts();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleSave = (saved) => {
    fetchProducts();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700 }}>Manage Products 🛍️</h2>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            type="search"
            className="form-input"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ width: 200 }}
          />
          <button className="btn btn-primary" onClick={() => { setEditProduct(null); setModalOpen(true); }}>
            <Plus size={18} /> Add Product
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading-screen" style={{ minHeight: '40vh' }}>
          <div className="loading-mascot">🛍️</div>
          <div className="loading-text">Loading products...</div>
        </div>
      ) : (
        <>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Featured</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.length === 0 ? (
                  <tr><td colSpan={6} style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No products found</td></tr>
                ) : products.map(p => (
                  <tr key={p._id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <img src={p.image} alt={p.name} style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1.5px solid var(--border)' }} onError={e => { e.target.src = 'https://via.placeholder.com/44?text=🛍️'; }} />
                        <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{p.name}</span>
                      </div>
                    </td>
                    <td><span className="badge badge-lavender">{getCategoryEmoji(p.category)} {p.category}</span></td>
                    <td style={{ fontWeight: 700, color: 'var(--hot-pink)' }}>{formatPrice(p.price)}</td>
                    <td>
                      <span className={`badge ${p.stock === 0 ? 'badge-error' : p.stock <= 5 ? 'badge-warning' : 'badge-success'}`}>
                        {p.stock}
                      </span>
                    </td>
                    <td>{p.featured ? '⭐' : '—'}</td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-secondary btn-sm" onClick={() => { setEditProduct(p); setModalOpen(true); }} aria-label={`Edit ${p.name}`}>
                          <Edit2 size={14} />
                        </button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p._id, p.name)} aria-label={`Delete ${p.name}`}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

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
        </>
      )}

      {modalOpen && (
        <ProductModal
          product={editProduct}
          onClose={() => { setModalOpen(false); setEditProduct(null); }}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
