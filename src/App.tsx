import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import MarketplaceIntegration from './pages/MarketplaceIntegration';
import PaymentGateway from './pages/PaymentGateway';
import ARMarketing from './pages/ARMarketing';
import { AnimatePresence } from 'framer-motion';

const PageRoutes: React.FC = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/integrasi-marketplace" element={<MarketplaceIntegration />} />
        <Route path="/payment-gateway" element={<PaymentGateway />} />
        <Route path="/pemasaran-ar" element={<ARMarketing />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <PageRoutes />
        <Footer />
      </div>
    </Router>
  );
}

export default App;
