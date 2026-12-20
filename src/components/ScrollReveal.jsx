import { useEffect, useRef, useState } from 'react';

const HIDDEN_TRANSFORMS = {
  'fade-up': 'translate3d(0, 42px, 0)',
  'fade-right': 'translate3d(-42px, 0, 0)',
  'fade-left': 'translate3d(42px, 0, 0)',
  'scale-in': 'translate3d(0, 28px, 0) scale(0.94)',
};

/**
 * Animates children every time the wrapper enters the viewport while scrolling.
 * Clears transform and will-change after landing so text renders with crisp native subpixel smoothing.
 */
export default function ScrollReveal({
  children,
  variant = 'fade-up',
  delay = 0,
  className = '',
  innerClassName = '',
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isSettled, setIsSettled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setReducedMotion(true);
      setIsVisible(true);
      setIsSettled(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
          } else {
            setIsVisible(false);
            setIsSettled(false);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || reducedMotion) return;
    const timer = setTimeout(() => {
      setIsSettled(true);
    }, 800 + delay);
    return () => clearTimeout(timer);
  }, [isVisible, delay, reducedMotion]);

  const hiddenTransform = HIDDEN_TRANSFORMS[variant] ?? HIDDEN_TRANSFORMS['fade-up'];

  const animatedStyle = reducedMotion
    ? undefined
    : isVisible && isSettled
      ? {
          opacity: 1,
          transform: 'none',
          willChange: 'auto',
        }
      : {
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translate3d(0, 0, 0) scale(1)' : hiddenTransform,
          transition: `opacity 750ms cubic-bezier(0.16, 1, 0.3, 1) ${
            isVisible ? delay : 0
          }ms, transform 750ms cubic-bezier(0.16, 1, 0.3, 1) ${isVisible ? delay : 0}ms`,
          willChange: 'opacity, transform',
        };

  return (
    <div ref={ref} className={className}>
      <div
        style={animatedStyle}
        onTransitionEnd={(e) => {
          if (e.target === e.currentTarget && isVisible && e.propertyName === 'transform') {
            setIsSettled(true);
          }
        }}
        className={`h-full ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
