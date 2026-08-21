import { Link } from 'react-router-dom';

const plans = [
  {
    name: 'Community Edition',
    price: 'Free',
    featured: false,
    color: 'var(--accent3)',
    features: ['Full Gen_z database', 'GPL license', 'Community forums', 'Bug reports', 'No SLA'],
    cta: 'Download Free',
    ctaLink: '/downloads',
  },
  {
    name: 'Standard Edition',
    price: 'Contact Sales',
    featured: false,
    color: 'var(--accent1)',
    features: ['All Community features', 'Commercial license', 'Business Hours support', 'Certified binaries', 'Indemnification'],
    cta: 'Get a Quote',
    ctaLink: '/about/contact',
  },
  {
    name: 'Enterprise Edition',
    price: 'Contact Sales',
    featured: true,
    color: 'var(--accent2)',
    features: ['All Standard features', '24×7 support', 'Enterprise backup', 'Advanced security', 'Enterprise monitor', 'Named support engineer', 'Proactive advisories'],
    cta: 'Get a Quote',
    ctaLink: '/about/contact',
  },
  {
    name: 'HeatWave Cloud',
    price: 'Pay as you go',
    featured: false,
    color: 'var(--secondary)',
    features: ['Managed cloud service', 'OLTP + Analytics', 'AutoML built-in', 'Multi-cloud support', 'SLA guaranteed'],
    cta: 'Start Free Trial',
    ctaLink: '/about/contact',
  },
];

function HowToBuy() {
  return (
    <main>
      <div className="page-header">
        <h1>How to Buy Gen_z</h1>
        <p>Choose the edition that fits your needs — from the free Community Edition to enterprise cloud services.</p>
      </div>

      <div className="page-body">
        <div className="breadcrumb">
          <Link to="/">Gen_z.com</Link>
          <span>›</span>
          How to Buy
        </div>

        <h2 className="section-title">Choose Your Edition</h2>
        <div className="pricing-grid">
          {plans.map(p => (
            <div key={p.name} className={`pricing-card${p.featured ? ' featured' : ''}`}>
              {p.featured && (
                <div style={{ marginBottom: 8 }}>
                  <span className="badge badge-hot">MOST POPULAR</span>
                </div>
              )}
              <h3 style={{ color: p.color }}>{p.name}</h3>
              <div className="price">{p.price}</div>
              <ul>
                {p.features.map(f => <li key={f}>{f}</li>)}
              </ul>
              <a href={p.ctaLink} className="download-btn" style={{ display: 'block', textAlign: 'center', marginRight: 0 }}>{p.cta}</a>
            </div>
          ))}
        </div>

        <div className="two-col" style={{ marginBottom: 32 }}>
          <div style={{ background: 'rgba(108,0,255,0.1)', border: '1px solid rgba(108,0,255,0.3)', borderRadius: 10, padding: 24 }}>
            <h2 style={{ color: 'var(--accent1)', marginBottom: 12 }}>Contact Sales</h2>
            <p style={{ color: '#bbb', marginBottom: 12, fontSize: 13 }}>Our sales team is ready to help you find the right Gen_z solution for your organization.</p>
            <p style={{ color: '#bbb', marginBottom: 8, fontSize: 13 }}><strong style={{ color: 'var(--accent1)' }}>USA/Canada:</strong> +1-866-221-0634</p>
            <p style={{ color: '#bbb', marginBottom: 16, fontSize: 13 }}><a href="/about/contact">View all country phone numbers »</a></p>
            <a href="/about/contact" className="download-btn">Contact Sales</a>
          </div>
          <div style={{ background: 'rgba(108,0,255,0.1)', border: '1px solid rgba(108,0,255,0.3)', borderRadius: 10, padding: 24 }}>
            <h2 style={{ color: 'var(--accent2)', marginBottom: 12 }}>Partner Resellers</h2>
            <p style={{ color: '#bbb', marginBottom: 12, fontSize: 13 }}>You can also purchase Gen_z through our network of authorized resellers and value-added partners.</p>
            <Link to="/partners" className="download-btn secondary">Find a Reseller</Link>
          </div>
        </div>

        <div style={{ background: 'rgba(57,255,20,0.06)', border: '1px solid rgba(57,255,20,0.3)', borderRadius: 10, padding: 20, marginBottom: 24 }}>
          <h3 style={{ color: 'var(--accent3)', marginBottom: 8 }}>OEM / ISV Licensing</h3>
          <p style={{ color: '#bbb', fontSize: 13, marginBottom: 12 }}>If you're building a commercial product that embeds Gen_z, you'll need a commercial OEM/ISV license. Contact us to discuss your needs.</p>
          <a href="/about/contact" className="download-btn">Contact OEM Sales</a>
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

export default HowToBuy;
