import { useDispatch, useSelector } from 'react-redux';
import { SCHEDULE_EVENTS, SCHEDULE_TABS } from '../data/weddingData';
import { setScheduleFilter } from '../store/scheduleSlice';
import ScrollReveal from './ScrollReveal';

export default function ScheduleSection() {
  const dispatch = useDispatch();
  const activeFilter = useSelector((state) => state.schedule.filter);

  const visibleEvents = SCHEDULE_EVENTS.filter(
    (event) => activeFilter === 'all' || event.category === activeFilter
  );

  return (
    <section
      id="schedule"
      className="bg-damask-rich py-section-sm lg:py-section-lg px-4 sm:px-gutter-lg lg:px-gutter-xl border-b border-accent scroll-reveal"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-md lg:gap-gutter-xl">
        <ScrollReveal
          variant="fade-up"
          className="w-full"
          innerClassName="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md lg:gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span
              data-design-text-token="label-sm"
              className="font-label text-label-sm uppercase text-light-secondary"
            >
              <span className="lg:hidden">Thursday, Apr 1</span>
              <span className="hidden lg:inline">Thursday, April 1, 2027</span>
            </span>
            <h2
              data-design-text-token="display-lg"
              className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface"
            >
              Day of Celebrations
            </h2>
          </div>

          <div
            data-component-id="tabs-horizontal"
            data-component-type="tabs"
            data-component-variant="horizontal"
          >
            <div
              role="tablist"
              aria-label="Schedule filter"
              className="inline-flex flex-wrap items-center gap-gutter-xs p-gutter-xs rounded-full bg-light-surface border border-accent/50 w-full md:w-auto justify-between"
            >
              {SCHEDULE_TABS.map((tab) => {
                const isActive = activeFilter === tab.filter;
                return (
                  <button
                    key={tab.filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => dispatch(setScheduleFilter(tab.filter))}
                    className={`flex-1 md:flex-initial rounded-full px-2.5 sm:px-gutter-md lg:px-gutter-lg py-2 min-h-[40px] font-label text-[11px] min-[360px]:text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change ${
                      isActive
                        ? 'bg-light-primary text-light-on-primary'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    <span data-design-text-token="label-lg">
                      <span className="lg:hidden">{tab.mobileLabel}</span>
                      <span className="hidden lg:inline">{tab.desktopLabel}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch">
          {visibleEvents.map((event, idx) => (
            <ScrollReveal key={event.id} variant="fade-up" delay={idx * 110} className="h-full">
              <article
                data-category={event.category}
              data-component-id="card-elevated"
              data-component-type="card"
              data-component-variant="elevated"
              className="h-full rounded-lg bg-light-surface border border-accent shadow-[0_2px_14px_rgba(110,13,27,0.05)] p-5 sm:p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
                <span
                  data-design-text-token="label-sm"
                  className="font-label text-label-sm uppercase text-light-primary tabular-nums"
                >
                  <span className="lg:hidden">{event.mobileTimeLabel}</span>
                  <span className="hidden lg:inline">{event.timeLabel}</span>
                </span>
                <h3
                  data-design-text-token="headline-md"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  {event.title}
                </h3>
                <p
                  data-design-text-token="body-md"
                  className="font-body text-body-md text-light-on-surface-variant text-pretty"
                >
                  <span className="lg:hidden">{event.mobileDescription}</span>
                  <span className="hidden lg:inline">{event.description}</span>
                </p>
              </div>
              <div className="hidden lg:flex pt-gutter-sm border-t border-accent/40 items-center gap-gutter-xs text-light-secondary">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  {event.icon}
                </span>
                <span data-design-text-token="label-sm" className="font-label text-label-sm">
                  {event.location}
                </span>
              </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
