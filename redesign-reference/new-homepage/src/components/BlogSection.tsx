import { BLOG_POSTS } from '../data/portfolioData';
import InfiniteCarousel from './InfiniteCarousel';
import OptimizedImage from './OptimizedImage';

export default function BlogSection() {
  return (
    <section
      id="blog"
      className="font-experience subpixel-antialiased pt-9 pb-6 md:pt-section-lg md:pb-gutter-xl px-4 md:px-gutter-xl max-w-6xl mx-auto"
    >
      <InfiniteCarousel
        items={BLOG_POSTS}
        initialIndex={1}
        mobileCardRatio={0.56}
        mobileGap={12}
        desktopVisibleCount={3}
        centerScale={1.04}
        desktopCenterScale={1.04}
        sideScale={0.9}
        desktopSideScale={0.93}
        sideOpacity={0.78}
        autoPlayIntervalMs={2800}
        autoPlayGlideMs={1100}
        trackPaddingClassName="py-2.5 md:py-6"
        viewportClassName="-mx-4 md:mx-0"
        ariaLabel="Blog Posts Carousel"
        renderHeader={({ next }) => (
          <div className="flex items-center justify-between gap-gutter-sm sm:gap-gutter-md mb-4 md:mb-gutter-xl">
            <h2 className="text-[21px] leading-[27px] sm:text-[28px] sm:leading-[36px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.02em] text-[#171717] min-w-0">
              From my
              <br />
              blog post
            </h2>
            <a
              href="#blog"
              onClick={(event) => {
                event.preventDefault();
                next();
              }}
              className="inline-flex items-center justify-center gap-gutter-xs px-3.5 py-1.5 sm:px-gutter-lg sm:py-2.5 rounded-full bg-brand-orange text-on-charcoal text-[12.5px] leading-[18px] sm:text-[14.5px] sm:leading-[20px] font-semibold hover:bg-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span>View All</span>
              <span className="material-symbols-outlined text-[15px] sm:text-title-md" aria-hidden="true">
                north_east
              </span>
            </a>
          </div>
        )}
        renderItem={({ item: post, isCenter, onFocusCard }) => (
          <a
            href="#blog"
            onClick={(event) => {
              event.preventDefault();
              if (!isCenter) {
                onFocusCard();
              }
            }}
            draggable={false}
            className="group flex flex-col justify-between h-full"
          >
            <div>
              <div className="relative w-full aspect-video mb-2 md:mb-gutter-md">
                <div className="blog-card-cutout absolute inset-0 rounded-[14px] md:rounded-lg overflow-hidden bg-surface-subtle">
                  <OptimizedImage
                    src={post.image}
                    alt={post.alt}
                    tone="light"
                    draggable={false}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span
                  className={`absolute bottom-0 right-0 z-10 inline-flex items-center justify-center w-9 h-9 md:w-12 md:h-12 rounded-full text-on-charcoal transition-colors duration-500 ease-in-out ${
                    isCenter
                      ? 'bg-brand-orange group-hover:bg-light-primary'
                      : 'bg-charcoal group-hover:bg-brand-orange'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px] md:text-[20px]" aria-hidden="true">
                    north_east
                  </span>
                </span>
              </div>
              <span className="inline-block px-3 py-0.5 md:px-gutter-md md:py-1 rounded-full bg-surface-subtle text-[#1D2939] text-[11px] leading-[15px] md:text-[12px] md:leading-[16px] font-semibold mb-1.5 md:mb-gutter-sm">
                {post.category}
              </span>
              <h3 className="text-[14px] leading-[20px] sm:text-[15.5px] sm:leading-[22px] md:text-[17px] md:leading-[24px] font-bold text-[#171717] text-balance group-hover:text-brand-orange transition-colors duration-state-change mb-2 md:mb-gutter-sm">
                {post.title}
              </h3>
            </div>
            <p className="text-[11px] leading-[15px] md:text-[12px] md:leading-[17px] font-medium text-[#3F4756] flex items-center gap-1 md:gap-gutter-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" aria-hidden="true" />
              <span>{post.author}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand-orange ml-0.5 md:ml-1" aria-hidden="true" />
              <span className="tabular-nums">{post.date}</span>
            </p>
          </a>
        )}
      />
    </section>
  );
}
