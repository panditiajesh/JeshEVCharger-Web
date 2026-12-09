import React from 'react';
import { Laptop, Trees, Wifi } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { MediaFrame } from './MediaFrame';

export const FacilitiesSection: React.FC = () => {
  const { washrooms, waitingLounge, openLawn } = siteConfig.facilities;

  return (
    <section
      id="facilities"
      className="border-t border-white/10 bg-[#08090B] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Intro */}
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#A5F500]">
            Traveller Comfort & Refreshment · Planned Facilities
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Clean washrooms, quiet workspace, and an open green lawn.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#B2B7BF] sm:text-base">
            Every essential detail of a restful highway stop—designed with
            modern hygiene standards, calm indoor seating, and fresh outdoor air.
          </p>
        </div>

        {/* WAITING LOUNGE & OPEN LAWN VISUAL SHOWCASE */}
        <div className="mt-12 border border-white/10">
          <MediaFrame
            src={siteConfig.images.lawnAndLounge}
            alt="Modern glass-walled traveller waiting lounge and laptop workspace opening onto a manicured twilight open lawn with warm bollard lighting"
            fallbackTitle="Waiting Lounge, Workspace & Open Lawn"
            aspectClass="aspect-[16/9]"
            imgClassName="hover:scale-[1.02]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#050505]/92 via-[#050505]/30 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 sm:p-8">
              <div>
                <p className="font-mono text-xs text-[#A5F500]">
                  Waiting Lounge & Workspace · {waitingLounge.status}
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-white">
                  {waitingLounge.headline}
                </p>
              </div>
              <div className="sm:text-right">
                <p className="font-mono text-xs text-[#D0D4DA]">
                  Open Lawn & Refreshment · {openLawn.status}
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-white">
                  {openLawn.headline}
                </p>
              </div>
            </div>
          </MediaFrame>
        </div>

        {/* WAITING LOUNGE + OPEN LAWN SPLIT */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Waiting Lounge & Workspace */}
          <div className="flex flex-col justify-between border border-white/10 bg-[#0D0E10] p-7 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="flex items-center gap-2 font-medium text-[#A5F500]">
                  <Laptop className="h-4 w-4" />
                  {waitingLounge.title}
                </span>
                <span className="text-[#9A9FA6]">{waitingLounge.status}</span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                {waitingLounge.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#B2B7BF]">
                {waitingLounge.description}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
                {waitingLounge.features.map((item) => (
                  <div key={item.title}>
                    <h4 className="font-display text-sm font-semibold text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#9A9FA6]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 flex items-center gap-2.5 border-t border-white/10 pt-4 text-xs text-[#A7ACB4]">
              <Wifi className="h-4 w-4 shrink-0 text-[#A5F500]" />
              <span>{waitingLounge.wifiNotice}</span>
            </div>
          </div>

          {/* Open Lawn & Refreshment Area */}
          <div className="flex flex-col justify-between border border-white/10 bg-[#0D0E10] p-7 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="flex items-center gap-2 font-medium text-[#A5F500]">
                  <Trees className="h-4 w-4" />
                  {openLawn.title}
                </span>
                <span className="text-[#9A9FA6]">{openLawn.status}</span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                {openLawn.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#B2B7BF]">
                {openLawn.description}
              </p>

              <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
                {openLawn.features.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3 text-sm text-[#D0D4DA]"
                  >
                    <span className="font-mono text-xs text-[#A5F500]">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-7 border-t border-white/10 pt-4 text-xs text-[#8C929B]">
              Planned landscaped outdoor zone with architectural evening lighting.
            </p>
          </div>
        </div>

        {/* WASHROOMS & TOILET FACILITIES — Dedicated Architectural Block */}
        <div
          id="washrooms"
          className="mt-8 grid grid-cols-1 gap-8 border border-white/10 bg-[#0D0E10] p-7 sm:p-9 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#A5F500]">
              Washrooms & Hygiene · {washrooms.status}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
              {washrooms.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#B2B7BF]">
              {washrooms.description}
            </p>

            <div className="mt-7 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
              {washrooms.features.map((feat) => (
                <div key={feat.title}>
                  <h4 className="font-display text-sm font-semibold text-white">
                    {feat.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#9A9FA6]">
                    {feat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Clean Architectural Hygiene Pavilion Blueprint Visual */}
          <div className="lg:col-span-5">
            <div className="border border-white/10 bg-[#08090B] p-6">
              <div className="flex items-center justify-between text-xs text-[#9A9FA6]">
                <span>Highway Hygiene Pavilion Layout</span>
                <span className="font-mono text-[#A5F500]">Planned</span>
              </div>
              <svg
                viewBox="0 0 420 230"
                className="mt-4 h-auto w-full"
                role="img"
                aria-label="Architectural diagram of dedicated male washrooms, dedicated female washrooms, and central handwashing corridor"
              >
                <rect
                  x="1"
                  y="1"
                  width="418"
                  height="228"
                  fill="#0A0B0D"
                  stroke="rgba(255,255,255,0.1)"
                />
                {/* Male Wing */}
                <rect
                  x="20"
                  y="24"
                  width="155"
                  height="120"
                  fill="rgba(255,255,255,0.03)"
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="1.2"
                />
                <text
                  x="97"
                  y="74"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="12"
                  fontFamily="Outfit, sans-serif"
                  fontWeight="600"
                >
                  DEDICATED MALE
                </text>
                <text
                  x="97"
                  y="93"
                  textAnchor="middle"
                  fill="#9A9FA6"
                  fontSize="10"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Washrooms & Toilets
                </text>
                <text
                  x="97"
                  y="113"
                  textAnchor="middle"
                  fill="#A5F500"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Ventilated · Hygienic
                </text>

                {/* Central Entry / Privacy Buffer */}
                <rect
                  x="187"
                  y="24"
                  width="46"
                  height="120"
                  fill="rgba(165, 245, 0, 0.06)"
                  stroke="rgba(165, 245, 0, 0.35)"
                  strokeDasharray="3 3"
                />
                <text
                  x="210"
                  y="88"
                  textAnchor="middle"
                  fill="#A5F500"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                  transform="rotate(-90 210 88)"
                >
                  SEPARATE ACCESS
                </text>

                {/* Female Wing */}
                <rect
                  x="245"
                  y="24"
                  width="155"
                  height="120"
                  fill="rgba(255,255,255,0.03)"
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="1.2"
                />
                <text
                  x="322"
                  y="74"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="12"
                  fontFamily="Outfit, sans-serif"
                  fontWeight="600"
                >
                  DEDICATED FEMALE
                </text>
                <text
                  x="322"
                  y="93"
                  textAnchor="middle"
                  fill="#9A9FA6"
                  fontSize="10"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Washrooms & Toilets
                </text>
                <text
                  x="322"
                  y="113"
                  textAnchor="middle"
                  fill="#A5F500"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Private · Well-Lit
                </text>

                {/* Handwashing & Walkway Strip */}
                <rect
                  x="20"
                  y="160"
                  width="380"
                  height="48"
                  fill="rgba(165,245,0,0.07)"
                  stroke="rgba(165,245,0,0.4)"
                  strokeWidth="1.2"
                />
                <text
                  x="210"
                  y="181"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontFamily="Outfit, sans-serif"
                  fontWeight="600"
                >
                  HANDWASHING STATIONS & DIRECT HIGHWAY WALKWAY
                </text>
                <text
                  x="210"
                  y="197"
                  textAnchor="middle"
                  fill="#A7ACB4"
                  fontSize="9.5"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Easy access from EV Charging Bays, Mydukur Cafe & Veeraiah Hotel
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
