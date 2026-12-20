import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  confirmRsvp,
  decrementGuests,
  goBack,
  incrementGuests,
  resetRsvp,
  selectChoice,
  setName,
  setPhone,
} from '../store/rsvpSlice';
import ScrollReveal from './ScrollReveal';

export default function RsvpSection() {
  const dispatch = useDispatch();
  const { step, name, phone, guests, error } = useSelector((state) => state.rsvp);
  const nameRef = useRef(null);
  const phoneRef = useRef(null);
  const contentRef = useRef(null);
  const [panelHeight, setPanelHeight] = useState(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const updateHeight = () => {
      setPanelHeight(el.offsetHeight);
    };

    updateHeight();

    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, [step, error]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    dispatch(confirmRsvp());

    if (!trimmedName) {
      nameRef.current?.focus();
    } else if (!trimmedPhone) {
      phoneRef.current?.focus();
    }
  };

  const guestLabel = guests === 1 ? '1 guest' : `${guests} guests`;

  return (
    <section
      id="rsvp"
      className="bg-damask-rich py-section-sm lg:py-section-lg px-4 sm:px-gutter-lg lg:px-gutter-xl scroll-reveal"
    >
      <ScrollReveal variant="scale-in" delay={80} className="max-w-2xl mx-auto">
        <div className="rounded-lg bg-light-surface-container-lowest border border-accent shadow-[0_4px_20px_rgba(110,13,27,0.07)] p-gutter-xs lg:p-gutter-sm">
          <div className="rounded-md border border-accent/50 p-4 sm:p-gutter-lg lg:p-gutter-xl overflow-hidden">
            <div
              style={{
                height: panelHeight !== null ? `${panelHeight}px` : 'auto',
                transition: 'height 450ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="w-full overflow-hidden"
            >
              <div
                ref={contentRef}
                className="w-full flex flex-col items-center text-center gap-gutter-md lg:gap-gutter-lg"
              >
                {/* Initial Choice State */}
                {step === 'initial' && (
                  <div
                    key="initial"
                    className="animate-rsvp-open w-full flex flex-col items-center gap-gutter-md lg:gap-gutter-lg"
                  >
                <h2
                  data-design-text-token="headline-lg"
                  className="font-headline text-headline-lg-mobile lg:text-headline-lg uppercase tracking-widest text-light-primary"
                >
                  Will You Attend?
                </h2>

                <div className="w-full max-w-md flex flex-col gap-gutter-sm lg:gap-gutter-md">
                  <button
                    type="button"
                    onClick={() => dispatch(selectChoice('yes'))}
                    data-component-id="rsvp-choice-primary"
                    data-component-type="button"
                    data-component-variant="rsvp-primary"
                    className="w-full rounded-md bg-crimson-damask text-light-on-primary border border-accent px-gutter-md py-gutter-md font-label text-label-sm uppercase tracking-wider inline-flex items-center justify-center gap-gutter-sm transition-all duration-state-change ease-state-change hover:opacity-95 active:scale-[0.985]"
                  >
                    <span data-design-text-token="label-sm">Yes, With Joy!</span>
                    <span
                      className="material-symbols-outlined text-title-lg"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      favorite
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => dispatch(selectChoice('no'))}
                    data-component-id="rsvp-choice-secondary"
                    data-component-type="button"
                    data-component-variant="rsvp-secondary"
                    className="w-full rounded-md border border-accent bg-light-surface-container-lowest text-light-primary px-gutter-md py-gutter-md font-label text-label-sm uppercase tracking-wider inline-flex items-center justify-center transition-all duration-state-change ease-state-change hover:bg-light-surface active:scale-[0.985]"
                  >
                    <span data-design-text-token="label-sm">Sorry, I Can’t Make It</span>
                  </button>
                </div>
              </div>
            )}

            {/* Attendance Details Form (shown on "Yes, With Joy!") */}
            {step === 'form' && (
              <form
                key="form"
                onSubmit={handleSubmit}
                noValidate
                className="animate-rsvp-open w-full max-w-md flex flex-col gap-gutter-md lg:gap-gutter-lg text-left"
              >
                <div className="w-full flex items-center justify-start">
                  <button
                    type="button"
                    onClick={() => dispatch(goBack())}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase tracking-widest text-black hover:text-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      chevron_left
                    </span>
                    <span data-design-text-token="label-sm">Back</span>
                  </button>
                </div>

                <div className="flex flex-col items-center text-center gap-gutter-xs">
                  <h2
                    data-design-text-token="headline-lg"
                    className="font-headline text-headline-lg-mobile lg:text-headline-lg uppercase tracking-widest text-light-primary"
                  >
                    Wonderful!
                  </h2>
                  <p
                    data-design-text-token="body-md"
                    className="font-body italic text-body-md text-light-on-surface-variant"
                  >
                    Your attendance details
                  </p>
                </div>

                <div className="flex flex-col gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="flex flex-wrap items-center gap-x-gutter-sm gap-y-0.5">
                      <span
                        data-design-text-token="label-sm"
                        className="font-label text-label-sm uppercase tracking-widest text-light-secondary"
                      >
                        Your Name
                      </span>
                      <span
                        data-design-text-token="label-sm"
                        className="font-label text-label-sm uppercase tracking-widest text-light-primary"
                      >
                        Required
                      </span>
                    </span>
                    <input
                      ref={nameRef}
                      type="text"
                      required
                      value={name}
                      onChange={(e) => dispatch(setName(e.target.value))}
                      placeholder="Your name"
                      className="w-full rounded-sm border border-accent bg-light-surface px-gutter-md py-gutter-sm min-h-[46px] font-body italic text-base sm:text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="flex flex-wrap items-center gap-x-gutter-sm gap-y-0.5">
                      <span
                        data-design-text-token="label-sm"
                        className="font-label text-label-sm uppercase tracking-widest text-light-secondary"
                      >
                        Phone Number
                      </span>
                      <span
                        data-design-text-token="label-sm"
                        className="font-label text-label-sm uppercase tracking-widest text-light-primary"
                      >
                        Required
                      </span>
                    </span>
                    <input
                      ref={phoneRef}
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => dispatch(setPhone(e.target.value))}
                      placeholder="+91 98470 00000"
                      className="w-full rounded-sm border border-accent bg-light-surface px-gutter-md py-gutter-sm min-h-[46px] font-body italic text-base sm:text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                    />
                  </label>
                </div>

                <div className="border-t border-light-outline-variant w-full" />

                <div className="flex flex-col items-center text-center gap-gutter-sm lg:gap-gutter-md">
                  <p
                    data-design-text-token="body-md"
                    className="font-body italic text-body-md text-light-on-surface-variant"
                  >
                    How many family members will attend?
                  </p>

                  <div className="flex items-center justify-center gap-5 sm:gap-gutter-lg lg:gap-gutter-xl">
                    <button
                      type="button"
                      onClick={() => dispatch(decrementGuests())}
                      aria-label="Decrease family members"
                      className="w-11 h-11 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface-variant inline-flex items-center justify-center hover:border-accent hover:text-light-primary transition-colors duration-state-change ease-state-change"
                    >
                      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                        remove
                      </span>
                    </button>

                    <span
                      key={guests}
                      data-design-text-token="display-lg"
                      className="animate-rsvp-count font-headline text-display-lg-mobile lg:text-display-lg tabular-nums text-light-primary min-w-8 text-center"
                    >
                      {guests}
                    </span>

                    <button
                      type="button"
                      onClick={() => dispatch(incrementGuests())}
                      aria-label="Increase family members"
                      className="w-11 h-11 rounded-full border border-accent bg-light-surface-container-lowest text-light-primary inline-flex items-center justify-center hover:bg-light-surface transition-colors duration-state-change ease-state-change"
                    >
                      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                        add
                      </span>
                    </button>
                  </div>

                  <span
                    data-design-text-token="label-sm"
                    className="font-label text-label-sm uppercase tracking-widest text-light-secondary"
                  >
                    Including Yourself
                  </span>
                </div>

                {error && (
                  <p
                    role="alert"
                    data-design-text-token="body-md"
                    className="font-body text-body-md text-light-error text-center"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  data-component-id="rsvp-confirm-primary"
                  data-component-type="button"
                  data-component-variant="rsvp-confirm"
                  className="w-full rounded-md bg-crimson-damask text-light-on-primary border border-accent px-gutter-md py-gutter-md font-label text-label-sm uppercase tracking-widest inline-flex items-center justify-center transition-opacity duration-state-change ease-state-change hover:opacity-95"
                >
                  <span data-design-text-token="label-sm">Confirm Attendance</span>
                </button>
              </form>
            )}

            {/* Confirmation State (for Yes form submission) */}
            {step === 'confirmed' && (
              <div
                key="confirmed"
                className="animate-rsvp-open w-full max-w-md flex flex-col items-center gap-gutter-sm lg:gap-gutter-md py-gutter-xs lg:py-gutter-sm"
              >
                <span
                  className="material-symbols-outlined text-headline-md lg:text-headline-lg text-light-primary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  verified
                </span>
                <p
                  data-design-text-token="body-lg"
                  className="font-body italic text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty"
                >
                  Alhamdulillah, {name}! Your attendance ({guestLabel}) is confirmed for April 1, 2027 at KMK Auditorium.
                </p>
                <Link
                  to="/confirmation"
                  data-component-id="rsvp-confirm-primary"
                  data-component-type="button"
                  data-component-variant="rsvp-confirm"
                  className="w-full rounded-md bg-crimson-damask text-light-on-primary border border-accent px-gutter-md py-gutter-md font-label text-label-sm uppercase tracking-widest inline-flex items-center justify-center transition-opacity duration-state-change ease-state-change hover:opacity-95"
                >
                  <span data-design-text-token="label-sm">View Confirmation Pass</span>
                </Link>
                <button
                  type="button"
                  onClick={() => dispatch(resetRsvp())}
                  className="rounded-full border border-light-outline-variant bg-light-surface px-gutter-lg py-gutter-xs font-label text-label-sm uppercase tracking-widest text-light-primary hover:border-light-primary transition-colors duration-state-change ease-state-change"
                >
                  <span data-design-text-token="label-sm">Change Response</span>
                </button>
              </div>
            )}

            {/* Minimal "We'll Miss You" State */}
            {step === 'declined' && (
              <div
                key="declined"
                className="animate-rsvp-open w-full max-w-md flex flex-col items-center gap-gutter-md lg:gap-gutter-lg"
              >
                <div className="w-full flex items-center justify-start">
                  <button
                    type="button"
                    onClick={() => dispatch(goBack())}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase tracking-widest text-black hover:text-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      chevron_left
                    </span>
                    <span data-design-text-token="label-sm">Back</span>
                  </button>
                </div>
                <div className="flex flex-col items-center text-center gap-gutter-sm pb-gutter-sm lg:pb-gutter-md">
                  <h2
                    data-design-text-token="headline-lg"
                    className="font-headline text-headline-lg-mobile lg:text-headline-lg uppercase tracking-widest text-light-primary"
                  >
                    We’ll Miss You
                  </h2>
                  <p
                    data-design-text-token="body-md"
                    className="font-body italic text-body-md text-light-on-surface-variant text-pretty"
                  >
                    Thank you for letting us know. We deeply appreciate your warm duas from afar.
                  </p>
                </div>
              </div>
            )}
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
