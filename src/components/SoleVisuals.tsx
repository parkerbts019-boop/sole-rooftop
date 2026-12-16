import React from 'react';
import { SOLE_LOGO_IMAGE } from '../data/menuData';

export function SoleLogo({
  sizeClass = 'w-11 h-11 sm:w-12 sm:h-12',
  className = '',
}: {
  sizeClass?: string;
  className?: string;
}) {
  return (
    <img
      src={SOLE_LOGO_IMAGE}
      alt="Solé Rooftop"
      referrerPolicy="no-referrer"
      className={`${sizeClass} rounded-full object-contain shrink-0 select-none ${className}`}
    />
  );
}

export function CocktailParadiseArtwork() {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#0F3D2E] via-[#14493A] to-[#E9D48B]/35 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_22%,rgba(233,212,139,0.28)_0%,transparent_52%)]" />
      <svg
        viewBox="0 0 240 180"
        className="w-4/5 h-4/5 drop-shadow-md"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Cocktails Paradise Solé Rooftop"
      >
        <defs>
          <linearGradient id="sunsetDrink" x1="120" y1="42" x2="120" y2="128" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E9D48B" />
            <stop offset="100%" stopColor="#FDFBF5" />
          </linearGradient>
        </defs>
        <circle cx="120" cy="90" r="56" fill="#E9D48B" fillOpacity="0.14" />
        <path d="M135 20L123 64" stroke="#FDFBF5" strokeWidth="4" strokeLinecap="round" />
        <circle cx="144" cy="48" r="15" fill="#E9D48B" stroke="#FDFBF5" strokeWidth="2.5" />
        <circle cx="144" cy="48" r="9" fill="#0F3D2E" fillOpacity="0.2" />
        <path d="M100 34C92 26 84 32 90 42C96 44 102 40 100 34Z" fill="#5D9B7E" />
        <path d="M110 30C106 20 96 24 100 34C104 38 112 36 110 30Z" fill="#77B596" />
        <path
          d="M84 44H156L144 106C141 120 132 128 120 128C108 128 99 120 96 106L84 44Z"
          fill="url(#sunsetDrink)"
          stroke="#FDFBF5"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <rect x="102" y="54" width="14" height="14" rx="3" transform="rotate(12 102 54)" fill="#FDFBF5" fillOpacity="0.55" />
        <rect x="122" y="64" width="13" height="13" rx="3" transform="rotate(-10 122 64)" fill="#FDFBF5" fillOpacity="0.55" />
        <line x1="120" y1="128" x2="120" y2="156" stroke="#FDFBF5" strokeWidth="3.5" />
        <ellipse cx="120" cy="158" rx="24" ry="6" fill="#FDFBF5" fillOpacity="0.9" />
      </svg>
    </div>
  );
}

export function ScooterDeliveryIllustration() {
  return (
    <svg
      viewBox="0 0 420 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-[400px] h-auto mx-auto"
      role="img"
      aria-label="Livreur Solé Rooftop sur scooter doré"
    >
      <circle cx="245" cy="118" r="88" fill="#E9D48B" fillOpacity="0.28" />
      <circle cx="245" cy="118" r="64" fill="#E9D48B" fillOpacity="0.45" />

      <line x1="28" y1="120" x2="88" y2="120" stroke="#0F3D2E" strokeWidth="4" strokeLinecap="round" />
      <line x1="18" y1="142" x2="72" y2="142" stroke="#E9D48B" strokeWidth="4" strokeLinecap="round" />
      <line x1="42" y1="164" x2="94" y2="164" stroke="#0F3D2E" strokeWidth="3" strokeLinecap="round" />

      <ellipse cx="220" cy="222" rx="145" ry="12" fill="#0F3D2E" fillOpacity="0.12" />

      <circle cx="145" cy="196" r="28" fill="#0F3D2E" />
      <circle cx="145" cy="196" r="13" fill="#FDFBF5" />
      <circle cx="305" cy="196" r="28" fill="#0F3D2E" />
      <circle cx="305" cy="196" r="13" fill="#FDFBF5" />

      <rect x="86" y="102" width="66" height="50" rx="8" fill="#0F3D2E" />
      <circle cx="119" cy="127" r="12" fill="#E9D48B" />
      <path
        d="M119 110V114M119 140V144M102 127H106M132 127H136"
        stroke="#E9D48B"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      <path
        d="M118 164C128 148 158 148 182 152H248L272 108H298L280 154C302 156 322 170 326 192H276C270 174 252 168 232 174H180C170 162 154 158 140 164H118Z"
        fill="#E9D48B"
        stroke="#0F3D2E"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M158 142C168 134 206 134 214 146H158V142Z" fill="#0F3D2E" />

      <path
        d="M188 94C188 80 206 74 218 84L236 118L206 138L182 134L188 94Z"
        fill="#14493A"
        stroke="#0F3D2E"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M214 96L266 108" stroke="#0F3D2E" strokeWidth="9" strokeLinecap="round" />
      <path d="M214 96L266 108" stroke="#E9D48B" strokeWidth="4" strokeLinecap="round" />
      <path
        d="M196 136L222 158L216 184"
        stroke="#0F3D2E"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="212" cy="60" r="19" fill="#FDFBF5" stroke="#0F3D2E" strokeWidth="3.5" />
      <path d="M214 54H230C231 62 225 68 214 66V54Z" fill="#0F3D2E" />
      <path d="M266 98L286 104" stroke="#0F3D2E" strokeWidth="5" strokeLinecap="round" />
      <circle cx="298" cy="126" r="8" fill="#FDFBF5" stroke="#0F3D2E" strokeWidth="3" />
      <path d="M312 122L364 110V142L312 130Z" fill="#E9D48B" fillOpacity="0.45" />
    </svg>
  );
}
