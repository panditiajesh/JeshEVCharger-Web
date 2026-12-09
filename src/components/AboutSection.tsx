import React from 'react';
import { siteConfig } from '../config/siteConfig';

export const AboutSection: React.FC = () => {
  const { about, brand } = siteConfig;

  return (
    <section
      id="about"
      className="border-t border-white/10 bg-[#050505] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Vision & Positioning */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#A5F500]">
              About {brand.name} · NH-40 Mydukur
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {about.headline}
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#B2B7BF] sm:text-base">
              {about.story.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="font-mono text-xs tracking-wider text-[#A5F500]">
                {brand.tagline}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#8C929B]">
                {brand.developmentNotice}
              </p>
            </div>
          </div>

          {/* Transparent Development Timeline */}
          <div className="lg:col-span-7">
            <div className="border border-white/10 bg-[#0D0E10] p-7 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
                <h3 className="font-display text-xl font-semibold text-white">
                  Development Roadmap & Milestones
                </h3>
                <span className="text-xs text-[#9A9FA6]">
                  Subject to project readiness
                </span>
              </div>

              <ol className="mt-6 divide-y divide-white/10">
                {about.milestones.map((milestone, index) => (
                  <li
                    key={milestone.title}
                    className="grid grid-cols-1 gap-2 py-5 first:pt-1 last:pb-1 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="sm:col-span-3">
                      <p className="font-mono text-xs text-[#9A9FA6]">
                        0{index + 1} · {milestone.period}
                      </p>
                      <p
                        className={`mt-1 text-xs font-medium ${
                          milestone.status === 'Under Construction'
                            ? 'text-[#A5F500]'
                            : 'text-[#D0D4DA]'
                        }`}
                      >
                        {milestone.status}
                      </p>
                    </div>
                    <div className="sm:col-span-9">
                      <h4 className="font-display text-base font-semibold text-white">
                        {milestone.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-[#9A9FA6]">
                        {milestone.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
