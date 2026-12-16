import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildChristmasReserveMessage, buildWhatsAppUrl } from '../data/menuData';

export function MiniChristmasSun() {
  const [showBubble, setShowBubble] = useState(false);

  useEffect(() => {
    if (!showBubble) return;
    const timer = window.setTimeout(() => setShowBubble(false), 4500);
    return () => window.clearTimeout(timer);
  }, [showBubble]);

  return (
    <div className="relative inline-flex items-center shrink-0">
      <button
        type="button"
        onClick={() => setShowBubble((prev) => !prev)}
        aria-label="Mascotte Soleil de Noël Solé — Cliquer pour un message"
        className="w-11 h-11 sm:w-[54px] sm:h-[54px] rounded-full flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D48B] hover:scale-105 transition-transform"
      >
        <svg
          viewBox="0 0 64 64"
          className="w-full h-full animate-mascot-dance"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Slender champagne-gold rays matching the official Solé logo */}
          <path
            d="M32 7V15M24.5 9.5L27 16.5M39.5 9.5L37 16.5M17 14L22 20M47 14L42 20M11 21L18 25M53 21L46 25M8 31H16M48 31H56M10.5 40L17.5 37M53.5 40L46.5 37M16 48L21.5 42.5M48 48L42.5 42.5"
            stroke="#E9D48B"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Sun Body */}
          <circle cx="32" cy="34" r="13.5" fill="#E9D48B" />
          {/* Subtle inner glow */}
          <circle cx="32" cy="34" r="11" fill="#FDFBF5" fillOpacity="0.18" />
          {/* Blinking Eyes */}
          <g className="animate-mascot-blink">
            <circle cx="27.5" cy="33" r="1.7" fill="#0F3D2E" />
            <circle cx="36.5" cy="33" r="1.7" fill="#0F3D2E" />
          </g>
          {/* Warm Smile */}
          <path
            d="M27.5 38.2C29.2 40.3 34.8 40.3 36.5 38.2"
            stroke="#0F3D2E"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          {/* Soft Christmas Red Santa Hat #C94A4A */}
          <path
            d="M21 23.5C22.2 13.5 31 8.5 42.2 12.2C45.2 13.2 46.2 17.2 43.2 22.2L21 23.5Z"
            fill="#C94A4A"
          />
          {/* Off-White Hat Trim */}
          <rect x="19.5" y="21" width="24.5" height="4.4" rx="2.2" fill="#FDFBF5" />
          {/* Off-White Pom-Pom */}
          <circle cx="44.5" cy="14" r="3.4" fill="#FDFBF5" />
        </svg>
      </button>

      {showBubble && (
        <div
          role="status"
          className="absolute top-12 left-0 z-50 w-48 px-3 py-2 rounded-xl bg-[#FDFBF5] text-[#1A2E28] border border-[#E9D48B] shadow-xl text-[12px] leading-snug"
        >
          <p className="font-bold text-[#C94A4A]">Ho Ho Ho !</p>
          <p className="font-semibold">Joyeux Noël de Solé ! 🎄</p>
        </div>
      )}
    </div>
  );
}

const SNOWFLAKES = [
  { left: '4%', delay: '0s', duration: '15s', size: 6 },
  { left: '12%', delay: '3.5s', duration: '18s', size: 5 },
  { left: '21%', delay: '1.2s', duration: '16s', size: 7 },
  { left: '29%', delay: '6s', duration: '19s', size: 4 },
  { left: '38%', delay: '2.4s', duration: '17s', size: 6 },
  { left: '47%', delay: '8s', duration: '20s', size: 5 },
  { left: '56%', delay: '4.1s', duration: '15.5s', size: 7 },
  { left: '64%', delay: '0.8s', duration: '18.5s', size: 5 },
  { left: '73%', delay: '5.3s', duration: '16.5s', size: 6 },
  { left: '82%', delay: '2.9s', duration: '19.5s', size: 4 },
  { left: '90%', delay: '7.2s', duration: '17.5s', size: 6 },
  { left: '96%', delay: '4.6s', duration: '15.8s', size: 5 },
];

