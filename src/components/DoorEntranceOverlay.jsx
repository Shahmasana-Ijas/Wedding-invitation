import { useEffect, useState } from 'react';

// Resets on every page refresh, stays opened during in-app route navigation
let hasOpenedDoorsThisVisit = false;

function playDoorOpenSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;

    // 1. Crisp brass latch unlock click
    const latchOsc = ctx.createOscillator();
    const latchGain = ctx.createGain();
    latchOsc.type = 'triangle';
    latchOsc.frequency.setValueAtTime(880, now);
    latchOsc.frequency.exponentialRampToValueAtTime(220, now + 0.09);
    latchGain.gain.setValueAtTime(0.4, now);
    latchGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    latchOsc.connect(latchGain);
    latchGain.connect(ctx.destination);
    latchOsc.start(now);
    latchOsc.stop(now + 0.11);

    // 2. Audible wooden door creak + heavy swing (works clearly on phone/laptop speakers)
    const duration = 2.2;
    const creakOsc = ctx.createOscillator();
    const creakFilter = ctx.createBiquadFilter();
    const creakGain = ctx.createGain();

    creakOsc.type = 'sawtooth';
    creakOsc.frequency.setValueAtTime(190, now + 0.12);
    creakOsc.frequency.linearRampToValueAtTime(290, now + 0.85);
    creakOsc.frequency.linearRampToValueAtTime(155, now + 1.85);

    creakFilter.type = 'bandpass';
    creakFilter.frequency.setValueAtTime(520, now + 0.12);
    creakFilter.frequency.linearRampToValueAtTime(880, now + 0.9);
    creakFilter.frequency.linearRampToValueAtTime(380, now + duration);
    creakFilter.Q.setValueAtTime(6, now + 0.12);

    creakGain.gain.setValueAtTime(0.001, now);
    creakGain.gain.linearRampToValueAtTime(0.28, now + 0.35);
    creakGain.gain.linearRampToValueAtTime(0.18, now + 1.3);
    creakGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    creakOsc.connect(creakFilter);
    creakFilter.connect(creakGain);
    creakGain.connect(ctx.destination);
    creakOsc.start(now + 0.12);
    creakOsc.stop(now + duration);

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, (duration + 0.3) * 1000);
  } catch {
    // Ignore audio errors if blocked by browser
  }
}

