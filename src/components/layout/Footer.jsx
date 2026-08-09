import React from 'react';
import { clientInfo } from '../../data/clientInfo';
import { MapPin, Phone, MessageSquare, Mail } from 'lucide-react';
import './Footer.css';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-wrap pb-safe">
      <div className="container footer-container">
        
        {/* Brand & Subtitle */}
        <div className="footer-header">
          <div className="footer-brand font-hi">श्री जी M.P. ऑनलाइन पॉइंट</div>
          <div className="footer-sub font-en">Shivgarh • Digital Service Center</div>
        </div>

        {/* Location & Contacts */}
        <div className="footer-info font-hi">
          <a 
            href={clientInfo.mapsLink} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="footer-info-item"
          >
            <MapPin size={14} className="text-red" />
            <span>{clientInfo.locationVisible}</span>
          </a>

          <div className="footer-contact-row font-hi">
            <a href={`tel:+91${clientInfo.phonePrimary}`} className="footer-contact-pill">
              <Phone size={13} className="text-red" />
              <span>{clientInfo.phonePrimary}</span>
            </a>

            <a 
              href={`https://wa.me/91${clientInfo.whatsappPrimary}?text=${encodeURIComponent('नमस्ते, मुझे ऑनलाइन सेवा के बारे में जानकारी चाहिए।')}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-contact-pill"
            >
              <MessageSquare size={13} className="text-green" />
              <span>WhatsApp</span>
            </a>

            <a href={`mailto:${clientInfo.email}`} className="footer-contact-pill font-en">
              <Mail size={13} className="text-yellow" />
              <span>{clientInfo.email}</span>
            </a>
          </div>
        </div>

        {/* Small Navigation Links Row */}
        <div className="footer-nav-row font-hi">
          <a href="#services">सेवाएं</a>
          <span className="nav-separator">•</span>
          <a href="#about">हमारे बारे में</a>
          <span className="nav-separator">•</span>
          <a href="#location">स्थान व संपर्क</a>
        </div>

        {/* Legal Disclaimer & Copyright */}
        <div className="footer-bottom font-en">
          <p className="copyright-text">
            &copy; {currentYear} {clientInfo.nameEn}
          </p>
        </div>

      </div>
    </footer>
  );
};
