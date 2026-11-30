import { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import { formatPrice } from '../../utils/helpers';
import { getCategoryEmoji } from '../../utils/helpers';

function BarChart({ data, valueKey, labelKey, label, colorStart = '#FF5FA2', colorEnd = '#D9C8FF' }) {
  const max = Math.max(...data.map(d => d[valueKey]), 1);
  return (
    <div className="bar-chart">
      {data.map((item, i) => (
        <div key={i} className="bar-row">
          <div className="bar-label">{item[labelKey]}</div>
          <div className="bar-track">
            <div
              className="bar-fill"
              style={{ width: `${Math.max(5, (item[valueKey] / max) * 100)}%`, background: `linear-gradient(90deg, ${colorStart}, ${colorEnd})` }}
            >
              {item[valueKey] > 0 && (
                <span className="bar-value">
                  {label === 'revenue' ? formatPrice(item[valueKey]) : item[valueKey]}
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function SalesReport() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState('30');

  useEffect(() => {
    setLoading(true);
    api(`/admin/sales-report?period=${period}`)
      .then(d => setReport(d.report))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [period]);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700 }}>Sales Report 📊</h2>
        <select
          className="form-select"
          style={{ width: 'auto' }}
          value={period}
          onChange={e => setPeriod(e.target.value)}
          aria-label="Select time period"
        >
          <option value="7">Last 7 days</option>
          <option value="30">Last 30 days</option>
          <option value="90">Last 90 days</option>
          <option value="365">Last year</option>
        </select>
      </div>

      {loading ? (
        <div className="loading-screen" style={{ minHeight: '40vh' }}>
          <div className="loading-mascot">📊</div>
          <div className="loading-text">Crunching numbers...</div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Revenue by Category */}
          <div className="card card-body">
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.25rem' }}>
              💰 Revenue by Category
            </h3>
            {report?.revenueByCategory?.length ? (
              <BarChart
                data={report.revenueByCategory.map(d => ({ ...d, category: `${getCategoryEmoji(d._id)} ${d._id}` }))}
                valueKey="revenue"
                labelKey="category"
                label="revenue"
              />
            ) : (
              <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>No data for this period</p>
            )}
          </div>

          {/* Top Products */}
          <div className="card card-body">
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.25rem' }}>
              ⭐ Top Selling Products
            </h3>
            {report?.topProducts?.length ? (
              <div style={{ overflowX: 'auto' }}>
                <table>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Product</th>
                      <th>Units Sold</th>
                      <th>Revenue</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.topProducts.map((p, idx) => (
                      <tr key={p._id}>
                        <td style={{ fontWeight: 700, color: idx < 3 ? 'var(--hot-pink)' : 'var(--text-muted)' }}>
                          {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : idx + 1}
                        </td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                            <img src={p.image} alt={p.name} style={{ width: 36, height: 36, objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} onError={e => { e.target.src = 'https://via.placeholder.com/36?text=🛍️'; }} />
                            <span style={{ fontWeight: 600 }}>{p.name}</span>
                          </div>
                        </td>
                        <td style={{ fontWeight: 700 }}>{p.totalSold}</td>
                        <td style={{ fontWeight: 700, color: 'var(--hot-pink)' }}>{formatPrice(p.revenue)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>No data for this period</p>
            )}
          </div>

          {/* Orders by Status */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div className="card card-body">
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.25rem' }}>
                📦 Orders by Status
              </h3>
              {report?.ordersByStatus?.length ? (
                <BarChart
                  data={report.ordersByStatus.map(d => ({ ...d, label: d._id }))}
                  valueKey="count"
                  labelKey="label"
                  label="count"
                  colorStart="#D9C8FF"
                  colorEnd="#C9E9FF"
                />
              ) : (
                <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>No data</p>
              )}
            </div>

            {/* Revenue Over Time */}
            <div className="card card-body">
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.25rem' }}>
                📈 Daily Revenue
              </h3>
              {report?.revenueOverTime?.length ? (
                <BarChart
                  data={report.revenueOverTime.map(d => ({ ...d, label: d._id.slice(5) }))}
                  valueKey="revenue"
                  labelKey="label"
                  label="revenue"
                  colorStart="#CFF5E7"
                  colorEnd="#FF5FA2"
                />
              ) : (
                <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>No data for this period</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
