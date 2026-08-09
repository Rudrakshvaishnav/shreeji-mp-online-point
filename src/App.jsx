import React, { useState, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { MobileActionBar } from './components/layout/MobileActionBar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { PopularServices } from './components/sections/PopularServices';
import { About } from './components/sections/About';
import { Location } from './components/sections/Location';
import { ContactCTA } from './components/sections/ContactCTA';

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme === 'dark' || savedTheme === 'light') {
        return savedTheme;
      }
      if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
      return 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="app-layout">
      {/* Branded Header */}
      <Header theme={theme} toggleTheme={toggleTheme} />

      <main>
        {/* Asymmetric Hero with Live Signboard Tribute */}
        <Hero />

        {/* Custom Service Directory - Physical Board Inspired Rectangular Blocks */}
        <Services />

        {/* Compact Popular Services */}
        <PopularServices />

        {/* Authentic About Shop Section with Real Interior Showcase */}
        <About />

        {/* Location Strip & Visiting Details */}
        <Location />

        {/* High Impact Final Contact CTA */}
        <ContactCTA />
      </main>

      {/* Proud Local Business Footer */}
      <Footer />

      {/* Mobile Sticky Action Bar */}
      <MobileActionBar />
    </div>
  );
}

export default App;
