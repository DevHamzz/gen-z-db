import { Link } from 'react-router-dom';

const docSections = [
  {
    title: 'Gen_z Reference Manual',
    color: 'var(--accent1)',
    icon: '📖',
    desc: 'The complete reference for Gen_z Server, covering installation, configuration, SQL syntax, replication, and more.',
    links: ['Gen_z 9.7 Reference Manual', 'Gen_z 8.0 Reference Manual', 'Gen_z 5.7 Reference Manual (Legacy)'],
  },
  {
    title: 'Gen_z Workbench Manual',
    color: 'var(--accent2)',
    icon: '🛠️',
    desc: 'Documentation for Gen_z Workbench — the visual database design, development, and administration tool.',
    links: ['Workbench 8.0 Manual', 'Tutorial: Getting Started', 'Visual Query Builder', 'Schema Design'],
  },
  {
    title: 'Gen_z NDB Cluster',
    color: 'var(--secondary)',
    icon: '🔗',
    desc: 'Technical documentation for Gen_z NDB Cluster, the distributed in-memory database for high availability and real-time performance.',
    links: ['NDB Cluster 9.7 Manual', 'NDB Cluster API Guide', 'NDB Cluster Replication'],
  },
  {
    title: 'Gen_z Connectors',
    color: 'var(--accent3)',
    icon: '🔌',
    desc: 'API documentation for all official Gen_z connectors and drivers across popular programming languages.',
    links: ['Connector/Python', 'Connector/J (Java)', 'Connector/NET', 'Connector/C++', 'Connector/Node.js', 'Connector/ODBC'],
  },
  {
    title: 'Gen_z Shell',
    color: 'var(--accent4)',
    icon: '💻',
    desc: 'Reference and user guide for Gen_z Shell, the advanced command-line interface for Gen_z Server.',
    links: ['Shell User Guide', 'JavaScript API Reference', 'Python API Reference', 'AdminAPI Guide'],
  },
  {
    title: 'Topic Guides',
    color: '#ffd93d',
    icon: '📚',
    desc: 'Focused guides on specific Gen_z topics like replication, security, performance tuning, and cloud deployment.',
    links: ['Replication Guide', 'Security Guide', 'Performance Tuning', 'InnoDB Guide', 'Partitioning Guide'],
  },
];

const quickLinks = [
  { label: 'Installation Guide', color: 'var(--accent1)' },
  { label: 'SQL Syntax Reference', color: 'var(--accent2)' },
  { label: 'Data Types', color: 'var(--secondary)' },
  { label: 'Built-in Functions', color: 'var(--accent3)' },
  { label: 'Storage Engines', color: 'var(--accent4)' },
  { label: 'Replication', color: '#ffd93d' },
  { label: 'InnoDB Storage Engine', color: 'var(--accent1)' },
  { label: 'Partitioning', color: 'var(--accent2)' },
  { label: 'Performance Schema', color: 'var(--secondary)' },
  { label: 'Security', color: 'var(--accent3)' },
  { label: 'Backup and Recovery', color: 'var(--accent4)' },
  { label: 'High Availability', color: '#ffd93d' },
];

function Documentation() {
  return (
    <main>
      <div className="page-header">
        <h1>Gen_z Documentation</h1>
        <p>Comprehensive technical documentation, manuals, API references, and guides for all Gen_z products.</p>
      </div>

      <div className="page-body">
        <div className="breadcrumb">
          <Link to="/">Gen_z.com</Link>
          <span>›</span>
          Documentation
        </div>

        <div style={{ background: 'rgba(108,0,255,0.1)', border: '1px solid rgba(108,0,255,0.3)', borderRadius: 10, padding: 20, marginBottom: 28 }}>
          <h2 style={{ color: 'var(--accent1)', marginBottom: 10 }}>Quick Reference</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {quickLinks.map(q => (
              <a key={q.label} href="/documentation" className="chip" style={{ color: q.color, borderColor: q.color, background: 'rgba(0,0,0,0.2)' }}>
                {q.label}
              </a>
            ))}
          </div>
        </div>

        <h2 className="section-title">Documentation by Product</h2>
        <div className="card-grid">
          {docSections.map(d => (
            <div key={d.title} className="product-card">
              <div style={{ fontSize: 28, marginBottom: 8 }}>{d.icon}</div>
              <h3 style={{ color: d.color }}>{d.title}</h3>
              <p>{d.desc}</p>
              <ul style={{ listStyle: 'none', marginBottom: 14 }}>
                {d.links.map(l => (
                  <li key={l} style={{ padding: '3px 0', fontSize: 13 }}>
                    <a href="/documentation" style={{ color: '#c8a7ff' }}>› {l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="two-col" style={{ marginBottom: 32 }}>
          <div style={{ background: 'rgba(0,212,255,0.06)', border: '1px solid rgba(0,212,255,0.3)', borderRadius: 10, padding: 20 }}>
            <h3 style={{ color: 'var(--accent1)', marginBottom: 10 }}>Release Notes</h3>
            <p style={{ color: '#bbb', fontSize: 13, marginBottom: 10 }}>Track all changes, bug fixes, and new features across every Gen_z release.</p>
            <ul style={{ listStyle: 'none' }}>
              {['Gen_z 9.7 Release Notes', 'Gen_z 9.6 Release Notes', 'Gen_z 8.0 Release Notes', 'Gen_z 5.7 Release Notes'].map(n => (
                <li key={n} style={{ padding: '4px 0', fontSize: 13 }}>
                  <a href="/documentation" style={{ color: '#c8a7ff' }}>› {n}</a>
                </li>
              ))}
            </ul>
          </div>
          <div style={{ background: 'rgba(255,149,0,0.06)', border: '1px solid rgba(255,149,0,0.3)', borderRadius: 10, padding: 20 }}>
            <h3 style={{ color: 'var(--accent2)', marginBottom: 10 }}>Developer Resources</h3>
            <p style={{ color: '#bbb', fontSize: 13, marginBottom: 10 }}>Resources for developers building applications with Gen_z.</p>
            <ul style={{ listStyle: 'none' }}>
              {['Getting Started Tutorial', 'Sample Databases', 'Code Examples on GitHub', 'Gen_z Developer Blog', 'Stack Overflow: gen-z-db tag'].map(n => (
                <li key={n} style={{ padding: '4px 0', fontSize: 13 }}>
                  <a href="/documentation" style={{ color: '#c8a7ff' }}>› {n}</a>
                </li>
              ))}
            </ul>
          </div>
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

export default Documentation;
