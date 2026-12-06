import { useState } from 'react';

const LEFT_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Service', href: '#services' },
];

const RIGHT_LINKS = [
  { id: 'experience', label: 'Resume', href: '#experience' },
  { id: 'portfolio', label: 'Project', href: '#portfolio' },
  { id: 'contact', label: 'Contact Us', href: '#contact' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  const allLinks = [...LEFT_LINKS, ...RIGHT_LINKS];

  return (
    <header className="fixed top-0 inset-x-0 z-40 pt-gutter-md px-gutter-md md:px-gutter-xl pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto max-w-6xl mx-auto bg-charcoal text-on-charcoal rounded-full px-gutter-md md:px-gutter-lg py-1.5 md:py-2.5 flex items-center justify-between shadow-lg"
      >
        {/* Left Links */}
        <div className="hidden md:flex items-center gap-gutter-sm">
          {LEFT_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setActiveId(link.id)}
                className={
                  isActive
                    ? 'px-gutter-md py-2 rounded-full bg-brand-orange text-on-charcoal font-label text-label-md transition-colors duration-state-change'
                    : 'px-gutter-md py-2 rounded-full text-on-charcoal hover:text-brand-orange font-label text-label-md transition-colors duration-state-change'
                }
              >
                <span>{link.label}</span>
              </a>
            );
          })}
        </div>

        {/* Center Brand Mark */}
        <a
          href="#home"
          onClick={() => setActiveId('home')}
          className="flex items-center gap-gutter-sm shrink-0"
        >
          <span className="inline-flex items-center justify-center w-7 h-7 md:w-9 md:h-9 rounded-full bg-brand-orange text-on-charcoal font-headline text-body-md md:text-title-md">
            J
          </span>
          <span className="font-headline text-body-lg md:text-title-md text-on-charcoal">Jenny</span>
        </a>

        {/* Right Links */}
        <div className="hidden md:flex items-center gap-gutter-sm">
          {RIGHT_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setActiveId(link.id)}
                className={
                  isActive
                    ? 'px-gutter-md py-2 rounded-full bg-brand-orange text-on-charcoal font-label text-label-md transition-colors duration-state-change'
                    : 'px-gutter-md py-2 rounded-full text-on-charcoal hover:text-brand-orange font-label text-label-md transition-colors duration-state-change'
                }
              >
                <span>{link.label}</span>
              </a>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          id="mobile-menu-btn"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-full bg-charcoal-card text-on-charcoal cursor-pointer"
        >
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="pointer-events-auto md:hidden max-w-6xl mx-auto mt-2 bg-charcoal text-on-charcoal rounded-lg p-gutter-md shadow-lg"
        >
          <div className="flex flex-col gap-gutter-xs">
            {allLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => {
                    setActiveId(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={
                    isActive
                      ? 'px-gutter-md py-2 rounded-full bg-brand-orange text-on-charcoal font-label text-label-md'
                      : 'px-gutter-md py-2 rounded-full text-on-charcoal hover:text-brand-orange font-label text-label-md'
                  }
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
