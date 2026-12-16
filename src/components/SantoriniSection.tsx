import React, { useEffect, useState } from 'react';
import { Calendar, Disc3, MessageCircle, Send, Shirt } from 'lucide-react';
import {
  PHOTO_SANTORINI_AFFICHE,
  buildSantoriniReserveMessage,
  buildWhatsAppUrl,
  getDaysUntilSantorini,
} from '../data/menuData';

interface WallNote {
  id: string;
  text: string;
}

const DEFAULT_NOTES: WallNote[] = [
  { id: 'n1', text: 'Le stress et les embouteillages du matin' },
  { id: 'n2', text: 'Les gens qui disent "j’arrive dans 5 minutes"' },
  { id: 'n3', text: 'Les mauvaises ondes et la fatigue' },
  { id: 'n4', text: 'Toutes les hésitations — place à la nouvelle année en blanc !' },
];

const STORAGE_KEY = 'sole_santorini_wall_v1';

export function SantoriniSection() {
  const daysLeft = getDaysUntilSantorini();
  const [notes, setNotes] = useState<WallNote[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_NOTES;
  });
  const [draft, setDraft] = useState('');
  const [justPosted, setJustPosted] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage write errors
    }
  }, [notes]);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    const newEntry: WallNote = {
      id: `note-${Date.now()}`,
      text: cleaned,
    };
    setNotes((prev) => [newEntry, ...prev].slice(0, 12));
    setDraft('');
    setJustPosted(true);
    window.setTimeout(() => setJustPosted(false), 3000);
  };

  return (
    <section
      id="santorini"
      className="relative overflow-hidden py-8 sm:py-12 bg-[#14493A] text-[#FDFBF5]"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Star Event Card */}
        <div className="rounded-3xl bg-[#0F3D2E] border border-[#E9D48B]/40 p-5 sm:p-8 lg:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-5 lg:order-1 flex justify-center">
              <div className="w-full max-w-[270px] sm:max-w-[330px] aspect-[4/4.3] rounded-2xl overflow-hidden border-2 border-[#E9D48B]/70 shadow-2xl bg-[#0F3D2E]">
                <img
                  src={PHOTO_SANTORINI_AFFICHE}
                  alt="Affiche officielle Santorini au Solé Rooftop avec DJ Bobo Star et DJ Duc"
                  referrerPolicy="no-referrer"
                  className="w-full h-[115%] object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7 lg:order-2 space-y-4">
              <p className="text-xs sm:text-sm font-bold tracking-wide text-[#E9D48B] tabular-nums">
                {daysLeft === 0
                  ? '🔥 C’est ce soir au Rooftop !'
                  : `⏳ Plus que ${daysLeft} jour${daysLeft > 1 ? 's' : ''} avant Santorini`}
              </p>

              <h2 className="font-display text-2xl sm:text-4xl lg:text-[40px] font-bold text-[#FDFBF5] leading-tight">
                🎉 SANTORINI AU SOLÉ — 18 Décembre dès 21h
              </h2>

              <p className="text-base sm:text-lg text-[#FDFBF5]/90 font-medium leading-relaxed">
                Tout en blanc. On danse. On casse les assiettes pour laisser derrière tout ce qui nous a dérangé. On recommence à zéro.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="p-3.5 rounded-2xl bg-[#14493A] border border-[#E9D48B]/25">
                  <Calendar className="w-4 h-4 text-[#E9D48B] mb-1" aria-hidden="true" />
                  <p className="text-xs text-[#E9D48B] font-semibold">Rendez-vous</p>
                  <p className="text-sm font-bold text-[#FDFBF5]">18 Décembre · 21h</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#14493A] border border-[#E9D48B]/25">
                  <Shirt className="w-4 h-4 text-[#E9D48B] mb-1" aria-hidden="true" />
                  <p className="text-xs text-[#E9D48B] font-semibold">Dress code</p>
                  <p className="text-sm font-bold text-[#FDFBF5]">Tout en blanc</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#14493A] border border-[#E9D48B]/25">
                  <Disc3 className="w-4 h-4 text-[#E9D48B] mb-1" aria-hidden="true" />
                  <p className="text-xs text-[#E9D48B] font-semibold">DJ Lineup</p>
                  <p className="text-sm font-bold text-[#FDFBF5]">
                    DJ Bobo Star (Guest) + DJ Duc
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(buildSantoriniReserveMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="animate-soft-blink inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#E9D48B] hover:bg-[#f0df9e] text-[#0F3D2E] font-bold text-[13px] leading-none text-center shadow-xl transition-transform hover:scale-[1.02] active:scale-[0.98] max-w-full"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Réserver Santorini</span>
                </a>

                <a
                  href="#menu"
                  className="inline-flex items-center justify-center py-3 px-4 rounded-xl border border-[#E9D48B]/50 hover:border-[#E9D48B] text-[#FDFBF5] font-bold text-[13px] leading-none text-center transition-colors max-w-full"
                >
                  Voir le Menu
                </a>
              </div>

              <div className="pt-1">
                <a
                  href="https://instagram.com/solerooftop"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12px] text-[#E9D48B] hover:text-[#FDFBF5] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>Suivez @solerooftop pour voir l&apos;ambiance</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Anonymous Plate-Breaking Wall */}
        <div className="rounded-3xl bg-[#FDFBF5] text-[#1A2E28] border border-[#E9D48B] p-5 sm:p-8 pr-16 sm:pr-8 shadow-xl">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-5">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#0F3D2E] mb-1">
                Le Mur des Assiettes Cassées 🍽️✨
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F3D2E]">
                Qu&apos;est-ce que tu veux laisser derrière toi en 2025 ?
              </h3>
              <p className="text-sm text-[#1A2E28] mt-1">
                Écris-le en anonyme et casse ton assiette symbolique avant la soirée blanche !
              </p>
            </div>

            <form
              onSubmit={handleAddNote}
              className="flex flex-col sm:flex-row gap-3 mb-5"
            >
              <label htmlFor="santorini-wall-input" className="sr-only">
                Ce que tu veux laisser derrière toi
              </label>
              <input
                id="santorini-wall-input"
                type="text"
                maxLength={120}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ex : Les retards, le stress, les mauvaises surprises..."
                className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FDFBF5] border border-[#0F3D2E]/25 text-[#1A2E28] placeholder:text-[#1A2E28]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F3D2E]"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#0F3D2E] hover:bg-[#14493A] text-[#E9D48B] font-bold text-[13px] leading-none text-center transition-transform active:scale-[0.97] cursor-pointer"
              >
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Casser l&apos;assiette</span>
              </button>
            </form>

            {justPosted && (
              <p
                role="status"
                className="text-center text-sm font-bold text-[#0F3D2E] bg-[#E9D48B]/40 py-2 px-4 rounded-xl mb-5"
              >
                💥 Opa ! C’est laissé derrière toi. À vendredi en blanc au Solé !
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {notes.map((note) => (
                <div
                  key={note.id}
                  className="p-4 rounded-2xl bg-[#FDFBF5] border border-[#E9D48B]/70 shadow-sm flex items-start gap-3"
                >
                  <span className="text-xl shrink-0" aria-hidden="true">
                    🍽️
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#1A2E28] leading-snug">
                      &laquo; {note.text} &raquo;
                    </p>
                    <p className="text-xs text-[#1A2E28]/65 mt-1">Anonyme · Pointe-Noire</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
