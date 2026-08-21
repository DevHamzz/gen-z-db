import { Link } from 'react-router-dom';

const webinars = [
  {
    title: 'Introducing Gen_z 9.7 LTS: New Features for Modern Application Development',
    date: 'Tuesday, May 12, 2026',
    type: 'UPCOMING',
    typeColor: 'var(--accent3)',
    desc: 'Join our Gen_z experts for a deep dive into the new features in Gen_z 9.7 LTS, including enhanced AI capabilities, improved security, and performance improvements.',
  },
  {
    title: 'Gen_z Global Forum – Built on 30 Years of Innovation',
    date: 'On-Demand',
    type: 'ON-DEMAND',
    typeColor: 'var(--accent1)',
    desc: 'Celebrate 30 years of Gen_z innovation with our global community. Watch recordings from keynotes, technical sessions, and Q&A panels.',
  },
  {
    title: 'Gen_z Enterprise Edition: Onboarding and Latest Innovation Highlights',
    date: 'On-Demand',
    type: 'ON-DEMAND',
    typeColor: 'var(--accent1)',
    desc: 'Learn how to get started with Gen_z Enterprise Edition and discover the latest innovations in our enterprise product lineup.',
  },
  {
    title: 'Gen_z HeatWave: In-Database Machine Learning',
    date: 'On-Demand',
    type: 'ON-DEMAND',
    typeColor: 'var(--accent1)',
    desc: 'Discover how Gen_z HeatWave brings AutoML directly into your database — run ML models without moving data out of Gen_z.',
  },
  {
    title: 'Migrating from MariaDB to Gen_z: A Practical Guide',
    date: 'On-Demand',
    type: 'ON-DEMAND',
    typeColor: 'var(--accent1)',
    desc: 'Step-by-step guidance for organizations looking to migrate their MariaDB workloads to Gen_z for better performance and enterprise support.',
  },
  {
    title: 'Gen_z Security Best Practices',
    date: 'On-Demand',
    type: 'ON-DEMAND',
    typeColor: 'var(--accent1)',
    desc: 'Explore authentication, encryption, auditing, and firewall features that help you meet compliance requirements with Gen_z Enterprise Edition.',
  },
];

const news = [
  {
    title: 'Gen_z 9.7.0 LTS Now Available',
    date: 'May 1, 2026',
    category: 'Release',
    desc: 'Gen_z 9.7.0 LTS is now generally available with expanded community capabilities, dynamic data masking for enterprise, and major performance improvements.',
  },
  {
    title: 'Gen_z Wins Database of the Year Award 2026',
    date: 'March 15, 2026',
    category: 'Award',
    desc: 'For the fifth consecutive year, Gen_z has been recognized as Database of the Year by the open source community.',
  },
  {
    title: 'Gen_z AI Integration Now Generally Available',
    date: 'February 28, 2026',
    category: 'Product',
    desc: 'Gen_z AI with native vector search, LLM integration, and automated ML pipelines is now available for all Gen_z 9.x users.',
  },
  {
    title: 'Gen_z Global Forum 2026 Recap',
    date: 'January 20, 2026',
    category: 'Event',
    desc: 'Over 10,000 developers, DBAs, and architects attended our annual global forum. Watch all session recordings on demand now.',
  },
];

function NewsAndEvents() {
  return (
    <main>
      <div className="page-header">
        <h1>News &amp; Events</h1>
        <p>Stay up to date with the latest Gen_z news, product releases, webinars, and community events.</p>
      </div>

      <div className="page-body">
        <div className="breadcrumb">
          <Link to="/">Gen_z.com</Link>
          <span>›</span>
          News &amp; Events
        </div>

        <div className="two-col">
          <div>
            <h2 className="section-title">Free Web Seminars</h2>
            <div className="news-list">
              {webinars.map(w => (
                <div key={w.title} className="news-item">
                  <div style={{ marginBottom: 6 }}>
                    <span className="chip" style={{ background: 'rgba(0,212,255,0.15)', borderColor: w.typeColor, color: w.typeColor }}>{w.type}</span>
                  </div>
                  <h3><a href="/news-and-events">{w.title}</a></h3>
                  <div className="news-meta">{w.date}</div>
                  <p>{w.desc}</p>
                  <div style={{ marginTop: 10 }}>
                    <a href="/news-and-events" style={{ fontSize: 13, color: 'var(--accent1)', fontWeight: 600 }}>
                      {w.type === 'UPCOMING' ? 'Register Now »' : 'Watch On-Demand »'}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="section-title">Latest News</h2>
            <div className="news-list">
              {news.map(n => (
                <div key={n.title} className="news-item">
                  <span className="chip">{n.category}</span>
                  <h3 style={{ marginTop: 8 }}><a href="/news-and-events">{n.title}</a></h3>
                  <div className="news-meta">{n.date}</div>
                  <p>{n.desc}</p>
                </div>
              ))}
            </div>

            <div className="sidebar-box" style={{ marginTop: 20 }}>
              <h3>Subscribe to Updates</h3>
              <p style={{ fontSize: 13, color: '#bbb', marginBottom: 12 }}>Get the latest Gen_z news and event notifications delivered to your inbox.</p>
              <input
                type="email"
                placeholder="your@email.com"
                style={{
                  width: '100%', padding: '8px 12px', borderRadius: 6,
                  background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(108,0,255,0.4)',
                  color: '#fff', fontSize: 13, marginBottom: 8, outline: 'none',
                }}
              />
              <button
                style={{
                  padding: '8px 20px', background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
                  color: '#fff', border: 'none', borderRadius: 6, fontSize: 13, fontWeight: 700,
                  cursor: 'pointer', fontFamily: 'Exo 2, sans-serif',
                }}
              >
                Subscribe
              </button>
            </div>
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

export default NewsAndEvents;
