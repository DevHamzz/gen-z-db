import { Link, useLocation } from 'react-router-dom';

function Header() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <header>
      {/* Top utility bar */}
      <div className="top-utility-bar">
        <span className="tagline">The world's most popular open source database</span>
        <div className="social-icons">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" title="Facebook">f</a>
          <a href="https://x.com" target="_blank" rel="noreferrer" title="X">𝕏</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" title="LinkedIn">in</a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" title="YouTube">▶</a>
        </div>
        <div className="utility-links">
          <a href="/about/contact">Contact Gen_z</a>
          <a href="/auth/login">Login</a>
          <a href="/auth/register">Register</a>
        </div>
      </div>

      {/* Quick links bar */}
      <div className="quick-links-bar">
        <a href="https://dev.gen-z-db.com/">Developer Zone</a>
        <a href="/documentation">Documentation</a>
        <a href="/downloads">Downloads</a>
      </div>

      {/* Main nav */}
      <nav className="main-nav">
        <Link to="/" className="nav-logo">
          <div className="logo-icon">G</div>
          <span className="logo-text">Gen_z</span>
        </Link>
        <ul className="nav-links">
          <li><Link to="/products" className={isActive('/products')}>Products</Link></li>
          <li><Link to="/services" className={isActive('/services')}>Services</Link></li>
          <li><Link to="/partners" className={isActive('/partners')}>Partners</Link></li>
          <li><Link to="/customers" className={isActive('/customers')}>Customers</Link></li>
          <li><Link to="/why-genz" className={isActive('/why-genz')}>Why Gen_z?</Link></li>
          <li><Link to="/news-and-events" className={isActive('/news-and-events')}>News &amp; Events</Link></li>
          <li><Link to="/how-to-buy" className={isActive('/how-to-buy')}>How to Buy</Link></li>
          <li><Link to="/downloads" className={isActive('/downloads')}>Downloads</Link></li>
          <li><a href="/documentation">Documentation</a></li>
          <li><a href="https://dev.gen-z-db.com/">Developer Zone</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