export function SnowfallOverlay() {
  return (
    <div
      className="fixed inset-0 z-20 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {SNOWFLAKES.map((flake, index) => (
        <span
          key={index}
          className="animate-snow-fall absolute -top-4 rounded-full bg-[#E9D48B]/55"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
          }}
        />
      ))}
    </div>
  );
}

export function FairyLightsGarland() {
  const bulbs = [10, 22, 34, 46, 58, 70, 82, 94];
  return (
    <div
      className="relative z-20 w-full h-5 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 100 12"
        preserveAspectRatio="none"
        className="w-full h-full"
        fill="none"
      >
        <path
          d="M0 1 Q12.5 8 25 2 T50 2 T75 2 T100 2"
          stroke="#E9D48B"
          strokeOpacity="0.45"
          strokeWidth="0.4"
        />
        {bulbs.map((x, idx) => (
          <circle
            key={x}
            cx={x}
            cy={idx % 2 === 0 ? 4.4 : 3.2}
            r="1.15"
            fill={idx % 2 === 0 ? '#E9D48B' : '#FDFBF5'}
            className="animate-fairy-twinkle"
            style={{ animationDelay: `${idx * 0.35}s` }}
          />
        ))}
      </svg>
    </div>
  );
}

interface TimeLeft {
  isChristmas: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeChristmasCountdown(): TimeLeft {
  const now = new Date();
  const target = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
  const diffMs = target.getTime() - now.getTime();

  if (diffMs <= 0) {
    return { isChristmas: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { isChristmas: false, days, hours, minutes, seconds };
}

export function ChristmasCountdownBar() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeChristmasCountdown());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(computeChristmasCountdown());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      aria-label="Compte à rebours de Noël"
      className="bg-[#FDFBF5] text-[#1A2E28] py-5 border-b border-[#E9D48B]/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pr-20 sm:pr-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Title & Subtitle */}
          <div className="space-y-0.5">
            <p className="font-display text-base sm:text-lg font-bold text-[#0F3D2E]">
              {timeLeft.isChristmas
                ? 'Joyeux Noël de Solé ! 🎄'
                : `🎄 Plus que ${timeLeft.days} jour${timeLeft.days > 1 ? 's' : ''} avant Noël chez Solé`}
            </p>
            <p className="text-xs sm:text-sm text-[#1A2E28]">
              Réserve ta table pour Noël - 25 Décembre
            </p>
          </div>

          {/* 4 Boxes + Réserver Noël CTA */}
          <div className="flex flex-wrap items-center gap-3">
            {!timeLeft.isChristmas && (
              <div className="flex items-center gap-2 tabular-nums">
                <div className="px-2.5 py-1.5 rounded-lg bg-[#FDFBF5] border border-[#E9D48B] text-center min-w-[56px]">
                  <span className="block text-sm font-bold text-[#0F3D2E]">
                    {pad(timeLeft.days)}
                  </span>
                  <span className="block text-[10px] font-semibold text-[#1A2E28]">
                    Jours
                  </span>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-[#FDFBF5] border border-[#E9D48B] text-center min-w-[56px]">
                  <span className="block text-sm font-bold text-[#0F3D2E]">
                    {pad(timeLeft.hours)}
                  </span>
                  <span className="block text-[10px] font-semibold text-[#1A2E28]">
                    Heures
                  </span>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-[#FDFBF5] border border-[#E9D48B] text-center min-w-[52px]">
                  <span className="block text-sm font-bold text-[#0F3D2E]">
                    {pad(timeLeft.minutes)}
                  </span>
                  <span className="block text-[10px] font-semibold text-[#1A2E28]">
                    Min
                  </span>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-[#FDFBF5] border border-[#E9D48B] text-center min-w-[52px]">
                  <span className="block text-sm font-bold text-[#0F3D2E]">
                    {pad(timeLeft.seconds)}
                  </span>
                  <span className="block text-[10px] font-semibold text-[#1A2E28]">
                    Sec
                  </span>
                </div>
              </div>
            )}

            <a
              href={buildWhatsAppUrl(buildChristmasReserveMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-[#0F3D2E] hover:bg-[#14493A] text-[#E9D48B] font-bold text-[13px] leading-none text-center transition-transform hover:-translate-y-0.5 active:scale-[0.98] shrink-0"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Réserver Noël</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
