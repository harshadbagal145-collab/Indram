import React from 'react';

/**
 * Symmetrical fine-line peacock/lotus filigree crest matching INDRAM's brand avatar & labels.
 */
export const IndramCrest: React.FC<{ className?: string; strokeColor?: string }> = ({
  className = 'w-10 h-10',
  strokeColor = '#C89B3C',
}) => (
  <svg
    viewBox="0 0 120 84"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Outer lotus/peacock arch petals */}
    <path
      d="M60 8C48 24 44 42 48 58C52 50 56 46 60 46C64 46 68 50 72 58C76 42 72 24 60 8Z"
      stroke={strokeColor}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M60 18C53 30 51 42 54 52"
      stroke={strokeColor}
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M60 18C67 30 69 42 66 52"
      stroke={strokeColor}
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    {/* Left & right sweeping wings */}
    <path
      d="M48 58C38 54 28 46 22 34C28 38 35 42 42 49"
      stroke={strokeColor}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M72 58C82 54 92 46 98 34C92 38 85 42 78 49"
      stroke={strokeColor}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M44 60C32 60 20 55 12 46C20 49 30 52 40 55"
      stroke={strokeColor}
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M76 60C88 60 100 55 108 46C100 49 90 52 80 55"
      stroke={strokeColor}
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    {/* Central teardrop motif */}
    <path
      d="M60 28C57 34 57 40 60 44C63 40 63 34 60 28Z"
      fill={strokeColor}
      fillOpacity="0.22"
      stroke={strokeColor}
      strokeWidth="1.2"
    />
    {/* Base dots and horizontal rule */}
    <circle cx="53" cy="63" r="1.6" fill={strokeColor} />
    <circle cx="67" cy="63" r="1.6" fill={strokeColor} />
    <line x1="16" y1="70" x2="104" y2="70" stroke={strokeColor} strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const MughalArchOutline: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 400 520"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M20 500V210C20 140 72 98 135 72C165 60 185 36 200 18C215 36 235 60 265 72C328 98 380 140 380 210V500"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M34 500V214C34 150 82 110 142 85C169 74 187 52 200 35C213 52 231 74 258 85C318 110 366 150 366 214V500"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeDasharray="4 4"
    />
  </svg>
);

export const VegBadge: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <span
    className={`inline-flex items-center justify-center border border-[#1E7E34] rounded-[2px] bg-white ${className}`}
    title="100% Vegetarian"
  >
    <span className="w-2 h-2 rounded-full bg-[#1E7E34]" />
  </span>
);
