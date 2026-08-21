import { Link } from 'react-router-dom';

const services = [
  {
    title: 'Gen_z Training',
    color: 'var(--accent1)',
    icon: '🎓',
    desc: 'Gen_z offers comprehensive training programs for developers, DBAs, and architects. From introductory courses to advanced certification preparation, we have training to meet your needs.',
    items: ['Gen_z for Developers', 'Gen_z for DBAs', 'Gen_z Performance Tuning', 'Gen_z Cluster', 'Gen_z High Availability'],
  },
  {
    title: 'Gen_z Certification',
    color: 'var(--accent2)',
    icon: '🏆',
    desc: 'Validate your Gen_z skills with industry-recognized certifications. Gen_z certified professionals are in high demand worldwide.',
    items: ['Gen_z Database Administrator', 'Gen_z Developer', 'Gen_z Cluster DBA', 'Gen_z OCP'],
  },
  {
    title: 'Gen_z Support',
    color: 'var(--secondary)',
    icon: '🛡️',
    desc: 'Gen_z Enterprise Edition includes premium technical support from the engineers who develop Gen_z. Get the help you need, when you need it.',
    items: ['24×7 Technical Support', 'Named Support Engineer', 'Severity 1 Response', 'Proactive Advisories', 'Bug Fixes & Patches'],
  },
  {
    title: 'Gen_z Consulting',
    color: 'var(--accent3)',
    icon: '💡',
    desc: 'Our expert consultants help you design, implement, and optimize your Gen_z deployment. From architecture reviews to performance optimization, we help you get the most from Gen_z.',
    items: ['Architecture Review', 'Performance Optimization', 'Migration Services', 'Health Check', 'Disaster Recovery Planning'],
  },
];

function Services() {
  return (
    <main>
      <div className="page-header">
        <h1>Gen_z Services</h1>
        <p>Expert training, certification, support, and consulting services from the team behind Gen_z.</p>
      </div>

      <div className="page-body">
        <div className="breadcrumb">
          <Link to="/">Gen_z.com</Link>
          <span>›</span>
          Services
        </div>

        <div className="card-grid">
          {services.map(s => (
            <div key={s.title} className="product-card">
              <div style={{ fontSize: 32, marginBottom: 10 }}>{s.icon}</div>
              <h3 style={{ color: s.color }}>{s.title}</h3>
              <p>{s.desc}</p>
              <ul style={{ listStyle: 'none', marginBottom: 14 }}>
                {s.items.map(i => (
                  <li key={i} style={{ fontSize: 12, color: '#bbb', padding: '3px 0' }}>
                    <span style={{ color: 'var(--accent3)' }}>› </span>{i}
                  </li>
                ))}
              </ul>
              <a href="/about/contact" className="btn-outline">Contact Sales »</a>
            </div>
          ))}
        </div>

        <div style={{ background: 'rgba(108,0,255,0.1)', border: '1px solid rgba(108,0,255,0.3)', borderRadius: 10, padding: 24, marginBottom: 24 }}>
          <h2 style={{ color: 'var(--accent1)', marginBottom: 10 }}>Support Plans</h2>
          <table className="info-table">
            <thead>
              <tr><th>Feature</th><th>Silver</th><th>Gold</th><th>Platinum</th></tr>
            </thead>
            <tbody>
              <tr><td>Response Time (Sev 1)</td><td>4 Hours</td><td>2 Hours</td><td>30 Minutes</td></tr>
              <tr><td>Contacts</td><td>2</td><td>5</td><td>Unlimited</td></tr>
              <tr><td>Named Support Engineer</td><td>—</td><td>Optional</td><td>✓</td></tr>
              <tr><td>24×7 Support</td><td>—</td><td>✓</td><td>✓</td></tr>
              <tr><td>Proactive Monitoring</td><td>—</td><td>—</td><td>✓</td></tr>
            </tbody>
          </table>
          <a href="/about/contact" className="download-btn">Get a Quote</a>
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

export default Services;
