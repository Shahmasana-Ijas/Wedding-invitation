import ScrollReveal from './ScrollReveal';

export default function CelebrationsSection() {
  return (
    <section
      id="celebrations"
      className="bg-damask py-section-sm lg:py-section-lg px-4 sm:px-gutter-lg lg:px-gutter-xl border-b border-accent scroll-reveal"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-gutter-md lg:gap-gutter-xl">
        <ScrollReveal
          variant="fade-up"
          className="w-full"
          innerClassName="flex flex-col items-center text-center gap-gutter-xs"
        >
          <span
            data-design-text-token="label-sm"
            className="font-label text-label-sm uppercase text-light-secondary tracking-widest"
          >
            Save The Dates
          </span>
          <h2
            data-design-text-token="display-lg"
            className="font-headline text-display-lg-mobile lg:text-display-lg text-light-primary"
          >
            The Celebrations
          </h2>
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            className="text-accent lg:mt-gutter-xs w-3.5 h-3.5 lg:w-4 lg:h-4"
          >
            <rect x="6.5" y="1.5" width="3" height="3" transform="rotate(45 8 3)" fill="currentColor" />
            <rect x="6.5" y="11.5" width="3" height="3" transform="rotate(45 8 13)" fill="currentColor" />
            <rect x="1.5" y="6.5" width="3" height="3" transform="rotate(45 3 8)" fill="currentColor" />
            <rect x="11.5" y="6.5" width="3" height="3" transform="rotate(45 13 8)" fill="currentColor" />
          </svg>
        </ScrollReveal>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-gutter-md lg:gap-gutter-lg items-stretch">
          <ScrollReveal variant="fade-right" delay={100} className="h-full">
            <article
            data-component-id="card-celebration"
            data-component-type="card"
            data-component-variant="celebration"
            className="h-full rounded-lg bg-light-surface-container-lowest border border-accent shadow-[0_4px_18px_rgba(110,13,27,0.06)] p-5 sm:p-gutter-lg lg:p-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-xs lg:gap-gutter-sm"
          >
            <span
              className="material-symbols-outlined text-headline-md lg:text-headline-lg text-light-secondary"
              aria-hidden="true"
            >
              mosque
            </span>
            <h3
              data-design-text-token="label-lg"
              className="font-label text-label-lg uppercase text-light-primary tracking-widest"
            >
              Nikah
            </h3>
            <span
              data-design-text-token="body-md"
              className="font-body italic text-body-md text-light-on-surface-variant"
            >
              Thursday
            </span>
            <div className="flex flex-wrap items-center justify-center gap-gutter-sm py-gutter-xs">
              <span className="font-headline text-display-lg-mobile lg:text-display-lg text-light-primary tabular-nums">
                1
              </span>
              <span
                data-design-text-token="label-sm"
                className="font-label text-label-sm uppercase text-light-secondary"
              >
                April
              </span>
              <span className="font-headline text-display-lg-mobile lg:text-display-lg text-light-primary tabular-nums">
                2027
              </span>
            </div>
            <p
              data-design-text-token="body-md"
              className="font-body italic text-body-md text-light-on-surface-variant"
            >
              11:00 AM — In sha’ Allah
            </p>
            <p
              data-design-text-token="body-md"
              className="font-body text-body-md text-light-on-surface-variant"
            >
              KMK Auditorium, Karakkuthangadi
            </p>
            </article>
          </ScrollReveal>

          <ScrollReveal variant="fade-left" delay={200} className="h-full">
            <article
            data-component-id="card-celebration-crimson"
            data-component-type="card"
            data-component-variant="celebration-crimson"
            className="bg-crimson-damask h-full rounded-lg text-light-on-primary border border-accent shadow-[0_4px_18px_rgba(110,13,27,0.12)] p-5 sm:p-gutter-lg lg:p-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-xs lg:gap-gutter-sm"
          >
            <div className="flex flex-col items-center gap-gutter-xs lg:gap-gutter-sm">
              <span
                className="material-symbols-outlined text-headline-md lg:text-headline-lg text-light-on-primary-container"
                aria-hidden="true"
              >
                festival
              </span>
              <h3
                data-design-text-token="label-lg"
                className="font-label text-label-lg uppercase text-light-on-primary-container tracking-widest"
              >
                Wedding Feast
              </h3>
              <span
                data-design-text-token="body-md"
                className="font-body italic text-body-md text-light-on-primary-container"
              >
                Thursday
              </span>
              <div className="flex flex-wrap items-center justify-center gap-gutter-sm py-gutter-xs">
                <span className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-primary-container tabular-nums">
                  1
                </span>
                <span
                  data-design-text-token="label-sm"
                  className="font-label text-label-sm uppercase text-light-on-primary-container"
                >
                  April
                </span>
                <span className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-primary-container tabular-nums">
                  2027
                </span>
              </div>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-light-on-primary tabular-nums"
              >
                12:30 PM — 3:00 PM
              </p>
              <p
                data-design-text-token="body-md"
                className="font-body italic text-body-md text-light-on-primary-container"
              >
                KMK Auditorium, Karakkuthangadi
              </p>
            </div>
            </article>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
