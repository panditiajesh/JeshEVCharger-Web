import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'EV Charging', href: '#ev-charging' },
  { label: 'Mydukur Cafe', href: '#mydukur-cafe' },
  { label: 'Veeraiah Hotel', href: '#veeraiah-hotel' },
  { label: 'Swimming Pool', href: '#swimming-pool' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i -= 1) {
        const id = NAV_ITEMS[i].href.slice(1);
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-white/10 bg-[#050505]/92 backdrop-blur-md'
          : 'border-b border-white/5 bg-[#050505]/75 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={handleLinkClick}
          className="font-display text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A5F500]"
        >
          {siteConfig.brand.name}
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A5F500] ${
                  isActive
                    ? 'text-[#A5F500]'
                    : 'text-[#C8CCD2] hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#A5F500] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#A5F500] px-4 py-2 text-xs font-semibold text-[#050505] transition-colors duration-150 hover:bg-[#B8FF26] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A5F500]"
          >
            Locate JESH EV
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white transition-colors hover:border-white/30 xl:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A5F500]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#08090B] xl:hidden">
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-1 px-4 py-4 sm:px-6"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className={`flex min-h-[44px] items-center text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#A5F500]'
                      : 'text-[#D0D4DA] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="col-span-2 mt-3 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#A5F500] px-4 py-2.5 text-sm font-semibold text-[#050505] transition-colors hover:bg-[#B8FF26] sm:hidden"
            >
              Locate JESH EV
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
