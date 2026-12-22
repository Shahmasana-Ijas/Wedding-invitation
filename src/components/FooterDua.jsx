import { WITH_LOVE_COUPLES, WITH_LOVE_MEMBERS, WITH_LOVE_TITLE } from '../data/weddingData';
import ScrollReveal from './ScrollReveal';

export default function FooterDua() {
  return (
    <footer
      id="dua"
      className="relative bg-crimson-damask text-light-on-primary pt-section-sm pb-[max(3rem,calc(env(safe-area-inset-bottom)+2rem))] lg:pt-section-lg lg:pb-[max(4rem,calc(env(safe-area-inset-bottom)+2.5rem))] px-4 sm:px-gutter-lg lg:px-gutter-xl text-center border-t border-accent"
    >
      <ScrollReveal
        variant="fade-up"
        delay={80}
        className="max-w-3xl mx-auto"
        innerClassName="flex flex-col items-center gap-gutter-sm lg:gap-gutter-md"
      >
        <p className="font-arabic text-[clamp(1.2rem,5vw,1.875rem)] text-light-on-primary break-words" dir="rtl" lang="ar">
          بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
        </p>
        <p
          data-design-text-token="body-lg"
          className="hidden lg:block font-body italic text-body-lg text-light-on-primary-container max-w-prose"
        >
          “May Allah bless you both, shower His blessings upon you, and unite you in goodness.”
        </p>
        <p className="font-script text-display-lg-mobile lg:text-display-lg text-light-on-primary pt-1 lg:pt-gutter-sm">
          Shahma Sanah &amp; Muhammed Ijas
        </p>
        <span
          data-design-text-token="label-sm"
          className="font-label text-[11px] lg:text-label-sm uppercase tracking-[0.14em] text-light-on-primary-container"
        >
          <span className="lg:hidden">Apr 1, 2027 · 11:00 AM · KMK Auditorium</span>
          <span className="hidden lg:inline">
            Thursday, April 1, 2027 · 11:00 AM · KMK Auditorium, Karakkuthangadi
          </span>
        </span>

        {/* With Love (Sneha poorvam) */}
        <div className="w-full max-w-3xl pt-gutter-sm flex flex-col items-center gap-1.5">
          <div className="w-full flex items-center justify-center gap-gutter-sm">
            <span className="h-px w-12 sm:w-16 bg-accent/50" aria-hidden="true" />
            <svg
              aria-hidden="true"
              width="8"
              height="8"
              viewBox="0 0 16 16"
              className="text-light-secondary-container"
            >
              <rect x="5" y="5" width="6" height="6" transform="rotate(45 8 8)" fill="currentColor" />
            </svg>
            <span className="h-px w-12 sm:w-16 bg-accent/50" aria-hidden="true" />
          </div>

          <span className="font-label text-[9.5px] leading-3 uppercase tracking-[0.22em] text-light-secondary-container pt-1">
            {WITH_LOVE_TITLE}
          </span>

          <div className="flex flex-col items-center gap-1">
            {/* Balanced rows on mobile (2+2+1) and wrapping cleanly on larger screens */}
            <div className="font-body text-[11px] lg:text-[11.5px] leading-4 text-light-on-primary/90 flex flex-col items-center justify-center gap-y-0.5 md:flex-row md:flex-wrap md:gap-x-2">
              <div className="flex items-center justify-center gap-1.5 sm:gap-2">
                <span>{WITH_LOVE_COUPLES[0]}</span>
                <span className="text-light-secondary-container/70" aria-hidden="true">·</span>
                <span>{WITH_LOVE_COUPLES[1]}</span>
              </div>
              <span className="hidden md:inline text-light-secondary-container/70" aria-hidden="true">·</span>
              <div className="flex items-center justify-center gap-1.5 sm:gap-2">
                <span>{WITH_LOVE_COUPLES[2]}</span>
                <span className="text-light-secondary-container/70" aria-hidden="true">·</span>
                <span>{WITH_LOVE_COUPLES[3]}</span>
              </div>
              {WITH_LOVE_COUPLES.slice(4).map((couple) => (
                <div key={couple} className="flex items-center justify-center gap-1.5 sm:gap-2">
                  <span className="hidden md:inline text-light-secondary-container/70" aria-hidden="true">·</span>
                  <span>{couple}</span>
                </div>
              ))}
            </div>

            <p className="font-body text-[10.5px] lg:text-[11px] leading-4 text-light-on-primary-container/85 flex flex-wrap items-center justify-center gap-x-1.5 sm:gap-x-2 gap-y-0.5 pt-0.5">
              {WITH_LOVE_MEMBERS.map((person, index) => (
                <span key={person} className="inline-flex items-center gap-1.5 sm:gap-2">
                  <span>{person}</span>
                  {index < WITH_LOVE_MEMBERS.length - 1 && (
                    <span className="text-light-secondary-container/60" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* Website Invitation Credit & WhatsApp Contact */}
      <div className="mt-8 pt-4 border-t border-accent/20 max-w-md mx-auto flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2">
        <span className="font-label text-[10px] uppercase tracking-[0.14em] text-light-on-primary-container/75">
          Need a website like this?
        </span>
        <a
          href="https://wa.me/918590844581?text=Hi%2C%20I%20would%20like%20to%20create%20a%20wedding%20website%20invitation%20like%20this."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-light-secondary-container/45 bg-black/20 hover:bg-black/35 hover:border-light-secondary-container transition-colors font-label text-[10.5px] uppercase tracking-[0.12em] text-light-secondary-container"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-3.5 h-3.5 shrink-0"
          >
            <path d="M12.03 2C6.51 2 2.04 6.47 2.04 11.99c0 1.76.46 3.48 1.34 5L2 22l5.15-1.35a9.94 9.94 0 0 0 4.88 1.28h.01c5.52 0 9.99-4.47 9.99-9.99C22.03 6.47 17.55 2 12.03 2Zm5.81 14.19c-.25.7-1.44 1.34-1.99 1.42-.51.08-1.16.11-1.87-.12-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.94-4.3-5.09-4.5-.15-.2-1.22-1.62-1.22-3.09s.77-2.19 1.04-2.49c.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.12.08.72-.17 1.42Z" />
          </svg>
          <span>Contact</span>
        </a>
      </div>
    </footer>
  );
}
