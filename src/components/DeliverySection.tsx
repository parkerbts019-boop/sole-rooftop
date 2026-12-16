import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildGeneralDeliveryMessage, buildWhatsAppUrl } from '../data/menuData';
import { VisitMode } from '../types/sole';
import { ScooterDeliveryIllustration } from './SoleVisuals';

interface DeliverySectionProps {
  mode: VisitMode;
}

export function DeliverySection({ mode }: DeliverySectionProps) {
  return (
    <section
      id="livraison"
      className="bg-[#FDFBF5] text-[#1A2E28] py-12 sm:py-16 border-t border-[#E9D48B]/45"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#FDFBF5] border border-[#E9D48B] p-6 sm:p-10 lg:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 order-1 lg:order-2">
              <ScooterDeliveryIllustration />
            </div>

            <div className="lg:col-span-7 order-2 lg:order-1 space-y-5 pr-4 sm:pr-0">
              <p className="text-sm font-bold text-[#0F3D2E]">
                Service Livraison Pointe-Noire
              </p>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0F3D2E] leading-tight">
                🛵 LIVRAISON DISPONIBLE — We move. You relax.
              </h2>

              <p className="text-xl sm:text-2xl font-bold text-[#0F3D2E]">
                Toi, tu restes sur ton canapé. Nous, on bouge.
              </p>

              <p className="text-base sm:text-lg text-[#1A2E28] leading-relaxed max-w-xl">
                {mode === 'famille'
                  ? 'Planches Gourmandes, Pizzas Familiales et Grillades livrées bien chaudes pour toute la maison à Pointe-Noire.'
                  : 'Double Burger Cheddar, Pizza Solo ou Cappuccino livrés vite fait chez toi ou au bureau.'}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(buildGeneralDeliveryMessage(mode))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#0F3D2E] hover:bg-[#14493A] text-[#E9D48B] font-bold text-[13px] leading-none text-center transition-all hover:-translate-y-0.5 active:scale-[0.98] shadow-md"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Livraison</span>
                </a>

                <a
                  href="https://wa.me/242055555355"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Livraison Solé"
                  className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0F3D2E] hover:text-[#14493A] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#0F3D2E] shrink-0" aria-hidden="true" />
                  <span>+242 05 555 53 55</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
