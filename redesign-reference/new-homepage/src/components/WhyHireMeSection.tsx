import { useEffect, useRef, useState } from 'react';
import { HIRE_PORTRAIT_URL, HIRE_STATS } from '../data/portfolioData';
import OptimizedImage from './OptimizedImage';

const COUNT_DURATION_MS = 1600;

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export default function WhyHireMeSection() {
  const statsContainerRef = useRef<HTMLDivElement | null>(null);
  const hasTriggeredRef = useRef(false);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [counts, setCounts] = useState<number[]>(() => HIRE_STATS.map(() => 0));

  useEffect(() => {
    const node = statsContainerRef.current;
    if (!node || hasTriggeredRef.current) return;

    if (typeof IntersectionObserver === 'undefined') {
      hasTriggeredRef.current = true;
      setHasEnteredView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          hasTriggeredRef.current = true;
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEnteredView) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setCounts(HIRE_STATS.map((stat) => stat.value));
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / COUNT_DURATION_MS);
      const eased = easeOutCubic(progress);

      setCounts(HIRE_STATS.map((stat) => Math.round(stat.value * eased)));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setCounts(HIRE_STATS.map((stat) => stat.value));
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hasEnteredView]);

  return (
    <section
      id="about"
      className="font-experience subpixel-antialiased bg-surface-subtle rounded-[22px] md:rounded-xl py-7 sm:py-8 md:py-11 px-4 md:px-gutter-xl"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-12 items-center gap-3.5 sm:gap-6 md:gap-gutter-xl">
        {/* Left Circular Portrait */}
        <div className="col-span-5 flex justify-center relative">
          <div className="relative w-[126px] h-[126px] sm:w-52 sm:h-52 md:w-68 md:h-68 lg:w-80 lg:h-80 shrink-0">
            <div className="w-full h-full rounded-full bg-brand-orange overflow-hidden ring-4 md:ring-[6px] ring-light-surface shadow-[0_12px_28px_rgba(23,23,23,0.12)]">
              <OptimizedImage
                src={HIRE_PORTRAIT_URL}
                alt="Jenny smiling warmly in a crisp white shirt"
                tone="transparent"
                className="w-full h-full object-cover object-top"
                fallbackLabel="Jenny"
              />
            </div>
            <svg
              className="w-7 h-7 sm:w-12 sm:h-12 md:w-16 md:h-16 text-light-on-surface absolute -top-1.5 -right-1.5 md:-top-2 md:-right-2"
              viewBox="0 0 64 64"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 10L22 6M28 14L33 10M36 22L42 18M24 22L28 19M42 28L48 25M32 30L37 28M46 36L52 34M38 38L43 37M14 16L17 13M48 16L52 13" />
            </svg>
          </div>
        </div>

        {/* Right Content & Metrics */}
        <div className="col-span-7 flex flex-col gap-2.5 sm:gap-3.5 md:gap-gutter-md items-start min-w-0">
          <h2 className="text-[19px] leading-[24px] sm:text-[26px] sm:leading-[32px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.02em] text-[#171717] text-balance">
            Why You <span className="text-brand-orange">Hire Me</span> for
            <br />
            Your Next Projects?
          </h2>
          <p className="font-experience subpixel-antialiased text-[11.5px] leading-[16.5px] sm:text-[13px] sm:leading-[19.5px] md:text-[15px] md:leading-[23px] font-medium text-[#262626] max-w-md min-w-0 text-left text-pretty">
            I combine strategic product thinking with high-craft visual execution so your users move effortlessly from
            first impression to conversion—backed by clean, developer-ready design systems.
          </p>

          <div
            ref={statsContainerRef}
            className="grid grid-cols-2 w-full max-w-sm pt-1 md:pt-gutter-xs"
          >
            {HIRE_STATS.map((stat, index) => (
              <div
                key={stat.label}
                className={
                  index === 0
                    ? 'pr-3 sm:pr-5 md:pr-6'
                    : 'border-l border-light-outline-variant pl-3 sm:pl-5 md:pl-6'
                }
              >
                <p
                  aria-label={`${stat.value}${stat.suffix}`}
                  className="text-[20px] leading-[24px] sm:text-[26px] sm:leading-[32px] md:text-[32px] md:leading-[38px] font-bold tracking-[-0.02em] text-[#171717] tabular-nums"
                >
                  {counts[index] ?? stat.value}
                  {stat.suffix}
                </p>
                <p className="mt-0.5 md:mt-1 text-[10.5px] leading-[14.5px] sm:text-[12px] sm:leading-[17px] md:text-[13.5px] md:leading-[19px] font-semibold text-[#3F4756]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <a
            href="#contact"
            className="mt-1 md:mt-gutter-sm inline-flex items-center justify-center gap-1.5 md:gap-2 px-5 py-2 sm:px-7 sm:py-2.5 md:px-8 md:py-3 rounded-full bg-brand-orange text-on-charcoal text-[12.5px] leading-[18px] sm:text-[14px] sm:leading-[20px] md:text-[15px] md:leading-[20px] font-bold tracking-[0.01em] shadow-[0_6px_16px_rgba(253,86,35,0.24)] hover:bg-light-primary transition-colors duration-state-change"
          >
            <span>Hire Me</span>
            <span className="material-symbols-outlined text-[15px] sm:text-[17px] md:text-title-md" aria-hidden="true">
              north_east
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