function DoorCornerFiligree({ className = '' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={`w-8 h-8 sm:w-11 sm:h-11 text-light-secondary-container/80 pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path d="M3 45V12C3 7.03 7.03 3 12 3H45" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M9 38V14C9 11.24 11.24 9 14 9H38"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.6"
      />
      <path
        d="M14 22C14 16 18 14 22 14C17 16 16 19 14 22Z"
        fill="currentColor"
        fillOpacity="0.7"
      />
      <circle cx="10.5" cy="10.5" r="2" fill="currentColor" />
    </svg>
  );
}

function DoorFloralGarland({ isLeft }) {
  return (
    <svg
      viewBox="0 0 320 96"
      fill="none"
      className={`w-full max-w-[340px] h-auto pointer-events-none ${
        isLeft ? '' : '-scale-x-100'
      }`}
      aria-hidden="true"
    >
      {/* Draped golden pearl chain swag */}
      <path
        d="M12 12 C95 62, 225 62, 308 12"
        stroke="#F3D58E"
        strokeWidth="1.6"
        strokeDasharray="3 4"
        strokeOpacity="0.85"
      />
      <path
        d="M12 18 C95 74, 225 74, 308 18"
        stroke="#D4AF63"
        strokeWidth="1"
        strokeOpacity="0.55"
      />

      {/* Hanging pearl tassels along the swag */}
      {[
        { x: 65, y: 38, len: 18 },
        { x: 112, y: 50, len: 24 },
        { x: 160, y: 54, len: 28 },
        { x: 208, y: 50, len: 24 },
        { x: 255, y: 38, len: 18 },
      ].map((drop, i) => (
        <g key={i}>
          <line
            x1={drop.x}
            y1={drop.y}
            x2={drop.x}
            y2={drop.y + drop.len}
            stroke="#F3D58E"
            strokeWidth="1"
            strokeOpacity="0.8"
          />
          <circle cx={drop.x} cy={drop.y + drop.len} r="2.6" fill="#FFF4D9" />
          <circle cx={drop.x} cy={drop.y + drop.len - 6} r="1.5" fill="#F3D58E" />
        </g>
      ))}

      {/* Gold foliage & jasmine/crimson rose accents */}
      {[
        { cx: 40, cy: 26, r: 9, leafAngle: -25 },
        { cx: 160, cy: 50, r: 11, leafAngle: 0 },
        { cx: 280, cy: 26, r: 9, leafAngle: 25 },
      ].map((bloom, idx) => (
        <g key={idx} transform={`translate(${bloom.cx}, ${bloom.cy})`}>
          {/* Gold leaves */}
          <path
            d="M-18 0 C-12 -8, -4 -7, 0 0 C-4 7, -12 8, -18 0 Z"
            fill="#C99E4E"
            fillOpacity="0.85"
            transform={`rotate(${bloom.leafAngle - 15})`}
          />
          <path
            d="M18 0 C12 -8, 4 -7, 0 0 C4 7, 12 8, 18 0 Z"
            fill="#C99E4E"
            fillOpacity="0.85"
            transform={`rotate(${bloom.leafAngle + 15})`}
          />
          {/* Crimson & Ivory Rose */}
          <circle r={bloom.r} fill="#9E172A" stroke="#F3D58E" strokeWidth="1.2" />
          <circle r={bloom.r * 0.62} fill="#760A19" stroke="#F7DF9E" strokeWidth="0.9" />
          <circle r={bloom.r * 0.28} fill="#FFF3D1" />
        </g>
      ))}

      {/* Tiny cream jasmine buds between roses */}
      {[
        { x: 96, y: 46 },
        { x: 224, y: 46 },
      ].map((bud, idx) => (
        <g key={idx} transform={`translate(${bud.x}, ${bud.y})`}>
          <circle r="4.5" fill="#FFF8EA" stroke="#D4AF63" strokeWidth="0.9" />
          <circle r="1.8" fill="#B8924A" />
        </g>
      ))}
    </svg>
  );
}

function DoorHangingLantern() {
  return (
    <svg
      viewBox="0 0 64 140"
      fill="none"
      className="w-9 h-20 sm:w-12 sm:h-28 text-light-secondary-container pointer-events-none drop-shadow-[0_6px_14px_rgba(20,0,4,0.65)]"
      aria-hidden="true"
    >
      {/* Hanging chain */}
      <line x1="32" y1="0" x2="32" y2="34" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2.5" />
      <circle cx="32" cy="36" r="3" stroke="currentColor" strokeWidth="1.4" fill="#4A000C" />

      {/* Lantern dome */}
      <path
        d="M32 39 C24 44, 18 52, 18 58 H46 C46 52, 40 44, 32 39 Z"
        fill="#B88E42"
        stroke="#FFE8AF"
        strokeWidth="1.2"
      />
      {/* Lantern glowing glass body */}
      <rect
        x="19"
        y="58"
        width="26"
        height="34"
        rx="2"
        fill="url(#lanternGlow)"
        stroke="#FFE8AF"
        strokeWidth="1.3"
      />
      {/* Pierced lattice mullions */}
      <line x1="27.5" y1="58" x2="27.5" y2="92" stroke="#9A712B" strokeWidth="1.1" />
      <line x1="36.5" y1="58" x2="36.5" y2="92" stroke="#9A712B" strokeWidth="1.1" />
      <path d="M19 68 Q32 62 45 68" stroke="#FFE8AF" strokeWidth="0.9" strokeOpacity="0.8" />

      {/* Warm inner flame */}
      <path d="M32 69 C29.5 74, 29.5 79, 32 82 C34.5 79, 34.5 74, 32 69 Z" fill="#FFFDF5" />

      {/* Base & tassel */}
      <path d="M17 92 H47 L41 101 H23 Z" fill="#B88E42" stroke="#FFE8AF" strokeWidth="1.1" />
      <line x1="32" y1="101" x2="32" y2="124" stroke="#F3D58E" strokeWidth="1.4" />
      <circle cx="32" cy="126" r="2.8" fill="#FFF3D1" />

      <defs>
        <radialGradient id="lanternGlow" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#FFF7DC" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#F5C469" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#7A4E11" stopOpacity="0.85" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function DoorIslamicRosette() {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className="w-16 h-16 sm:w-24 sm:h-24 text-light-secondary-container/60 pointer-events-none"
      aria-hidden="true"
    >
      {/* 8-pointed Rub el Hizb star */}
      <rect
        x="22"
        y="22"
        width="56"
        height="56"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <rect
        x="22"
        y="22"
        width="56"
        height="56"
        transform="rotate(45 50 50)"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <circle cx="50" cy="50" r="18" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.75" />
      <circle cx="50" cy="50" r="6" fill="currentColor" fillOpacity="0.45" />
      <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 3" strokeOpacity="0.6" />
    </svg>
  );
}

function DoorPanel({ side, isOpening }) {
  const isLeft = side === 'left';

  return (
    <div
      style={{
        transformOrigin: isLeft ? 'left center' : 'right center',
        transformStyle: 'preserve-3d',
        backfaceVisibility: 'hidden',
        transform: isOpening
          ? `rotateY(${isLeft ? '-98deg' : '98deg'})`
          : 'rotateY(0deg)',
        opacity: isOpening ? 0 : 1,
        transition:
          'transform 4000ms cubic-bezier(0.42, 0, 0.14, 1) 220ms, opacity 950ms ease 3350ms',
        willChange: 'transform, opacity',
      }}
      className={`relative w-1/2 h-full bg-crimson-damask flex items-center ${
        isLeft
          ? 'justify-end border-r-2 border-accent shadow-[16px_0_50px_rgba(20,0,4,0.65),inset_-24px_0_48px_rgba(20,0,4,0.5)]'
          : 'justify-start border-l-2 border-accent shadow-[-16px_0_50px_rgba(20,0,4,0.65),inset_24px_0_48px_rgba(20,0,4,0.5)]'
      }`}
    >
      {/* Metallic Gold Center Seam Astragal Molding */}
      <div
        aria-hidden="true"
        className={`absolute top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#9E7834] via-[#F2D28B] to-[#9E7834] opacity-90 ${
          isLeft ? 'right-0' : 'left-0'
        }`}
      />

      {/* Brass Hinges on Outer Door Edge */}
      {['top-[16%]', 'top-1/2 -translate-y-1/2', 'bottom-[16%]'].map((pos) => (
        <div
          key={pos}
          aria-hidden="true"
          className={`hidden sm:block absolute ${pos} ${
            isLeft ? 'left-0 rounded-r-sm' : 'right-0 rounded-l-sm'
          } w-2.5 h-12 bg-gradient-to-b from-[#8A6623] via-[#F3D58E] to-[#8A6623] border border-[#5B3E0E]/60 shadow-md`}
        />
      ))}

      {/* Carved Door Frame Stiles & Rails */}
      <div className="absolute inset-3 sm:inset-6 md:inset-8 flex flex-col gap-3 sm:gap-5 pointer-events-none">
        {/* Upper Recessed Mughal Arch Door Panel */}
        <div className="relative flex-[1.55] rounded-t-3xl sm:rounded-t-[48px] rounded-b-md bg-[#4B050F]/35 border-2 border-accent/75 shadow-[inset_0_2px_14px_rgba(254,205,122,0.18),inset_0_-8px_22px_rgba(20,0,4,0.65)] overflow-hidden">
          <div className="absolute inset-2 sm:inset-3 rounded-t-2xl sm:rounded-t-[40px] rounded-b-sm border border-light-secondary-container/40">
            <div
              className={`absolute inset-y-4 sm:inset-y-6 ${
                isLeft
                  ? 'right-3 sm:right-6 left-4 sm:left-10 rounded-tl-full'
                  : 'left-3 sm:left-6 right-4 sm:right-10 rounded-tr-full'
              } border border-accent/55 bg-[#3B030B]/25 shadow-[inset_0_0_20px_rgba(20,0,4,0.45)] flex items-start justify-center pt-0`}
            >
              {/* Hanging Golden Fanoos Lantern inside the door arch */}
              <DoorHangingLantern />
            </div>
          </div>

          {/* Floral Wedding Toran Garland Draped Across Top of Each Door */}
          <div className="relative z-10 w-full flex justify-center pt-1 sm:pt-2 px-4 sm:px-8">
            <DoorFloralGarland isLeft={isLeft} />
          </div>

          <DoorCornerFiligree className="absolute top-2 left-2" />
          <DoorCornerFiligree className="absolute top-2 right-2 rotate-90" />
          <DoorCornerFiligree className="absolute bottom-2 left-2 -rotate-90" />
          <DoorCornerFiligree className="absolute bottom-2 right-2 rotate-180" />
        </div>

        {/* Middle Lock Rail Accent Strip with Center Diamond Flourish */}
        <div className="h-3.5 sm:h-4 rounded-sm border border-accent/55 bg-[#46040D]/45 shadow-[inset_0_1px_6px_rgba(254,205,122,0.16)] flex items-center justify-center gap-2">
          <span className="w-10 sm:w-24 h-px bg-gradient-to-r from-transparent via-light-secondary-container/75 to-light-secondary-container/75" />
          <span className="w-1.5 h-1.5 rotate-45 bg-light-secondary-container/90" />
          <span className="w-10 sm:w-24 h-px bg-gradient-to-l from-transparent via-light-secondary-container/75 to-light-secondary-container/75" />
        </div>

        {/* Lower Carved Door Kick Panel with Islamic Geometric Star Rosette */}
        <div className="relative flex-1 rounded-md bg-[#4B050F]/40 border-2 border-accent/75 shadow-[inset_0_2px_12px_rgba(254,205,122,0.16),inset_0_-8px_22px_rgba(20,0,4,0.68)] overflow-hidden flex items-center justify-center">
          <div className="absolute inset-2 sm:inset-3 rounded-sm border border-light-secondary-container/35" />
          <DoorIslamicRosette />
          <DoorCornerFiligree className="absolute top-2 left-2" />
          <DoorCornerFiligree className="absolute top-2 right-2 rotate-90" />
          <DoorCornerFiligree className="absolute bottom-2 left-2 -rotate-90" />
          <DoorCornerFiligree className="absolute bottom-2 right-2 rotate-180" />
        </div>
      </div>

      {/* Ornate Antique-Gold Door Handle & Knocker Ring flanking the center crest */}
      <div
        aria-hidden="true"
        className={`relative z-10 flex flex-col items-center ${
          isLeft ? 'mr-[124px] sm:mr-[156px]' : 'ml-[124px] sm:ml-[156px]'
        }`}
      >
        <div className="w-7 h-16 sm:w-9 sm:h-20 rounded-full bg-gradient-to-b from-[#9E7834] via-[#F2D28B] to-[#8C6422] border border-[#543A0C]/70 shadow-[0_6px_16px_rgba(15,0,3,0.6)] flex flex-col items-center justify-center gap-1 p-1">
          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#4A000C] border border-[#F2D28B]" />
          <span className="w-4 h-6 sm:w-5 sm:h-8 rounded-full border-[2.5px] border-[#FFF3D1] shadow-inner bg-[#5B0814]/40" />
        </div>
      </div>
    </div>
  );
}

