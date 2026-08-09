import React, { useState } from 'react';
import { serviceCategories } from '../../data/services';
import { SectionHeading } from '../ui/SectionHeading';
import { Plus, Minus } from 'lucide-react';
import './Services.css';

export const Services = () => {
  // Mobile accordion state: initially all categories are collapsed (null)
  const [expandedCategoryId, setExpandedCategoryId] = useState(null);

  const handleToggle = (id) => {
    setExpandedCategoryId((prevId) => (prevId === id ? null : id));
  };

  return (
    <section id="services" className="services-section section section-cream">
      <div className="container">
        
        {/* Section Heading */}
        <SectionHeading 
          badge="संपूर्ण सेवा पटल"
          titleHi="हमारे यहां कौन-कौन से काम होते हैं?" 
          titleEn="Digital & Online Services Available at Our Shop" 
          center={true}
        />
        
        {/* Service Directory - Accordion on Mobile, Full Board on Desktop */}
        <div className="service-directory">
          {serviceCategories.map((category) => {
            const isExpanded = expandedCategoryId === category.id;

            return (
              <div 
                key={category.id} 
                className={`service-group group-${category.colorTheme} ${isExpanded ? 'is-expanded' : ''}`}
              >
                
                {/* Category Header (Tappable Accordion Trigger) */}
                <button 
                  type="button"
                  className="group-header" 
                  onClick={() => handleToggle(category.id)}
                  aria-expanded={isExpanded}
                  aria-controls={`service-group-content-${category.id}`}
                >
                  <div className="group-title-wrap">
                    <span className="group-badge font-hi">{category.badge}</span>
                    <h3 className="group-title-hi font-hi">{category.titleHi}</h3>
                    <span className="group-title-en font-en">{category.titleEn}</span>
                  </div>

                  {/* Accordion Toggle Icon (+ / -) */}
                  <div className="group-toggle-icon" aria-hidden="true">
                    {isExpanded ? (
                      <Minus size={20} className="icon-minus" />
                    ) : (
                      <Plus size={20} className="icon-plus" />
                    )}
                  </div>
                </button>

                {/* Collapsible Content Wrapper */}
                <div 
                  id={`service-group-content-${category.id}`}
                  className="group-body"
                >
                  <div className="group-grid">
                    {category.items.map((item, idx) => (
                      <div key={idx} className="service-block">
                        <div className="block-accent-bar"></div>
                        <div className="block-body">
                          <div className="block-tag font-hi">{item.tag}</div>
                          <h4 className="block-name-hi font-hi">{item.nameHi}</h4>
                          <p className="block-name-en font-en">{item.nameEn}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Footnote Note */}
        <div className="services-note font-hi">
          <span>💡 <strong>सलाह:</strong> किसी भी ऑनलाइन फॉर्म या सेवा के लिए आवश्यक दस्तावेज़ लेकर सीधे दुकान पर पधारें।</span>
        </div>

      </div>
    </section>
  );
};
