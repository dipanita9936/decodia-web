import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation
} from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

import { Provider } from 'react-redux';
import { store } from './store/store';
import CssBaseline from '@mui/material/CssBaseline';
import { HelmetProvider } from 'react-helmet-async';

// Components
import Footer from './components/Footer';

// Pages
import Home from './Pages/Home';
import About from './Pages/About';
import Services from './Pages/Services';
import Process from './Pages/Process';
import Pricing from './Pages/Pricing';
import WhyDecodia from './Pages/WhyDecodia';
import Blog from './Pages/Blog';
import Contact from './Pages/Contact';
import Consultation from './Pages/Consultation';
import PrivacyPolicy from './Pages/PrivacyPolicy';

// Global CSS
import './App.css';

// 1. Centralized SEO Metadata Dictionary
const SEO_METADATA = {
  '/': {
    title: 'Decodia | Expert Solutions',
    description: 'Welcome to Decodia. Discover our top-tier services, pricing, and solutions tailored for your business.',
  },
  '/about': {
    title: 'About Us | Decodia',
    description: 'Learn more about Decodia, our mission, our team, and what drives our commitment to excellence.',
  },
  '/services': {
    title: 'Our Services | Decodia',
    description: 'Explore the professional services offered by Decodia to help grow and scale your business.',
  },
  '/process': {
    title: 'Our Process | Decodia',
    description: 'Discover the step-by-step process Decodia uses to deliver outstanding results for our clients.',
  },
  '/pricing': {
    title: 'Pricing Plans | Decodia',
    description: 'View our transparent pricing plans and find the perfect package for your needs.',
  },
  '/why': {
    title: 'Why Choose Decodia?',
    description: 'Find out why businesses trust Decodia for their needs. We offer unmatched expertise and support.',
  },
  '/blog': {
    title: 'Blog | Decodia',
    description: 'Read the latest news, tips, and insights from the Decodia team.',
  },
  '/contact': {
    title: 'Contact Us | Decodia',
    description: 'Get in touch with Decodia. We are here to answer your questions and help you get started.',
  },
  '/consultation': {
    title: 'Free Consultation | Decodia',
    description: 'Book a free consultation with Decodia experts today and take the first step towards success.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Decodia',
    description: 'Read the privacy policy for Decodia to understand how we handle your data.',
  },
};

// 2. Component to inject the dynamic SEO tags based on the current route
function DynamicSEO() {
  const location = useLocation();
  const currentPath = location.pathname;
  
  // Fallback to home metadata if the path isn't explicitly defined (e.g., during a redirect)
  const meta = SEO_METADATA[currentPath] || SEO_METADATA['/'];
  
  // Construct the exact canonical URL
  const canonicalUrl = currentPath === '/' 
    ? 'https://decodia.in/' 
    : `https://decodia.in${currentPath}`;

  return (
    <Helmet>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={canonicalUrl} />
    </Helmet>
  );
}

// 3. Routes Component (Wrapped so it can use the useLocation hook inside the Router)
function AppRoutes() {
  return (
    <div className="app-container">
      
      {/* Injects the correct tags automatically */}
      <DynamicSEO /> 

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/process" element={<Process />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/why" element={<WhyDecodia />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/consultation" element={<Consultation />} />

          {/* Redirect duplicate URL */}
          <Route
            path="/free-consultation"
            element={<Navigate to="/consultation" replace />}
          />

          <Route path="/privacy-policy" element={<PrivacyPolicy />} />

          {/* Invalid URL */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />

    </div>
  );
}

// 4. Main App Component
function App() {
  return (
    <HelmetProvider>
      <Provider store={store}>
        <CssBaseline />
        <Router>
          <AppRoutes />
        </Router>
      </Provider>
    </HelmetProvider>
  );
}

export default App;