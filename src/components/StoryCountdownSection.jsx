import { useEffect, useState } from 'react';
import { WEDDING_TARGET_ISO } from '../data/weddingData';
import ScrollReveal from './ScrollReveal';

function getTimeLeft() {
  const targetMs = new Date(WEDDING_TARGET_ISO).getTime();
  const diff = Math.max(0, targetMs - Date.now());
  return {
    days: String(Math.floor(diff / 86400000)),
    hours: String(Math.floor((diff / 3600000) % 24)).padStart(2, '0'),
    mins: String(Math.floor((diff / 60000) % 60)).padStart(2, '0'),
    secs: String(Math.floor((diff / 1000) % 60)).padStart(2, '0'),
  };
}

export default function StoryCountdownSection() {
  const [countdown, setCountdown] = useState(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { value: countdown.days, desktopLabel: 'Days', mobileLabel: 'Days' },
    { value: countdown.hours, desktopLabel: 'Hours', mobileLabel: 'Hrs' },
    { value: countdown.mins, desktopLabel: 'Minutes', mobileLabel: 'Min' },
    { value: countdown.secs, desktopLabel: 'Seconds', mobileLabel: 'Sec' },
  ];

  return (
    <section
      id="story"
      className="bg-damask py-section-sm lg:py-section-lg px-4 sm:px-gutter-lg lg:px-gutter-xl border-b border-accent scroll-reveal"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-center">
        <ScrollReveal
          variant="fade-right"
          className="lg:col-span-7"
          innerClassName="flex flex-col gap-gutter-sm lg:gap-gutter-md border-l-[2.5px] border-accent pl-gutter-md lg:pl-gutter-xl"
        >
          <span
            data-design-text-token="label-sm"
            className="font-label text-label-sm uppercase text-light-secondary"
          >
            Surah Ar-Rum · 30:21
          </span>
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic text-[22px] lg:text-[26px] text-light-primary text-right leading-[1.95]"
          >
            وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
          </p>
          <blockquote
            data-design-text-token="headline-md"
            className="font-body lg:font-headline italic text-body-lg lg:text-headline-md text-light-on-surface text-pretty"
          >
            “And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy.”
          </blockquote>
          <p
            data-design-text-token="body-lg"
            className="hidden lg:block font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty"
          >
            With the blessings of Almighty Allah and our beloved parents, your presence and prayers will make this occasion even more special.
          </p>
        </ScrollReveal>

        <ScrollReveal
          variant="fade-left"
          delay={120}
          className="lg:col-span-5"
          innerClassName="rounded-lg lg:rounded-xl bg-light-surface-container-lowest border border-accent shadow-[0_2px_14px_rgba(110,13,27,0.05)] p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-sm lg:gap-gutter-md"
        >
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm lg:border-b lg:border-accent/40 lg:pb-gutter-sm">
            <span
              data-design-text-token="label-sm"
              className="font-label text-label-sm uppercase text-light-secondary"
            >
              <span className="lg:hidden">Counting Down</span>
              <span className="hidden lg:inline">Counting Down To</span>
            </span>
            <span
              data-design-text-token="label-sm"
              className="font-label text-label-sm uppercase text-light-primary"
            >
              April 1, 2027
            </span>
          </div>
          <div
            className="grid grid-cols-2 min-[340px]:grid-cols-4 lg:grid-cols-2 gap-2 sm:gap-gutter-sm lg:gap-gutter-md"
            aria-label="Countdown to the wedding"
          >
            {units.map((unit) => (
              <div
                key={unit.desktopLabel}
                className="rounded-md bg-light-surface border border-accent/45 py-gutter-sm px-1 sm:px-gutter-xs lg:p-gutter-md text-center min-w-0"
              >
                <div className="font-headline text-[clamp(1.15rem,5vw,1.375rem)] lg:text-headline-lg text-light-primary tabular-nums">
                  {unit.value}
                </div>
                <div
                  data-design-text-token="label-sm"
                  className="font-label text-[10px] min-[360px]:text-label-sm uppercase text-light-on-surface-variant"
                >
                  <span className="lg:hidden">{unit.mobileLabel}</span>
                  <span className="hidden lg:inline">{unit.desktopLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
