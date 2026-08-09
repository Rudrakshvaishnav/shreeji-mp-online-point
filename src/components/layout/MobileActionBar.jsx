import React from 'react';
import { clientInfo } from '../../data/clientInfo';
import { Phone, MessageSquare, MapPin } from 'lucide-react';
import './MobileActionBar.css';

export const MobileActionBar = () => {
  const whatsappUrl = `https://wa.me/91${clientInfo.whatsappPrimary}?text=${encodeURIComponent('नमस्ते, मुझे ऑनलाइन सेवा के बारे में जानकारी चाहिए।')}`;

  return (
    <div className="mobile-action-bar">
      <div className="action-bar-container">
        
        {/* 1. Call */}
        <a href={`tel:+91${clientInfo.phonePrimary}`} className="action-item action-call font-hi">
          <Phone size={19} className="action-icon text-red" />
          <span>कॉल</span>
        </a>
        
        {/* 2. WhatsApp */}
        <a 
          href={whatsappUrl} 
          className="action-item action-whatsapp font-hi"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageSquare size={19} className="action-icon text-green" />
          <span>WhatsApp</span>
        </a>
        
        {/* 3. Directions / Google Maps */}
        <a 
          href={clientInfo.mapsLink} 
          className="action-item action-map font-hi" 
          target="_blank"
          rel="noopener noreferrer"
        >
          <MapPin size={19} className="action-icon text-navy" />
          <span>दिशा</span>
        </a>

      </div>
    </div>
  );
};
