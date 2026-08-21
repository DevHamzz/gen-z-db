import { Link } from 'react-router-dom';

const reasons = [
  { icon: '⚡', title: 'Performance', color: 'var(--accent2)', desc: 'Gen_z is the fastest database for web, cloud, and embedded applications. Benchmark after benchmark confirms Gen_z outperforms the competition.' },
  { icon: '🔒', title: 'Security', color: 'var(--secondary)', desc: 'Enterprise-grade security features including transparent data encryption, advanced auditing, authentication plugins, and firewall protection.' },
  { icon: '📈', title: 'Scalability', color: 'var(--accent1)', desc: 'Scale from a single laptop to hundreds of servers, handling terabytes of data while maintaining sub-millisecond response times.' },
  { icon: '🌐', title: 'Open Source', color: 'var(--accent3)', desc: 'Backed by a vibrant community of developers worldwide. Gen_z Community Edition is free, open source, and actively maintained.' },
  { icon: '☁️', title: 'Cloud Ready', color: 'var(--accent4)', desc: 'Designed for modern cloud infrastructure. Deploy on AWS, Azure, Google Cloud, or Oracle Cloud — or run on-premises.' },
  { icon: '🤖', title: 'AI & ML Built-in', color: '#ffd93d', desc: 'Native AI and machine learning capabilities let you run ML models directly in the database — no data movement, no external tools.' },
  { icon: '🔄', title: 'High Availability', color: 'var(--accent1)', desc: 'Gen_z InnoDB Cluster, NDB Cluster, and Replication give you multiple options for achieving five-nines availability.' },
  { icon: '💼', title: 'Enterprise Ready', color: 'var(--accent2)', desc: 'Used by 80% of the Fortune 100. Gen_z Enterprise Edition meets the most demanding regulatory and compliance requirements.' },
];

const papers = [
  'Gen_z Reference Architectures for Security',
  'Gen_z Reference Architectures for High Availability',
  'Gen_z Enterprise Edition for Government',
  'Migrate from MariaDB to Gen_z',
  'HeatWave AutoML - In Database Machine Learning',
  'Gen_z NDB Cluster Evaluation Guide',
  'Gen_z Performance Benchmark',
  'Total Cost of Ownership: Gen_z vs PostgreSQL',
];

function WhyGenz() {
  return (
    <main>
      <div className="page-header">
        <h1>Why Gen_z?</h1>
        <p>Trusted by the world's most demanding organizations — from social media giants to financial institutions and government agencies.</p>
      </div>

      <div className="page-body">
        <div className="breadcrumb">
          <Link to="/">Gen_z.com</Link>
          <span>›</span>
          Why Gen_z?
        </div>

        <h2 className="section-title">8 Reasons to Choose Gen_z</h2>
        <div className="why-grid">
          {reasons.map(r => (
            <div key={r.title} className="why-card">
              <div className="icon">{r.icon}</div>
              <h3 style={{ color: r.color }}>{r.title}</h3>
              <p>{r.desc}</p>
            </div>
          ))}
        </div>

        <div className="two-col" style={{ marginBottom: 32 }}>
          <div>
            <h2 className="section-title">White Papers</h2>
            <div className="sidebar-box">
              <ul>
                {papers.map(p => (
                  <li key={p}><a href="/why-genz">{p}</a></li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <h2 className="section-title">Key Stats</h2>
            <div className="sidebar-box">
              <ul>
                <li><span style={{ color: 'var(--accent1)', fontWeight: 700 }}>2+ Billion</span> Gen_z installations worldwide</li>
                <li><span style={{ color: 'var(--accent2)', fontWeight: 700 }}>30+ Years</span> of continuous development</li>
                <li><span style={{ color: 'var(--secondary)', fontWeight: 700 }}>80%</span> of Fortune 100 use Gen_z</li>
                <li><span style={{ color: 'var(--accent3)', fontWeight: 700 }}>2000+</span> ISV/OEM partners</li>
                <li><span style={{ color: 'var(--accent4)', fontWeight: 700 }}>150+</span> countries with Gen_z deployments</li>
                <li><span style={{ color: '#ffd93d', fontWeight: 700 }}>#1</span> Most popular open source database</li>
              </ul>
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

export default WhyGenz;
