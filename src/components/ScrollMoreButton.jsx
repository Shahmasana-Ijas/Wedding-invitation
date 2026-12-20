import { useEffect, useState } from 'react';

export default function ScrollMoreButton() {
  const [dismissed, setDismissed] = useState(false);
  const [hiding, setHiding] = useState(false);
  const [pastHeroLine, setPastHeroLine] = useState(false);

  useEffect(() => {
    if (dismissed) return;

    const checkHeroPosition = () => {
      const hero = document.getElementById('top');
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const thresholdY = window.innerHeight - 96;
      const hasScrolled = window.scrollY > 24;
      const passedLine =
        rect.bottom <= thresholdY && (hasScrolled || rect.height >= window.innerHeight - 96);
      setPastHeroLine(passedLine);
    };

    checkHeroPosition();
    window.addEventListener('scroll', checkHeroPosition, { passive: true });
    window.addEventListener('resize', checkHeroPosition, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkHeroPosition);
      window.removeEventListener('resize', checkHeroPosition);
    };
  }, [dismissed]);

  if (dismissed) return null;

  const isHidden = hiding || pastHeroLine;

  const handleClick = () => {
    setHiding(true);
    const nextSection = document.getElementById('story');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior: 'smooth' });
    }
    setTimeout(() => {
      setDismissed(true);
    }, 280);
  };

  return (
    <div
      aria-hidden={isHidden}
      className={`scroll-more-pill fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-2rem)] transition-all duration-300 ease-out ${
        isHidden ? 'opacity-0 translate-y-3 pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
    >
      <button
        type="button"
        onClick={handleClick}
        tabIndex={isHidden ? -1 : 0}
        aria-label="Scroll for more"
        className="group rounded-full bg-crimson-damask border-2 border-white/90 ring-1 ring-accent/80 shadow-[0_0_16px_rgba(255,255,255,0.75),0_12px_32px_rgba(74,0,12,0.38)] pl-4 sm:pl-5 pr-2 py-1.5 inline-flex items-center gap-2 sm:gap-3 transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95 hover:shadow-[0_0_20px_rgba(255,255,255,0.85),0_16px_36px_rgba(74,0,12,0.45)] active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <span className="font-label text-[9.5px] min-[360px]:text-[10.5px] leading-4 uppercase tracking-[0.18em] min-[360px]:tracking-[0.24em] text-light-on-primary whitespace-nowrap">
          Scroll For More
        </span>
        <span className="w-7 h-7 rounded-full bg-gradient-to-b from-[#FFFDF9] to-[#F3DFBC] border border-accent inline-flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-105">
          <svg
            viewBox="0 0 24 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-3.5 h-3 text-light-primary animate-chevron-float"
            aria-hidden="true"
          >
            <path d="M5 4l7 6 7-6" />
            <path d="M5 10l7 6 7-6" />
          </svg>
        </span>
      </button>
    </div>
  );
}
