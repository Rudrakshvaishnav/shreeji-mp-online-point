import React from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import './HowItWorks.css';

export const HowItWorks = () => {
  const steps = [
    { num: '01', titleHi: 'अपना काम बताएं', titleEn: 'Tell us what you need' },
    { num: '02', titleHi: 'जरूरी दस्तावेज़ लाएं', titleEn: 'Bring required documents' },
    { num: '03', titleHi: 'हम प्रक्रिया में मदद करेंगे', titleEn: 'We help with the process' },
    { num: '04', titleHi: 'आवेदन पूरा करें', titleEn: 'Complete the application' }
  ];

  return (
    <section className="how-it-works section">
      <div className="container">
        <SectionHeading 
          titleHi="कैसे काम होता है?" 
          titleEn="How It Works" 
        />
        
        <div className="steps-grid">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-number font-en">{step.num}</div>
              <h3 className="step-title-hi font-hi">{step.titleHi}</h3>
              <p className="step-title-en font-en text-muted">{step.titleEn}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
