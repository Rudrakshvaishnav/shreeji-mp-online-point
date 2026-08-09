import React, { useState } from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { Shield, Sparkles, Printer, UserCheck } from 'lucide-react';
import './About.css';

const aboutImage = '/images/shop-interior.jpg';

export const About = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="about" className="about-section section section-cream">
      <div className="container">
        
        <div className="about-layout">
          
          {/* Left Column: Real Interior Photo */}
          <div className="about-photo-wrap">
            <div className="about-photo-card">
              
              {!imageError ? (
                <div className="about-image-container">
                  <img 
                    src={aboutImage} 
                    alt="श्री जी M.P. ऑनलाइन पॉइंट काउंटर एवं कंप्यूटर सेटअप" 
                    className="about-img"
                    loading="lazy"
                    onError={() => setImageError(true)}
                  />
                  <div className="about-image-overlay font-hi">
                    <span>🖥️ कस्टमर सर्विस काउंटर एवं डिजिटल प्रिंटर सेटअप</span>
                  </div>
                </div>
              ) : (
                /* Authentic Interior Setup Card */
                <div className="about-mock-interior">
                  <div className="mock-interior-header font-hi">
                    <span>श्री जी M.P. ऑनलाइन पॉइंट — सर्विस सेटअप</span>
                  </div>
                  <div className="mock-interior-content">
                    <div className="mock-icon-grid">
                      <div className="mock-icon-box">
                        <Printer size={26} className="text-red" />
                        <span className="font-hi">लेजर प्रिंटर & स्कैनर</span>
                      </div>
                      <div className="mock-icon-box">
                        <UserCheck size={26} className="text-red" />
                        <span className="font-hi">कस्टमर सर्विस काउंटर</span>
                      </div>
                    </div>
                    <div className="mock-interior-tagline font-hi">
                      दुकान पर ऑनलाइन फॉर्म भरने व प्रिंटिंग की पूरी व्यवस्था उपलब्ध है।
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Badge Bar */}
              <div className="about-badge-bar font-hi">
                <span className="badge-tag">📍 रतलाम रोड, शिवगढ़ बस स्टैंड</span>
                <span className="badge-status">🟢 सेवा के लिए खुला</span>
              </div>

            </div>
          </div>

          {/* Right Column: About Content */}
          <div className="about-content">
            
            <SectionHeading 
              badge="दुकान परिचय"
              titleHi="हमारे बारे में" 
              titleEn="About Shri Ji M.P. Online Point" 
              center={false}
            />

            {/* Concise Human-Written Text */}
            <div className="about-text-body font-hi">
              <p className="about-lead">
                <strong>श्री जी M.P. ऑनलाइन पॉइंट</strong> शिवगढ़ और आसपास के क्षेत्र में विभिन्न ऑनलाइन एवं डिजिटल सेवाएं उपलब्ध कराता है।
              </p>
              
              <p>
                सरकारी फॉर्म, प्रमाण पत्र, आधार/PAN सेवाएं, बिल भुगतान, टिकट बुकिंग और प्रिंटिंग जैसे काम एक ही जगह पर कराएं।
              </p>
            </div>

            {/* Core Values / Features */}
            <div className="about-values-grid font-hi">
              <div className="value-card">
                <div className="value-icon-wrap">
                  <Shield size={18} className="value-icon" />
                </div>
                <div>
                  <h4 className="value-title">सटीक फॉर्म फिलिंग</h4>
                  <p className="value-desc">सही जानकारी के साथ सुरक्षित ऑनलाइन आवेदन।</p>
                </div>
              </div>

              <div className="value-card">
                <div className="value-icon-wrap">
                  <Sparkles size={18} className="value-icon" />
                </div>
                <div>
                  <h4 className="value-title">उचित मार्गदर्शन</h4>
                  <p className="value-desc">आवश्यक दस्तावेज़ों की पूरी जानकारी।</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
