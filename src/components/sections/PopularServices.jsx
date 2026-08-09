import React from 'react';
import { popularServices } from '../../data/services';
import { SectionHeading } from '../ui/SectionHeading';
import { Flame } from 'lucide-react';
import './PopularServices.css';

export const PopularServices = () => {
  return (
    <section id="popular" className="popular-section section">
      <div className="container">
        
        {/* Section Heading */}
        <div className="popular-header-flex">
          <SectionHeading 
            badge="सबसे ज्यादा पूछे जाने वाले काम"
            titleHi="लोकप्रिय सेवाएं" 
            titleEn="Most Requested MP Online & Digital Services" 
            center={false}
          />
          <div className="popular-header-note font-hi">
            <Flame size={15} className="flame-icon" />
            <span>दुकान पर रोजाना होने वाले मुख्य काम</span>
          </div>
        </div>
        
        {/* Restored Directory Grid (Arrow Removed) */}
        <div className="popular-directory">
          {popularServices.map((service, index) => (
            <div key={service.id} className="popular-row">
              {/* Soft Number from Screenshot */}
              <div className="popular-number font-en">0{index + 1}</div>
              
              {/* Service Info */}
              <div className="popular-info">
                <div className="popular-category-tag font-hi">{service.category}</div>
                <h4 className="popular-title font-hi">{service.nameHi}</h4>
                <p className="popular-sub font-en">{service.nameEn}</p>
                <p className="popular-desc font-hi">{service.descHi}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
