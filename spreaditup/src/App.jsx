import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useScrollReveal } from './hooks/useScrollReveal';

import Navbar         from './components/Navbar';
import Footer         from './components/Footer';
import ScrollTop      from './components/ScrollTop';

// Home page sections
import Hero           from './components/Hero';
import Ticker         from './components/Ticker';
import Services       from './components/Services';
import Process        from './components/Process';
import Results        from './components/Results';
import PlatformsTable from './components/PlatformsTable';
import Pricing        from './components/Pricing';
import WhyUs          from './components/WhyUs';
import FAQ            from './components/FAQ';
import Contact        from './components/Contact';

// Pages
import AboutUs        from './pages/AboutUs';
import CaseStudies    from './pages/CaseStudies';
import PrivacyPolicy  from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';

/* ── Home page — all sections ─────────────────────────────────────────── */
function HomePage() {
  useScrollReveal();
  return (
    <main>
      <Hero />
      <Ticker />
      <Services />
      <Process />
      <Results />
      <PlatformsTable />
      <Pricing />
      <WhyUs />
      <FAQ />
      <Contact />
    </main>
  );
}

/* ── Scroll to top on every route change ─────────────────────────────── */
function ScrollToTopOnNavigate() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

/* ── App root ─────────────────────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <ScrollToTopOnNavigate />
      <Navbar />
      <Routes>
        <Route path="/"              element={<HomePage />} />
        <Route path="/about"         element={<AboutUs />} />
        <Route path="/case-studies"  element={<CaseStudies />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms"         element={<TermsOfService />} />
      </Routes>
      <Footer />
      <ScrollTop />
    </>
  );
}
