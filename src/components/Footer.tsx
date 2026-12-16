import React from 'react';
import { Clock, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  GOOGLE_MAPS_URL,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  TIKTOK_URL,
  WHATSAPP_DIRECT_URL,
} from '../data/menuData';
import { SoleLogo } from './SoleVisuals';

export function Footer() {
  return (
    <footer className="bg-[#0F3D2E] text-[#FDFBF5] pt-12 pb-24 sm:pb-20 border-t border-[#E9D48B]/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-[#FDFBF5]/15">
          {/* Brand with small real circular logo */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <SoleLogo sizeClass="w-14 h-14" />
              <span className="font-display text-lg font-bold text-[#E9D48B]">
                Solé Rooftop
              </span>
            </div>
            <p className="text-sm text-[#FDFBF5]/85 leading-relaxed max-w-xs">
              Cuisine, cocktails &amp; ambiance unique à Pointe-Noire. We move. You relax.
            </p>
          </div>

          {/* Address (2 complete lines) & Hours */}
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#E9D48B] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-2">
                <p className="leading-relaxed text-[#FDFBF5]">
                  Après la Clinique des Oliviers,
                  <br />
                  au-dessus de Trafic, Pointe-Noire
                </p>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-2 px-3 rounded-lg bg-[#14493A] hover:bg-[#14493A]/80 border border-[#E9D48B]/45 text-[#E9D48B] text-[12px] font-semibold transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Nous trouver</span>
                </a>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#E9D48B] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="tabular-nums space-y-0.5 text-[#FDFBF5]/90">
                <p>Dimanche – Jeudi : 9h00 – 00h00</p>
                <p>Vendredi – Samedi : 9h00 – 04h00</p>
              </div>
            </div>
          </div>

          {/* Contact & Suivez-nous */}
          <div className="space-y-4 pr-12 sm:pr-0">
            <a
              href={PHONE_TEL}
              className="inline-flex items-center gap-2.5 text-base font-bold text-[#FDFBF5] hover:text-[#E9D48B] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#E9D48B] shrink-0" aria-hidden="true" />
              <span>{PHONE_DISPLAY}</span>
            </a>

            <div className="space-y-2">
              <p className="text-[12px] font-bold uppercase tracking-wider text-[#E9D48B]">
                Suivez-nous · @solerooftop
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram @solerooftop"
                  className="inline-flex items-center gap-1.5 py-2 px-3 rounded-lg bg-[#14493A] border border-[#E9D48B]/25 text-[#FDFBF5] hover:text-[#E9D48B] text-[12px] font-medium transition-colors"
                >
                  <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Instagram</span>
                </a>

                <a
                  href={TIKTOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok @solerooftop"
                  className="inline-flex items-center gap-1.5 py-2 px-3 rounded-lg bg-[#14493A] border border-[#E9D48B]/25 text-[#FDFBF5] hover:text-[#E9D48B] text-[12px] font-medium transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 shrink-0"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.87a8.16 8.16 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.3z" />
                  </svg>
                  <span>TikTok</span>
                </a>

                <a
                  href={WHATSAPP_DIRECT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Solé Rooftop"
                  className="inline-flex items-center gap-1.5 py-2 px-3 rounded-lg bg-[#E9D48B] hover:bg-[#f0df9f] text-[#0F3D2E] text-[12px] font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#FDFBF5]/75">
          <p>© {new Date().getFullYear()} Solé Rooftop · Pointe-Noire</p>
          <p>Joyeuses fêtes · We move. You relax.</p>
        </div>
      </div>
    </footer>
  );
}
