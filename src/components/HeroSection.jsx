import { ARCH_IMAGE_URL } from '../data/weddingData';
import ScrollReveal from './ScrollReveal';

export default function HeroSection() {
  return (
    <section
      id="top"
      className="bg-damask-rich py-section-sm lg:py-section-lg px-gutter-lg lg:px-gutter-xl border-b border-accent"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-center">
        {/* Bismillah, Couple & Parents, Date Callout */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left gap-gutter-md lg:gap-gutter-lg">
          <ScrollReveal
            variant="fade-up"
            innerClassName="flex flex-col items-center lg:items-start gap-gutter-sm lg:gap-gutter-md"
          >
            <p
              className="font-arabic text-headline-md lg:text-headline-lg text-light-primary lg:text-left"
              dir="rtl"
              lang="ar"
            >
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
            <span
              data-design-text-token="label-sm"
              className="font-label text-label-sm uppercase tracking-[0.14em] text-light-secondary"
            >
              <span className="lg:hidden">With the Blessings of Allah</span>
              <span className="hidden lg:inline">With the Blessings of Allah · Nikah Invitation</span>
            </span>
          </ScrollReveal>

          {/* Mobile-only Arch Placement (mirrors Mobile layout order) */}
          <ScrollReveal variant="scale-in" delay={100} className="w-full max-w-[260px] lg:hidden">
            <div className="p-1.5 rounded-t-full rounded-b-lg border-2 border-accent bg-crimson-damask shadow-[0_10px_28px_rgba(74,0,12,0.22)] animate-arch-float">
              <div className="p-0.5 rounded-t-full rounded-b-md border border-light-secondary-container/50">
                <img
                  src={ARCH_IMAGE_URL}
                  alt="Shahma Sanah and Muhammed Ijas framed inside an embossed crimson and gold archway with velvet crimson roses"
                  className="w-full aspect-[3/4] object-cover rounded-t-full rounded-b-sm"
                />
              </div>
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
                className="font-script text-display-xl-mobile lg:text-display-xl text-light-primary"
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
                className="font-script text-display-xl-mobile lg:text-display-xl text-light-primary"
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
            innerClassName="w-full rounded-lg bg-light-surface-container-lowest border border-accent shadow-[0_2px_14px_rgba(110,13,27,0.05)] p-gutter-md lg:p-gutter-lg grid grid-cols-2 sm:grid-cols-3 gap-gutter-sm lg:gap-gutter-md items-center text-center lg:text-left"
          >
            <div className="flex flex-col gap-gutter-xs border-r border-accent/40 pr-gutter-sm lg:pr-gutter-md">
              <span
                data-design-text-token="label-sm"
                className="font-label text-label-sm uppercase text-light-secondary"
              >
                Thursday
              </span>
              <span
                data-design-text-token="headline-md"
                className="font-headline text-headline-lg-mobile lg:text-headline-md text-light-primary tabular-nums"
              >
                <span className="lg:hidden">Apr 1, 2027</span>
                <span className="hidden lg:inline">April 1, 2027</span>
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs pl-gutter-sm lg:pl-0 sm:border-r sm:border-accent/40 sm:pr-gutter-md">
              <span
                data-design-text-token="label-sm"
                className="font-label text-label-sm uppercase text-light-secondary"
              >
                <span className="lg:hidden">Nikah Time</span>
                <span className="hidden lg:inline">Ceremony</span>
              </span>
              <span
                data-design-text-token="headline-md"
                className="font-headline text-headline-lg-mobile lg:text-headline-md text-light-on-surface tabular-nums"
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

        {/* Desktop-only Right Column: Royal Crimson & Gold Arch */}
        <ScrollReveal
          variant="scale-in"
          delay={180}
          className="hidden lg:flex lg:col-span-5 justify-center"
          innerClassName="w-full flex justify-center"
        >
          <div className="w-full max-w-md p-2 rounded-t-full rounded-b-lg border-2 border-accent shadow-[0_14px_38px_rgba(74,0,12,0.22)] bg-crimson-damask animate-arch-float">
            <div className="p-1 rounded-t-full rounded-b-md border border-light-secondary-container/50">
              <img
                src={ARCH_IMAGE_URL}
                alt="Shahma Sanah and Muhammed Ijas framed inside an embossed crimson and gold archway with velvet crimson roses"
                className="w-full aspect-[3/4] object-cover rounded-t-full rounded-b-sm"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
