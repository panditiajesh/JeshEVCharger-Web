import React from 'react';
import { Check } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { MediaFrame } from './MediaFrame';

export const SwimmingPoolSection: React.FC = () => {
  const { swimmingPool } = siteConfig;

  return (
    <section
      id="swimming-pool"
      className="border-t border-white/10 bg-[#050505] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#A5F500]">
              {swimmingPool.statusBanner}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {swimmingPool.headline}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#B2B7BF] lg:col-span-5 sm:text-base">
            {swimmingPool.description}
          </p>
        </div>

        {/* Resort Swimming Pool Showcase Image */}
        <div className="mt-10 border border-white/10">
          <MediaFrame
            src={siteConfig.images.swimmingPool}
            alt="Resort-style outdoor swimming pool and separate children's pool surrounded by basalt decking, teak loungers, and twilight palms"
            fallbackTitle="Swimming Pool & Family Recreation"
            aspectClass="aspect-[16/9]"
            imgClassName="hover:scale-[1.02]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#050505]/25 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-8">
              <div>
                <p className="font-mono text-xs text-[#A5F500]">
                  {swimmingPool.statusBanner}
                </p>
                <p className="mt-1.5 font-display text-xl font-semibold text-white sm:text-2xl">
                  Outdoor Main Pool & Dedicated Kids Pool
                </p>
              </div>
              <div className="flex items-center gap-6 font-mono text-xs text-[#D4D8DF] tabular-nums sm:text-sm">
                <span>Main: {swimmingPool.mainPool.dimensions}</span>
                <span aria-hidden="true" className="text-white/30">
                  /
                </span>
                <span>Kids: {swimmingPool.kidsPool.dimensions}</span>
              </div>
            </div>
          </MediaFrame>
        </div>

        {/* Dimensions, Architectural Scale Blueprint & Amenities */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Pool Specs */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <div className="border border-white/10 bg-[#0D0E10] p-7">
              <p className="text-xs font-medium text-[#A5F500]">
                {swimmingPool.mainPool.type}
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-white">
                {swimmingPool.mainPool.title}
              </h3>
              <p className="mt-4 font-mono text-3xl font-semibold text-white tabular-nums">
                {swimmingPool.mainPool.dimensions}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#9A9FA6]">
                {swimmingPool.mainPool.detail}
              </p>
            </div>

            <div className="border border-white/10 bg-[#0D0E10] p-7">
              <p className="text-xs font-medium text-[#D0D4DA]">
                {swimmingPool.kidsPool.type}
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-white">
                {swimmingPool.kidsPool.title}
              </h3>
              <p className="mt-4 font-mono text-3xl font-semibold text-white tabular-nums">
                {swimmingPool.kidsPool.dimensions}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#9A9FA6]">
                {swimmingPool.kidsPool.detail}
              </p>
            </div>

            {/* Proportional Pool Architectural Schematic */}
            <div className="border border-white/10 bg-[#0D0E10] p-6 sm:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9A9FA6]">
                <span>Planned Deck & Pool Proportions (Not to Final Engineering Scale)</span>
                <span className="font-mono text-[#A5F500]">Planned Facility</span>
              </div>
              <svg
                viewBox="0 0 640 160"
                className="mt-4 h-auto w-full"
                role="img"
                aria-label="Schematic showing the planned 25 ft by 70 ft main outdoor swimming pool alongside the separate 25 ft by 15 ft kids pool"
              >
                <rect
                  x="1"
                  y="1"
                  width="638"
                  height="158"
                  fill="#090A0C"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1"
                />
                {/* Main Pool 70x25 scaled */}
                <rect
                  x="32"
                  y="32"
                  width="390"
                  height="96"
                  fill="rgba(165, 245, 0, 0.08)"
                  stroke="#A5F500"
                  strokeWidth="1.5"
                />
                <text
                  x="227"
                  y="74"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="13"
                  fontFamily="Outfit, sans-serif"
                  fontWeight="600"
                >
                  MAIN OUTDOOR POOL
                </text>
                <text
                  x="227"
                  y="95"
                  textAnchor="middle"
                  fill="#A5F500"
                  fontSize="12"
                  fontFamily="JetBrains Mono, monospace"
                >
                  25 ft × 70 ft
                </text>

                {/* Deck Divider */}
                <line
                  x1="444"
                  y1="24"
                  x2="444"
                  y2="136"
                  stroke="rgba(255,255,255,0.18)"
                  strokeDasharray="4 4"
                />

                {/* Kids Pool 15x25 scaled */}
                <rect
                  x="466"
                  y="32"
                  width="142"
                  height="96"
                  fill="rgba(255, 255, 255, 0.04)"
                  stroke="rgba(255, 255, 255, 0.45)"
                  strokeWidth="1.5"
                />
                <text
                  x="537"
                  y="74"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="12"
                  fontFamily="Outfit, sans-serif"
                  fontWeight="600"
                >
                  KIDS POOL
                </text>
                <text
                  x="537"
                  y="95"
                  textAnchor="middle"
                  fill="#D0D4DA"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                >
                  25 ft × 15 ft
                </text>
              </svg>
            </div>
          </div>

          {/* Amenities & Development Notice */}
          <div className="flex flex-col justify-between border border-white/10 bg-[#0D0E10] p-7 lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-[#9A9FA6]">
                Poolside Environment
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                Designed for families travelling NH-40.
              </h3>
              <ul className="mt-6 space-y-3.5 border-t border-white/10 pt-6">
                {swimmingPool.amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="flex items-start gap-3 text-sm text-[#D0D4DA]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#A5F500]" />
                    <span>{amenity}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-white/10 pt-5">
              <p className="text-xs font-medium text-[#A5F500]">
                Facility Status: Coming Soon / Planned Facility
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#8C929B]">
                The swimming pool complex is currently in the planning and
                development stage and is not yet open for guest use.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
