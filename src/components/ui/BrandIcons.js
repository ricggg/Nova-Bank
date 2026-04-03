import React from 'react';

export function WesternUnionIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" rx="16" fill="#FFD700"/>
      <text x="50" y="58" textAnchor="middle" fontSize="28" fontWeight="900" fill="#000" fontFamily="Arial">WU</text>
    </svg>
  );
}

export function MoneyGramIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" rx="16" fill="#E31837"/>
      <text x="50" y="56" textAnchor="middle" fontSize="22" fontWeight="900" fill="#fff" fontFamily="Arial">MG</text>
    </svg>
  );
}

export function ZelleIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" rx="16" fill="#6B1FA2"/>
      <text x="50" y="62" textAnchor="middle" fontSize="40" fontWeight="900" fill="#fff" fontFamily="Arial">Z</text>
    </svg>
  );
}

export function PayPalIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" rx="16" fill="#003087"/>
      <text x="50" y="58" textAnchor="middle" fontSize="26" fontWeight="900" fill="#009cde" fontFamily="Arial">Pay</text>
    </svg>
  );
}

export function VenmoIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" rx="16" fill="#3D95CE"/>
      <path d="M30 28 L50 72 L70 28" stroke="white" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  );
}

export function CashAppIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" rx="16" fill="#00D632"/>
      <text x="50" y="62" textAnchor="middle" fontSize="40" fontWeight="900" fill="#fff" fontFamily="Arial">$</text>
    </svg>
  );
}

export function WiseIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" rx="16" fill="#9FE870"/>
      <path d="M20 55 L40 35 L60 55 L80 25" stroke="#163300" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  );
}

export function SwiftIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" rx="16" fill="#003087"/>
      <text x="50" y="52" textAnchor="middle" fontSize="16" fontWeight="900" fill="#fff" fontFamily="Arial">SWIFT</text>
      <text x="50" y="70" textAnchor="middle" fontSize="13" fontWeight="600" fill="#60a5fa" fontFamily="Arial">WIRE</text>
    </svg>
  );
}

export function RemitlyIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" rx="16" fill="#00ADEF"/>
      <path d="M25 50 L55 50 M45 35 L65 50 L45 65" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  );
}

export function RiaIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" rx="16" fill="#E07B00"/>
      <text x="50" y="60" textAnchor="middle" fontSize="32" fontWeight="900" fill="#fff" fontFamily="Arial">RIA</text>
    </svg>
  );
}

export function GooglePayIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" rx="16" fill="#ffffff"/>
      <rect width="100" height="100" rx="16" fill="#f8f9fa"/>
      {/* G letter - Google colors */}
      <text x="22" y="62" fontSize="42" fontWeight="700" fill="#4285F4" fontFamily="Arial">G</text>
      {/* Pay text */}
      <text x="54" y="62" fontSize="26" fontWeight="700" fill="#5f6368" fontFamily="Arial">Pay</text>
    </svg>
  );
}

export function ApplePayIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" rx="16" fill="#000000"/>
      {/* Apple logo SVG path */}
      <path
        d="M50 18 C46 18 43 21 43 21 C43 21 39 18 35 20 C29 23 28 33 32 41 C35 47 38 52 42 52 C44 52 46 50 50 50 C54 50 56 52 58 52 C62 52 65 47 68 41 C72 33 71 23 65 20 C61 18 57 21 57 21 C57 21 54 18 50 18Z"
        fill="white"
      />
      <ellipse cx="50" cy="14" rx="5" ry="6" fill="white"/>
      <text x="50" y="75" textAnchor="middle" fontSize="18" fontWeight="600" fill="white" fontFamily="-apple-system, Arial">Pay</text>
    </svg>
  );
}