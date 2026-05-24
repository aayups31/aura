import React from 'react';
// Custom, hand-crafted SVGs for the 6 creative disciplines
// Designed to feel artistic, layered, and premium, avoiding generic icon styles.
export const MotionIcon = ({ className = '' }: {className?: string;}) =>
<svg
  viewBox="0 0 32 32"
  fill="none"
  className={className}
  xmlns="http://www.w3.org/2000/svg">
  
    <path
    d="M6 8H26V24H6V8Z"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square" />
  
    <path
    d="M10 8V24"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    strokeDasharray="2 4" />
  
    <path
    d="M22 8V24"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    strokeDasharray="2 4" />
  
    <circle cx="16" cy="16" r="3" stroke="currentColor" strokeWidth="1.5" />
    <path
    d="M17 15L15 17"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round" />
  
  </svg>;

export const DesignIcon = ({ className = '' }: {className?: string;}) =>
<svg
  viewBox="0 0 32 32"
  fill="none"
  className={className}
  xmlns="http://www.w3.org/2000/svg">
  
    <rect
    x="6"
    y="6"
    width="20"
    height="20"
    stroke="currentColor"
    strokeWidth="1.5" />
  
    <path
    d="M6 16H26"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeDasharray="2 4" />
  
    <path
    d="M16 6V26"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeDasharray="2 4" />
  
    <path d="M12 12L20 20" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    <circle cx="20" cy="20" r="1.5" fill="currentColor" />
  </svg>;

export const PhotographyIcon = ({ className = '' }: {className?: string;}) =>
<svg
  viewBox="0 0 32 32"
  fill="none"
  className={className}
  xmlns="http://www.w3.org/2000/svg">
  
    <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="1.5" />
    <circle
    cx="16"
    cy="16"
    r="4"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeDasharray="1 2" />
  
    <path
    d="M16 6L21 11"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round" />
  
    <path
    d="M26 16L21 21"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round" />
  
    <path
    d="M16 26L11 21"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round" />
  
    <path
    d="M6 16L11 11"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round" />
  
  </svg>;

export const ArtIcon = ({ className = '' }: {className?: string;}) =>
<svg
  viewBox="0 0 32 32"
  fill="none"
  className={className}
  xmlns="http://www.w3.org/2000/svg">
  
    <path
    d="M22 10C22 10 18 8 14 12C10 16 8 22 8 22C8 22 14 20 18 16C22 12 22 10 22 10Z"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinejoin="round" />
  
    <path
    d="M12 18C13.5 19.5 15 22 15 22"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round" />
  
    <path
    d="M24 8C24 8 25 7 26 8C27 9 26 10 26 10"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round" />
  
    <circle cx="17" cy="13" r="1" fill="currentColor" />
  </svg>;

export const WebIcon = ({ className = '' }: {className?: string;}) =>
<svg
  viewBox="0 0 32 32"
  fill="none"
  className={className}
  xmlns="http://www.w3.org/2000/svg">
  
    <path
    d="M12 10L6 16L12 22"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round" />
  
    <path
    d="M20 10L26 16L20 22"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round" />
  
    <path
    d="M18 6L14 26"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round" />
  
    <circle cx="16" cy="16" r="2" fill="currentColor" className="opacity-50" />
  </svg>;

export const UIUXIcon = ({ className = '' }: {className?: string;}) =>
<svg
  viewBox="0 0 32 32"
  fill="none"
  className={className}
  xmlns="http://www.w3.org/2000/svg">
  
    <rect
    x="6"
    y="6"
    width="12"
    height="8"
    rx="1"
    stroke="currentColor"
    strokeWidth="1.5" />
  
    <rect
    x="14"
    y="18"
    width="12"
    height="8"
    rx="1"
    stroke="currentColor"
    strokeWidth="1.5" />
  
    <path
    d="M12 14V16C12 17.1046 12.8954 18 14 18H20"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round" />
  
    <circle cx="8" cy="8" r="0.5" fill="currentColor" />
    <circle cx="16" cy="20" r="0.5" fill="currentColor" />
  </svg>;