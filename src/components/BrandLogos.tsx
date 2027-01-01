import React from 'react';

export function LivoMark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <div
      className={`${className} rounded-[10px] bg-[#0B0B0D] flex items-center justify-center shrink-0 shadow-xs`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
        <path
          d="M5.5 7.5C5.5 6.395 6.395 5.5 7.5 5.5H16.5C17.605 5.5 18.5 6.395 18.5 7.5V16.5C18.5 17.605 17.605 18.5 16.5 18.5H13.2L11.2 20.5H8.5C6.843 20.5 5.5 19.157 5.5 17.5V7.5Z"
          fill="#FFFFFF"
        />
        <path
          d="M11 6.5L13.5 9.5L11 12.5"
          stroke="#0B0B0D"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0"
        />
        <circle cx="12" cy="12" r="2.7" fill="#0B0B0D" />
        <rect x="4.5" y="16.5" width="3.2" height="3.2" rx="1" fill="#0B0B0D" />
        <rect x="16.2" y="4.2" width="3.3" height="3.3" rx="1" fill="#0B0B0D" />
        <rect x="15.8" y="4.8" width="2.4" height="2.4" rx="0.6" fill="#FFFFFF" />
        <rect x="5.2" y="17.2" width="2.4" height="2.4" rx="0.6" fill="#FFFFFF" />
      </svg>
    </div>
  );
}

export function G2RatingBadge() {
  return (
    <div className="bg-white rounded-[14px] px-3 py-1.5 shadow-[0_12px_28px_-8px_rgba(24,18,38,0.16)] border border-black/[0.05] flex items-center gap-2 select-none">
      <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <defs>
            <linearGradient id="g2Grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7C3FE8" />
              <stop offset="100%" stopColor="#D9468E" />
            </linearGradient>
          </defs>
          <path
            d="M12 2.5C6.75 2.5 2.5 6.75 2.5 12S6.75 21.5 12 21.5s9.5-4.25 9.5-9.5c0-.66-.07-1.3-.2-1.92H12.2v3.35h5.22c-.52 2.4-2.66 4.17-5.42 4.17a5.6 5.6 0 1 1 3.74-9.77l2.53-2.54A9.45 9.45 0 0 0 12 2.5Z"
            fill="url(#g2Grad)"
          />
          <text
            x="17.4"
            y="8.2"
            fontSize="6.8"
            fontWeight="800"
            fill="#9B3FC4"
            fontFamily="sans-serif"
          >
            2
          </text>
        </svg>
      </div>
      <div className="leading-tight">
        <div className="flex items-center gap-1">
          <span className="flex items-center text-[10px] tracking-[-0.5px] text-[#B750A8]">
            <i className="ri-star-fill" />
            <i className="ri-star-fill" />
            <i className="ri-star-fill" />
            <i className="ri-star-fill" />
            <i className="ri-star-fill" />
          </span>
          <span className="text-[10px] font-bold text-[#111113] tabular-nums ml-0.5">
            5.0 / 5.0
          </span>
        </div>
        <p className="text-[8.5px] text-[#5F5F69] font-medium whitespace-nowrap">
          #1 Rated <span aria-hidden="true">•</span> 6,000+ Reviews
        </p>
      </div>
    </div>
  );
}

export function PartnerLogos() {
  return (
    <div className="w-full flex flex-wrap items-center justify-center md:justify-between gap-x-8 gap-y-6 lg:gap-x-10 text-[#111113]">
      {/* SHELLS */}
      <div className="flex items-center gap-2.5 opacity-95 hover:opacity-100 transition-opacity select-none">
        <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="10.5" stroke="#111113" strokeWidth="1.5" />
          <circle cx="14" cy="15.2" r="7.6" stroke="#111113" strokeWidth="1.5" />
          <circle cx="14" cy="16.4" r="4.8" stroke="#111113" strokeWidth="1.5" />
          <circle cx="14" cy="17.5" r="2.1" fill="#111113" />
        </svg>
        <span className="font-display font-bold tracking-[0.06em] text-[15px] sm:text-[16px]">
          SHELLS
        </span>
      </div>

      {/* SmartFinder */}
      <div className="flex items-center gap-2 opacity-95 hover:opacity-100 transition-opacity select-none">
        <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M6.2 9.4C5.4 7.7 7.1 5.9 8.8 6.7L21 11.9c1.7.7 1.7 3.1 0 3.8l-3.6 1.5c-.6.2-1 .7-1.2 1.3l-1.3 3.7c-.6 1.7-3 1.7-3.7 0L6.2 9.4Z"
            fill="#111113"
          />
          <circle cx="13.2" cy="12.5" r="2.1" fill="#FFFFFF" />
          <circle cx="16.7" cy="15.2" r="1.4" fill="#FFFFFF" />
        </svg>
        <span className="font-display font-bold tracking-[-0.02em] text-[15px] sm:text-[16px]">
          SmartFinder
        </span>
      </div>

      {/* Zoomerr */}
      <div className="flex items-center gap-2 opacity-95 hover:opacity-100 transition-opacity select-none">
        <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="10.5" fill="#111113" />
          <path
            d="M15.2 6.8L9.6 15h4.2l-1.1 6.2 5.7-8.4h-4.3l1.1-6Z"
            fill="#FFFFFF"
          />
        </svg>
        <span className="font-display font-bold tracking-[-0.02em] text-[15px] sm:text-[16px]">
          Zoomerr
        </span>
      </div>

      {/* kontrastr */}
      <div className="flex items-center gap-2 opacity-95 hover:opacity-100 transition-opacity select-none">
        <svg viewBox="0 0 28 28" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M4.5 5.5A8.5 8.5 0 0 1 13 14a8.5 8.5 0 0 1-8.5 8.5V5.5Z"
            fill="#111113"
          />
          <rect x="14.5" y="5.5" width="9" height="17" rx="1.5" stroke="#111113" strokeWidth="2.1" />
        </svg>
        <span className="font-display font-bold tracking-[-0.02em] text-[15px] sm:text-[16px]">
          kontrastr
        </span>
      </div>

      {/* WAVESMARATHON */}
      <div className="flex items-center gap-2 opacity-95 hover:opacity-100 transition-opacity select-none">
        <svg viewBox="0 0 28 24" className="w-6 h-5 shrink-0" fill="none" aria-hidden="true">
          <rect x="1.5" y="9" width="2" height="6" rx="1" fill="#111113" />
          <rect x="5" y="5" width="2" height="14" rx="1" fill="#111113" />
          <rect x="8.5" y="2" width="2" height="20" rx="1" fill="#111113" />
          <rect x="12" y="7" width="2" height="10" rx="1" fill="#111113" />
          <rect x="15.5" y="10" width="2" height="4" rx="1" fill="#111113" />
          <rect x="19" y="6" width="2" height="12" rx="1" fill="#111113" />
          <rect x="22.5" y="9.5" width="2" height="5" rx="1" fill="#111113" />
        </svg>
        <span className="font-display tracking-[0.03em] text-[13.5px] sm:text-[14.5px]">
          <strong className="font-bold">WAVES</strong>
          <span className="font-normal text-[#333338]">MARATHON</span>
        </span>
      </div>
    </div>
  );
}
