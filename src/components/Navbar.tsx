import React from 'react';
import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import {
  GOOGLE_MAPS_URL,
  INSTAGRAM_URL,
  WHATSAPP_DIRECT_URL,
} from '../data/menuData';
import { VisitMode } from '../types/sole';
import { MiniChristmasSun } from './ChristmasDecor';
import { SoleLogo } from './SoleVisuals';

interface NavbarProps {
  mode: VisitMode;
  onModeChange: (mode: VisitMode) => void;
}

export function Navbar({ mode, onModeChange }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 h-16 bg-[#0F3D2E]/95 backdrop-blur-md border-b border-[#E9D48B]/30">
      <div className="max-w-6xl mx-auto h-full px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Real Circular Logo + Mini Christmas Sun + 3 small 24px social icons */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <a
            href="#top"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D48B] rounded-full shrink-0"
            aria-label="Solé Rooftop Accueil"
          >
            <SoleLogo sizeClass="w-11 h-11 sm:w-12 sm:h-12" />
          </a>

          <MiniChristmasSun />

          <div
            className="flex items-center gap-1 shrink-0"
            aria-label="Réseaux et localisation Solé"
          >
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @solerooftop"
              title="Instagram @solerooftop"
              className="w-6 h-6 rounded-md flex items-center justify-center text-[#FDFBF5] hover:text-[#E9D48B] transition-colors"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={WHATSAPP_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Solé Rooftop"
              title="WhatsApp +242 05 555 53 55"
              className="w-6 h-6 rounded-md flex items-center justify-center text-[#FDFBF5] hover:text-[#E9D48B] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Nous trouver sur Google Maps"
              title="Nous trouver — Pointe-Noire"
              className="w-6 h-6 rounded-md flex items-center justify-center text-[#FDFBF5] hover:text-[#E9D48B] transition-colors"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Center: Clean single-line navigation links */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#FDFBF5]"
        >
          <a
            href="#santorini"
            className="hover:text-[#E9D48B] transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Santorini
          </a>
          <a
            href="#menu"
            className="hover:text-[#E9D48B] transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Menu
          </a>
          <a
            href="#livraison"
            className="hover:text-[#E9D48B] transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Livraison
          </a>
          <a
            href="#reserver"
            className="hover:text-[#E9D48B] transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Réserver
          </a>
        </nav>

        {/* Right: Famille | Solo switch (12px, guaranteed full fit on mobile) */}
        <div
          role="group"
          aria-label="Mode de visite"
          className="inline-flex items-center p-1 rounded-xl bg-[#14493A] border border-[#E9D48B]/40 shrink-0"
        >
          <button
            type="button"
            onClick={() => onModeChange('famille')}
            aria-pressed={mode === 'famille'}
            className={`px-2.5 py-1.5 min-h-[32px] text-[12px] leading-none font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D48B] ${
              mode === 'famille'
                ? 'bg-[#E9D48B] text-[#0F3D2E]'
                : 'text-[#FDFBF5] hover:text-[#E9D48B]'
            }`}
          >
            Famille
          </button>
          <button
            type="button"
            onClick={() => onModeChange('solo')}
            aria-pressed={mode === 'solo'}
            className={`px-2.5 py-1.5 min-h-[32px] text-[12px] leading-none font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D48B] ${
              mode === 'solo'
                ? 'bg-[#E9D48B] text-[#0F3D2E]'
                : 'text-[#FDFBF5] hover:text-[#E9D48B]'
            }`}
          >
            Solo
          </button>
        </div>
      </div>
    </header>
  );
}
