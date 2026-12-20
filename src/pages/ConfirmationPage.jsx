import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import FooterDua from '../components/FooterDua';
import ScrollReveal from '../components/ScrollReveal';
import { resetRsvp } from '../store/rsvpSlice';

export default function ConfirmationPage() {
  const dispatch = useDispatch();
  const { name, phone, guests, hasSubmitted } = useSelector((state) => state.rsvp);

  useEffect(() => {
    document.title = 'Shahma Sanah & Muhammed Ijas — RSVP Confirmation';
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const displayName = hasSubmitted && name ? name : 'Amina Rahman & Family';
  const displayPhone = hasSubmitted && phone ? phone : '+91 98470 00000';
  const displayGuestCount = hasSubmitted ? guests : 3;
  const displayGuests =
    displayGuestCount === 1 ? '1 Family Member' : `${displayGuestCount} Family Members`;

  return (
    <div className="bg-damask-rich min-h-[100dvh] flex flex-col justify-between overflow-x-clip">
      <main className="flex-1 flex items-center justify-center py-section-sm lg:py-section-lg px-4 sm:px-gutter-lg lg:px-gutter-xl">
        <ScrollReveal variant="scale-in" className="w-full max-w-2xl mx-auto">
          <div className="rounded-lg bg-light-surface-container-lowest border border-accent shadow-[0_4px_20px_rgba(110,13,27,0.07)] p-gutter-xs lg:p-gutter-sm">
            <div className="rounded-md border border-accent/50 p-4 sm:p-gutter-lg lg:p-gutter-xl flex flex-col items-center text-center gap-gutter-md lg:gap-gutter-lg">
              {/* Top-left Back Link */}
              <div className="w-full flex items-center justify-start">
                <Link
                  to="/"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase tracking-widest text-black hover:text-light-primary transition-colors duration-state-change ease-state-change"
                >
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    chevron_left
                  </span>
                  <span data-design-text-token="label-sm">Back to Invitation</span>
                </Link>
              </div>

              {/* Confirmation Crest & Heading */}
              <div className="flex flex-col items-center gap-gutter-sm lg:gap-gutter-md max-w-md">
                <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full border border-accent bg-light-surface flex items-center justify-center text-light-primary">
                  <span
                    className="material-symbols-outlined text-headline-md lg:text-headline-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    verified
                  </span>
                </div>
                <p className="font-arabic text-headline-md text-light-primary" dir="rtl" lang="ar">
                  بَارَكَ اللَّهُ لَكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
                </p>
                <h1
                  data-design-text-token="display-lg"
                  className="font-headline text-display-lg-mobile lg:text-display-lg text-light-primary text-balance"
                >
                  Attendance Confirmed
                </h1>
                <p
                  data-design-text-token="body-lg"
                  className="font-body italic text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty"
                >
                  Alhamdulillah! We joyfully look forward to celebrating Shahma Sanah &amp; Muhammed Ijas’s Nikah with you.
                </p>
              </div>

              {/* Recorded RSVP Summary Card */}
              <div className="w-full max-w-lg rounded-md border border-light-outline-variant bg-light-surface p-gutter-md lg:p-gutter-lg text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span
                      data-design-text-token="label-sm"
                      className="font-label text-label-sm uppercase tracking-widest text-light-secondary"
                    >
                      Guest Name
                    </span>
                    <span
                      data-design-text-token="title-lg"
                      className="font-title text-title-lg text-light-on-surface break-words min-w-0"
                    >
                      {displayName}
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs min-w-0">
                    <span
                      data-design-text-token="label-sm"
                      className="font-label text-label-sm uppercase tracking-widest text-light-secondary"
                    >
                      Phone Number
                    </span>
                    <span
                      data-design-text-token="title-lg"
                      className="font-title text-title-lg tabular-nums text-light-on-surface break-all min-w-0"
                    >
                      {displayPhone}
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span
                      data-design-text-token="label-sm"
                      className="font-label text-label-sm uppercase tracking-widest text-light-secondary"
                    >
                      Attending Guests
                    </span>
                    <span
                      data-design-text-token="title-lg"
                      className="font-title text-title-lg tabular-nums text-light-primary"
                    >
                      {displayGuests}
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span
                      data-design-text-token="label-sm"
                      className="font-label text-label-sm uppercase tracking-widest text-light-secondary"
                    >
                      Response Status
                    </span>
                    <span className="inline-flex items-center gap-gutter-xs text-light-primary">
                      <span
                        className="material-symbols-outlined text-body-lg"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                        aria-hidden="true"
                      >
                        favorite
                      </span>
                      <span data-design-text-token="title-lg" className="font-title text-title-lg">
                        Yes, With Joy!
                      </span>
                    </span>
                  </div>
                </div>

                <div className="border-t border-light-outline-variant my-gutter-md" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span
                      data-design-text-token="label-sm"
                      className="font-label text-label-sm uppercase tracking-widest text-light-secondary"
                    >
                      Date &amp; Time
                    </span>
                    <span
                      data-design-text-token="body-md"
                      className="font-body text-body-md text-light-on-surface-variant"
                    >
                      Thursday, April 1, 2027 · 11:00 AM
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span
                      data-design-text-token="label-sm"
                      className="font-label text-label-sm uppercase tracking-widest text-light-secondary"
                    >
                      Venue
                    </span>
                    <span
                      data-design-text-token="body-md"
                      className="font-body text-body-md text-light-on-surface-variant"
                    >
                      KMK Auditorium, Karakkuthangadi
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="w-full max-w-lg grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm lg:gap-gutter-md">
                <Link
                  to="/#schedule"
                  data-component-id="rsvp-confirm-primary"
                  data-component-type="button"
                  data-component-variant="rsvp-confirm"
                  className="w-full rounded-md bg-crimson-damask text-light-on-primary border border-accent px-gutter-md py-gutter-md font-label text-label-sm uppercase tracking-widest inline-flex items-center justify-center gap-gutter-sm transition-opacity duration-state-change ease-state-change hover:opacity-95"
                >
                  <span data-design-text-token="label-sm">View Schedule</span>
                </Link>

                <Link
                  to="/#rsvp"
                  onClick={() => dispatch(resetRsvp())}
                  data-component-id="rsvp-choice-secondary"
                  data-component-type="button"
                  data-component-variant="rsvp-secondary"
                  className="w-full rounded-md border border-accent bg-light-surface-container-lowest text-light-primary px-gutter-md py-gutter-md font-label text-label-sm uppercase tracking-wider inline-flex items-center justify-center transition-colors duration-state-change ease-state-change hover:bg-light-surface"
                >
                  <span data-design-text-token="label-sm">Update Response</span>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </main>

      <FooterDua />
    </div>
  );
}
