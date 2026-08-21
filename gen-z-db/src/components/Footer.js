import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-links">
        <div className="footer-col">
          <h4>Products</h4>
          <ul>
            <li><Link to="/products">Gen_z HeatWave</Link></li>
            <li><Link to="/products">Gen_z Enterprise Edition</Link></li>
            <li><Link to="/products">Gen_z Standard Edition</Link></li>
            <li><Link to="/products">Gen_z Classic Edition</Link></li>
            <li><Link to="/products">Gen_z Cluster CGE</Link></li>
            <li><Link to="/products">Gen_z Embedded (OEM/ISV)</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li><Link to="/services">Training</Link></li>
            <li><Link to="/services">Certification</Link></li>
            <li><Link to="/services">Support</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Downloads</h4>
          <ul>
            <li><Link to="/downloads">Gen_z Community Server</Link></li>
            <li><Link to="/downloads">Gen_z NDB Cluster</Link></li>
            <li><Link to="/downloads">Gen_z Shell</Link></li>
            <li><Link to="/downloads">Gen_z Router</Link></li>
            <li><Link to="/downloads">Gen_z Workbench</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Documentation</h4>
          <ul>
            <li><a href="/documentation">Gen_z Reference Manual</a></li>
            <li><a href="/documentation">Gen_z Workbench</a></li>
            <li><a href="/documentation">Gen_z NDB Cluster</a></li>
            <li><a href="/documentation">Gen_z Connectors</a></li>
            <li><a href="/documentation">Topic Guides</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>About Gen_z</h4>
          <ul>
            <li><a href="/about">Contact Us</a></li>
            <li><a href="/about">Blogs</a></li>
            <li><Link to="/how-to-buy">How to Buy</Link></li>
            <li><Link to="/partners">Partners</Link></li>
            <li><a href="/about">Job Opportunities</a></li>
            <li><a href="/sitemap">Site Map</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div>
          <div className="footer-lang">
            English (
            <a href="/de/">Deutsch</a> |
            <a href="/fr/">Français</a> |
            <a href="/it/">Italiano</a> |
            <a href="/jp/">日本</a> |
            <a href="/cn/">中文</a>
            )
          </div>
        </div>
        <div className="footer-social">
          <a href="https://facebook.com" target="_blank" rel="noreferrer">f</a>
          <a href="https://x.com" target="_blank" rel="noreferrer">𝕏</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">in</a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer">▶</a>
        </div>
        <span className="copyright">© 2026 Gen_z Corporation</span>
        <div className="footer-legal">
          <a href="/privacy">Privacy</a>
          <a href="/privacy">Do Not Sell My Info</a>
          <a href="/terms">Terms of Use</a>
          <a href="/trademarks">Trademark Policy</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
