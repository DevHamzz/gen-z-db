import { Link } from 'react-router-dom';

const downloads = [
  {
    name: 'Gen_z Community Server',
    version: '9.7.0 LTS',
    desc: 'The world\'s most popular open source database. The recommended download for most users.',
    color: 'var(--accent1)',
    badge: 'badge-lts',
    badgeText: 'LTS',
    platforms: ['Windows', 'macOS', 'Linux (RPM)', 'Linux (DEB)', 'Source Code'],
    size: '~450 MB',
  },
  {
    name: 'Gen_z NDB Cluster',
    version: '9.7.0',
    desc: 'Gen_z NDB Cluster is the distributed database combining linear scalability and high availability.',
    color: 'var(--accent2)',
    badge: null,
    platforms: ['Windows', 'Linux (RPM)', 'Linux (DEB)', 'Source Code'],
    size: '~520 MB',
  },
  {
    name: 'Gen_z Shell',
    version: '9.7.0',
    desc: 'An advanced client and code editor for Gen_z Server. Supports SQL, JavaScript, and Python.',
    color: 'var(--secondary)',
    badge: 'badge-new',
    badgeText: 'NEW',
    platforms: ['Windows', 'macOS', 'Linux (RPM)', 'Linux (DEB)'],
    size: '~80 MB',
  },
  {
    name: 'Gen_z Router',
    version: '9.7.0',
    desc: 'A lightweight middleware that provides transparent routing between your application and back-end Gen_z servers.',
    color: 'var(--accent3)',
    badge: null,
    platforms: ['Windows', 'macOS', 'Linux (RPM)', 'Linux (DEB)'],
    size: '~25 MB',
  },
  {
    name: 'Gen_z Workbench',
    version: '8.0.40',
    desc: 'A unified visual tool for database architects, developers, and DBAs. Design, develop, and administer your Gen_z database.',
    color: 'var(--accent4)',
    badge: null,
    platforms: ['Windows', 'macOS', 'Linux (DEB)'],
    size: '~120 MB',
  },
  {
    name: 'Gen_z Connectors',
    version: 'Various',
    desc: 'Download connectors and APIs for your preferred programming language: Python, Java, .NET, C, C++, Node.js, PHP, Ruby, and more.',
    color: '#ffd93d',
    badge: null,
    platforms: ['Python', 'Java', '.NET', 'C/C++', 'Node.js', 'PHP', 'Ruby'],
    size: 'Varies',
  },
];

function Downloads() {
  return (
    <main>
      <div className="page-header">
        <h1>Gen_z Downloads</h1>
        <p>Download Gen_z Community Edition, tools, connectors, and utilities — all free and open source.</p>
      </div>

      <div className="page-body">
        <div className="breadcrumb">
          <Link to="/">Gen_z.com</Link>
          <span>›</span>
          Downloads
        </div>

        <div style={{ background: 'linear-gradient(135deg, rgba(57,255,20,0.08), rgba(0,212,255,0.06))', border: '1px solid rgba(57,255,20,0.3)', borderRadius: 10, padding: 20, marginBottom: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h2 style={{ color: 'var(--accent3)', fontSize: 20, marginBottom: 6 }}>
              Gen_z Community Server 9.7.0 LTS <span className="badge badge-lts">LTS</span>
            </h2>
            <p style={{ color: '#bbb', fontSize: 14 }}>Latest recommended release. Long-Term Support — security patches guaranteed through 2030.</p>
          </div>
          <div>
            <a href="/downloads" className="download-btn">Download Now</a>
            <a href="/downloads" className="download-btn secondary">View All Versions</a>
          </div>
        </div>

        <h2 className="section-title">All Downloads</h2>
        <div className="card-grid">
          {downloads.map(d => (
            <div key={d.name} className="product-card">
              <h3 style={{ color: d.color }}>
                {d.name}
                {d.badge && <span className={`badge ${d.badge}`}>{d.badgeText}</span>}
              </h3>
              <div style={{ fontSize: 12, color: '#888', marginBottom: 8 }}>
                Version: <strong style={{ color: '#bbb' }}>{d.version}</strong> &nbsp;|&nbsp; Size: <strong style={{ color: '#bbb' }}>{d.size}</strong>
              </div>
              <p>{d.desc}</p>
              <div style={{ marginBottom: 14, flexWrap: 'wrap', display: 'flex', gap: 4 }}>
                {d.platforms.map(p => (
                  <span key={p} className="chip" style={{ fontSize: 10 }}>{p}</span>
                ))}
              </div>
              <a href="/downloads" className="btn-outline">Download »</a>
            </div>
          ))}
        </div>

        <div className="two-col" style={{ marginBottom: 32 }}>
          <div style={{ background: 'rgba(108,0,255,0.1)', border: '1px solid rgba(108,0,255,0.3)', borderRadius: 10, padding: 20 }}>
            <h3 style={{ color: 'var(--accent1)', marginBottom: 10 }}>Early Access Builds</h3>
            <p style={{ color: '#bbb', fontSize: 13, marginBottom: 14 }}>Preview, test, and evaluate upcoming Gen_z Community Edition builds before they're generally available. Early access builds are provided for testing purposes only.</p>
            <a href="/downloads" className="download-btn secondary">Explore Early Access »</a>
          </div>
          <div style={{ background: 'rgba(108,0,255,0.1)', border: '1px solid rgba(108,0,255,0.3)', borderRadius: 10, padding: 20 }}>
            <h3 style={{ color: 'var(--accent2)', marginBottom: 10 }}>Archive / Older Versions</h3>
            <p style={{ color: '#bbb', fontSize: 13, marginBottom: 14 }}>Need an older version? Browse our complete archive of Gen_z releases going back to version 3.x.</p>
            <a href="/downloads" className="download-btn secondary">Browse Archive »</a>
          </div>
        </div>

        <div style={{ background: 'rgba(255,0,110,0.08)', border: '1px solid rgba(255,0,110,0.3)', borderRadius: 10, padding: 20 }}>
          <h3 style={{ color: 'var(--secondary)', marginBottom: 8 }}>Gen_z Enterprise Edition</h3>
          <p style={{ color: '#bbb', fontSize: 13, marginBottom: 14 }}>
            Gen_z Enterprise Edition is available to licensed customers only. 
            If you are an Enterprise Edition customer, you can download from the 
            <a href="/downloads"> Gen_z Customer Portal</a>.
            Not yet a customer? <Link to="/how-to-buy">Find out how to buy</Link>.
          </p>
          <Link to="/how-to-buy" className="download-btn">How to Buy Enterprise Edition</Link>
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

export default Downloads;
