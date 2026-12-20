import { useEffect, useRef, useState } from 'react';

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

    // 1. Soft metallic clink as the heavy brass flap lifts UP off the staple loop
    const flapOsc = ctx.createOscillator();
    const flapGain = ctx.createGain();
    flapOsc.type = 'triangle';
    flapOsc.frequency.setValueAtTime(1040, now);
    flapOsc.frequency.exponentialRampToValueAtTime(520, now + 0.1);
    flapGain.gain.setValueAtTime(0.3, now);
    flapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    flapOsc.connect(flapGain);
    flapGain.connect(ctx.destination);
    flapOsc.start(now);
    flapOsc.stop(now + 0.12);

    // 2. Filtered metallic scrape as the brass rod slides RIGHT through the 4 brackets
    const slideStart = now + 0.3;
    const slideDuration = 0.62;
    const bufferSize = Math.floor(ctx.sampleRate * slideDuration);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const noiseData = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      noiseData[i] = Math.random() * 2 - 1;
    }
    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;

    const scrapeFilter = ctx.createBiquadFilter();
    scrapeFilter.type = 'bandpass';
    scrapeFilter.frequency.setValueAtTime(1550, slideStart);
    scrapeFilter.frequency.linearRampToValueAtTime(2250, slideStart + slideDuration * 0.55);
    scrapeFilter.frequency.linearRampToValueAtTime(1250, slideStart + slideDuration);
    scrapeFilter.Q.setValueAtTime(4.8, slideStart);

    const scrapeGain = ctx.createGain();
    scrapeGain.gain.setValueAtTime(0.001, slideStart);
    scrapeGain.gain.linearRampToValueAtTime(0.18, slideStart + 0.08);
    scrapeGain.gain.linearRampToValueAtTime(0.16, slideStart + slideDuration - 0.1);
    scrapeGain.gain.exponentialRampToValueAtTime(0.001, slideStart + slideDuration);

    noiseSource.connect(scrapeFilter);
    scrapeFilter.connect(scrapeGain);
    scrapeGain.connect(ctx.destination);
    noiseSource.start(slideStart);
    noiseSource.stop(slideStart + slideDuration + 0.02);

    // 3. Solid brass stop-clack as the flap collar hits the middle bracket (B2)
    const stopTime = slideStart + slideDuration;
    const stopOsc = ctx.createOscillator();
    const stopGain = ctx.createGain();
    stopOsc.type = 'triangle';
    stopOsc.frequency.setValueAtTime(680, stopTime);
    stopOsc.frequency.exponentialRampToValueAtTime(150, stopTime + 0.1);
    stopGain.gain.setValueAtTime(0.42, stopTime);
    stopGain.gain.exponentialRampToValueAtTime(0.001, stopTime + 0.12);
    stopOsc.connect(stopGain);
    stopGain.connect(ctx.destination);
    stopOsc.start(stopTime);
    stopOsc.stop(stopTime + 0.13);

    // 4. Gravity drop tap as the released flap settles against the door
    const dropTime = now + 1.09;
    const dropOsc = ctx.createOscillator();
    const dropGain = ctx.createGain();
    dropOsc.type = 'triangle';
    dropOsc.frequency.setValueAtTime(860, dropTime);
    dropOsc.frequency.exponentialRampToValueAtTime(260, dropTime + 0.07);
    dropGain.gain.setValueAtTime(0.24, dropTime);
    dropGain.gain.exponentialRampToValueAtTime(0.001, dropTime + 0.08);
    dropOsc.connect(dropGain);
    dropGain.connect(ctx.destination);
    dropOsc.start(dropTime);
    dropOsc.stop(dropTime + 0.09);

    // 5. Audible wooden door creak + heavy swing synced to the doors parting (starts ~1.36s)
    const doorStart = now + 1.36;
    const duration = 2.2;
    const creakOsc = ctx.createOscillator();
    const creakFilter = ctx.createBiquadFilter();
    const creakGain = ctx.createGain();

    creakOsc.type = 'sawtooth';
    creakOsc.frequency.setValueAtTime(190, doorStart);
    creakOsc.frequency.linearRampToValueAtTime(290, doorStart + 0.73);
    creakOsc.frequency.linearRampToValueAtTime(155, doorStart + 1.73);

    creakFilter.type = 'bandpass';
    creakFilter.frequency.setValueAtTime(520, doorStart);
    creakFilter.frequency.linearRampToValueAtTime(880, doorStart + 0.78);
    creakFilter.frequency.linearRampToValueAtTime(380, doorStart + duration);
    creakFilter.Q.setValueAtTime(6, doorStart);

    creakGain.gain.setValueAtTime(0.001, doorStart);
    creakGain.gain.linearRampToValueAtTime(0.28, doorStart + 0.25);
    creakGain.gain.linearRampToValueAtTime(0.18, doorStart + 1.2);
    creakGain.gain.exponentialRampToValueAtTime(0.001, doorStart + duration);

    creakOsc.connect(creakFilter);
    creakFilter.connect(creakGain);
    creakGain.connect(ctx.destination);
    creakOsc.start(doorStart);
    creakOsc.stop(doorStart + duration);

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 4100);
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

