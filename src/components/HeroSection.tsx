import React, { useState } from 'react';
import { Clock, MapPin } from 'lucide-react';
import { HERO_SAUCE_POSTER, HERO_SAUCE_VIDEO } from '../data/menuData';
import { FairyLightsGarland } from './ChristmasDecor';

export function HeroSection() {
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#14493A] text-[#FDFBF5] min-h-[390px] sm:min-h-[450px] flex flex-col justify-between"
    >
      {/* Background Video Loop + Fallback Photo + 50% Dark Transparent Veil */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={HERO_SAUCE_POSTER}
          alt="Plat gourmand Solé Rooftop nappé de sauce"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />

        {!videoFailed && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={HERO_SAUCE_POSTER}
            onError={() => setVideoFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-center"
            aria-hidden="true"
          >
            <source src={HERO_SAUCE_VIDEO} type="video/mp4" />
          </video>
        )}

        {/* 50% Dark Transparent Veil */}
        <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
        <div
          className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(15,61,46,0.65) 100%)',
          }}
          aria-hidden="true"
        />
      </div>

      {/* Delicate Golden Fairy Lights along Top of Hero */}
      <FairyLightsGarland />

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pr-20 sm:pr-8 pt-4 pb-9 sm:pt-6 sm:pb-12">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 sm:gap-4 mb-3">
            <h1 className="font-display text-[clamp(2.2rem,5.5vw,4.25rem)] font-bold leading-[1.03] tracking-tight text-[#FDFBF5] drop-shadow">
              SOLÉ ROOFTOP
            </h1>
            <svg
              viewBox="0 0 40 40"
              className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 animate-gentle-bounce"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="20" cy="20" r="8.5" fill="#E9D48B" />
              <path
                d="M20 4V8.5M20 31.5V36M4 20H8.5M31.5 20H36M8.7 8.7L11.8 11.8M28.2 28.2L31.3 31.3M31.3 8.7L28.2 11.8M11.8 28.2L8.7 31.3"
                stroke="#E9D48B"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="text-lg sm:text-2xl text-[#E9D48B] font-bold mb-2.5 drop-shadow">
            On bouge. Tu te relaxes. ☀️
          </p>

          <p className="text-sm sm:text-lg text-[#FDFBF5] font-medium leading-relaxed max-w-2xl mb-6 drop-shadow">
            Le rooftop où Pointe-Noire se retrouve. Bonne bouffe, bons cocktails, bonne ambiance.
          </p>

          {/* 2 Compact Centered Action Buttons */}
          <div className="flex flex-wrap gap-3 mb-7">
            <a
              href="#menu"
              className="inline-flex items-center justify-center py-3 px-4 rounded-xl bg-[#E9D48B] hover:bg-[#f0df9e] text-[#0F3D2E] font-bold text-[13px] leading-none text-center transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.97] shadow-lg"
            >
              Voir le Menu
            </a>

            <a
              href="#livraison"
              className="inline-flex items-center justify-center py-3 px-4 rounded-xl bg-[#0F3D2E] hover:bg-[#14493A] border border-[#E9D48B]/60 text-[#E9D48B] font-bold text-[13px] leading-none text-center transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.97] shadow-lg"
            >
              Livraison
            </a>
          </div>

          {/* Clear Opening Hours & 2-Line Complete Address */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-5 border-t border-[#FDFBF5]/25 text-xs sm:text-sm">
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#E9D48B] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-0.5">
                <p className="font-bold text-[#FDFBF5]">Horaires · Livraison Disponible</p>
                <p className="text-[#FDFBF5]/90 tabular-nums">
                  Dim – Jeu : 9h00 – 00h00
                </p>
                <p className="text-[#FDFBF5]/90 tabular-nums">
                  Ven – Sam : 9h00 – 04h00
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#E9D48B] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-0.5">
                <p className="font-bold text-[#FDFBF5]">Pointe-Noire</p>
                <p className="text-[#FDFBF5]/90 leading-snug">
                  Après la Clinique des Oliviers,
                  <br />
                  au-dessus de Trafic, Pointe-Noire
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Champagne Gold Horizon Strip */}
      <div
        className="relative z-10 h-1.5 w-full bg-[#E9D48B]/80"
        aria-hidden="true"
      />
    </section>
  );
}
