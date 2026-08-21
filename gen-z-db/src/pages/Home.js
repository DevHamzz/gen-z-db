import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const slides = [
  {
    badge: 'NEW RELEASE',
    title: 'Gen_z 9.7 LTS is Now Available',
    desc: 'Expanded community capabilities and dynamic data masking for enterprise. LTS release with long-term support.',
    link: '#',
    linkText: 'Learn More »',
  },
  {
    badge: 'EARLY ACCESS',
    title: 'Gen_z Community Early Access',
    desc: 'Preview, test, and evaluate upcoming Gen_z Community Edition builds before general release.',
    link: '/downloads',
    linkText: 'Explore Early Access Downloads »',
  },
  {
    badge: 'ENTERPRISE',
    title: 'Gen_z Enterprise Edition',
    desc: 'The most comprehensive set of advanced features, management tools and technical support for the highest levels of scalability.',
    link: '/products',
    linkText: 'Learn More »',
  },
  {
    badge: 'AI POWERED',
    title: 'Gen_z AI',
    desc: 'Integrated, automated, and secure machine learning (ML) and generative AI capabilities built directly into your database.',
    link: '/products',
    linkText: 'Learn More »',
  },
  {
    badge: 'CLOUD',
    title: 'Gen_z HeatWave',
    desc: 'Use automated and integrated generative AI and ML in one cloud service for transactions and lakehouse scale analytics.',
    link: '/products',
    linkText: 'Learn More »',
  },
];

const customers = [
  'Facebook','Twitter','YouTube','GitHub','Airbnb',
  'Uber','Netflix','Shopify','Twitch','Dropbox',
  'LinkedIn','Pinterest','Etsy','Yelp','Zendesk',
  'Slack','HubSpot','Stripe','Square','Atlassian',
];

function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActiveSlide(s => (s + 1) % slides.length), 4000);
    return () => clearInterval(t);
  }, []);

  const slide = slides[activeSlide];

  return (
    <main>
      {/* Hero Slider */}
      <div className="hero-slider">
        <div className="hero-slide">
          <div className="hero-badge">{slide.badge}</div>
          <h2>{slide.title}</h2>
          <p>{slide.desc}</p>
          <Link to={slide.link} className="btn">{slide.linkText}</Link>
        </div>
      </div>
      <div className="slider-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`slider-dot${i === activeSlide ? ' active' : ''}`}
            onClick={() => setActiveSlide(i)}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="site-content">
        {/* Left: Product sections */}
        <div className="content-main">
          <div className="product-section">
            <h2><Link to="/products">Gen_z HeatWave</Link></h2>
            <p>
              Use automated and integrated generative AI and machine learning (ML) in one cloud service
              for transactions and lakehouse scale analytics. Get faster insights from all your data with
              unmatched performance and deploy apps in your choice of cloud providers.
            </p>
            <a href="/products" className="more-link">Learn More »</a>
          </div>

          <div className="product-section">
            <h2><Link to="/products">Gen_z AI</Link></h2>
            <p>
              Gen_z AI provides integrated, automated, and secure machine learning (ML) and generative
              AI capabilities directly within your database — no external tools required.
            </p>
            <a href="/products" className="more-link">Learn More »</a>
          </div>

          <div className="product-section">
            <h2><Link to="/products">Gen_z Enterprise Edition</Link></h2>
            <p>
              The most comprehensive set of advanced features, management tools and technical support to
              achieve the highest levels of Gen_z scalability, security, reliability, and uptime.
            </p>
            <a href="/products" className="more-link">Learn More »</a>
          </div>

          <div className="product-section">
            <h2><Link to="/products">Gen_z for OEM/ISV</Link></h2>
            <p>
              Over 2000 ISVs, OEMs, and VARs rely on Gen_z as their products' embedded database to make
              their applications, hardware and appliances more competitive, bring them to market faster,
              and lower their cost of goods sold.
            </p>
            <a href="/products" className="more-link">Learn More »</a>
          </div>

          <div className="product-section">
            <h2><Link to="/products">Gen_z Cluster CGE</Link></h2>
            <p>
              Gen_z Cluster enables users to meet the database challenges of next generation web, cloud,
              and communications services with uncompromising scalability, uptime and agility.
            </p>
            <a href="/products" className="more-link">Learn More »</a>
          </div>
        </div>

        {/* Right: Sidebar */}
        <aside className="content-sidebar">
          <div className="sidebar-box">
            <h3>Free Webinars</h3>
            <ul>
              <li>
                <a href="/news-and-events">Introducing Gen_z 9.7 LTS: New Features for Modern Application Development</a>
                <span className="event-date">Tuesday, May 12, 2026</span>
              </li>
              <li>
                <a href="/news-and-events">Gen_z Global Forum – Built on 30 Years of Innovation</a>
                <span className="event-date">On-Demand</span>
              </li>
              <li>
                <a href="/news-and-events">Gen_z Enterprise Edition: Onboarding and Latest Innovation Highlights</a>
                <span className="event-date">On-Demand</span>
              </li>
              <li><Link to="/news-and-events">More »</Link></li>
            </ul>
          </div>

          <div className="sidebar-box">
            <h3>White Papers</h3>
            <ul>
              <li><a href="/why-genz">Gen_z Reference Architectures for Security</a></li>
              <li><a href="/why-genz">Gen_z Reference Architectures for High Availability</a></li>
              <li><a href="/why-genz">Gen_z Enterprise Edition for Government</a></li>
              <li><a href="/why-genz">Migrate from MariaDB to Gen_z</a></li>
              <li><a href="/why-genz">HeatWave AutoML - In Database Machine Learning</a></li>
              <li><Link to="/why-genz">More »</Link></li>
            </ul>
          </div>
        </aside>
      </div>

      {/* Powered By Section */}
      <div className="powered-by">
        <h3>Powered by Gen_z</h3>
        <div className="customer-logos">
          {customers.map(c => (
            <Link key={c} to="/customers" className="customer-logo-item">{c}</Link>
          ))}
        </div>
      </div>

      {/* Contact Sales */}
      <div className="contact-sales-bar">
        <p>
          <strong>Contact Gen_z Sales</strong><br />
          USA/Canada: <a href="tel:+18662210634">+1-866-221-0634</a>{' '}
          (<a href="/about/contact">More Countries »</a>)
        </p>
      </div>
    </main>
  );
}

export default Home;
