import React from 'react';
import { CallButton, WhatsAppButton } from '../ui/Button';
import { CheckCircle } from 'lucide-react';
import './ContactCTA.css';

export const ContactCTA = () => {
  return (
    <section className="contact-cta-section section section-navy">
      <div className="container">
        
        <div className="contact-cta-card">
          
          <div className="cta-header">
            <span className="cta-badge font-hi">⚡ सहायता एवं संपर्क</span>
            
            <h2 className="cta-title font-hi">
              ऑनलाइन काम करवाना है?
            </h2>
            
            <p className="cta-subtitle font-hi">
              किसी भी सरकारी योजना, छात्रवृत्ति, परीक्षा फॉर्म या डिजिटल सेवा के लिए संपर्क करें।
            </p>
          </div>

          <div className="cta-actions">
            <WhatsAppButton 
              className="cta-btn-whatsapp" 
              message="नमस्ते, मुझे ऑनलाइन सेवा के बारे में जानकारी चाहिए।" 
            />
            <CallButton className="cta-btn-call" />
          </div>

        </div>

      </div>
    </section>
  );
};
