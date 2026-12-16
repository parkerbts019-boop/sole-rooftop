import React, { useEffect, useState } from 'react';
import { CalendarDays, MessageCircle } from 'lucide-react';
import {
  buildReservationWhatsAppMessage,
  buildWhatsAppUrl,
} from '../data/menuData';
import { ReservationFormState, VisitMode } from '../types/sole';

interface ReservationSectionProps {
  mode: VisitMode;
}

export function ReservationSection({ mode }: ReservationSectionProps) {
  const [form, setForm] = useState<ReservationFormState>({
    name: '',
    guests: mode === 'famille' ? 4 : 1,
    date: '',
    time: '20:00',
    mode,
    notes: '',
  });
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      mode,
      guests: mode === 'solo' ? 1 : prev.guests < 2 ? 4 : prev.guests,
    }));
  }, [mode]);

  const handleSubmitClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!form.name.trim()) {
      e.preventDefault();
      setErrorMsg('Merci d’indiquer votre nom pour préparer le message WhatsApp.');
      return;
    }
    setErrorMsg('');
  };

  const whatsappUrl = buildWhatsAppUrl(buildReservationWhatsAppMessage(form));

  return (
    <section
      id="reserver"
      className="bg-[#FDFBF5] text-[#1A2E28] py-12 sm:py-16 border-t border-[#E9D48B]/45"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 text-sm font-bold text-[#0F3D2E] mb-2">
            <CalendarDays className="w-4 h-4 text-[#0F3D2E]" aria-hidden="true" />
            <span>Table sur le Rooftop</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F3D2E]">
            Réserver une Table
          </h2>
          <p className="text-base text-[#1A2E28] mt-2">
            Remplissez ces quelques informations et envoyez votre réservation directement sur WhatsApp.
          </p>
        </div>

        <div className="rounded-3xl bg-[#FDFBF5] border border-[#E9D48B] p-6 sm:p-8 shadow-md space-y-5">
          {/* Mode Switch in Form */}
          <div>
            <span className="block text-sm font-bold text-[#0F3D2E] mb-2">
              Mode de venue
            </span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    mode: 'famille',
                    guests: prev.guests < 2 ? 4 : prev.guests,
                  }))
                }
                className={`min-h-[46px] px-4 py-2.5 rounded-xl font-bold text-[13px] border transition-colors cursor-pointer ${
                  form.mode === 'famille'
                    ? 'bg-[#0F3D2E] text-[#E9D48B] border-[#0F3D2E]'
                    : 'bg-[#FDFBF5] text-[#0F3D2E] border-[#E9D48B]'
                }`}
              >
                Famille / Groupe
              </button>
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    mode: 'solo',
                    guests: 1,
                  }))
                }
                className={`min-h-[46px] px-4 py-2.5 rounded-xl font-bold text-[13px] border transition-colors cursor-pointer ${
                  form.mode === 'solo'
                    ? 'bg-[#0F3D2E] text-[#E9D48B] border-[#0F3D2E]'
                    : 'bg-[#FDFBF5] text-[#0F3D2E] border-[#E9D48B]'
                }`}
              >
                Solo
              </button>
            </div>
          </div>

          {/* Name & Guests */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="res-name"
                className="block text-sm font-bold text-[#0F3D2E] mb-1.5"
              >
                Votre nom *
              </label>
              <input
                id="res-name"
                type="text"
                value={form.name}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, name: e.target.value }));
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Ex : Brice Mavoungou"
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-[#FDFBF5] border border-[#0F3D2E]/25 text-[#1A2E28] placeholder:text-[#1A2E28]/50 focus:outline-none focus:ring-2 focus:ring-[#0F3D2E]"
              />
            </div>

            <div>
              <label
                htmlFor="res-guests"
                className="block text-sm font-bold text-[#0F3D2E] mb-1.5"
              >
                Nombre de personnes
              </label>
              <select
                id="res-guests"
                value={form.guests}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, guests: Number(e.target.value) }))
                }
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-[#FDFBF5] border border-[#0F3D2E]/25 text-[#1A2E28] font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0F3D2E]"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'personne' : 'personnes'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="res-date"
                className="block text-sm font-bold text-[#0F3D2E] mb-1.5"
              >
                Date
              </label>
              <input
                id="res-date"
                type="date"
                value={form.date}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, date: e.target.value }))
                }
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-[#FDFBF5] border border-[#0F3D2E]/25 text-[#1A2E28] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0F3D2E]"
              />
            </div>

            <div>
              <label
                htmlFor="res-time"
                className="block text-sm font-bold text-[#0F3D2E] mb-1.5"
              >
                Heure
              </label>
              <input
                id="res-time"
                type="time"
                value={form.time}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, time: e.target.value }))
                }
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-[#FDFBF5] border border-[#0F3D2E]/25 text-[#1A2E28] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0F3D2E]"
              />
            </div>
          </div>

          {/* Optional Note */}
          <div>
            <label
              htmlFor="res-notes"
              className="block text-sm font-bold text-[#0F3D2E] mb-1.5"
            >
              Précisions (optionnel)
            </label>
            <input
              id="res-notes"
              type="text"
              value={form.notes}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, notes: e.target.value }))
              }
              placeholder="Ex : Table au bord du rooftop, réveillon, anniversaire..."
              className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-[#FDFBF5] border border-[#0F3D2E]/25 text-[#1A2E28] placeholder:text-[#1A2E28]/50 focus:outline-none focus:ring-2 focus:ring-[#0F3D2E]"
            />
          </div>

          {errorMsg && (
            <p role="alert" className="text-sm font-semibold text-[#C94A4A]">
              {errorMsg}
            </p>
          )}

          {/* Submit on WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleSubmitClick}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#0F3D2E] hover:bg-[#14493A] text-[#E9D48B] font-bold text-[13px] leading-none text-center transition-transform active:scale-[0.98] shadow-md"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Réserver</span>
          </a>
        </div>
      </div>
    </section>
  );
}
