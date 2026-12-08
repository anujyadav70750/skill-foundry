import { SERVICES } from '../data/portfolioData';
import InfiniteCarousel from './InfiniteCarousel';
import OptimizedImage from './OptimizedImage';

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="font-experience subpixel-antialiased bg-charcoal text-on-charcoal rounded-[22px] md:rounded-xl py-5 sm:py-6 md:py-9 px-4 md:px-gutter-xl"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header Row (Side-by-side left title & right description with horizontal divider above slides) */}
        <div className="flex flex-row items-center justify-between gap-3.5 sm:gap-6 md:gap-gutter-xl pb-3.5 sm:pb-4 md:pb-5 mb-3.5 sm:mb-4 md:mb-5 border-b border-charcoal-border">
          <h2 className="text-[19px] leading-[24px] sm:text-[26px] sm:leading-[32px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.02em] text-on-charcoal whitespace-nowrap shrink-0">
            Explore <span className="text-brand-orange">Skills</span>
          </h2>
          <p className="text-[11.5px] leading-[16.5px] sm:text-[13px] sm:leading-[19.5px] md:text-[15px] md:leading-[23px] font-medium text-[#E4E7EC] max-w-[215px] sm:max-w-[330px] md:max-w-md min-w-0 text-left text-pretty">
            Practical, step-by-step resources for AI creation, automation, and video editing.
          </p>
        </div>

        {/* Infinite Circular Service Carousel (3 visible on desktop, slim center + peeking sides on mobile) */}
        <InfiniteCarousel
          items={SERVICES}
          initialIndex={0}
          mobileCardRatio={0.54}
          mobileGap={12}
          desktopVisibleCount={3}
          centerScale={1.04}
          desktopCenterScale={1.05}
          sideScale={0.9}
          desktopSideScale={0.93}
          sideOpacity={0.82}
          autoPlayIntervalMs={2600}
          autoPlayGlideMs={1100}
          trackPaddingClassName="py-2.5 md:py-3.5"
          viewportClassName="-mx-4 md:mx-0"
          ariaLabel="Skill Categories Carousel"
          renderItem={({ item: service, isCenter }) => {
            return (
              <a
                href={service.href}
                aria-label={`Browse ${service.title} resources`}
                className="service-card relative block h-full cursor-pointer"
              >
                <div
                  className={`service-card-body service-card-cutout w-full h-full flex flex-col justify-between rounded-[18px] md:rounded-xl pt-3 md:pt-gutter-lg overflow-hidden transition-colors duration-500 ease-in-out ${
                    isCenter
                      ? 'bg-brand-orange text-on-charcoal'
                      : 'bg-charcoal-card border border-charcoal-border'
                  }`}
                >
                  <header
                    className={`px-3 md:px-gutter-lg pb-2 md:pb-gutter-md border-b mb-2 md:mb-gutter-md ${
                      isCenter ? 'border-on-charcoal/25' : 'border-charcoal-border'
                    }`}
                  >
                    <h3 className="text-[13.5px] leading-[18px] sm:text-[15.5px] sm:leading-[21px] md:text-[20px] md:leading-[28px] font-semibold text-on-charcoal">
                      {service.title}
                    </h3>
                  </header>

                  <div className="flex-1 flex flex-col justify-end">
                    <div className="relative w-full">
                      {/* Back-most 16:9 resource thumbnail (3rd latest, deeper neutral fade) */}
                      <div className="service-layer-1 absolute inset-x-5 md:inset-x-10 top-0 z-0 aspect-video rounded-2xl overflow-hidden bg-charcoal-card ring-1 ring-black/25">
                        <div className="absolute inset-0 opacity-40">
                          <OptimizedImage
                            src={service.thumbnails[2].src}
                            alt={service.thumbnails[2].alt}
                            tone="dark"
                            draggable={false}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>

                      {/* Middle 16:9 resource thumbnail (2nd latest, soft neutral fade) */}
                      <div className="service-layer-2 absolute inset-x-2.5 md:inset-x-5 top-2.5 md:top-4 z-10 aspect-video rounded-2xl overflow-hidden bg-charcoal-card ring-1 ring-black/25 shadow-[0_-2px_10px_rgba(0,0,0,0.32)]">
                        <div className="absolute inset-0 opacity-65">
                          <OptimizedImage
                            src={service.thumbnails[1].src}
                            alt={service.thumbnails[1].alt}
                            tone="dark"
                            draggable={false}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>

                      {/* Front 16:9 resource thumbnail (Latest) */}
                      <div className="relative z-20 mt-5 md:mt-8 w-full aspect-video rounded-t-2xl overflow-hidden bg-charcoal-card ring-1 ring-black/20 shadow-[0_-3px_12px_rgba(0,0,0,0.36)]">
                        <div className="absolute inset-0">
                          <OptimizedImage
                            src={service.thumbnails[0].src}
                            alt={service.thumbnails[0].alt}
                            tone="dark"
                            draggable={false}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <span
                  className={`service-arrow-btn absolute bottom-0 right-0 z-10 inline-flex items-center justify-center w-10 h-10 md:w-16 md:h-16 rounded-full text-on-charcoal transition-colors duration-500 ease-in-out ${
                    isCenter
                      ? 'bg-brand-orange'
                      : 'bg-charcoal-card border border-charcoal-border'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px] md:text-headline-sm" aria-hidden="true">
                    north_east
                  </span>
                </span>
              </a>
            );
          }}
        />
      </div>
    </section>
  );
}
