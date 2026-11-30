import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="page page-enter" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="empty-state">
        <div className="empty-emoji">🗺️</div>
        <h1 className="empty-title" style={{ fontSize: '2rem' }}>Oops! Page not found</h1>
        <p className="empty-subtitle" style={{ fontSize: '1.1rem' }}>
          This page went on a shopping spree and got lost 🥺<br />
          Let's get you back to the fun stuff!
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/" className="btn btn-primary btn-lg">🏠 Go Home</Link>
          <Link to="/shop" className="btn btn-secondary btn-lg">🛍️ Shop Now</Link>
        </div>
        <div style={{ fontSize: '6rem', marginTop: '1rem', animation: 'float 3s ease-in-out infinite' }}>
          404
        </div>
      </div>
    </div>
  );
}
