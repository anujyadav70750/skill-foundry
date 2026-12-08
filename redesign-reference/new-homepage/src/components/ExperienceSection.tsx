import { EXPERIENCES } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="font-experience subpixel-antialiased mx-gutter-sm md:mx-gutter-lg py-9 md:py-section-lg px-3.5 md:px-gutter-xl"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-[19px] leading-[24px] sm:text-[26px] sm:leading-[32px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.02em] text-center text-[#171717] mb-5 md:mb-10">
          My Work Experience
        </h2>

        <div className="flex flex-col">
          {EXPERIENCES.map((item, index) => {
            const isLast = index === EXPERIENCES.length - 1;

            return (
              <div
                key={item.company}
                className={`grid grid-cols-[minmax(0,0.84fr)_24px_minmax(0,1.16fr)] sm:grid-cols-[minmax(0,0.84fr)_28px_minmax(0,1.16fr)] md:grid-cols-[minmax(0,0.84fr)_36px_minmax(0,1.16fr)] ${
                  isLast ? 'items-start' : 'items-stretch'
                }`}
              >
                {/* Left Column: Company & Period */}
                <div className={`text-left pr-2.5 sm:pr-5 md:pr-8 ${isLast ? '' : 'pb-4 sm:pb-5 md:pb-8'}`}>
                  <h3 className="text-[13.5px] leading-[19px] sm:text-[16px] sm:leading-[23px] md:text-[20px] md:leading-[28px] font-bold tracking-[-0.015em] text-[#171717]">
                    {item.company}
                  </h3>
                  <p className="mt-0.5 md:mt-1 text-[11px] leading-[15.5px] sm:text-[12.5px] sm:leading-[18px] md:text-[14px] md:leading-[20px] font-medium text-[#3F4756] tabular-nums">
                    {item.period}
                  </p>
                </div>

                {/* Center Column: Precision SVG Dotted Ring & Dot-Dot-Dot Vertical Line */}
                <div className="flex flex-col items-center">
                  <svg
                    viewBox="0 0 36 36"
                    className="w-6 h-6 sm:w-7 sm:h-7 md:w-9 md:h-9 shrink-0"
                    aria-hidden="true"
                  >
                    <circle
                      cx="18"
                      cy="18"
                      r="16"
                      fill="#FFFFFF"
                      stroke="#525252"
                      strokeWidth="1.8"
                      strokeDasharray="1.4 2.8"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="11.2"
                      fill={item.dotColor === 'orange' ? '#FD5623' : '#262626'}
                    />
                  </svg>
                  {!isLast && (
                    <span className="experience-dotted-line flex-1 my-0.5" aria-hidden="true" />
                  )}
                </div>

                {/* Right Column: Role & Description */}
                <div className={`text-left pl-5 sm:pl-8 md:pl-14 ${isLast ? '' : 'pb-4 sm:pb-5 md:pb-8'}`}>
                  <h3 className="text-[13.5px] leading-[19px] sm:text-[16px] sm:leading-[23px] md:text-[20px] md:leading-[28px] font-bold tracking-[-0.015em] text-[#171717]">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 md:mt-1.5 text-[11.5px] leading-[16.5px] sm:text-[13px] sm:leading-[19.5px] md:text-[15px] md:leading-[23px] font-medium text-[#262626]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
