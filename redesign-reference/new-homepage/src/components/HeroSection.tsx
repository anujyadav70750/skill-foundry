import { HERO_PORTRAIT_URL } from '../data/portfolioData';
import OptimizedImage from './OptimizedImage';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="font-experience subpixel-antialiased pt-2.5 sm:pt-5 md:pt-gutter-xl pb-4 md:pb-0 px-4 md:px-gutter-xl max-w-6xl mx-auto"
    >
      {/* 1. Greeting Pill & Layered Display Headline (z-10 so Portrait Crown Overlaps in Front at z-20) */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="relative inline-flex items-center mb-1.5 sm:mb-2 md:mb-3">
          <span className="px-4 py-1 md:px-5 md:py-1.5 rounded-full border-[1.25px] border-[#171717] bg-light-surface text-[12.5px] leading-[16px] md:text-[14px] md:leading-[18px] font-semibold text-[#171717]">
            Hello!
          </span>
          <svg
            className="w-5 h-5 -mt-4 -ml-0.5 md:w-6 md:h-6 text-brand-orange md:-mt-5 md:-ml-1"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M5 12L9 5M11 14L17 9M13 19L20 17" />
          </svg>
        </div>

        <h1 className="text-[clamp(30px,8.5vw,35px)] leading-[1.12] sm:text-[46px] sm:leading-[52px] md:text-[58px] md:leading-[66px] lg:text-[66px] lg:leading-[74px] font-bold tracking-[-0.025em] md:tracking-[-0.02em] text-[#171717] max-w-4xl">
          I&rsquo;m <span className="text-brand-orange">Jenny,</span>
          <br />
          <span className="whitespace-nowrap">Product Designer</span>
        </h1>
      </div>

      {/* 2. Responsive Hero Stage:
          - Mobile & Small Tablet (< 768px): Center Portrait sits first (order-1) overlapping "Product Designer", followed by 2-Column Proof Row below (order-2 & order-3)
          - Tablet & Desktop (>= 768px): 3-Column Stage (Left Proof order-1 | Center Portrait order-2 overlapping "Product Designer" & flush at bottom | Right Proof order-3) */}
      <div className="grid grid-cols-12 items-start md:items-center gap-x-3 gap-y-4 md:gap-gutter-lg">
        {/* Left Proof Block: Quote & Stacked 450+ Stat */}
        <div className="col-span-7 order-2 md:col-span-3 md:order-1 md:pb-8 flex flex-col gap-2.5 sm:gap-3.5 md:gap-gutter-lg text-left">
          <div className="flex flex-col items-start">
            <span
              className="text-[24px] sm:text-[28px] md:text-[36px] font-bold text-[#171717] leading-none -mb-0.5 md:mb-0.5 select-none"
              aria-hidden="true"
            >
              &ldquo;
            </span>
            <p className="text-[11.5px] leading-[16px] sm:text-[13px] sm:leading-[19px] md:text-[14.5px] md:leading-[22px] font-medium text-[#1D2939] text-pretty max-w-[215px] sm:max-w-xs">
              Jenny&apos;s exceptional product design ensured our website&apos;s success. Highly recommended!
            </p>
          </div>
          <div>
            <p className="text-[20px] leading-[24px] sm:text-[24px] sm:leading-[29px] md:text-[28px] md:leading-[34px] font-bold text-[#171717] tabular-nums">
              450+
            </p>
            <p className="text-[11px] leading-[15px] sm:text-[12.5px] sm:leading-[17px] md:text-[13.5px] md:leading-[18px] font-semibold text-[#3F4756]">
              Client Served
            </p>
          </div>
        </div>

        {/* Center Heroic Portrait & Floating Action Pill (z-20 so Hair Crown Overlaps in Front of "Product Designer" on Mobile & Desktop) */}
        <div className="col-span-12 order-1 relative z-20 -mt-7 sm:-mt-9 md:col-span-6 md:order-2 md:-mt-10 lg:-mt-12 flex flex-col items-center">
          <div className="relative w-[min(324px,88vw)] sm:w-[372px] md:w-[410px] lg:w-[468px] flex flex-col items-center">
            {/* Alpha-Transparent Portrait Cutout & Orange Semicircle */}
            <div className="w-full aspect-square overflow-visible flex items-end justify-center relative">
              <OptimizedImage
                src={HERO_PORTRAIT_URL}
                alt="Jenny, Product Designer smiling in a crisp white shirt"
                priority
                tone="transparent"
                wrapperClassName="w-full h-full"
                className="w-full h-full object-contain object-bottom drop-shadow-[0_2px_6px_rgba(23,23,23,0.04)]"
                fallbackLabel="Jenny"
              />

              {/* Decorative Hand-Drawn Star Outline on Right Shoulder Arc */}
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-[#171717] absolute top-[57%] right-[21%] pointer-events-none select-none"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3.2L14.3 8.4L19.9 9.1L15.7 12.9L16.9 18.4L12 15.6L7.1 18.4L8.3 12.9L4.1 9.1L9.7 8.4L12 3.2Z" />
              </svg>
            </div>

            {/* Overlapping White Pill CTA Capsule & Hand-Drawn Curved Pointer Arrow */}
            <div className="absolute bottom-2.5 sm:bottom-3.5 md:bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center">
              <svg
                className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-[#171717] -mr-1.5 -mt-6 sm:-mt-8 md:-mt-10 shrink-0 pointer-events-none select-none"
                viewBox="0 0 44 44"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M10 6C4 18 9 31 32 31" />
                <path d="M26 25.5L33 31L26 36.5" />
              </svg>
              <div className="bg-light-surface border border-light-outline rounded-full p-1 sm:p-1.5 flex items-center gap-1.5 sm:gap-2 shadow-lg whitespace-nowrap">
                <a
                  href="#portfolio"
                  className="inline-flex items-center justify-center gap-1 md:gap-1.5 min-h-[38px] md:min-h-[44px] px-4 py-1.5 sm:px-5 sm:py-2 md:px-6 md:py-2.5 rounded-full bg-brand-orange text-on-charcoal text-[12.5px] leading-[18px] sm:text-[14px] sm:leading-[20px] md:text-[15.5px] md:leading-[22px] font-semibold hover:bg-light-primary transition-colors duration-state-change"
                >
                  <span>Portfolio</span>
                  <span
                    className="material-symbols-outlined text-[15px] sm:text-[17px] md:text-title-md"
                    aria-hidden="true"
                  >
                    north_east
                  </span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center min-h-[38px] md:min-h-[44px] px-5 py-1.5 sm:px-6 sm:py-2 md:px-7 md:py-2.5 rounded-full bg-transparent text-[#171717] border-[1.5px] border-[#171717] text-[12.5px] leading-[18px] sm:text-[14px] sm:leading-[20px] md:text-[15.5px] md:leading-[22px] font-semibold hover:bg-surface-subtle transition-colors duration-state-change"
                >
                  <span>Hire Me</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Proof Block: 5-Star Rating & 10 Years Expert with Extended Dark Underline */}
        <div className="col-span-5 order-3 md:col-span-3 md:order-3 md:pb-8 pt-0.5 md:pt-0 flex flex-col items-end gap-0.5 md:gap-1 text-right">
          <div className="flex items-center flex-nowrap gap-0.5 text-brand-orange" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, index) => (
              <span
                key={index}
                className="material-symbols-outlined material-icon-filled text-[15px] sm:text-[17.5px] md:text-[20px]"
                aria-hidden="true"
              >
                star
              </span>
            ))}
          </div>
          <p className="mt-0.5 text-[20px] leading-[24px] sm:text-[24px] sm:leading-[30px] md:text-[30px] md:leading-[36px] font-bold text-[#171717] tabular-nums whitespace-nowrap">
            10 Years
          </p>
          <p className="text-[11.5px] leading-[16px] sm:text-[13px] sm:leading-[18px] md:text-[14.5px] md:leading-[20px] font-semibold text-[#3F4756]">
            Expert
          </p>
          <span
            className="block w-20 sm:w-28 md:w-36 border-b-[1.5px] border-[#171717] mt-1 md:mt-1.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
