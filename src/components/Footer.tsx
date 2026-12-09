import React from 'react';
import { siteConfig } from '../config/siteConfig';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'EV Charging', href: '#ev-charging' },
  { label: 'Mydukur Cafe', href: '#mydukur-cafe' },
  { label: 'Veeraiah Hotel', href: '#veeraiah-hotel' },
  { label: 'Swimming Pool', href: '#swimming-pool' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  const { brand, location } = siteConfig;

  return (
    <footer className="border-t border-white/10 bg-[#050505] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-display text-xl font-bold tracking-tight text-white"
            >
              {brand.name}
            </a>
            <p className="mt-2 font-mono text-xs tracking-wider text-[#A5F500]">
              {brand.tagline}
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#9A9FA6]">
              {location.venueName} · {location.addressLines.join(', ')}.
            </p>
            <p className="mt-2 font-mono text-xs text-[#C8CCD2]">
              {brand.domain}
            </p>
          </div>

          <div className="md:col-span-7">
            <nav
              aria-label="Footer Navigation"
              className="grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-4"
            >
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[#B2B7BF] transition-colors hover:text-[#A5F500] whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <p className="mt-8 border-t border-white/10 pt-5 text-xs leading-relaxed text-[#7E848E]">
              {brand.developmentNotice} All tariffs, target timelines, and
              hospitality categories are indicative and subject to final project
              readiness.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#7E848E] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <p>NH-40, near Mydukur · Kadapa District · Andhra Pradesh, India</p>
        </div>
      </div>
    </footer>
  );
};
