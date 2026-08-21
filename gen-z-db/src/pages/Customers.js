import { Link } from 'react-router-dom';

const customers = [
  { name: 'Facebook', industry: 'Social Media' },
  { name: 'Twitter / X', industry: 'Social Media' },
  { name: 'YouTube', industry: 'Video Streaming' },
  { name: 'GitHub', industry: 'Developer Tools' },
  { name: 'Airbnb', industry: 'Travel & Hospitality' },
  { name: 'Uber', industry: 'Transportation' },
  { name: 'Netflix', industry: 'Entertainment' },
  { name: 'Shopify', industry: 'E-Commerce' },
  { name: 'Twitch', industry: 'Game Streaming' },
  { name: 'Dropbox', industry: 'Cloud Storage' },
  { name: 'LinkedIn', industry: 'Professional Network' },
  { name: 'Pinterest', industry: 'Social Media' },
  { name: 'Etsy', industry: 'E-Commerce' },
  { name: 'Yelp', industry: 'Local Services' },
  { name: 'Zendesk', industry: 'Customer Support' },
  { name: 'Slack', industry: 'Team Messaging' },
  { name: 'HubSpot', industry: 'CRM & Marketing' },
  { name: 'Stripe', industry: 'Payments' },
  { name: 'Square', industry: 'Payments' },
  { name: 'Atlassian', industry: 'Developer Tools' },
  { name: 'Booking.com', industry: 'Travel' },
  { name: 'Ticketmaster', industry: 'Entertainment' },
  { name: 'Verizon', industry: 'Telecommunications' },
  { name: 'Nokia', industry: 'Telecommunications' },
  { name: 'NASA', industry: 'Government / Science' },
];

const testimonials = [
  {
    quote: 'Gen_z powers the core of our real-time data pipeline, handling billions of events per day with rock-solid reliability.',
    company: 'Streaming Co.',
    role: 'VP of Engineering',
    color: 'var(--accent1)',
  },
  {
    quote: 'We evaluated every major database. Gen_z gave us the best mix of performance, scalability, and operational simplicity.',
    company: 'FinTech Corp.',
    role: 'CTO',
    color: 'var(--accent2)',
  },
  {
    quote: 'Gen_z HeatWave cut our analytics query time by 10x without changing our application code.',
    company: 'RetailGiant Inc.',
    role: 'Head of Data',
    color: 'var(--secondary)',
  },
];

function Customers() {
  return (
    <main>
      <div className="page-header">
        <h1>Gen_z Customers</h1>
        <p>Thousands of organizations worldwide rely on Gen_z to power mission-critical applications. Join the world's most popular database community.</p>
      </div>

      <div className="page-body">
        <div className="breadcrumb">
          <Link to="/">Gen_z.com</Link>
          <span>›</span>
          Customers
        </div>

        <h2 className="section-title">Powered by Gen_z</h2>
        <div className="customers-grid">
          {customers.map(c => (
            <div key={c.name} className="customer-card">
              <div className="customer-name">{c.name}</div>
              <div className="customer-industry">{c.industry}</div>
            </div>
          ))}
        </div>

        <h2 className="section-title">What Customers Say</h2>
        <div className="card-grid" style={{ marginBottom: 32 }}>
          {testimonials.map(t => (
            <div key={t.company} className="product-card">
              <p style={{ color: '#ddd', fontStyle: 'italic', marginBottom: 14, fontSize: 14, lineHeight: 1.7 }}>
                "{t.quote}"
              </p>
              <div style={{ fontSize: 13, color: t.color, fontWeight: 700 }}>{t.role}</div>
              <div style={{ fontSize: 12, color: '#888' }}>{t.company}</div>
            </div>
          ))}
        </div>

        <div style={{ background: 'rgba(108,0,255,0.1)', border: '1px solid rgba(108,0,255,0.3)', borderRadius: 10, padding: 24 }}>
          <h2 style={{ color: 'var(--accent1)', marginBottom: 10 }}>Share Your Gen_z Story</h2>
          <p style={{ color: '#bbb', marginBottom: 16 }}>Are you a Gen_z customer? We'd love to feature your success story. Contact us to share how Gen_z powers your business.</p>
          <a href="/about/contact" className="download-btn">Contact Us</a>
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

export default Customers;
