import { TESTIMONIALS } from '../data/portfolioData';
import InfiniteCarousel from './InfiniteCarousel';
import OptimizedImage from './OptimizedImage';

export default function TestimonialsSection() {
  return (
    <section className="font-experience subpixel-antialiased bg-charcoal text-on-charcoal rounded-[22px] md:rounded-xl py-6 md:py-9 px-4 md:px-gutter-xl">
      <div className="max-w-6xl mx-auto">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center mb-3.5 md:mb-6 gap-1.5 md:gap-3">
          <div className="relative inline-block">
            <h2 className="text-[21px] leading-[27px] sm:text-[26px] sm:leading-[34px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.02em] text-on-charcoal text-balance">
              Testimonials that
              <br />
              Speak to <span className="text-brand-orange">My Results</span>
            </h2>
            <svg
              className="w-7 h-7 text-on-charcoal absolute -top-2 -right-8 hidden sm:block"
              viewBox="0 0 28 28"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 12L10 4M12 15L20 9M15 21L24 20" />
            </svg>
          </div>
          <p className="text-[12px] leading-[18px] sm:text-[13.5px] sm:leading-[21px] md:text-[14.5px] md:leading-[22px] font-medium text-[#E4E7EC] max-w-lg text-pretty">
            Real feedback from founders and product leaders who partnered with me to launch sharper digital
            experiences.
          </p>
        </div>

        {/* Infinite Circular Testimonials Carousel */}
        <InfiniteCarousel
          items={TESTIMONIALS}
          initialIndex={1}
          mobileCardRatio={0.62}
          mobileGap={12}
          desktopVisibleCount={3}
          centerScale={1.04}
          desktopCenterScale={1.04}
          sideScale={0.9}
          desktopSideScale={0.93}
          sideOpacity={0.76}
          autoPlayIntervalMs={3000}
          autoPlayGlideMs={1150}
          trackPaddingClassName="py-2.5 md:py-3.5"
          viewportClassName="-mx-4 md:mx-0"
          ariaLabel="Client Testimonials Carousel"
          renderItem={({ item, isCenter, onFocusCard }) => (
            <article
              onClick={onFocusCard}
              className={`bg-charcoal-card border border-charcoal-border rounded-[16px] md:rounded-lg p-3.5 md:p-gutter-lg flex flex-col justify-between h-full relative transition-shadow duration-500 ease-in-out ${
                isCenter ? 'shadow-lg' : 'cursor-pointer'
              }`}
            >
              <div>
                <div className="flex items-center gap-gutter-xs mb-2.5 md:mb-gutter-md">
                  <div className="flex items-center gap-0.5 text-brand-orange" aria-label="5 stars">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <span
                        key={starIndex}
                        className="material-symbols-outlined material-icon-filled text-[15px] md:text-title-md"
                        aria-hidden="true"
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <span className="text-[12px] leading-[16px] md:text-[13px] md:leading-[18px] font-semibold text-on-charcoal tabular-nums ml-1">
                    {item.rating}
                  </span>
                </div>
                <p
                  className={`text-[12px] leading-[18.5px] sm:text-[13.5px] sm:leading-[21px] md:text-[14.5px] md:leading-[22px] font-medium mb-4 md:mb-gutter-lg text-pretty ${
                    isCenter ? 'text-on-charcoal' : 'text-[#E4E7EC]'
                  }`}
                >
                  {item.quote}
                </p>
              </div>

              <footer className="flex items-center justify-between gap-2 md:gap-gutter-sm">
                <div className="flex items-center gap-2 md:gap-gutter-sm min-w-0">
                  <OptimizedImage
                    src={item.avatar}
                    alt={item.name}
                    tone="dark"
                    draggable={false}
                    fallbackLabel={item.name}
                    wrapperClassName="w-8 h-8 md:w-10 md:h-10 rounded-full shrink-0"
                    className="w-full h-full object-cover"
                  />
                  <div className="min-w-0">
                    <h3 className="text-[13px] leading-[18px] md:text-[14.5px] md:leading-[20px] font-bold text-on-charcoal truncate">
                      {item.name}
                    </h3>
                    <p className="text-[10.5px] leading-[14px] md:text-[12px] md:leading-[16px] font-medium text-[#D0D5DD] truncate">
                      {item.role}
                    </p>
                  </div>
                </div>
                <span
                  className="material-symbols-outlined text-[24px] md:text-headline-lg text-charcoal-muted/40 select-none shrink-0"
                  aria-hidden="true"
                >
                  format_quote
                </span>
              </footer>
            </article>
          )}
        />
      </div>
    </section>
  );
}