function AldropBracket({ cx, cy = 24, idPrefix = 'r' }) {
  return (
    <g>
      {/* Screw plate with rounded top & bottom ears */}
      <rect
        x={cx - 6.5}
        y={cy - 16}
        width="13"
        height="32"
        rx="3.2"
        fill={`url(#${idPrefix}AldropBracketGold)`}
        stroke="#4D3208"
        strokeWidth="1"
      />
      {/* Top & bottom screw heads */}
      <circle cx={cx} cy={cy - 11} r="1.8" fill="#3B2305" stroke="#F8E2A6" strokeWidth="0.5" />
      <circle cx={cx} cy={cy + 11} r="1.8" fill="#3B2305" stroke="#F8E2A6" strokeWidth="0.5" />
      {/* Dark socket bore behind the rod */}
      <rect x={cx - 7.5} y={cy - 6} width="15" height="12" rx="2.5" fill="rgba(26,4,8,0.68)" />
    </g>
  );
}

function AldropBracketArch({ cx, cy = 24, idPrefix = 'r' }) {
  return (
    <g>
      {/* Raised arched brass collar wrapping OVER the sliding rod */}
      <rect
        x={cx - 5.6}
        y={cy - 7}
        width="11.2"
        height="14"
        rx="2.6"
        fill={`url(#${idPrefix}AldropCollarGold)`}
        stroke="#4A2F08"
        strokeWidth="0.95"
      />
      <line
        x1={cx - 3.8}
        y1={cy - 4.2}
        x2={cx + 3.8}
        y2={cy - 4.2}
        stroke="#FFF8E2"
        strokeWidth="0.95"
        strokeOpacity="0.82"
      />
    </g>
  );
}

/* Mounted physically on the LEFT door — swings open in 3D WITH the left door */
function LeftDoorCatchBracket() {
  return (
    <div
      aria-hidden="true"
      style={{ transform: 'translateZ(6px)' }}
      className="pointer-events-none absolute right-0 top-[calc(50%+min(126px,26dvh))] sm:top-[calc(50%+min(148px,28dvh))] h-[clamp(50px,15vw,96px)] max-h-[18dvh] aspect-[70/84] z-10 overflow-visible"
    >
      <svg
        viewBox="0 0 70 84"
        fill="none"
        className="w-full h-full drop-shadow-[0_6px_12px_rgba(14,0,2,0.72)] overflow-visible"
      >
        <defs>
          <linearGradient id="lAldropBracketGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FCE6A8" />
            <stop offset="45%" stopColor="#CFA04A" />
            <stop offset="100%" stopColor="#7C5417" />
          </linearGradient>
          <linearGradient id="lAldropCollarGold" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF2CB" />
            <stop offset="42%" stopColor="#DFB35E" />
            <stop offset="100%" stopColor="#754F14" />
          </linearGradient>
        </defs>
        {/* Catch bracket bolted 40 units left of the seam (x = 70 - 40 = 30) */}
        <AldropBracket cx={30} cy={24} idPrefix="l" />
        {/* Empty dark keeper loop rim visible once the rod pulls right */}
        <rect x="24.5" y="19.5" width="11" height="9" rx="2.2" fill="#2A0308" stroke="#A67A2D" strokeWidth="1" />
        <line x1="27" y1="21.5" x2="33" y2="21.5" stroke="#FCE8AE" strokeWidth="0.7" strokeOpacity="0.6" />
      </svg>
    </div>
  );
}

