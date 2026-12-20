import { useEffect, useRef, useState } from 'react';
import weddingAudio from '../wedding.mpeg';

const START_OFFSET_SECONDS = 12;

const WAVE_BARS = [
  { delay: '0ms', duration: '780ms' },
  { delay: '180ms', duration: '640ms' },
  { delay: '320ms', duration: '860ms' },
  { delay: '120ms', duration: '700ms' },
  { delay: '260ms', duration: '820ms' },
];

export default function WeddingAudioPlayer() {
  const audioRef = useRef(null);
  const toggleBtnRef = useRef(null);
  const hasInteractedRef = useRef(false);
  const hasStartedPlaybackRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const ensureStartOffset = (audio) => {
    if (!hasStartedPlaybackRef.current || audio.currentTime < START_OFFSET_SECONDS) {
      try {
        audio.currentTime = START_OFFSET_SECONDS;
      } catch {
        // Ignore seek error if metadata isn't ready yet
      }
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.7;

    const handleLoadedMetadata = () => {
      if (!hasStartedPlaybackRef.current && audio.duration > START_OFFSET_SECONDS) {
        audio.currentTime = START_OFFSET_SECONDS;
      }
    };

    const handleFirstClick = async (e) => {
      if (hasInteractedRef.current) return;
      if (toggleBtnRef.current?.contains(e.target)) return;
      hasInteractedRef.current = true;
      try {
        ensureStartOffset(audio);
        await audio.play();
        if (!hasStartedPlaybackRef.current && audio.currentTime < START_OFFSET_SECONDS) {
          audio.currentTime = START_OFFSET_SECONDS;
        }
        hasStartedPlaybackRef.current = true;
        setIsPlaying(true);
      } catch {
        hasInteractedRef.current = false;
      }
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    document.addEventListener('click', handleFirstClick);
    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      document.removeEventListener('click', handleFirstClick);
    };
  }, []);

  const toggleAudio = async (e) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    hasInteractedRef.current = true;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        if (!hasStartedPlaybackRef.current) {
          ensureStartOffset(audio);
        }
        await audio.play();
        if (!hasStartedPlaybackRef.current && audio.currentTime < START_OFFSET_SECONDS) {
          audio.currentTime = START_OFFSET_SECONDS;
        }
        hasStartedPlaybackRef.current = true;
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleEnded = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.currentTime = START_OFFSET_SECONDS;
      await audio.play();
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={weddingAudio} preload="auto" onEnded={handleEnded} />

      <div className="fixed top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] sm:top-[max(1.25rem,env(safe-area-inset-top))] sm:right-[max(1.25rem,env(safe-area-inset-right))] z-50">
        {isPlaying && (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full border border-white/85 animate-sound-pulse"
            />
            <span
              aria-hidden="true"
              style={{ animationDelay: '1000ms' }}
              className="pointer-events-none absolute inset-0 rounded-full border border-white/55 animate-sound-pulse"
            />
          </>
        )}

        <button
          ref={toggleBtnRef}
          type="button"
          onClick={toggleAudio}
          aria-label={isPlaying ? 'Mute wedding music' : 'Play wedding music'}
          title={isPlaying ? 'Mute music' : 'Play music'}
          className="relative w-11 h-11 rounded-full bg-crimson-damask border-2 border-white/90 ring-1 ring-accent/75 shadow-[0_0_12px_rgba(255,255,255,0.75),0_6px_22px_rgba(74,0,12,0.34)] text-light-on-primary inline-flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95 hover:shadow-[0_0_16px_rgba(255,255,255,0.85),0_10px_26px_rgba(74,0,12,0.42)] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {isPlaying ? (
            <span
              aria-hidden="true"
              className="flex items-end justify-center gap-[2.5px] h-4"
            >
              {WAVE_BARS.map((bar, index) => (
                <span
                  key={index}
                  style={{
                    animationDelay: bar.delay,
                    animationDuration: bar.duration,
                  }}
                  className="w-[2.5px] h-4 rounded-full bg-light-on-primary animate-sound-wave"
                />
              ))}
            </span>
          ) : (
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              volume_off
            </span>
          )}
        </button>
      </div>
    </>
  );
}
