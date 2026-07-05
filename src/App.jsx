import React, { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MainLayout } from './components/MainLayout';
import { Footer } from './components/Footer';
import { WaveTransition } from './components/WaveTransition';
import { WorkSection } from './components/WorkSection';
import './App.css';

// Code-split the heavy About page into its own chunk — it only loads when the
// user visits /about, keeping the initial home-page bundle smaller.
const About = lazy(() => import('./components/About').then((m) => ({ default: m.About })));

const RouteFallback = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="w-8 h-8 border-4 border-brand-violet border-t-transparent rounded-full animate-spin" />
  </div>
);

/* ── Scroll handler helper ───────────────────────────────── */
const PATH_TO_SECTION = { '/work': 'work', '/blogs': 'blogs', '/contact': 'contact' };

const ScrollToSection = () => {
  const location = useLocation();

  useEffect(() => {
    // Handle ?scrollTo=xxx query param (legacy)
    const params = new URLSearchParams(location.search);
    const scrollTo = params.get('scrollTo');

    // Handle clean path like /work /blogs /contact
    const sectionFromPath = PATH_TO_SECTION[location.pathname];
    const target = scrollTo || sectionFromPath;

    if (target) {
      setTimeout(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
      }, 200);
    }
  }, [location.pathname, location.search]);

  return null;
};

/* ── Home page ─────────────────────────────────────────── */
const HomePage = () => (
  <>
    <Hero />
    <div className="relative z-30 bg-white dark:bg-[#121214] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 pt-16">
        <WorkSection />
      </div>
      <MainLayout />
    </div>
    <WaveTransition />
  </>
);

/* ── About page ────────────────────────────────────────── */
const AboutPage = () => (
  <>
    <About />
    <WaveTransition />
  </>
);

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col relative transition-colors duration-300">
          <Navbar />
          <ScrollToSection />

          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              {/* Scroll-section routes — render home page, IntersectionObserver + replaceState handle highlight */}
              <Route path="/work" element={<HomePage />} />
              <Route path="/blogs" element={<HomePage />} />
              <Route path="/contact" element={<HomePage />} />
              {/* catch-all */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>

          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
