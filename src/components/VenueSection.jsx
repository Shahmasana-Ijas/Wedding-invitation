import { VENUE_IMAGE_URL, VENUE_MAPS_URL } from '../data/weddingData';
import ScrollReveal from './ScrollReveal';

export default function VenueSection() {
  return (
    <section
      id="venue"
      className="bg-damask py-section-sm lg:py-section-lg px-4 sm:px-gutter-lg lg:px-gutter-xl border-b border-accent scroll-reveal"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-center">
        <ScrollReveal variant="fade-right" delay={80} className="order-2 lg:order-1 lg:col-span-5">
          <article
            data-component-id="card-action"
            data-component-type="card"
            data-component-variant="action"
            className="lg:rounded-xl lg:bg-light-surface-container-lowest lg:border lg:border-accent lg:shadow-[0_4px_18px_rgba(110,13,27,0.06)] lg:p-gutter-xl flex flex-col gap-gutter-xs lg:gap-gutter-md"
          >
            <span
              data-design-text-token="label-sm"
              className="font-label text-label-sm uppercase text-light-secondary"
            >
              The Venue
            </span>
            <h2
              data-design-text-token="headline-lg"
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface"
            >
              KMK Auditorium
            </h2>
            <p
              data-design-text-token="body-lg"
              className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-balance lg:text-pretty"
            >
              Karakkuthangadi · Thursday, April 1, 2027 at 11:00 AM.
            </p>
            <p
              data-design-text-token="body-md"
              className="hidden lg:block font-body text-body-md text-light-on-surface-variant text-pretty"
            >
              Complimentary parking and family seating assistance are available at the main entrance.
            </p>
            <div className="pt-gutter-xs">
              <a
                href={VENUE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm min-h-[44px] font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  location_on
                </span>
                <span data-design-text-token="label-lg">Open in Maps</span>
              </a>
            </div>
          </article>
        </ScrollReveal>

        <ScrollReveal variant="fade-left" delay={160} className="order-1 lg:order-2 lg:col-span-7">
          <img
            src={VENUE_IMAGE_URL}
            alt="KMK Auditorium draped in champagne silk and deep crimson floral arrangements"
            className="w-full aspect-video object-cover rounded-lg lg:rounded-xl border border-accent shadow-[0_6px_24px_rgba(110,13,27,0.08)]"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
