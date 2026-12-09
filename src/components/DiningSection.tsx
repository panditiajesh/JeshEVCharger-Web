import React, { useState } from 'react';
import { Utensils } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { MediaFrame } from './MediaFrame';

type MealFilter = 'both' | 'veg' | 'nonveg';

export const DiningSection: React.FC = () => {
  const { mydukurCafe, veeraiahHotel } = siteConfig;
  const [mealFilter, setMealFilter] = useState<MealFilter>('both');

  return (
    <div className="border-t border-white/10 bg-[#050505]">
      {/* MYDUKUR CAFE & FAST FOOD */}
      <section id="mydukur-cafe" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-xs font-medium text-[#A5F500]">
                  {mydukurCafe.name} · {mydukurCafe.status} · Planned Facility
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {mydukurCafe.headline}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#B2B7BF] sm:text-base">
                  {mydukurCafe.description}
                </p>

                <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">
                  {mydukurCafe.features.map((feature, idx) => (
                    <div key={feature.title}>
                      <p className="font-mono text-xs text-[#9A9FA6]">
                        0{idx + 1}
                      </p>
                      <h3 className="mt-1.5 font-display text-base font-semibold text-white">
                        {feature.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#9A9FA6]">
                        {feature.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-8 border-t border-white/10 pt-5 text-xs text-[#8C929B]">
                {mydukurCafe.sampleNote}
              </p>
            </div>

            <div className="lg:col-span-6">
              <MediaFrame
                src={siteConfig.images.mydukurCafe}
                alt="Mydukur Cafe modern highway interior with South Indian filter coffee, masala chai, fresh juices, and warm snacks"
                fallbackTitle="Mydukur Cafe & Fast Food"
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
                className="border border-white/10"
                imgClassName="hover:scale-[1.03]"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-xs font-medium text-[#A5F500]">
                    Mydukur Cafe · Planned Highway Refreshments
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-white">
                    Coffee, chai, fresh juices, and quick snacks in a calm family setting.
                  </p>
                </div>
              </MediaFrame>
            </div>
          </div>
        </div>
      </section>

      {/* VEERAIAH HOTEL & RESTAURANT */}
      <section
        id="veeraiah-hotel"
        className="border-t border-white/10 bg-[#08090B] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            {/* Left: Authentic Andhra Feast Photography */}
            <div className="lg:col-span-5">
              <MediaFrame
                src={siteConfig.images.veeraiahHotel}
                alt="Traditional Andhra and Rayalaseema family feast served on fresh banana leaves and brass bowls at Veeraiah Hotel"
                fallbackTitle="Veeraiah Hotel & Restaurant"
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
                className="border border-white/10"
                imgClassName="hover:scale-[1.03]"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#050505]/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-mono text-xs tracking-wider text-[#A5F500]">
                    {veeraiahHotel.tagline.toUpperCase()}
                  </p>
                  <p className="mt-1.5 font-display text-lg font-semibold text-white">
                    Veeraiah Hotel · Traditional Andhra & Rayalaseema Kitchen
                  </p>
                </div>
              </MediaFrame>
            </div>

            {/* Right: Editorial Restaurant Showcase + Interactive Veg / Non-Veg Categories */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="text-xs font-medium text-[#A5F500]">
                  {veeraiahHotel.name} · {veeraiahHotel.status} · Planned Restaurant
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {veeraiahHotel.headline}
                </h2>
                <p className="mt-2 font-mono text-xs tracking-wider text-[#D0D4DA]">
                  {veeraiahHotel.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#B2B7BF] sm:text-base">
                  {veeraiahHotel.description}
                </p>

                {/* Unboxed Meal Periods Metadata */}
                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A7ACB4]">
                  {veeraiahHotel.mealPeriods.map((period, index) => (
                    <React.Fragment key={period}>
                      {index > 0 && <span aria-hidden="true">·</span>}
                      <span>{period}</span>
                    </React.Fragment>
                  ))}
                </div>

                {/* Interactive Veg / Non-Veg Category Control */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                  <div className="flex items-center gap-2 text-sm font-medium text-white">
                    <Utensils className="h-4 w-4 text-[#A5F500]" />
                    <span>Planned Culinary Categories</span>
                  </div>
                  <div
                    role="tablist"
                    aria-label="Filter dining categories"
                    className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#0D0E10] p-1"
                  >
                    {[
                      { id: 'both' as const, label: 'All Categories' },
                      { id: 'veg' as const, label: 'Vegetarian' },
                      { id: 'nonveg' as const, label: 'Non-Vegetarian' },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={mealFilter === tab.id}
                        onClick={() => setMealFilter(tab.id)}
                        className={`min-h-[36px] rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A5F500] ${
                          mealFilter === tab.id
                            ? 'bg-[#A5F500] text-[#050505]'
                            : 'text-[#B2B7BF] hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Separate Veg and Non-Veg Panels */}
                <div
                  className={`mt-6 grid grid-cols-1 gap-6 ${
                    mealFilter === 'both' ? 'sm:grid-cols-2' : ''
                  }`}
                >
                  {(mealFilter === 'both' || mealFilter === 'veg') && (
                    <div className="border border-white/10 bg-[#0D0E10] p-6">
                      <p className="text-xs font-medium text-[#A5F500]">
                        Vegetarian Category
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-white">
                        {veeraiahHotel.categories.vegetarian.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#9A9FA6]">
                        {veeraiahHotel.categories.vegetarian.subtitle}
                      </p>
                      <ul className="mt-5 space-y-4 border-t border-white/10 pt-5">
                        {veeraiahHotel.categories.vegetarian.sampleOfferings.map(
                          (item) => (
                            <li key={item.name}>
                              <p className="text-sm font-medium text-white">
                                {item.name}
                              </p>
                              <p className="mt-0.5 text-xs text-[#8C929B]">
                                {item.note}
                              </p>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  )}

                  {(mealFilter === 'both' || mealFilter === 'nonveg') && (
                    <div className="border border-white/10 bg-[#0D0E10] p-6">
                      <p className="text-xs font-medium text-[#E5E7EB]">
                        Non-Vegetarian Category
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-white">
                        {veeraiahHotel.categories.nonVegetarian.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#9A9FA6]">
                        {veeraiahHotel.categories.nonVegetarian.subtitle}
                      </p>
                      <ul className="mt-5 space-y-4 border-t border-white/10 pt-5">
                        {veeraiahHotel.categories.nonVegetarian.sampleOfferings.map(
                          (item) => (
                            <li key={item.name}>
                              <p className="text-sm font-medium text-white">
                                {item.name}
                              </p>
                              <p className="mt-0.5 text-xs text-[#8C929B]">
                                {item.note}
                              </p>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              <p className="mt-6 text-xs leading-relaxed text-[#8C929B]">
                {veeraiahHotel.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
