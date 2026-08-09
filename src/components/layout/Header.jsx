import React, { useState } from 'react';
import { clientInfo } from '../../data/clientInfo';
import { CallButton, WhatsAppButton } from '../ui/Button';
import { Menu, X, Sun, Moon } from 'lucide-react';
import './Header.css';

export const Header = ({ theme = 'light', toggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="header">
      {/* Top Signboard Color Accent Bar */}
      <div className="header-top-bar"></div>

      <div className="container header-container">
        {/* Brand Logo / Signboard Identity */}
        <a href="#" className="brand-identity" aria-label="श्री जी M.P. ऑनलाइन पॉइंट होमपेज">
          <div className="brand-logo-badge font-hi">
            <span className="brand-prefix">श्री जी</span>
          </div>
          <div className="brand-text">
            <span className="brand-title-hi font-hi">M.P. ऑनलाइन पॉइंट</span>
            <span className="brand-subtitle-en font-en">Shivgarh</span>
          </div>
        </a>
        
        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <a href="#services" className="nav-link font-hi">हमारी सेवाएं</a>
          <a href="#popular" className="nav-link font-hi">लोकप्रिय काम</a>
          <a href="#about" className="nav-link font-hi">दुकान परिचय</a>
          <a href="#location" className="nav-link font-hi">पता व संपर्क</a>
        </nav>
        
        {/* Header Right Actions */}
        <div className="header-actions">
          {/* Call button ONLY visible on desktop (>=768px) */}
          <div className="desktop-call-wrap">
            <CallButton variant="primary" className="header-call-btn" />
          </div>

          {/* Theme Toggle Button */}
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === 'dark' ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === 'dark' ? (
              <Sun size={18} className="theme-toggle-icon icon-sun" />
            ) : (
              <Moon size={18} className="theme-toggle-icon icon-moon" />
            )}
          </button>
          
          {/* Mobile Hamburger Button */}
          <button 
            className="mobile-menu-btn" 
            onClick={toggleMenu} 
            aria-label={isMenuOpen ? "मेनू बंद करें" : "मेनू खोलें"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMenuOpen && (
        <div className="mobile-nav-drawer">
          <div className="container mobile-nav-content">
            <a href="#services" className="mobile-nav-link font-hi" onClick={toggleMenu}>
              <span>📋 हमारी सभी सेवाएं</span>
              <span className="nav-arrow">→</span>
            </a>
            <a href="#popular" className="mobile-nav-link font-hi" onClick={toggleMenu}>
              <span>🔥 लोकप्रिय सेवाएं</span>
              <span className="nav-arrow">→</span>
            </a>
            <a href="#about" className="mobile-nav-link font-hi" onClick={toggleMenu}>
              <span>🏪 दुकान के बारे में</span>
              <span className="nav-arrow">→</span>
            </a>
            <a href="#location" className="mobile-nav-link font-hi" onClick={toggleMenu}>
              <span>📍 दुकान का पता एवं संपर्क</span>
              <span className="nav-arrow">→</span>
            </a>

            <div className="mobile-nav-contact">
              <WhatsAppButton className="btn-full" />
              <CallButton className="btn-full" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