export default function DoorEntranceOverlay() {
  const [phase, setPhase] = useState(() =>
    hasOpenedDoorsThisVisit ? 'done' : 'closed'
  ); // 'closed' | 'opening' | 'greeting' | 'done'

  useEffect(() => {
    if (phase === 'closed') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase]);

  if (phase === 'done') return null;

  const isOpening = phase === 'opening';

  const handleOpen = () => {
    if (phase !== 'closed') return;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    playDoorOpenSound();
    hasOpenedDoorsThisVisit = true;
    setPhase('opening');
    setTimeout(() => {
      setPhase('done');
    }, 3200);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Open wedding invitation doors"
      onClick={handleOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpen();
        }
      }}
      style={{ perspective: '2600px' }}
      className={`fixed inset-0 z-[60] flex overflow-x-clip overflow-y-visible select-none cursor-pointer focus:outline-none ${
        isOpening ? 'pointer-events-none' : ''
      }`}
    >
      {/* Animated Assalamu Alaikum greeting revealed behind the parting doors */}
      {isOpening && (
        <div
          style={{
            animation: 'salamBackdropFade 3200ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
          }}
          className="pointer-events-none absolute inset-0 bg-damask flex flex-col items-center justify-center px-gutter-lg text-center"
        >
          <style>{`
            @keyframes salamBackdropFade {
              0%, 75% { opacity: 1; }
              100% { opacity: 0; }
            }
            @keyframes salamReveal {
              0% { opacity: 0; transform: translateY(12px) scale(0.92); filter: blur(4px); }
              22% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
              78% { opacity: 1; transform: translateY(0) scale(1.02); filter: blur(0); }
              100% { opacity: 0; transform: translateY(-8px) scale(1.04); filter: blur(2px); }
            }
            @keyframes salamLineExpand {
              0% { transform: scaleX(0); opacity: 0; }
              28% { transform: scaleX(1); opacity: 0.75; }
              78% { transform: scaleX(1); opacity: 0.75; }
              100% { transform: scaleX(0.4); opacity: 0; }
            }
          `}</style>
          <div
            style={{ animation: 'salamReveal 2800ms cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
            className="flex flex-col items-center"
          >
            <p
              className="font-arabic text-4xl sm:text-5xl text-light-primary mb-3 drop-shadow-[0_2px_10px_rgba(122,12,26,0.12)]"
              dir="rtl"
              lang="ar"
            >
              اَلسَّلَامُ عَلَيْكُمْ
            </p>
            <span
              aria-hidden="true"
              style={{ animation: 'salamLineExpand 2800ms cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
              className="h-px w-28 bg-accent mb-3 origin-center"
            />
            <p className="font-script text-3xl sm:text-4xl text-light-primary">
              Assalamu Alaikum
            </p>
          </div>
        </div>
      )}

      {/* Warm sunlight atmospheric veil behind the parting doors */}
      <div
        aria-hidden="true"
        style={{
          transition: 'opacity 2800ms cubic-bezier(0.22, 1, 0.36, 1) 300ms',
        }}
        className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-[#2A040A]/55 via-[#FFF6E5]/20 to-[#2A040A]/55 ${
          isOpening ? 'opacity-0' : 'opacity-100'
        }`}
      />

      <DoorPanel side="left" isOpening={isOpening} />
      <DoorPanel side="right" isOpening={isOpening} />

      {/* Center Royal Seal Medallion (unlocks & dissolves gracefully before doors part) */}
      <div
        style={{
          transition:
            'opacity 650ms cubic-bezier(0.22, 1, 0.36, 1), transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className={`absolute inset-0 flex flex-col items-center justify-center px-gutter-lg ${
          isOpening ? 'opacity-0 scale-90' : 'opacity-100 scale-100'
        }`}
      >
        <div className="relative group">
          {!isOpening && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 rounded-full border border-light-secondary-container/60 animate-sound-pulse"
            />
          )}

          <div className="relative rounded-full p-1.5 bg-gradient-to-b from-[#FFFDF9] via-[#FAF0DF] to-[#EDD5AE] border-2 border-accent shadow-[0_14px_44px_rgba(25,0,5,0.65)] transition-transform duration-300 group-hover:scale-[1.03]">
            <div className="w-52 h-52 sm:w-64 sm:h-64 rounded-full bg-damask-rich border border-accent/70 p-4 flex flex-col items-center justify-center text-center gap-1.5">
              <p
                className="font-arabic text-body-lg sm:text-headline-md text-light-primary"
                dir="rtl"
                lang="ar"
              >
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
              <span className="font-label text-[9.5px] uppercase tracking-[0.22em] text-light-secondary">
                Nikah Invitation
              </span>
              <p className="font-script text-[26px] sm:text-[32px] leading-tight text-light-primary pt-0.5">
                Sanah &amp; Ijas
              </p>
              <span className="font-label text-[10px] uppercase tracking-[0.18em] text-light-on-surface-variant">
                April 1, 2027
              </span>

              <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-crimson-damask border border-accent px-4 py-1.5 font-label text-[10px] uppercase tracking-[0.2em] text-light-on-primary shadow-sm">
                <span>Tap To Open</span>
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  auto_awesome
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
