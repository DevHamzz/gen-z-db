import { Link } from 'react-router-dom';

const products = [
  {
    name: 'Gen_z HeatWave',
    color: 'var(--accent1)',
    desc: 'Use automated and integrated generative AI and machine learning (ML) in one cloud service for transactions and lakehouse scale analytics. Get faster insights from all your data with unmatched performance and deploy apps in your choice of cloud providers.',
    features: ['In-memory query acceleration', 'Lakehouse analytics', 'AutoML built-in', 'Multi-cloud deployment'],
    badge: 'badge-hot',
    badgeText: 'HOT',
    link: '/products',
  },
  {
    name: 'Gen_z AI',
    color: 'var(--accent4)',
    desc: 'Gen_z AI provides integrated, automated, and secure machine learning (ML) and generative AI capabilities. Build intelligent applications without leaving your database environment.',
    features: ['Vector embeddings', 'Semantic search', 'LLM integration', 'Automated ML pipelines'],
    badge: 'badge-new',
    badgeText: 'NEW',
    link: '/products',
  },
  {
    name: 'Gen_z Enterprise Edition',
    color: 'var(--secondary)',
    desc: 'The most comprehensive set of advanced features, management tools and technical support to achieve the highest levels of Gen_z scalability, security, reliability, and uptime.',
    features: ['Enterprise security', 'High availability', 'Advanced monitoring', 'Enterprise backup'],
    badge: 'badge-lts',
    badgeText: 'LTS',
    link: '/products',
  },
  {
    name: 'Gen_z Standard Edition',
    color: 'var(--accent2)',
    desc: 'A cost-effective database solution delivering exceptional performance and reliability for departmental and web applications, with essential features for growing businesses.',
    features: ['Full Gen_z features', 'Replication', 'Partitioning', 'Commercial license'],
    badge: null,
    link: '/products',
  },
  {
    name: 'Gen_z Classic Edition',
    color: 'var(--accent3)',
    desc: 'An affordable entry point for Gen_z with commercial license, support, and indemnification for organizations that need a supported, production-ready database.',
    features: ['Commercial support', 'Indemnification', 'Certified binaries', 'Enterprise tools access'],
    badge: null,
    link: '/products',
  },
  {
    name: 'Gen_z Cluster CGE',
    color: '#ff6b6b',
    desc: 'Gen_z Cluster enables users to meet the database challenges of next generation web, cloud, and communications services with uncompromising scalability, uptime and agility.',
    features: ['99.999% uptime', 'Linear scalability', 'Real-time analytics', 'In-memory storage'],
    badge: null,
    link: '/products',
  },
  {
    name: 'Gen_z Community Edition',
    color: '#a8ff78',
    desc: 'The world\'s most popular open source database, freely available under the GPL license. Gen_z Community Edition is supported by an active community of open source developers.',
    features: ['Free & open source', 'GPL license', 'Community support', 'Full Gen_z features'],
    badge: 'badge-new',
    badgeText: 'FREE',
    link: '/downloads',
  },
  {
    name: 'Gen_z for OEM/ISV',
    color: '#ffd93d',
    desc: 'Over 2000 ISVs, OEMs, and VARs rely on Gen_z as their products\' embedded database to make their applications, hardware and appliances more competitive.',
    features: ['Embedded database', 'OEM licensing', 'Commercial terms', 'Dedicated support'],
    badge: null,
    link: '/products',
  },
];

function Products() {
  return (
    <main>
      <div className="page-header">
        <h1>Gen_z Products</h1>
        <p>The world's most popular open source database — available in editions for every need, from community to enterprise cloud.</p>
      </div>

      <div className="page-body">
        <div className="breadcrumb">
          <Link to="/">Gen_z.com</Link>
          <span>›</span>
          Products
        </div>

        <h2 className="section-title">All Products</h2>
        <div className="card-grid">
          {products.map(p => (
            <div key={p.name} className="product-card">
              <h3 style={{ color: p.color }}>
                {p.name}
                {p.badge && <span className={`badge ${p.badge}`}>{p.badgeText}</span>}
              </h3>
              <p>{p.desc}</p>
              <ul style={{ listStyle: 'none', marginBottom: 14 }}>
                {p.features.map(f => (
                  <li key={f} style={{ fontSize: 12, color: '#bbb', padding: '2px 0' }}>
                    <span style={{ color: 'var(--accent3)' }}>✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link to={p.link} className="btn-outline">Learn More »</Link>
            </div>
          ))}
        </div>

        <div style={{ background: 'linear-gradient(135deg, rgba(108,0,255,0.15), rgba(0,212,255,0.08))', border: '1px solid rgba(108,0,255,0.4)', borderRadius: 10, padding: 24, marginBottom: 32 }}>
          <h2 style={{ color: 'var(--accent1)', marginBottom: 12 }}>Which Edition is Right for You?</h2>
          <table className="info-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Community</th>
                <th>Standard</th>
                <th>Enterprise</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Price</td><td>Free</td><td>Contact Sales</td><td>Contact Sales</td></tr>
              <tr><td>License</td><td>GPL</td><td>Commercial</td><td>Commercial</td></tr>
              <tr><td>Enterprise Security</td><td>—</td><td>—</td><td>✓</td></tr>
              <tr><td>Enterprise Backup</td><td>—</td><td>—</td><td>✓</td></tr>
              <tr><td>Technical Support</td><td>Community</td><td>Business Hours</td><td>24×7</td></tr>
              <tr><td>High Availability</td><td>Basic</td><td>Advanced</td><td>Enterprise</td></tr>
              <tr><td>Monitoring</td><td>—</td><td>—</td><td>✓</td></tr>
            </tbody>
          </table>
          <Link to="/how-to-buy" className="download-btn">How to Buy</Link>
          <Link to="/downloads" className="download-btn secondary">Free Download</Link>
        </div>
      </div>

      <div className="contact-sales-bar">
        <p>
          <strong>Contact Gen_z Sales</strong> | USA/Canada: <a href="tel:+18662210634">+1-866-221-0634</a>{' '}
          (<a href="/about/contact">More Countries »</a>)
        </p>
      </div>
    </main>
  );
}

export default Products;
