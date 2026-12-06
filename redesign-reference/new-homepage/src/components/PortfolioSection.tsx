import { useState } from 'react';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import InfiniteCarousel from './InfiniteCarousel';
import OptimizedImage from './OptimizedImage';

export default function PortfolioSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const project = PORTFOLIO_PROJECTS[activeIndex] ?? PORTFOLIO_PROJECTS[0];

  return (
    <section
      id="portfolio"
      className="font-experience subpixel-antialiased py-9 md:py-section-lg px-4 md:px-gutter-xl max-w-6xl mx-auto"
    >
      <InfiniteCarousel
        items={PORTFOLIO_PROJECTS}
        initialIndex={0}
        mobileCardRatio={0.62}
        desktopVisibleCount={1}
        desktopCardRatio={0.56}
        mobileGap={12}
        desktopGap={28}
        centerScale={1.03}
        desktopCenterScale={1.03}
        sideScale={0.9}
        desktopSideScale={0.91}
        sideOpacity={0.72}
        autoPlayIntervalMs={2900}
        autoPlayGlideMs={1150}
        trackPaddingClassName="py-2 md:py-5"
        viewportClassName="-mx-4 md:mx-0"
        ariaLabel="Portfolio Showcase Carousel"
        onActiveIndexChange={setActiveIndex}
        renderHeader={({ next }) => (
          <div className="flex items-center justify-between gap-gutter-sm sm:gap-gutter-md mb-4 md:mb-gutter-xl">
            <h2 className="text-[20px] leading-[27px] sm:text-[28px] sm:leading-[36px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.02em] text-[#171717] text-balance min-w-0">
              Let&apos;s Have a Look at
              <br />
              my <span className="text-brand-orange">Portfolio</span>
            </h2>
            <a
              href="#portfolio"
              onClick={(e) => {
                e.preventDefault();
                next();
              }}
              className="inline-flex items-center justify-center gap-gutter-xs px-3.5 py-1.5 sm:px-gutter-lg sm:py-2.5 rounded-full bg-brand-orange text-on-charcoal text-[12.5px] leading-[18px] sm:text-[14.5px] sm:leading-[20px] font-semibold hover:bg-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span>See More</span>
              <span className="material-symbols-outlined text-[15px] sm:text-title-md" aria-hidden="true">
                north_east
              </span>
            </a>
          </div>
        )}
        renderItem={({ item, isCenter, onFocusCard }) => (
          <div
            onClick={onFocusCard}
            className={`group relative w-full aspect-video transition-[filter] duration-500 ease-in-out ${
              isCenter
                ? 'drop-shadow-[0_6px_14px_rgba(23,23,23,0.10)]'
                : 'drop-shadow-none cursor-pointer'
            }`}
          >
            <div className="service-card-cutout absolute inset-0 rounded-[18px] md:rounded-xl overflow-hidden bg-surface-subtle border border-light-outline">
              <OptimizedImage
                src={item.img1}
                alt={item.alt1}
                tone="light"
                draggable={false}
                className="w-full h-full object-cover pointer-events-none"
              />
            </div>

            <span
              className={`absolute bottom-0 right-0 z-10 inline-flex items-center justify-center w-10 h-10 md:w-16 md:h-16 rounded-full text-on-charcoal transition-colors duration-500 ease-in-out ${
                isCenter
                  ? 'bg-brand-orange group-hover:bg-light-primary'
                  : 'bg-charcoal group-hover:bg-brand-orange'
              }`}
            >
              <span className="material-symbols-outlined text-[16px] md:text-headline-sm" aria-hidden="true">
                north_east
              </span>
            </span>
          </div>
        )}
      />

      {/* Project Tags, Title & Description (Fixed-Height Rows for Zero Layout Shift) */}
      <div className="flex flex-col items-center text-center mt-3.5 md:mt-gutter-xl gap-2 md:gap-gutter-md">
        <div
          id="portfolio-tags"
          className="flex items-center justify-center flex-nowrap gap-1.5 md:gap-gutter-sm h-[24px] md:h-[30px] max-w-full overflow-hidden"
        >
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 md:px-gutter-md md:py-1.5 rounded-full bg-surface-subtle text-[#1D2939] text-[11px] leading-[16px] md:text-[12.5px] md:leading-[18px] font-semibold whitespace-nowrap shrink-0"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-center w-full max-w-xl h-[24px] sm:h-[28px] md:h-[30px] px-2">
          <h3
            id="portfolio-title"
            title={project.title}
            className="text-[16px] leading-[24px] sm:text-[19px] sm:leading-[28px] md:text-[22px] md:leading-[30px] font-bold text-[#171717] truncate min-w-0"
          >
            {project.title}
          </h3>
        </div>

        <p
          id="portfolio-desc"
          title={project.desc}
          className="text-[12px] leading-[18.5px] sm:text-[13.5px] sm:leading-[21px] md:text-[14.5px] md:leading-[22px] font-medium text-[#3F4756] max-w-2xl line-clamp-2 overflow-hidden text-ellipsis h-[37px] sm:h-[42px] md:h-[44px]"
        >
          {project.desc}
        </p>
      </div>
    </section>
  );
}
