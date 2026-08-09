import React from 'react';
import { clientInfo } from '../../data/clientInfo';

export const Button = ({ children, variant = 'primary', icon, href, onClick, className = '', external = false }) => {
  const baseClass = 'btn';
  let variantClass = 'btn-primary';
  if (variant === 'outline') variantClass = 'btn-outline';
  if (variant === 'yellow') variantClass = 'btn-yellow';
  
  const content = (
    <>
      {icon && <span className="btn-icon">{icon}</span>}
      <span>{children}</span>
    </>
  );

  if (href) {
    return (
      <a 
        href={href} 
        className={`${baseClass} ${variantClass} ${className}`} 
        onClick={onClick}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button className={`${baseClass} ${variantClass} ${className}`} onClick={onClick}>
      {content}
    </button>
  );
};

export const CallButton = ({ variant = 'outline', className = '' }) => {
  if (!clientInfo.phonePrimary) return null;
  return (
    <Button 
      variant={variant} 
      href={`tel:+91${clientInfo.phonePrimary}`} 
      className={className}
    >
      📞 कॉल करें
    </Button>
  );
};

export const WhatsAppButton = ({ 
  variant = 'primary', 
  message = 'नमस्ते, मुझे ऑनलाइन सेवा के बारे में जानकारी चाहिए।', 
  className = '' 
}) => {
  if (!clientInfo.whatsappPrimary) return null;
  const encodedMessage = encodeURIComponent(message);
  return (
    <Button 
      variant={variant} 
      href={`https://wa.me/91${clientInfo.whatsappPrimary}?text=${encodedMessage}`} 
      className={className}
      external={true}
    >
      💬 WhatsApp करें
    </Button>
  );
};

export const DirectionsButton = ({ variant = 'primary', className = '' }) => {
  if (!clientInfo.mapsLink) return null;
  return (
    <Button 
      variant={variant} 
      href={clientInfo.mapsLink}
      className={className}
      external={true}
    >
      📍 रास्ता देखें / Directions
    </Button>
  );
};
