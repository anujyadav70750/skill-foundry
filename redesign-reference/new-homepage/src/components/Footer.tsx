import { useState, type FormEvent } from 'react';

const SOCIAL_LINKS = [
  { label: 'Dribbble', icon: 'public', href: '#home' },
  { label: 'Behance', icon: 'palette', href: '#home' },
  { label: 'YouTube', icon: 'play_arrow', href: '#home' },
  { label: 'LinkedIn', icon: 'share', href: '#home' },
  { label: 'Instagram', icon: 'photo_camera', href: '#home' },
];

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Service', href: '#services' },
  { label: 'Resume', href: '#experience' },
  { label: 'Project', href: '#portfolio' },
];

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer
      id="contact"
      className="font-experience subpixel-antialiased bg-charcoal text-on-charcoal rounded-t-[22px] md:rounded-t-xl pt-7 pb-6 sm:pt-9 md:pt-14 md:pb-8 px-4 md:px-gutter-xl mt-4 md:mt-gutter-xl"
    >
      <div className="max-w-6xl mx-auto">
        {/* Top Connect CTA Row */}
        <div className="flex items-center justify-between gap-3 md:gap-gutter-md pb-5 sm:pb-6 md:pb-10 border-b border-charcoal-border">
          <h2 className="text-[19px] leading-[24px] sm:text-[26px] sm:leading-[32px] md:text-[40px] md:leading-[48px] font-bold tracking-[-0.02em] text-on-charcoal min-w-0 text-balance">
            Let&apos;s <span className="text-brand-orange">Connect</span> there
          </h2>
          <a
            href="#project-cta-form"
            className="inline-flex items-center justify-center gap-1.5 md:gap-2 px-4 py-2 sm:px-6 sm:py-2.5 md:px-7 md:py-3 rounded-full bg-brand-orange text-on-charcoal text-[12.5px] leading-[18px] sm:text-[14px] sm:leading-[20px] md:text-[15px] md:leading-[20px] font-bold tracking-[0.01em] shadow-[0_6px_16px_rgba(253,86,35,0.24)] hover:bg-light-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            <span>Hire me</span>
            <span className="material-symbols-outlined text-[15px] sm:text-[17px] md:text-title-md" aria-hidden="true">
              north_east
            </span>
          </a>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-5 gap-y-7 md:gap-gutter-xl py-6 sm:py-7 md:py-10 border-b border-charcoal-border">
          {/* Brand Bio & Socials */}
          <div className="col-span-2 md:col-span-4 flex flex-col gap-3 md:gap-4">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 w-fit group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange rounded-full"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-full bg-brand-orange text-on-charcoal font-bold text-[15px] md:text-[17px]">
                J
              </span>
              <span className="text-[17px] leading-[22px] md:text-[19px] md:leading-[24px] font-bold tracking-[-0.015em] text-on-charcoal group-hover:text-brand-orange transition-colors duration-state-change">
                Jenny
              </span>
            </a>
            <p className="text-[11.5px] leading-[17px] sm:text-[13px] sm:leading-[19.5px] md:text-[14.5px] md:leading-[22px] font-medium text-[#E4E7EC] max-w-sm text-pretty">
              Senior Product Designer helping ambitious teams turn complex workflows into clear, delightful web and
              mobile products.
            </p>
            <div className="flex items-center gap-2 md:gap-2.5 pt-0.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="inline-flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-full bg-charcoal-card border border-charcoal-border text-on-charcoal hover:bg-brand-orange hover:border-brand-orange hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange transition-[background-color,border-color,transform] duration-state-change"
                >
                  <span className="material-symbols-outlined text-[15px] md:text-body-lg" aria-hidden="true">
                    {social.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation" className="col-span-1 md:col-span-2 flex flex-col gap-2 md:gap-2.5">
            <h3 className="text-[13px] leading-[18px] sm:text-[14px] sm:leading-[20px] md:text-[15px] md:leading-[20px] font-bold tracking-[-0.01em] text-brand-orange mb-0.5">
              Navigation
            </h3>
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="w-fit text-[12px] leading-[18px] sm:text-[13px] sm:leading-[19px] md:text-[14.5px] md:leading-[21px] font-medium text-[#E4E7EC] hover:text-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange rounded-xs transition-colors duration-state-change"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Contact */}
          <div className="col-span-1 md:col-span-3 flex flex-col gap-2 md:gap-2.5 min-w-0">
            <h3 className="text-[13px] leading-[18px] sm:text-[14px] sm:leading-[20px] md:text-[15px] md:leading-[20px] font-bold tracking-[-0.01em] text-brand-orange mb-0.5">
              Contact
            </h3>
            <a
              href="tel:+0123456789"
              className="w-fit text-[12px] leading-[18px] sm:text-[13px] sm:leading-[19px] md:text-[14.5px] md:leading-[21px] font-medium text-[#E4E7EC] hover:text-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange rounded-xs transition-colors duration-state-change tabular-nums"
            >
              +0123-456-789
            </a>
            <a
              href="#home"
              className="max-w-full w-fit text-[12px] leading-[18px] sm:text-[13px] sm:leading-[19px] md:text-[14.5px] md:leading-[21px] font-medium text-[#E4E7EC] hover:text-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange rounded-xs transition-colors duration-state-change truncate"
            >
              jennydesign.studio
            </a>
            <a
              href="mailto:hello@jennydesign.com"
              className="max-w-full w-fit text-[12px] leading-[18px] sm:text-[13px] sm:leading-[19px] md:text-[14.5px] md:leading-[21px] font-medium text-[#E4E7EC] hover:text-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange rounded-xs transition-colors duration-state-change truncate"
            >
              hello@jennydesign.com
            </a>
          </div>

          {/* Newsletter */}
          <div className="col-span-2 md:col-span-3 flex flex-col gap-2.5 md:gap-3">
            <h3 className="text-[13px] leading-[18px] sm:text-[14px] sm:leading-[20px] md:text-[15px] md:leading-[20px] font-bold tracking-[-0.01em] text-brand-orange">
              Get the latest information
            </h3>
            <form
              onSubmit={handleSubscribe}
              className="flex items-center bg-charcoal-card border border-charcoal-border focus-within:border-brand-orange rounded-full p-1 pl-3.5 md:pl-4 transition-colors duration-state-change"
            >
              <label className="sr-only" htmlFor="footer-email">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                placeholder="Email address"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                className="w-full min-w-0 border-0 bg-transparent py-1.5 pr-2 text-[12.5px] leading-[18px] md:text-[14px] md:leading-[20px] font-medium text-on-charcoal placeholder:text-charcoal-muted/80 focus:outline-none focus:ring-0"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="inline-flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-full bg-brand-orange text-on-charcoal hover:bg-light-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange transition-colors duration-state-change shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px] md:text-[18px]" aria-hidden="true">
                  send
                </span>
              </button>
            </form>
            {subscribed && (
              <p className="text-[11.5px] leading-[16px] md:text-[12.5px] md:leading-[18px] font-semibold text-brand-orange" role="status">
                Subscribed! Thanks for joining.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-gutter-md pt-5 md:pt-6 text-charcoal-muted text-[11px] leading-[16px] md:text-[12.5px] md:leading-[18px] font-medium">
          <p>
            Copyright © 2023 <span className="text-brand-orange font-semibold">Jenny</span>. All Rights Reserved.
          </p>
          <div className="flex items-center gap-2 md:gap-gutter-sm">
            <a
              href="#home"
              className="hover:text-on-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange rounded-xs transition-colors duration-state-change whitespace-nowrap"
            >
              User Terms &amp; Conditions
            </a>
            <span aria-hidden="true">|</span>
            <a
              href="#home"
              className="hover:text-on-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange rounded-xs transition-colors duration-state-change whitespace-nowrap"
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