/* Mounted physically on the RIGHT door — 3 brackets, staple loop, sliding rod, and 3D hinged flap all swing open WITH the right door */
function RightDoorAldropHardware({ isUnlocked, isUnlocking }) {
  return (
    <div
      aria-hidden="true"
      style={{ transform: 'translateZ(8px)' }}
      className="pointer-events-none absolute left-0 top-[calc(50%+min(126px,26dvh))] sm:top-[calc(50%+min(148px,28dvh))] h-[clamp(50px,15vw,96px)] max-h-[18dvh] aspect-[198/84] z-20 overflow-visible"
    >
      {/* Layer 1: Fixed brackets back plates, staple loop, sliding brass rod, and front bracket arches */}
      <svg
        viewBox="0 0 198 84"
        fill="none"
        className="w-full h-full drop-shadow-[0_8px_16px_rgba(14,0,2,0.72)] overflow-visible"
      >
        <defs>
          <linearGradient id="rAldropRodGold" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8F651F" />
            <stop offset="28%" stopColor="#FFF5D6" />
            <stop offset="52%" stopColor="#E4BA66" />
            <stop offset="82%" stopColor="#946820" />
            <stop offset="100%" stopColor="#5E3E0B" />
          </linearGradient>
          <linearGradient id="rAldropBracketGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FCE6A8" />
            <stop offset="45%" stopColor="#CFA04A" />
            <stop offset="100%" stopColor="#7C5417" />
          </linearGradient>
          <linearGradient id="rAldropCollarGold" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF2CB" />
            <stop offset="42%" stopColor="#DFB35E" />
            <stop offset="100%" stopColor="#754F14" />
          </linearGradient>
          <radialGradient id="rAldropKnobGold" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFF8E2" />
            <stop offset="45%" stopColor="#E3B660" />
            <stop offset="100%" stopColor="#6E4A10" />
          </radialGradient>
        </defs>

        {/* Three fixed mounting brackets bolted to the RIGHT door: B3 (inner), B2 (mid), B1 (outer) */}
        <AldropBracket cx={16} cy={24} idPrefix="r" />
        <AldropBracket cx={116} cy={24} idPrefix="r" />
        <AldropBracket cx={142} cy={24} idPrefix="r" />

        {/* Fixed vertical brass staple loop bolted to the RIGHT door directly under the locked flap slot (cx = 36) */}
        <g>
          <rect
            x="30"
            y="49"
            width="12"
            height="18"
            rx="3"
            fill="url(#rAldropBracketGold)"
            stroke="#4D3208"
            strokeWidth="0.9"
          />
          <ellipse
            cx="36"
            cy="58"
            rx="3.4"
            ry="5.8"
            fill="#2E0208"
            stroke="#F4D790"
            strokeWidth="2.1"
          />
        </g>

        {/* Sliding Horizontal Brass Rod (locked: -52..148 across seam into left catch bracket; unlocked: +8..208 completely clear of seam!) */}
        <g
          style={{
            transform: isUnlocked ? 'translateX(60px)' : 'translateX(0px)',
            transition: isUnlocked
              ? 'transform 640ms cubic-bezier(0.32, 0.08, 0.18, 1) 300ms'
              : 'none',
          }}
        >
          {/* Cylindrical rod shadow on door */}
          <rect x="-52" y="21.5" width="200" height="9" rx="4.5" fill="rgba(16,0,3,0.38)" />
          {/* Main cylindrical brass rod */}
          <rect
            x="-52"
            y="19.5"
            width="200"
            height="9"
            rx="4.5"
            fill="url(#rAldropRodGold)"
            stroke="#4F3409"
            strokeWidth="0.95"
          />
          {/* Specular top highlight along rod */}
          <line
            x1="-47"
            y1="22"
            x2="143"
            y2="22"
            stroke="#FFFDF2"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeOpacity="0.82"
          />
          {/* Left rounded brass tip (enters Left Catch Bracket when locked) */}
          <circle
            cx="-52"
            cy="24"
            r="4.5"
            fill="url(#rAldropKnobGold)"
            stroke="#4A3008"
            strokeWidth="0.9"
          />
          {/* Right turned brass end knob */}
          <circle
            cx="148"
            cy="24"
            r="5.2"
            fill="url(#rAldropKnobGold)"
            stroke="#4A3008"
            strokeWidth="0.95"
          />
        </g>

        {/* Front arched collars of B3, B2, B1 over the rod for true 3D pass-through */}
        <AldropBracketArch cx={16} cy={24} idPrefix="r" />
        <AldropBracketArch cx={116} cy={24} idPrefix="r" />
        <AldropBracketArch cx={142} cy={24} idPrefix="r" />

        {/* Subtle golden glint at the seam the moment the rod clears it */}
        {isUnlocking && (
          <line
            x1="0"
            y1="6"
            x2="0"
            y2="46"
            stroke="#FFF0B8"
            strokeWidth="2.4"
            strokeLinecap="round"
            style={{
              animation: 'aldropSeamGlowRight 580ms cubic-bezier(0.22, 1, 0.36, 1) 760ms both',
            }}
          />
        )}
      </svg>

      {/* Layer 2: True 3D-hinged Brass Flap sliding inside the unobstructed bay (B3 -> B2) */}
      <div
        style={{
          transform: isUnlocked ? 'translateX(30.303%)' : 'translateX(0%)',
          transition: isUnlocked
            ? 'transform 640ms cubic-bezier(0.32, 0.08, 0.18, 1) 300ms'
            : 'none',
        }}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Locked center x=36 (left edge 26, width 20) over rod centerline y=24 */}
        <div
          style={{
            left: '13.131%',
            width: '10.101%',
            top: '21.428%',
            height: '66.666%',
            perspective: '240px',
          }}
          className="absolute"
        >
          {/* Dynamic cast shadow onto the door that pulls away & softens when flap lifts */}
          <div
            style={
              isUnlocking
                ? { animation: 'aldropFlapShadow 1300ms cubic-bezier(0.28, 0.08, 0.2, 1) both' }
                : undefined
            }
            className="absolute inset-x-[4%] top-[18%] bottom-[4%] rounded-[3px] bg-black/45 blur-[2px]"
          />

          {/* 3D hinged engraved brass plate pivoting cleanly around the horizontal rod */}
          <div
            style={{
              transformOrigin: 'center 10%',
              transformStyle: 'preserve-3d',
              animation: isUnlocking
                ? 'aldropFlap3D 1300ms cubic-bezier(0.28, 0.08, 0.22, 1) both'
                : 'none',
            }}
            className="relative w-full h-full"
          >
            <svg viewBox="0 0 20 56" fill="none" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="rFlapPlateGold" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#A97A2E" />
                  <stop offset="24%" stopColor="#FFF0C6" />
                  <stop offset="56%" stopColor="#DEB15D" />
                  <stop offset="86%" stopColor="#AE7F30" />
                  <stop offset="100%" stopColor="#6D490E" />
                </linearGradient>
              </defs>
              {/* Wrapped cylindrical collar clutching the rod */}
              <rect
                x="0.5"
                y="0.5"
                width="19"
                height="12"
                rx="3"
                fill="url(#rAldropCollarGold)"
                stroke="#4A2F08"
                strokeWidth="1"
              />
              {/* Engraved hanging flat brass plate */}
              <rect
                x="1"
                y="10"
                width="18"
                height="44"
                rx="2.2"
                fill="url(#rFlapPlateGold)"
                stroke="#4A2F08"
                strokeWidth="1"
              />
              {/* Delicate etched inner frame */}
              <rect
                x="3.3"
                y="12.5"
                width="13.4"
                height="39"
                rx="1.5"
                stroke="#6A460D"
                strokeWidth="0.7"
                strokeDasharray="1.8 1.5"
              />
              {/* Engraved diamond/petal motif */}
              <path
                d="M10 17 C13 20, 13 24, 10 27 C7 24, 7 20, 10 17 Z"
                fill="#754F14"
                fillOpacity="0.4"
                stroke="#FFF2CB"
                strokeWidth="0.6"
              />
              {/* Vertical slotted eye cutout (rests over the fixed staple loop when locked) */}
              <rect
                x="6.8"
                y="34"
                width="6.4"
                height="13.5"
                rx="3.2"
                fill="#2E0208"
                stroke="#533609"
                strokeWidth="0.9"
              />
              {/* Brass staple tip peeking through the slot while locked */}
              {!isUnlocked && (
                <ellipse
                  cx="10"
                  cy="40.2"
                  rx="2.1"
                  ry="4.4"
                  fill="none"
                  stroke="#F4D790"
                  strokeWidth="1.5"
                />
              )}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function DoorPanel({ side, isUnlocking, isOpening }) {
  const isLeft = side === 'left';
  const isUnlocked = isUnlocking || isOpening;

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
          'transform 4000ms cubic-bezier(0.42, 0, 0.14, 1) 120ms, opacity 950ms ease 3250ms',
        willChange: 'transform, opacity',
      }}
      className={`relative w-1/2 h-full bg-crimson-damask flex items-center overflow-visible ${
        isLeft
          ? 'z-10 justify-end border-r-2 border-accent shadow-[16px_0_50px_rgba(20,0,4,0.65),inset_-24px_0_48px_rgba(20,0,4,0.5)]'
          : 'z-20 justify-start border-l-2 border-accent shadow-[-16px_0_50px_rgba(20,0,4,0.65),inset_24px_0_48px_rgba(20,0,4,0.5)]'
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
          isLeft
            ? 'mr-[min(124px,31vw)] sm:mr-[min(156px,24vw)]'
            : 'ml-[min(124px,31vw)] sm:ml-[min(156px,24vw)]'
        }`}
      >
        <div
          className={`w-7 h-16 sm:w-9 sm:h-20 rounded-full bg-gradient-to-b from-[#9E7834] via-[#F2D28B] to-[#8C6422] border border-[#543A0C]/70 flex flex-col items-center justify-center gap-1 p-1 transition-shadow duration-300 ${
            isUnlocked
              ? 'shadow-[0_6px_18px_rgba(15,0,3,0.6),0_0_14px_rgba(255,228,150,0.45)]'
              : 'shadow-[0_6px_16px_rgba(15,0,3,0.6)]'
          }`}
        >
          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#4A000C] border border-[#F2D28B]" />
          <span className="w-4 h-6 sm:w-5 sm:h-8 rounded-full border-[2.5px] border-[#FFF3D1] shadow-inner bg-[#5B0814]/40" />
        </div>
      </div>

      {/* Physical Brass Aldrop Hardware bolted directly to each door leaf (swings in 3D with the doors!) */}
      {isLeft ? (
        <LeftDoorCatchBracket />
      ) : (
        <RightDoorAldropHardware isUnlocked={isUnlocked} isUnlocking={isUnlocking} />
      )}
    </div>
  );
}

