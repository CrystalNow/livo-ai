import React, { useEffect, useState } from 'react';
import { PARTICIPANTS, Participant, WAVEFORM_HEIGHTS } from '../data/livoData';
import { G2RatingBadge } from './BrandLogos';

function formatClock(totalSeconds: number) {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  return [hrs, mins, secs].map((n) => String(n).padStart(2, '0')).join(':');
}

interface ParticipantTileProps {
  participant: Participant;
  isActive: boolean;
  isMuted: boolean;
  cameraOff: boolean;
  onSelect: () => void;
  onToggleMute: (e: React.MouseEvent) => void;
  onToggleCamera: (e: React.MouseEvent) => void;
}

function ParticipantTile({
  participant,
  isActive,
  isMuted,
  cameraOff,
  onSelect,
  onToggleMute,
  onToggleCamera,
}: ParticipantTileProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Focus speaker ${participant.name}`}
      className={`group relative rounded-[16px] p-[2.5px] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D3FE8] cursor-pointer text-left ${
        isActive
          ? 'livo-active-ring shadow-[0_14px_30px_-10px_rgba(125,63,232,0.35)] scale-[1.02]'
          : 'bg-white/75 hover:bg-white shadow-[0_8px_22px_-10px_rgba(18,16,28,0.16)]'
      }`}
    >
      <div className="relative rounded-[13.5px] overflow-hidden aspect-[1.38/1] bg-[#1A1A1F]">
        <img
          src={participant.videoSrc}
          alt={`${participant.name}, ${participant.role}`}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover scale-[1.06] transition-transform duration-300 ${
            cameraOff ? 'opacity-20 blur-sm' : 'group-hover:scale-[1.1]'
          }`}
        />
        {cameraOff && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#18181B]/75">
            <span className="text-[11px] font-semibold text-white/90">
              {participant.name}
            </span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-[6px] sm:bottom-[7px] flex items-center justify-center gap-[5px] z-10">
          <span
            role="button"
            tabIndex={0}
            aria-label={isMuted ? `Unmute ${participant.name}` : `Mute ${participant.name}`}
            onClick={onToggleMute}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onToggleMute(e as unknown as React.MouseEvent);
              }
            }}
            className={`w-[22px] h-[22px] sm:w-[24px] sm:h-[24px] rounded-full flex items-center justify-center text-white text-[11px] backdrop-blur-md transition-colors ${
              isMuted
                ? 'bg-[#3A3533]/85 text-white/85 hover:bg-[#4A4340]'
                : 'bg-[#2B2523]/80 hover:bg-[#111113]'
            }`}
          >
            <i className={isMuted ? 'ri-volume-mute-line' : 'ri-volume-up-line'} />
          </span>
          <span
            role="button"
            tabIndex={0}
            aria-label={
              cameraOff
                ? `Turn camera on for ${participant.name}`
                : `Turn camera off for ${participant.name}`
            }
            onClick={onToggleCamera}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onToggleCamera(e as unknown as React.MouseEvent);
              }
            }}
            className={`w-[22px] h-[22px] sm:w-[24px] sm:h-[24px] rounded-full flex items-center justify-center text-white text-[11px] backdrop-blur-md transition-colors ${
              cameraOff
                ? 'bg-[#D9465E]/90 hover:bg-[#C13A51]'
                : 'bg-[#2B2523]/80 hover:bg-[#111113]'
            }`}
          >
            <i className={cameraOff ? 'ri-vidicon-off-line' : 'ri-vidicon-line'} />
          </span>
        </div>
      </div>
    </button>
  );
}

