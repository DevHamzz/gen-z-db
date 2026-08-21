import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';

import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home';
import Products from './pages/Products';
import Services from './pages/Services';
import Partners from './pages/Partners';
import Customers from './pages/Customers';
import WhyGenz from './pages/WhyGenz';
import NewsAndEvents from './pages/NewsAndEvents';
import HowToBuy from './pages/HowToBuy';
import Downloads from './pages/Downloads';
import Documentation from './pages/Documentation';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header />
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/services" element={<Services />} />
            <Route path="/partners" element={<Partners />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/why-genz" element={<WhyGenz />} />
            <Route path="/news-and-events" element={<NewsAndEvents />} />
            <Route path="/how-to-buy" element={<HowToBuy />} />
            <Route path="/downloads" element={<Downloads />} />
            <Route path="/documentation" element={<Documentation />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
