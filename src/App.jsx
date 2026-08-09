import React from 'react';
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
  return (
    <div className="app-layout">
      {/* Branded Header */}
      <Header />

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