export function MeetingMockup() {
  const [activeId, setActiveId] = useState<Participant['id']>('conrad');
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsedSeconds, setElapsedSeconds] = useState(339); // 00:05:39
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [mutedMap, setMutedMap] = useState<Record<string, boolean>>({
    conrad: false,
    elena: false,
    sofia: true,
    maya: true,
  });
  const [cameraOffMap, setCameraOffMap] = useState<Record<string, boolean>>({});

  const activeParticipant =
    PARTICIPANTS.find((p) => p.id === activeId) ?? PARTICIPANTS[0];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handleToggleMute = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setMutedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleCamera = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCameraOffMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopySnippet = () => {
    navigator.clipboard
      ?.writeText(`${activeParticipant.name} (${activeParticipant.timestamp}): "${activeParticipant.quote} ${activeParticipant.trailingWord}"`)
      .catch(() => {});
    setCopiedSummary(true);
    setMenuOpen(false);
    window.setTimeout(() => setCopiedSummary(false), 2000);
  };

  const topLeft = PARTICIPANTS[0];
  const topRight = PARTICIPANTS[1];
  const bottomLeft = PARTICIPANTS[2];
  const bottomRight = PARTICIPANTS[3];

  const playheadPercent = 58 + (isPlaying ? ((elapsedSeconds % 18) - 9) * 0.6 : 0);

  return (
    <div className="relative w-full max-w-[600px] mx-auto pt-4 pb-2 lg:pt-2 lg:pb-0">
      {/* Desktop Curved Connector Line + Floating Sparkle Node */}
      <svg
        viewBox="0 0 600 440"
        className="hidden sm:block pointer-events-none absolute inset-0 w-full h-full z-10 overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="curveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F08C5C" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#BA55C0" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#7C41E8" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <path
          d="M 86 150 C 86 218, 125 256, 200 264"
          stroke="url(#curveGrad)"
          strokeWidth="1.25"
        />
      </svg>

      {/* Sparkle node on the connector */}
      <div
        className="hidden sm:flex absolute left-[12.2%] top-[44.5%] z-20 w-[26px] h-[26px] rounded-full livo-pill-gradient items-center justify-center text-white shadow-[0_6px_16px_-2px_rgba(164,74,196,0.55)] ring-2 ring-[#FDF2F0]"
        aria-hidden="true"
      >
        <i className="ri-sparkling-2-fill text-[12px]" />
      </div>

      {/* Main 3-column composition on sm+, neat stacked layout on mobile */}
      <div className="relative flex flex-col sm:flex-row items-center sm:items-stretch justify-between gap-4 sm:gap-3 lg:gap-4">
        {/* Left Video Column (hidden inline on xs, shown below on xs) */}
        <div className="hidden sm:flex flex-col justify-between py-6 w-[132px] lg:w-[144px] shrink-0 z-10">
          <ParticipantTile
            participant={topLeft}
            isActive={activeId === topLeft.id}
            isMuted={!!mutedMap[topLeft.id]}
            cameraOff={!!cameraOffMap[topLeft.id]}
            onSelect={() => setActiveId(topLeft.id)}
            onToggleMute={(e) => handleToggleMute(topLeft.id, e)}
            onToggleCamera={(e) => handleToggleCamera(topLeft.id, e)}
          />
          <ParticipantTile
            participant={bottomLeft}
            isActive={activeId === bottomLeft.id}
            isMuted={!!mutedMap[bottomLeft.id]}
            cameraOff={!!cameraOffMap[bottomLeft.id]}
            onSelect={() => setActiveId(bottomLeft.id)}
            onToggleMute={(e) => handleToggleMute(bottomLeft.id, e)}
            onToggleCamera={(e) => handleToggleCamera(bottomLeft.id, e)}
          />
        </div>

        {/* Center Interactive Meeting Device Card */}
        <div className="relative w-full max-w-[266px] sm:w-[238px] lg:w-[254px] shrink-0 z-20">
          {/* Overlapping G2 Rating Badge */}
          <div className="absolute -top-5 -right-2 sm:-right-4 z-30">
            <G2RatingBadge />
          </div>

          {/* Device Body */}
          <div className="rounded-[24px] bg-white livo-mockup-shadow border border-black/[0.04] overflow-visible">
            {/* Dark Obsidian Top Waveform Header */}
            <div className="bg-[#0B0B0D] rounded-t-[24px] pt-5 pb-3 px-4 text-white relative">
              <div className="flex items-start justify-between gap-2 mb-4">
                <h3 className="font-display font-medium text-[15px] leading-[1.22] tracking-[-0.01em] text-white">
                  End-of-Sprint
                  <br />
                  Meeting
                </h3>
                <div className="relative">
                  <button
                    type="button"
                    aria-label="Meeting options"
                    onClick={() => setMenuOpen((o) => !o)}
                    className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 transition-colors cursor-pointer"
                  >
                    <i className="ri-more-fill text-[15px]" />
                  </button>
                  {menuOpen && (
                    <div className="absolute right-0 mt-1.5 w-40 rounded-xl bg-white text-[#111113] shadow-lg border border-black/[0.08] py-1.5 z-40 text-[12px]">
                      <button
                        type="button"
                        onClick={handleCopySnippet}
                        className="w-full px-3 py-1.5 text-left hover:bg-[#FDF2F0] flex items-center gap-2 cursor-pointer"
                      >
                        <i className="ri-file-copy-line text-[#7D3FE8]" />
                        <span>Copy quote</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setElapsedSeconds(339);
                          setActiveId('conrad');
                          setMenuOpen(false);
                        }}
                        className="w-full px-3 py-1.5 text-left hover:bg-[#FDF2F0] flex items-center gap-2 cursor-pointer"
                      >
                        <i className="ri-restart-line text-[#52525B]" />
                        <span>Reset demo</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Audio Waveform Visualizer */}
              <div
                className={`relative h-[62px] flex items-center justify-between gap-[2px] px-0.5 ${
                  isPlaying ? 'waveform-playing' : ''
                }`}
              >
                {WAVEFORM_HEIGHTS.map((height, idx) => {
                  const pct = (idx / (WAVEFORM_HEIGHTS.length - 1)) * 100;
                  const isPassed = pct <= playheadPercent;
                  return (
                    <span
                      key={idx}
                      style={{
                        height: `${Math.max(12, Math.round((height / 82) * 56))}px`,
                        animationDelay: `${(idx % 9) * 0.11}s`,
                      }}
                      className={`waveform-bar w-[1.5px] rounded-full transition-colors ${
                        isPassed ? 'bg-white/75' : 'bg-white/25'
                      }`}
                    />
                  );
                })}
                {/* Red Scrubber Playhead */}
                <div
                  style={{ left: `${playheadPercent}%` }}
                  className="pointer-events-none absolute top-0 bottom-0 w-[1.5px] bg-[#E84D4F] transition-all duration-500"
                >
                  <span className="absolute -top-0.5 -left-[2.25px] w-[6px] h-[6px] rounded-full bg-[#E84D4F]" />
                </div>
              </div>

              {/* Timeline Ruler */}
              <div className="mt-3 pt-1.5 border-t border-white/10 flex items-center justify-between text-[7.5px] text-white/40 font-mono tabular-nums">
                <span>05:15</span>
                <span>05:30</span>
                <span className="text-white/90 font-semibold">05:45</span>
                <span>06:00</span>
                <span>06:15</span>
              </div>
            </div>

            {/* White Transcript Body */}
            <div className="bg-white rounded-b-[24px] px-4 pt-3 pb-4 relative">
              {/* Status Strip */}
              <div className="flex items-center justify-between text-[11px] mb-3">
                <div className="flex items-center gap-1.5 text-[#111113] font-medium tabular-nums">
                  <i className="ri-time-line text-[13px] text-[#3F3F46]" />
                  <span>{formatClock(elapsedSeconds)}</span>
                </div>
                <div className="flex items-center gap-1 text-[10.5px] font-medium livo-text-gradient">
                  <i className="ri-sparkling-2-fill text-[11px] text-[#B94CC4]" />
                  <span>
                    {copiedSummary
                      ? 'Copied!'
                      : isPlaying
                      ? 'Analysing...'
                      : 'Paused'}
                  </span>
                </div>
              </div>

              {/* Overlapping Active Speaker Bubble */}
              <div className="relative z-30 -mx-7 sm:-mx-6 bg-white rounded-[16px] px-3.5 py-3 livo-bubble-shadow border border-black/[0.04] mb-3">
                <div className="flex items-start gap-2.5">
                  <img
                    src={activeParticipant.avatarSrc}
                    alt={activeParticipant.name}
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-full object-cover shrink-0 ring-2 ring-[#FDF2F0]"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <span className="px-2 py-0.5 rounded-full bg-[#111113] text-white text-[9.5px] font-semibold leading-none">
                        {activeParticipant.name}
                      </span>
                      <span className="px-2 py-0.5 rounded-full livo-pill-gradient text-white text-[9.5px] font-semibold leading-none flex items-center gap-1 tabular-nums">
                        <i className="ri-sound-module-line text-[9px]" />
                        {activeParticipant.timestamp}
                      </span>
                    </div>
                    <p className="text-[12.5px] leading-[1.35] font-semibold text-[#111113] tracking-[-0.01em]">
                      {activeParticipant.quote}{' '}
                      <span className="text-[#9E9EA8] font-medium">
                        {activeParticipant.trailingWord}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Previous / History Transcript Lines */}
              <div className="space-y-2 text-[10px] leading-[1.35] text-[#27272A] px-0.5 pb-5">
                <p className="font-medium text-[#1F1F23]">
                  Perfect. Any blockers on your side, Liam?
                </p>
                <div>
                  <p className="text-[8.5px] text-[#71717A] tabular-nums mb-0.5">
                    <strong className="font-semibold text-[#52525B]">Sofia</strong>{' '}
                    04:34
                  </p>
                  <p className="text-[#52525B]">
                    Go with the slim variant. The thick one is only for the web
                    dashboard; mobile uses the lighter style.
                  </p>
                </div>
                <div className="opacity-35 select-none">
                  <p className="text-[8.5px] text-[#71717A] tabular-nums mb-0.5">
                    <strong className="font-semibold text-[#52525B]">Conrad</strong>{' '}
                    03:55
                  </p>
                  <p className="truncate">Quick question regarding the rollout</p>
                </div>
              </div>

              {/* Bottom Center Pause / Play Control */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause live analysis' : 'Resume live analysis'}
                  className="w-10 h-10 rounded-full bg-[#0E0E10] hover:bg-[#232329] text-white flex items-center justify-center shadow-[0_10px_20px_-6px_rgba(0,0,0,0.45)] transition-transform active:scale-95 cursor-pointer"
                >
                  <i className={`${isPlaying ? 'ri-pause-line' : 'ri-play-fill'} text-[17px]`} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Video Column */}
        <div className="hidden sm:flex flex-col justify-between py-6 w-[132px] lg:w-[144px] shrink-0 z-10">
          <ParticipantTile
            participant={topRight}
            isActive={activeId === topRight.id}
            isMuted={!!mutedMap[topRight.id]}
            cameraOff={!!cameraOffMap[topRight.id]}
            onSelect={() => setActiveId(topRight.id)}
            onToggleMute={(e) => handleToggleMute(topRight.id, e)}
            onToggleCamera={(e) => handleToggleCamera(topRight.id, e)}
          />
          <ParticipantTile
            participant={bottomRight}
            isActive={activeId === bottomRight.id}
            isMuted={!!mutedMap[bottomRight.id]}
            cameraOff={!!cameraOffMap[bottomRight.id]}
            onSelect={() => setActiveId(bottomRight.id)}
            onToggleMute={(e) => handleToggleMute(bottomRight.id, e)}
            onToggleCamera={(e) => handleToggleCamera(bottomRight.id, e)}
          />
        </div>

        {/* Mobile Compact 4-Tile Strip */}
        <div className="grid grid-cols-2 gap-3 w-full max-w-[320px] sm:hidden mt-3">
          {PARTICIPANTS.map((participant) => (
            <ParticipantTile
              key={participant.id}
              participant={participant}
              isActive={activeId === participant.id}
              isMuted={!!mutedMap[participant.id]}
              cameraOff={!!cameraOffMap[participant.id]}
              onSelect={() => setActiveId(participant.id)}
              onToggleMute={(e) => handleToggleMute(participant.id, e)}
              onToggleCamera={(e) => handleToggleCamera(participant.id, e)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