export default function DoorEntranceOverlay() {
  const [phase, setPhase] = useState(() =>
    hasOpenedDoorsThisVisit ? 'done' : 'closed'
  ); // 'closed' | 'unlocking' | 'opening' | 'done'
  const timersRef = useRef([]);

  useEffect(() => {
    if (phase === 'closed' || phase === 'unlocking') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  if (phase === 'done') return null;

  const isUnlocking = phase === 'unlocking';
  const isOpening = phase === 'opening';
  const isUnlocked = isUnlocking || isOpening;

  const handleOpen = () => {
    if (phase !== 'closed') return;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    playDoorOpenSound();
    hasOpenedDoorsThisVisit = true;
    setPhase('unlocking');

    // After the physical 3D aldrop lift -> slide right -> drop completes (~1320ms), part the doors
    const openTimer = setTimeout(() => {
      setPhase('opening');
    }, 1320);
    const doneTimer = setTimeout(() => {
      setPhase('done');
    }, 1320 + 3200);
    timersRef.current = [openTimer, doneTimer];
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
        isUnlocked ? 'pointer-events-none' : ''
      }`}
    >
      <style>{`
        @keyframes aldropFlap3D {
          0% { transform: rotateX(0deg); }
          22% { transform: rotateX(66deg); }
          72% { transform: rotateX(58deg); }
          85% { transform: rotateX(-11deg); }
          93% { transform: rotateX(5deg); }
          100% { transform: rotateX(0deg); }
        }
        @keyframes aldropFlapShadow {
          0% { opacity: 0.72; transform: translateY(0) scaleY(1); }
          22% { opacity: 0.25; transform: translateY(10px) scaleY(0.55); }
          72% { opacity: 0.28; transform: translateY(8px) scaleY(0.6); }
          85% { opacity: 0.78; transform: translateY(0) scaleY(1.04); }
          100% { opacity: 0.72; transform: translateY(0) scaleY(1); }
        }
        @keyframes aldropSeamGlowRight {
          0% { opacity: 0; }
          40% { opacity: 0.95; }
          100% { opacity: 0; }
        }
        @keyframes unlockRingWave {
          0% { transform: scale(0.96); opacity: 0.9; }
          100% { transform: scale(1.24); opacity: 0; }
        }
        @keyframes medallionUnlockPulse {
          0% { transform: scale(1); }
          35% { transform: scale(1.03); }
          100% { transform: scale(1); }
        }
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

      {/* Animated Assalamu Alaikum greeting revealed behind the parting doors */}
      {isOpening && (
        <div
          style={{
            animation: 'salamBackdropFade 3200ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
          }}
          className="pointer-events-none absolute inset-0 bg-damask flex flex-col items-center justify-center px-gutter-lg text-center"
        >
          <div
            style={{ animation: 'salamReveal 2800ms cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
            className="flex flex-col items-center"
          >
            <p
              className="font-arabic text-[clamp(1.75rem,7vw,3rem)] text-light-primary mb-3 drop-shadow-[0_2px_10px_rgba(122,12,26,0.12)]"
              dir="rtl"
              lang="ar"
            >
              اَلسَّلَامُ عَلَيْكُمْ
            </p>
            <span
              aria-hidden="true"
              style={{ animation: 'salamLineExpand 2800ms cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
              className="h-px w-24 sm:w-28 bg-accent mb-3 origin-center"
            />
            <p className="font-script text-[clamp(1.65rem,6vw,2.5rem)] text-light-primary">
              Assalamu Alaikum
            </p>
          </div>
        </div>
      )}

      {/* Warm sunlight atmospheric veil behind the parting doors */}
      <div
        aria-hidden="true"
        style={{
          transition: 'opacity 2800ms cubic-bezier(0.22, 1, 0.36, 1) 200ms',
        }}
        className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-[#2A040A]/55 via-[#FFF6E5]/20 to-[#2A040A]/55 ${
          isOpening ? 'opacity-0' : 'opacity-100'
        }`}
      />

      <DoorPanel side="left" isUnlocking={isUnlocking} isOpening={isOpening} />
      <DoorPanel side="right" isUnlocking={isUnlocking} isOpening={isOpening} />

      {/* Center Royal Seal Medallion (unlocks & dissolves gracefully before doors part) */}
      <div
        style={{
          transition:
            'opacity 650ms cubic-bezier(0.22, 1, 0.36, 1), transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className={`absolute inset-0 z-30 flex flex-col items-center justify-center px-gutter-lg ${
          isOpening ? 'opacity-0 scale-90' : 'opacity-100 scale-100'
        }`}
      >
        <div
          className="relative group"
          style={
            isUnlocking
              ? { animation: 'medallionUnlockPulse 650ms cubic-bezier(0.22, 1, 0.36, 1) both' }
              : undefined
          }
        >
          {!isUnlocked && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 rounded-full border border-light-secondary-container/60 animate-sound-pulse"
            />
          )}

          {isUnlocking && (
            <span
              aria-hidden="true"
              style={{
                animation: 'unlockRingWave 750ms cubic-bezier(0.22, 1, 0.36, 1) 120ms both',
              }}
              className="pointer-events-none absolute -inset-2 rounded-full border-2 border-[#FFE6A3] shadow-[0_0_24px_rgba(255,230,163,0.65)]"
            />
          )}

          <div
            className={`relative rounded-full p-1.5 bg-gradient-to-b from-[#FFFDF9] via-[#FAF0DF] to-[#EDD5AE] border-2 border-accent transition-all duration-300 group-hover:scale-[1.03] ${
              isUnlocking
                ? 'shadow-[0_14px_44px_rgba(25,0,5,0.65),0_0_36px_rgba(255,228,150,0.65)]'
                : 'shadow-[0_14px_44px_rgba(25,0,5,0.65)]'
            }`}
          >
            <div className="w-[min(16rem,62vw,48dvh)] h-[min(16rem,62vw,48dvh)] min-w-[176px] min-h-[176px] rounded-full bg-damask-rich border border-accent/70 p-3 sm:p-4 flex flex-col items-center justify-center text-center gap-1 sm:gap-1.5">
              <p
                className="font-arabic text-[clamp(0.95rem,4.2vw,1.375rem)] leading-snug text-light-primary"
                dir="rtl"
                lang="ar"
              >
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
              <span className="font-label text-[clamp(8px,2.2vw,9.5px)] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-light-secondary">
                Wedding Invitation
              </span>
              <p className="font-script text-[clamp(1.35rem,6vw,2rem)] leading-tight text-light-primary pt-0.5">
                Sanah &amp; Ijas
              </p>
              <span className="font-label text-[clamp(8.5px,2.4vw,10px)] uppercase tracking-[0.15em] sm:tracking-[0.18em] text-light-on-surface-variant">
                April 1, 2027
              </span>

              <span
                className={`mt-1.5 sm:mt-2 inline-flex items-center gap-1 sm:gap-1.5 rounded-full border border-accent px-3 sm:px-4 py-1 sm:py-1.5 font-label text-[clamp(8.5px,2.4vw,10px)] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-light-on-primary shadow-sm transition-colors duration-300 whitespace-nowrap ${
                  isUnlocked
                    ? 'bg-[#8F1B2C] shadow-[0_0_16px_rgba(255,228,150,0.55)]'
                    : 'bg-crimson-damask'
                }`}
              >
                <span>{isUnlocked ? 'Unlocked' : 'Tap To Open'}</span>
                <span
                  className="material-symbols-outlined text-[13px] sm:text-[14px] transition-transform duration-300"
                  aria-hidden="true"
                >
                  {isUnlocked ? 'lock_open' : 'lock'}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
