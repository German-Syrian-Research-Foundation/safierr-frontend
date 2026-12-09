import React from 'react';

/**
 * Clean geometric SAFIERR emblem extracted from official brand identity
 * (transparent outer background, no embedded wordmark).
 */
export default function SafierrLogo({ size = 40, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="SAFIERR Emblem"
      role="img"
    >
      {/* Rounded Navy Emblem Container */}
      <rect x="4" y="4" width="112" height="112" rx="8" fill="#12154A" />
      {/* Primary White Chamfered Bar */}
      <path
        d="M18 42L42 14H56C58.2 14 60 15.8 60 18V102C60 104.2 58.2 106 56 106H42L18 78V42Z"
        fill="#FFFFFF"
      />
      {/* Cerulean Chamfered Bar */}
      <path
        d="M68 44L80 22H87C89.2 22 91 23.8 91 26V94C91 96.2 89.2 98 87 98H80L68 76V44Z"
        fill="#0099DC"
      />
      {/* Amber Chamfered Bar */}
      <path
        d="M97 48L105 32H108C109.7 32 111 33.3 111 35V85C111 86.7 109.7 88 108 88H105L97 72V48Z"
        fill="#F7941D"
      />
    </svg>
  );
}
