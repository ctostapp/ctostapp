import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';
import HomePage from './pages/HomePage';
import FeaturesPage from './pages/FeaturesPage';
import PricingPage from './pages/PricingPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PrivacyPage from './pages/privacy';
import TermsPage from './pages/terms';
import { useEffect } from 'react';
import Chatbot from './components/Chatbot';
import ScrollToTop from './components/ScrollToTop';
function App() {

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);
  

  return (
    <Router>
      <ScrollToTop />
      <main className="relative min-h-screen bg-cream overflow-x-hidden">
        <Navbar />
        <Chatbot />
          <Routes>
            <Route path="/" element={<><HomePage /><CookieBanner /></>} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
          </Routes>


        <Footer />
      </main>

    </Router>
  );
}

export default App;