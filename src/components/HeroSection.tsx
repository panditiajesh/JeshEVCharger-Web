import React from 'react';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { MediaFrame } from './MediaFrame';

export const HeroSection: React.FC = () => {
  return (
    <section id="home" className="relative bg-[#050505]">
      {/* Full-viewport twilight hero canvas */}
      <div className="relative min-h-[82vh] w-full overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <MediaFrame
            src={siteConfig.images.hero}
            alt="JESH EV CHARGER flagship highway EV charging canopy, cafe pavilion, and manicured lawn along NH-40 at twilight"
            fallbackTitle="JESH EV CHARGER — NH-40 Destination"
            aspectClass="h-full w-full"
            priority
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#050505]/95 via-[#050505]/72 to-[#050505]/30"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/50"
            />
          </MediaFrame>
        </div>

        <div className="relative z-10 mx-auto flex min-h-[82vh] max-w-7xl flex-col justify-end px-4 pb-14 pt-24 sm:px-6 sm:pb-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#A5F500] sm:text-sm">
              {siteConfig.hero.kicker}
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.06] tracking-tight text-white">
              {siteConfig.hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D4D8DF] sm:text-lg">
              {siteConfig.hero.subheadline}
            </p>

            <p className="mt-4 font-mono text-xs tracking-wider text-[#9A9FA6]">
              {siteConfig.brand.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#ev-charging"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#A5F500] px-6 py-3 text-sm font-semibold text-[#050505] transition-colors duration-150 hover:bg-[#B8FF26] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A5F500]"
              >
                Explore Our Facilities
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#location-map"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/25 bg-[#050505]/60 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-150 hover:border-white/50 hover:bg-white/10 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A5F500]"
              >
                <MapPin className="h-4 w-4 text-[#A5F500]" />
                Locate JESH EV
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center px-2 py-2 text-sm font-medium text-[#D4D8DF] underline-offset-4 transition-colors duration-150 hover:text-[#A5F500] hover:underline whitespace-nowrap shrink-0"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column destination overview strip below the hero */}
      <div className="border-b border-white/10 bg-[#0A0B0D]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {siteConfig.hero.highlights.map((item) => (
            <div key={item.label} className="px-6 py-6 sm:py-7">
              <p className="text-xs font-medium text-[#9A9FA6]">{item.label}</p>
              <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-white tabular-nums">
                {item.value}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A7ACB4]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Three core destination experiences: CHARGE · DINE · REFRESH */}
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#A5F500]">
              Complete Highway Destination · NH-40 Mydukur
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Three experiences united in one highway stop.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9A9FA6]">
            {siteConfig.brand.developmentNotice}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {siteConfig.pillars.map((pillar) => (
            <a
              key={pillar.number}
              href={pillar.targetSection}
              className="group flex flex-col justify-between border border-white/10 bg-[#0D0E10] p-8 transition-colors duration-200 hover:border-[#A5F500]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A5F500]"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#9A9FA6]">
                  <span>{pillar.number}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#9A9FA6] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#A5F500]" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#A5F500]">
                  {pillar.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#B2B7BF]">
                  {pillar.description}
                </p>
              </div>
              <p className="mt-8 text-xs font-medium text-white/80 transition-colors group-hover:text-[#A5F500]">
                Explore {pillar.title}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
