import { ARCH_IMAGE_URL } from '../data/weddingData';
import ScrollReveal from './ScrollReveal';

export default function HeroSection() {
  return (
    <section
      id="top"
      className="bg-damask-rich pt-[max(3.5rem,calc(env(safe-area-inset-top)+2.75rem))] pb-20 sm:py-section-sm lg:py-section-lg px-4 sm:px-gutter-lg lg:px-gutter-xl border-b border-accent"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-center">
        {/* Bismillah, Couple & Parents, Date Callout */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left gap-gutter-md lg:gap-gutter-lg min-w-0">
          <ScrollReveal
            variant="fade-up"
            innerClassName="flex flex-col items-center lg:items-start gap-gutter-sm lg:gap-gutter-md"
          >
            <p
              className="font-arabic text-[clamp(1.3rem,5.4vw,1.875rem)] text-light-primary lg:text-left"
              dir="rtl"
              lang="ar"
            >
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
            <span
              data-design-text-token="label-sm"
              className="font-label text-[10.5px] min-[360px]:text-label-sm uppercase tracking-[0.14em] text-light-secondary"
            >
              <span className="lg:hidden">With the Blessings of Allah</span>
              <span className="hidden lg:inline">With the Blessings of Allah · Nikah Invitation</span>
            </span>
          </ScrollReveal>

          {/* Mobile-only Frameless Watercolor Wedding Portrait */}
          <ScrollReveal
            variant="scale-in"
            delay={100}
            className="w-full max-w-[min(320px,84vw)] sm:max-w-[360px] lg:hidden mix-blend-multiply"
          >
            <div className="relative aspect-[3/4] animate-arch-float">
              <img
                src={ARCH_IMAGE_URL}
                alt="Shahma Sanah and Muhammed Ijas"
                className="w-full h-full object-contain brightness-[1.02]"
                style={{
                  WebkitMaskImage:
                    'radial-gradient(ellipse 88% 92% at 50% 54%, black 78%, transparent 100%)',
                  maskImage:
                    'radial-gradient(ellipse 88% 92% at 50% 54%, black 78%, transparent 100%)',
                }}
              />
            </div>
          </ScrollReveal>

          <ScrollReveal
            variant="fade-up"
            delay={120}
            innerClassName="flex flex-col items-center lg:items-start gap-gutter-xs lg:gap-gutter-sm"
          >
            <div className="flex flex-col gap-gutter-xs">
              <h1
                data-component-id="typography-display"
                data-component-type="typography"
                data-component-variant="display"
                data-design-text-token="display-xl"
                className="font-script text-[clamp(2.15rem,9vw,2.9rem)] lg:text-[clamp(3.35rem,5.2vw,4.5rem)] leading-[1.18] text-light-primary break-words"
              >
                Shahma Sanah
              </h1>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-light-on-surface-variant"
              >
                Daughter of Jafar &amp; Shaima
              </p>
            </div>

            <div className="flex items-center gap-gutter-md lg:py-gutter-xs">
              <span className="inline-block h-[1.5px] w-10 lg:w-14 bg-accent" aria-hidden="true" />
              <span
                data-design-text-token="headline-md"
                className="font-headline italic text-headline-md text-light-secondary"
              >
                &amp;
              </span>
              <span className="inline-block h-[1.5px] w-10 lg:w-14 bg-accent" aria-hidden="true" />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <p
                data-design-text-token="display-xl"
                className="font-script text-[clamp(2.15rem,9vw,2.9rem)] lg:text-[clamp(3.35rem,5.2vw,4.5rem)] leading-[1.18] text-light-primary break-words"
              >
                Muhammed Ijas
              </p>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-light-on-surface-variant"
              >
                Son of Ali &amp; Shameera
              </p>
            </div>
          </ScrollReveal>

          {/* Date, Time & Venue Strip */}
          <ScrollReveal
            variant="fade-up"
            delay={200}
            className="w-full max-w-xl"
            innerClassName="w-full rounded-lg bg-light-surface-container-lowest border border-accent shadow-[0_2px_14px_rgba(110,13,27,0.05)] p-3 sm:p-gutter-md lg:p-gutter-lg grid grid-cols-1 min-[300px]:grid-cols-2 sm:grid-cols-3 gap-gutter-sm lg:gap-gutter-md items-center text-center lg:text-left"
          >
            <div className="flex flex-col gap-gutter-xs min-[300px]:border-r min-[300px]:border-accent/40 min-[300px]:pr-gutter-sm lg:pr-gutter-md border-b min-[300px]:border-b-0 border-accent/30 pb-2 min-[300px]:pb-0">
              <span
                data-design-text-token="label-sm"
                className="font-label text-[10.5px] min-[360px]:text-label-sm uppercase text-light-secondary"
              >
                Thursday
              </span>
              <span
                data-design-text-token="headline-md"
                className="font-headline text-[clamp(1.05rem,4.6vw,1.375rem)] lg:text-headline-md text-light-primary tabular-nums"
              >
                <span className="lg:hidden">Apr 1, 2027</span>
                <span className="hidden lg:inline">April 1, 2027</span>
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs min-[300px]:pl-gutter-sm lg:pl-0 sm:border-r sm:border-accent/40 sm:pr-gutter-md">
              <span
                data-design-text-token="label-sm"
                className="font-label text-[10.5px] min-[360px]:text-label-sm uppercase text-light-secondary"
              >
                <span className="lg:hidden">Nikah Time</span>
                <span className="hidden lg:inline">Ceremony</span>
              </span>
              <span
                data-design-text-token="headline-md"
                className="font-headline text-[clamp(1.05rem,4.6vw,1.375rem)] lg:text-headline-md text-light-on-surface tabular-nums"
              >
                11:00 AM
              </span>
            </div>
            <div className="hidden sm:flex flex-col gap-gutter-xs">
              <span
                data-design-text-token="label-sm"
                className="font-label text-label-sm uppercase text-light-secondary"
              >
                Venue
              </span>
              <span
                data-design-text-token="title-lg"
                className="font-title text-title-lg text-light-on-surface"
              >
                KMK Auditorium
              </span>
            </div>
          </ScrollReveal>

          <p
            data-design-text-token="body-md"
            className="sm:hidden font-body text-body-md text-light-on-surface-variant"
          >
            KMK Auditorium · Karakkuthangadi
          </p>

          <ScrollReveal
            variant="fade-up"
            delay={280}
            className="w-full lg:w-auto"
            innerClassName="w-full lg:w-auto flex flex-col sm:flex-row flex-wrap items-center gap-gutter-sm lg:gap-gutter-md"
          >
            <a
              href="#schedule"
              data-component-id="button-primary"
              data-component-type="button"
              data-component-variant="primary"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-lg lg:px-gutter-xl py-gutter-md font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                calendar_month
              </span>
              <span data-design-text-token="label-lg">View Schedule</span>
            </a>
            <a
              href="#venue"
              data-component-id="button-secondary"
              data-component-type="button"
              data-component-variant="secondary"
              className="hidden lg:inline-flex items-center justify-center gap-gutter-sm rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface px-gutter-xl py-gutter-md font-label text-label-lg transition-colors duration-state-change ease-state-change hover:border-light-primary hover:text-light-primary"
            >
              <span data-design-text-token="label-lg">Venue &amp; Directions</span>
            </a>
          </ScrollReveal>
        </div>

        {/* Desktop-only Right Column: Frameless Watercolor Wedding Portrait */}
        <ScrollReveal
          variant="scale-in"
          delay={180}
          className="hidden lg:flex lg:col-span-5 justify-center mix-blend-multiply"
          innerClassName="w-full flex justify-center"
        >
          <div className="w-full max-w-[clamp(360px,34vw,490px)] aspect-[3/4] animate-arch-float">
            <img
              src={ARCH_IMAGE_URL}
              alt="Shahma Sanah and Muhammed Ijas"
              className="w-full h-full object-contain brightness-[1.02]"
              style={{
                WebkitMaskImage:
                  'radial-gradient(ellipse 88% 92% at 50% 54%, black 78%, transparent 100%)',
                maskImage:
                  'radial-gradient(ellipse 88% 92% at 50% 54%, black 78%, transparent 100%)',
              }}
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
