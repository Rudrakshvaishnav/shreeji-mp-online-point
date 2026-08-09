import React from 'react';
import { clientInfo } from '../../data/clientInfo';
import { CallButton, WhatsAppButton } from '../ui/Button';
import { MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import './Hero.css';

export const Hero = () => {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        
        {/* Left Column: Hero Content */}
        <div className="hero-content">
          
          {/* 1. Small Brand/Service Badge */}
          <div className="hero-badge font-hi">
            <span className="badge-dot"></span>
            <span>MP Online • डिजिटल सेवाएं</span>
          </div>

          {/* 2. Main Heading */}
          <h1 className="hero-headline font-hi">
            आपके ऑनलाइन काम, <br />
            <span className="hero-headline-highlight">एक ही जगह।</span>
          </h1>

          {/* 3. Short Supporting Paragraph */}
          <p className="hero-subtitle font-hi">
            ऑनलाइन फॉर्म, प्रमाण पत्र, आधार एवं पैन कार्ड, संबल योजना, टिकट बुकिंग व फोटोकॉपी।
          </p>

          {/* 4 & 5. WhatsApp & Call CTAs */}
          <div className="hero-cta-group">
            <WhatsAppButton 
              className="hero-btn-whatsapp" 
              message="नमस्ते, मुझे ऑनलाइन सेवा के बारे में जानकारी चाहिए।" 
            />
            <CallButton className="hero-btn-call" />
          </div>

          {/* 6. Small Location Line */}
          <div className="hero-location-line font-hi">
            <MapPin size={15} className="location-pin-icon" />
            <a 
              href={clientInfo.mapsLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hero-location-link"
            >
              दुकान: <strong>{clientInfo.locationVisible}</strong>
            </a>
          </div>

        </div>

        {/* 7. Right Column: Clean Signboard Tribute (Desktop) */}
        <div className="hero-showcase">
          <div className="showcase-card">
            
            {/* Desktop-only Title Bar */}
            <div className="showcase-top-bar">
              <span className="accent-dot"></span>
              <span className="font-hi showcase-top-title">श्री जी M.P. ऑनलाइन पॉइंट — शिवगढ़</span>
            </div>

            {/* Authentic Clean Signboard Tribute */}
            <div className="signboard-mock">
              <div className="signboard-header">
                <div className="signboard-title font-hi">श्री जी M.P. ऑनलाइन पॉइंट</div>
                <div className="signboard-sub font-en">SHIVGARH BUS STAND</div>
              </div>
              
              <div className="signboard-grid font-hi">
                <span className="s-chip chip-red">आय / जाति / निवास</span>
                <span className="s-chip chip-navy">आधार / पैन कार्ड</span>
                <span className="s-chip chip-green">समग्र / संबल योजना</span>
                <span className="s-chip chip-yellow">परीक्षा / कॉलेज फॉर्म</span>
                <span className="s-chip chip-magenta">रेलवे / बस टिकट</span>
                <span className="s-chip chip-blue">कलर फोटोकॉपी</span>
              </div>
            </div>

            {/* Desktop-only Trust Strip */}
            <div className="showcase-desktop-strip font-hi">
              <div className="trust-item">
                <ShieldCheck size={15} className="trust-icon" />
                <span>अधिकृत सेवा केंद्र</span>
              </div>
              <div className="trust-item">
                <Sparkles size={15} className="trust-icon text-yellow" />
                <span>त्वरित सहायता</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
