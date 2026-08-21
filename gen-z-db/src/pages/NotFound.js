import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <main>
      <div className="page-header" style={{ minHeight: 400, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ fontSize: 80, marginBottom: 16, fontFamily: 'Exo 2, sans-serif', fontWeight: 800, background: 'linear-gradient(90deg, #6c00ff, #ff006e, #00d4ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
          404
        </div>
        <h1>Page Not Found</h1>
        <p style={{ marginTop: 12 }}>The page you're looking for doesn't exist or has been moved.</p>
        <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/" className="download-btn">← Back to Home</Link>
          <Link to="/downloads" className="download-btn secondary">Downloads</Link>
          <Link to="/products" className="download-btn secondary">Products</Link>
        </div>
      </div>
    </main>
  );
}

export default NotFound;
