import React from 'react';
import './SectionHeading.css';

export const SectionHeading = ({ badge, titleHi, titleEn, center = false, light = false }) => {
  return (
    <div className={`section-heading ${center ? 'is-center' : ''} ${light ? 'is-light' : ''}`}>
      {badge && <span className="section-badge font-hi">{badge}</span>}
      <h2 className="heading-title-hi font-hi">{titleHi}</h2>
      {titleEn && <p className="heading-title-en font-en">{titleEn}</p>}
    </div>
  );
};
