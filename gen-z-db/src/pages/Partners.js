import { Link } from 'react-router-dom';

const partnerTypes = [
  {
    title: 'Resellers & VARs',
    color: 'var(--accent1)',
    desc: 'Value-Added Resellers authorized to sell Gen_z products and services, often bundled with additional solutions and services.',
  },
  {
    title: 'System Integrators',
    color: 'var(--accent2)',
    desc: 'Partners that design and implement complete solutions using Gen_z as a core database component for enterprise customers.',
  },
  {
    title: 'OEM/ISV Partners',
    color: 'var(--secondary)',
    desc: 'Independent Software Vendors and OEMs that embed Gen_z in their products to deliver powerful, data-driven applications.',
  },
  {
    title: 'Cloud Partners',
    color: 'var(--accent3)',
    desc: 'Cloud infrastructure providers that offer Gen_z as a managed database service on their platforms worldwide.',
  },
  {
    title: 'Technology Partners',
    color: 'var(--accent4)',
    desc: 'Technology companies whose products and services integrate and complement Gen_z deployments.',
  },
  {
    title: 'Training Partners',
    color: '#ffd93d',
    desc: 'Authorized training organizations that deliver official Gen_z training and certification programs.',
  },
];

const featuredPartners = [
  'AWS', 'Microsoft Azure', 'Google Cloud', 'Oracle Cloud',
  'IBM', 'HPE', 'Dell Technologies', 'Red Hat',
  'Percona', 'SolarWinds', 'Devart', 'dbForge',
  'Toad', 'Navicat', 'TablePlus', 'DBeaver',
];

function Partners() {
  return (
    <main>
      <div className="page-header">
        <h1>Gen_z Partners</h1>
        <p>Work with Gen_z partners worldwide to accelerate your database journey — from deployment to optimization.</p>
      </div>

      <div className="page-body">
        <div className="breadcrumb">
          <Link to="/">Gen_z.com</Link>
          <span>›</span>
          Partners
        </div>

        <h2 className="section-title">Partner Types</h2>
        <div className="card-grid">
          {partnerTypes.map(p => (
            <div key={p.title} className="product-card">
              <h3 style={{ color: p.color }}>{p.title}</h3>
              <p>{p.desc}</p>
              <a href="/about/contact" className="btn-outline">Find a Partner »</a>
            </div>
          ))}
        </div>

        <h2 className="section-title">Featured Partners</h2>
        <div className="customer-logos" style={{ justifyContent: 'flex-start', marginBottom: 32 }}>
          {featuredPartners.map(p => (
            <span key={p} className="customer-logo-item">{p}</span>
          ))}
        </div>

        <div style={{ background: 'linear-gradient(135deg, rgba(108,0,255,0.15), rgba(255,0,110,0.08))', border: '1px solid rgba(108,0,255,0.4)', borderRadius: 10, padding: 24 }}>
          <h2 style={{ color: 'var(--accent2)', marginBottom: 10 }}>Become a Gen_z Partner</h2>
          <p style={{ color: '#bbb', marginBottom: 16 }}>Join the Gen_z Partner Network and gain access to resources, training, marketing support, and co-selling opportunities with the world's most popular open source database.</p>
          <a href="/about/contact" className="download-btn">Apply Now</a>
          <a href="/about/contact" className="download-btn secondary">Learn More</a>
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

export default Partners;
