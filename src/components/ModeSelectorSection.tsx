import React, { useState } from 'react';
import { MessageCircle, Users, User } from 'lucide-react';
import {
  PHOTO_BURGER_CHEDDAR,
  PHOTO_CAPPUCCINO,
  PHOTO_PIZZA_LEGUMES,
  PHOTO_PIZZA_PEPPERONI,
  PHOTO_PLANCHE_GOURMANDE,
  PHOTO_ROOFTOP_TABLE,
  buildFamilyReserveMessage,
  buildSoloDeliveryMessage,
  buildWhatsAppUrl,
} from '../data/menuData';
import { VisitMode } from '../types/sole';

interface ModeSelectorSectionProps {
  mode: VisitMode;
  onModeChange: (mode: VisitMode) => void;
}

const FAMILY_GUEST_OPTIONS = [4, 6, 8, 10];

export function ModeSelectorSection({ mode, onModeChange }: ModeSelectorSectionProps) {
  const [familyGuests, setFamilyGuests] = useState<number>(6);

  return (
    <section
      id="mode-choice"
      className="bg-[#FDFBF5] text-[#1A2E28] py-10 sm:py-14 border-b border-[#E9D48B]/50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Central Fun Question */}
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-9">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#0F3D2E] mb-2">
            Choisis ton ambiance ☀️
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight text-[#0F3D2E]">
            Tu viens comment aujourd&apos;hui ?
          </h2>
        </div>

        {/* 2 Big Clickable Cards with Real Photos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto mb-8">
          <button
            type="button"
            onClick={() => onModeChange('famille')}
            aria-pressed={mode === 'famille'}
            className={`group rounded-2xl border-2 overflow-hidden text-left flex flex-col sm:flex-row items-stretch transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#E9D48B] ${
              mode === 'famille'
                ? 'bg-[#0F3D2E] text-[#FDFBF5] border-[#0F3D2E] shadow-xl'
                : 'bg-[#FDFBF5] text-[#1A2E28] border-[#E9D48B] hover:border-[#0F3D2E]'
            }`}
          >
            <div className="sm:w-40 h-36 sm:h-auto shrink-0 overflow-hidden bg-[#14493A]">
              <img
                src={PHOTO_PLANCHE_GOURMANDE}
                alt="Planche Gourmande Solé Rooftop à partager"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-5 flex flex-col justify-center flex-1">
              <span className="text-lg sm:text-xl font-bold tracking-tight">
                👨‍👩‍👧‍👦 EN FAMILLE / EN GROUPE
              </span>
              <span
                className={`text-base font-semibold mt-1 ${
                  mode === 'famille' ? 'text-[#E9D48B]' : 'text-[#0F3D2E]'
                }`}
              >
                &laquo; On partage tout ! &raquo;
              </span>
              <span
                className={`text-sm mt-1.5 ${
                  mode === 'famille' ? 'text-[#FDFBF5]/85' : 'text-[#1A2E28]/80'
                }`}
              >
                Planches XXL, pizzas familiales &amp; grandes tables
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onModeChange('solo')}
            aria-pressed={mode === 'solo'}
            className={`group rounded-2xl border-2 overflow-hidden text-left flex flex-col sm:flex-row items-stretch transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#E9D48B] ${
              mode === 'solo'
                ? 'bg-[#0F3D2E] text-[#FDFBF5] border-[#0F3D2E] shadow-xl'
                : 'bg-[#FDFBF5] text-[#1A2E28] border-[#E9D48B] hover:border-[#0F3D2E]'
            }`}
          >
            <div className="sm:w-40 h-36 sm:h-auto shrink-0 overflow-hidden bg-[#14493A]">
              <img
                src={PHOTO_BURGER_CHEDDAR}
                alt="Double Burger Cheddar Solé Rooftop"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[50%_62%] transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-5 flex flex-col justify-center flex-1">
              <span className="text-lg sm:text-xl font-bold tracking-tight">
                🧍 EN SOLO
              </span>
              <span
                className={`text-base font-semibold mt-1 ${
                  mode === 'solo' ? 'text-[#E9D48B]' : 'text-[#0F3D2E]'
                }`}
              >
                &laquo; Mon moment à moi &raquo;
              </span>
              <span
                className={`text-sm mt-1.5 ${
                  mode === 'solo' ? 'text-[#FDFBF5]/85' : 'text-[#1A2E28]/80'
                }`}
              >
                Burger, pizza solo, café ou cocktail au bar sans attendre
              </span>
            </div>
          </button>
        </div>

        {/* Adaptive Banner + Real Photos */}
        {mode === 'famille' ? (
          <div className="rounded-3xl bg-[#14493A] text-[#FDFBF5] border border-[#E9D48B]/30 p-6 sm:p-8 lg:p-10 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-2 text-[#E9D48B] text-sm font-bold">
                  <Users className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Mode Famille &amp; Groupe activé</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#FDFBF5] leading-snug">
                  Parfait pour la famille — Grandes portions à partager — Tables de 4 à 10
                </h3>

                <p className="text-[#FDFBF5]/90 text-base leading-relaxed">
                  On commence fort avec nos Planches à Partager (18.000 &amp; 13.000 FCFA), les Pizzas Familiales et les Grillades pour toute la tablée.
                </p>

                <div className="pt-2 space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-sm font-semibold text-[#FDFBF5] mr-1">
                      Combien de personnes ?
                    </span>
                    {FAMILY_GUEST_OPTIONS.map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setFamilyGuests(count)}
                        className={`min-h-[42px] min-w-[48px] px-3.5 py-2 rounded-xl font-bold text-[13px] tabular-nums transition-all cursor-pointer active:scale-95 ${
                          familyGuests === count
                            ? 'bg-[#E9D48B] text-[#0F3D2E]'
                            : 'bg-[#0F3D2E] text-[#FDFBF5] border border-[#E9D48B]/35 hover:border-[#E9D48B]'
                        }`}
                      >
                        {count} pers.
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl(buildFamilyReserveMessage(familyGuests))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#E9D48B] hover:bg-[#f0df9e] text-[#0F3D2E] font-bold text-[13px] leading-none text-center transition-all hover:-translate-y-0.5 active:scale-[0.98]"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Réserver</span>
                    </a>
                    <a
                      href="#menu"
                      className="inline-flex items-center justify-center py-3 px-4 rounded-xl border border-[#E9D48B]/50 hover:border-[#E9D48B] text-[#FDFBF5] font-bold text-[13px] leading-none text-center transition-colors"
                    >
                      Voir le Menu
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                <div className="col-span-2 aspect-[16/9] rounded-2xl overflow-hidden bg-[#0F3D2E]">
                  <img
                    src={PHOTO_PLANCHE_GOURMANDE}
                    alt="Planche Gourmande Solé Rooftop à partager"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#0F3D2E]">
                  <img
                    src={PHOTO_PIZZA_LEGUMES}
                    alt="Pizza aux légumes servie sur la table Solé"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[50%_70%]"
                  />
                </div>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#0F3D2E]">
                  <img
                    src={PHOTO_ROOFTOP_TABLE}
                    alt="Table conviviale sur la terrasse rooftop"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl bg-[#14493A] text-[#FDFBF5] border border-[#E9D48B]/30 p-6 sm:p-8 lg:p-10 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-2 text-[#E9D48B] text-sm font-bold">
                  <User className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Mode Solo activé</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#FDFBF5] leading-snug">
                  Parfait en solo — Rapide, simple, sans attendre — Au bar ou en livraison
                </h3>

                <p className="text-[#FDFBF5]/90 text-base leading-relaxed">
                  Burger Solo fondant, Pizza Solo qui tire, Poulet Grillé Solo, Cappuccino onctueux ou Cocktail Solo : tout est préparé vite et bien pour ton moment à toi.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={buildWhatsAppUrl(buildSoloDeliveryMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#E9D48B] hover:bg-[#f0df9e] text-[#0F3D2E] font-bold text-[13px] leading-none text-center transition-all hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Livraison</span>
                  </a>
                  <a
                    href="#menu"
                    className="inline-flex items-center justify-center py-3 px-4 rounded-xl border border-[#E9D48B]/50 hover:border-[#E9D48B] text-[#FDFBF5] font-bold text-[13px] leading-none text-center transition-colors"
                  >
                    Voir le Menu
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                <div className="col-span-2 aspect-[16/9] rounded-2xl overflow-hidden bg-[#0F3D2E]">
                  <img
                    src={PHOTO_BURGER_CHEDDAR}
                    alt="Double Burger Cheddar Solo Solé Rooftop"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[50%_62%]"
                  />
                </div>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#0F3D2E]">
                  <img
                    src={PHOTO_PIZZA_PEPPERONI}
                    alt="Part de Pizza Pepperoni avec fromage fondant"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#0F3D2E]">
                  <img
                    src={PHOTO_CAPPUCCINO}
                    alt="Cappuccino mousseux Solé Rooftop"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
