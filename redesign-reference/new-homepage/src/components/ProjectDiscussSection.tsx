import { Fragment, useState, type FormEvent } from 'react';
import { MARQUEE_ITEMS } from '../data/portfolioData';

export default function ProjectDiscussSection() {
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (trimmed) {
      setFeedback(`Thanks! Call invite details sent to ${trimmed}.`);
      setEmail('');
    }
  };

  return (
    <>
      {/* 7. Have An Awesome Project Idea? Let's Discuss Section */}
      <section className="font-experience subpixel-antialiased py-8 sm:py-9 md:py-section-lg px-4 md:px-gutter-xl max-w-4xl mx-auto text-center">
        <h2 className="text-[21px] leading-[28px] sm:text-[26px] sm:leading-[34px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.02em] text-[#171717] text-balance mb-4 sm:mb-5 md:mb-7">
          Have An Awesome Project
          <br />
          Idea? <span className="text-brand-orange">Let&rsquo;s Discuss</span>
        </h2>

        {/* Shared Width Wrapper so Trust Signals Stay Strictly Parallel Under the Email Box */}
        <div className="w-full max-w-[640px] mx-auto">
          {/* Email Input Pill Bar */}
          <form
            id="project-cta-form"
            onSubmit={handleSubmit}
            className="flex items-center justify-between gap-1.5 sm:gap-2 md:gap-gutter-sm bg-light-surface border-[1.25px] border-[#98A2B3] focus-within:border-brand-orange rounded-full p-1 md:p-1.5 w-full transition-colors duration-state-change"
          >
            <label className="flex items-center gap-2 sm:gap-2.5 md:gap-3 flex-1 min-w-0 cursor-text">
              <span className="sr-only">Email Address</span>
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-[#FFE2D9] text-brand-orange shrink-0"
              >
                <svg
                  className="w-4 h-4 sm:w-[18px] sm:h-[18px] md:w-5 md:h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect x="2" y="4" width="20" height="16" rx="4" fill="#FD5623" />
                  <path
                    d="M5.5 7.5L12 12.25L18.5 7.5"
                    stroke="#FFFFFF"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <input
                id="project-email-input"
                type="email"
                required
                placeholder="Enter Email Address"
                inputMode="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (feedback) setFeedback('');
                }}
                className="w-full border-0 bg-transparent px-1 md:px-1.5 py-1 md:py-1.5 text-[12px] leading-[18px] sm:text-[13.5px] sm:leading-[20px] md:text-[14.5px] md:leading-[22px] font-semibold text-[#171717] placeholder:text-[#262626] focus:outline-none focus:ring-0"
              />
            </label>
            <button
              type="submit"
              className="inline-flex items-center justify-center h-8 sm:h-9 md:h-10 px-4 sm:px-5 md:px-7 rounded-full bg-brand-orange text-on-charcoal text-[11.5px] leading-[16px] sm:text-[13px] sm:leading-[18px] md:text-[14px] md:leading-[20px] font-semibold hover:bg-light-primary transition-colors duration-state-change shrink-0 cursor-pointer"
            >
              <span>Book Call</span>
            </button>
          </form>

          {feedback && (
            <p
              id="project-cta-feedback"
              className="text-[12px] md:text-[13px] leading-[18px] font-semibold text-brand-orange mt-2.5 md:mt-gutter-sm"
              role="status"
            >
              {feedback}
            </p>
          )}

          {/* 3 Trust Signals:
              - Mobile (< 640px): 2-line balanced pyramid strictly inside email box bounds (Row 1: left & right; Row 2: centered)
              - Tablet & Desktop (>= 640px): Single row strictly parallel to the left & right boundaries of the email box */}
          <div className="grid grid-cols-2 gap-x-3 gap-y-2 sm:flex sm:items-center sm:justify-between sm:gap-3 w-full px-1 sm:px-1.5 mt-3 sm:mt-3.5 md:mt-4">
            <div className="flex items-center gap-1.5 justify-self-start shrink-0">
              <svg
                className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-orange shrink-0"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 8.2L6.3 11.5L13 4.5"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-[11.5px] leading-[16px] sm:text-[12px] sm:leading-[16px] md:text-[13px] md:leading-[18px] font-semibold text-[#1D2939] tabular-nums whitespace-nowrap">
                4.9/5 Average Ratings
              </span>
            </div>
            <div className="flex items-center gap-1.5 justify-self-end sm:justify-self-auto shrink-0">
              <svg
                className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-orange shrink-0"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 8.2L6.3 11.5L13 4.5"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-[11.5px] leading-[16px] sm:text-[12px] sm:leading-[16px] md:text-[13px] md:leading-[18px] font-semibold text-[#1D2939] tabular-nums whitespace-nowrap">
                25+ Winning Awards
              </span>
            </div>
            <div className="col-span-2 flex items-center gap-1.5 justify-self-center sm:col-span-1 sm:justify-self-auto shrink-0">
              <svg
                className="w-3.5 h-3.5 md:w-4 md:h-4 text-brand-orange shrink-0"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 8.2L6.3 11.5L13 4.5"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-[11.5px] leading-[16px] sm:text-[12px] sm:leading-[16px] md:text-[13px] md:leading-[18px] font-semibold text-[#1D2939] whitespace-nowrap">
                Certified Product Designer
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Tilted Orange & White Marquee Banner */}
      <div className="marquee-banner font-experience subpixel-antialiased py-3 md:py-gutter-lg overflow-hidden">
        <div className="bg-brand-orange py-2.5 md:py-gutter-md">
          <div className="bg-light-surface py-2.5 md:py-gutter-md -rotate-2 scale-105 shadow-sm overflow-hidden">
            <div className="marquee-track flex w-max will-change-transform">
              {[0, 1].map((copyIdx) => (
                <div
                  key={copyIdx}
                  aria-hidden={copyIdx === 1}
                  className="flex items-center shrink-0 gap-5 pr-5 md:gap-gutter-xl md:pr-gutter-xl whitespace-nowrap"
                >
                  {[0, 1, 2].map((repeatIdx) =>
                    MARQUEE_ITEMS.map((item) => (
                      <Fragment key={`${copyIdx}-${repeatIdx}-${item}`}>
                        <span className="text-[15px] leading-[21px] sm:text-[17px] sm:leading-[24px] md:text-[21px] md:leading-[28px] font-bold text-[#171717]">
                          {item}
                        </span>
                        <span
                          className="text-brand-orange text-[15px] leading-[21px] sm:text-[17px] sm:leading-[24px] md:text-[21px] md:leading-[28px] font-bold"
                          aria-hidden="true"
                        >
                          ✦
                        </span>
                      </Fragment>
                    )),
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
