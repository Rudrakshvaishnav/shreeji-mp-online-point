import React, { useState } from 'react';
import { clientInfo } from '../../data/clientInfo';
import { MapPin, Clock, Building2, Phone, Mail, Navigation } from 'lucide-react';
import './Location.css';

const exteriorImage = '/images/shop-exterior.jpg';

export const Location = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="location" className="location-section section">
      <div className="container">
        
        {/* Location Banner with Real Exterior Photo & Exact Google Maps CTA */}
        <div className="location-banner">
          
          <div className="location-left">
            <div className="location-badge font-hi">
              <MapPin size={15} />
              <span>दुकान का पता</span>
            </div>
            
            <h3 className="location-title-hi font-hi">
              {clientInfo.locationVisible}
            </h3>
            
            <p className="location-sub-en font-en">
              Ratlam Road, Shivgarh Bus Stand, Madhya Pradesh
            </p>

            <p className="location-desc font-hi">
              ऑनलाइन फॉर्म, प्रमाण पत्र, आधार/PAN या प्रिंटिंग के लिए सीधे दुकान पर पधारें।
            </p>

            {/* Direct Google Maps Action */}
            <div className="location-cta-row">
              <a 
                href={clientInfo.mapsLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-primary location-maps-btn font-hi"
              >
                <Navigation size={16} />
                <span>Google Maps पर रास्ता देखें</span>
              </a>
            </div>
          </div>

          <div className="location-right">
            
            {/* Real Exterior Street Photo */}
            {!imageError && (
              <div className="location-exterior-wrap">
                <img 
                  src={exteriorImage} 
                  alt="श्री जी M.P. ऑनलाइन पॉइंट - शिवगढ़ बस स्टैंड दुकान" 
                  className="location-exterior-img"
                  loading="lazy"
                  onError={() => setImageError(true)}
                />
                <div className="location-img-tag font-hi">
                  <span>🏪 मुख्य दुकान • शिवगढ़ बस स्टैंड</span>
                </div>
              </div>
            )}

            <div className="location-card-meta font-hi">
              <div className="meta-item">
                <Building2 size={16} className="meta-icon" />
                <div>
                  <strong>स्थल:</strong> <a href={clientInfo.mapsLink} target="_blank" rel="noopener noreferrer" className="meta-link">शिवगढ़ बस स्टैंड, रतलाम रोड</a>
                </div>
              </div>
              
              <div className="meta-item">
                <Clock size={16} className="meta-icon" />
                <div>
                  <strong>समय:</strong> {clientInfo.openingHours}
                </div>
              </div>

              <div className="meta-item">
                <Phone size={16} className="meta-icon" />
                <div>
                  <strong>फ़ोन / WA:</strong> <a href={`tel:+91${clientInfo.phonePrimary}`} className="meta-link">+91 {clientInfo.phonePrimary}</a>
                </div>
              </div>

              <div className="meta-item">
                <Mail size={16} className="meta-icon" />
                <div>
                  <strong>ईमेल:</strong> <a href={`mailto:${clientInfo.email}`} className="meta-link font-en">{clientInfo.email}</a>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
