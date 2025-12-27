import React from 'react';

const VLogo = () => {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="vGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#00FFD1', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#6FD2C0', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <path 
        d="M8 6 L20 34 L32 6" 
        stroke="url(#vGradient)" 
        strokeWidth="3" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        fill="none"
      />
      <circle cx="20" cy="20" r="18" stroke="url(#vGradient)" strokeWidth="1.5" fill="none" opacity="0.3" />
    </svg>
  );
};

export default VLogo;