import React, { useState } from 'react';
import { Gauge, Info, Zap } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { MediaFrame } from './MediaFrame';

const BATTERY_PRESETS = [
  { label: 'Compact EV (30 kWh)', kwh: 30 },
  { label: 'SUV EV (50 kWh)', kwh: 50 },
  { label: 'Long-Range EV (75 kWh)', kwh: 75 },
];

export const EvChargingSection: React.FC = () => {
  const { charging } = siteConfig;
  const { totals, phases } = charging;

  const [selectedBattery, setSelectedBattery] = useState<number>(50);
  const [selectedPhaseId, setSelectedPhaseId] = useState<string>(phases[0].id);

  const activePhase = phases.find((p) => p.id === selectedPhaseId) ?? phases[0];

  // Informational estimate for a typical 20% -> 80% highway top-up (60% of pack)
  const energyAddedKwh = Math.round(selectedBattery * 0.6);
  const estimatedCostInr = energyAddedKwh * activePhase.indicativeTariffInr;
  // Realistic average DC acceptance rate capped by typical vehicle curve (~60 kW average)
  const effectiveAvgKw = Math.min(60, activePhase.totalCapacityKw / activePhase.chargingGuns);
  const estimatedMinutes = Math.max(15, Math.round((energyAddedKwh / effectiveAvgKw) * 60));

  const phase1SharePercent = Math.round(
    (totals.tataPowerKw / totals.totalPlannedDcKw) * 100
  );
  const phase2SharePercent = 100 - phase1SharePercent;

  return (
    <section
      id="ev-charging"
      className="border-t border-white/10 bg-[#07080A] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#A5F500]">
              EV Charging Infrastructure · Phase 1 Under Construction
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {charging.sectionTitle}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#B2B7BF] lg:col-span-5 sm:text-base">
            {charging.sectionSummary}
          </p>
        </div>

        {/* Visual Charging Infrastructure Dashboard */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Power Architecture & Totals Dashboard */}
          <div className="flex flex-col justify-between border border-white/10 bg-[#0D0E10] p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    Total Planned Charging Infrastructure
                  </h3>
                  <p className="mt-1 text-xs text-[#9A9FA6]">
                    Combined Phase 1 & Phase 2 DC Fast-Charging Blueprint · NH-40 Mydukur
                  </p>
                </div>
                <span className="font-mono text-xs text-[#A5F500]">
                  Planned Architecture
                </span>
              </div>

              {/* Primary 3-metric power telemetry row */}
              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div>
                  <p className="text-xs text-[#9A9FA6]">
                    Total Planned DC Capacity
                  </p>
                  <p className="mt-2 font-mono text-3xl font-semibold text-[#A5F500] tabular-nums sm:text-4xl">
                    {totals.totalPlannedDcKw}{' '}
                    <span className="text-base font-normal text-white">kW</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#9A9FA6]">Total Charging Guns</p>
                  <p className="mt-2 font-mono text-3xl font-semibold text-white tabular-nums sm:text-4xl">
                    {totals.totalChargingGuns}{' '}
                    <span className="text-base font-normal text-[#9A9FA6]">
                      Guns
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#9A9FA6]">
                    Proposed Transformer
                  </p>
                  <p className="mt-2 font-mono text-3xl font-semibold text-white tabular-nums sm:text-4xl">
                    {totals.proposedTransformerKva}{' '}
                    <span className="text-base font-normal text-[#9A9FA6]">
                      kVA
                    </span>
                  </p>
                </div>
              </div>

              {/* Proportional Power Split Bar */}
              <div className="mt-8">
                <div className="flex items-center justify-between text-xs text-[#C8CCD2]">
                  <span>
                    Phase 1 · Tata Power EZ Charge ({totals.tataPowerKw} kW)
                  </span>
                  <span>
                    Phase 2 · JESH EV Own Brand ({totals.jeshOwnBrandKw} kW)
                  </span>
                </div>
                <div
                  className="mt-2.5 flex h-3 w-full overflow-hidden bg-white/10"
                  role="img"
                  aria-label={`Planned DC capacity split: ${totals.tataPowerKw} kW Tata Power EZ Charge and ${totals.jeshOwnBrandKw} kW JESH EV Own Brand`}
                >
                  <div
                    style={{ width: `${phase1SharePercent}%` }}
                    className="h-full bg-[#A5F500]"
                  />
                  <div
                    style={{ width: `${phase2SharePercent}%` }}
                    className="h-full bg-white/40"
                  />
                </div>
                <div className="mt-2 flex items-center justify-between font-mono text-xs text-[#9A9FA6] tabular-nums">
                  <span>{phase1SharePercent}% · Under Construction</span>
                  <span>{phase2SharePercent}% · Planned May 2027</span>
                </div>
              </div>
            </div>

            {/* Interactive Indicative Highway Top-Up Estimator */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-medium text-white">
                  <Gauge className="h-4 w-4 text-[#A5F500]" />
                  <span>Indicative 20% → 80% Highway Stop Estimator</span>
                </div>
                <span className="text-xs text-[#9A9FA6]">
                  Illustrative planning tool only
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {BATTERY_PRESETS.map((preset) => (
                  <button
                    key={preset.kwh}
                    type="button"
                    onClick={() => setSelectedBattery(preset.kwh)}
                    className={`min-h-[40px] rounded-md border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A5F500] ${
                      selectedBattery === preset.kwh
                        ? 'border-[#A5F500] bg-[#A5F500] text-[#050505]'
                        : 'border-white/15 bg-[#141619] text-[#D0D4DA] hover:border-white/30'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {phases.map((phase) => (
                  <button
                    key={phase.id}
                    type="button"
                    onClick={() => setSelectedPhaseId(phase.id)}
                    className={`min-h-[40px] rounded-md border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A5F500] ${
                      selectedPhaseId === phase.id
                        ? 'border-white/60 bg-white/15 text-white'
                        : 'border-white/10 bg-transparent text-[#9A9FA6] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {phase.phaseLabel}: {phase.title} (₹{phase.indicativeTariffInr}/kWh*)
                  </button>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-3 gap-4 border-t border-white/10 pt-4 font-mono tabular-nums">
                <div>
                  <p className="font-sans text-xs text-[#9A9FA6]">
                    Energy Added
                  </p>
                  <p className="mt-1 text-lg font-semibold text-white">
                    ~{energyAddedKwh} kWh
                  </p>
                </div>
                <div>
                  <p className="font-sans text-xs text-[#9A9FA6]">
                    Indicative Cost*
                  </p>
                  <p className="mt-1 text-lg font-semibold text-[#A5F500]">
                    ~₹{estimatedCostInr}
                  </p>
                </div>
                <div>
                  <p className="font-sans text-xs text-[#9A9FA6]">
                    Typical Break
                  </p>
                  <p className="mt-1 text-lg font-semibold text-white">
                    ~{estimatedMinutes} min
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Architectural EV Charging Canopy Image */}
          <div className="flex flex-col border border-white/10 bg-[#0D0E10] lg:col-span-5">
            <MediaFrame
              src={siteConfig.images.evCharging}
              alt="Architectural view of high-power DC electric vehicle fast charging dispensers under a modern dark canopy at twilight"
              fallbackTitle="540 kW Planned DC Fast Charging Hub"
              aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
              imgClassName="hover:scale-[1.03]"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#050505]/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs font-medium text-[#A5F500]">
                  Architectural Concept · NH-40 Fast Charging Bays
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-white">
                  Built for effortless drive-through access and shaded fast charging.
                </p>
              </div>
            </MediaFrame>
          </div>
        </div>

        {/* Phase 1 & Phase 2 Detailed Station Cards */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {phases.map((phase) => {
            const isPhase1 = phase.id === 'phase-1';
            return (
              <article
                key={phase.id}
                className="flex flex-col justify-between border border-white/10 bg-[#0D0E10] p-7 sm:p-9"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-[#9A9FA6]">
                      {phase.phaseLabel} · {phase.brandPartner}
                    </span>
                    <span
                      className={
                        isPhase1
                          ? 'font-medium text-[#A5F500]'
                          : 'font-medium text-[#D0D4DA]'
                      }
                    >
                      Status: {phase.status}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl">
                    {phase.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#B2B7BF]">
                    {phase.description}
                  </p>

                  {/* Key Metrics Grid */}
                  <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-white/10 py-6 sm:grid-cols-4">
                    <div>
                      <dt className="text-xs text-[#9A9FA6]">DC Capacity</dt>
                      <dd className="mt-1 font-mono text-xl font-semibold text-white tabular-nums">
                        {phase.totalCapacityKw} kW
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#9A9FA6]">Dispensers</dt>
                      <dd className="mt-1 font-mono text-xl font-semibold text-white tabular-nums">
                        {phase.dispensers}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#9A9FA6]">Charging Guns</dt>
                      <dd className="mt-1 font-mono text-xl font-semibold text-white tabular-nums">
                        {phase.chargingGuns}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#9A9FA6]">
                        Indicative Tariff
                      </dt>
                      <dd className="mt-1 font-mono text-xl font-semibold text-[#A5F500] tabular-nums">
                        ₹{phase.indicativeTariffInr}
                        <span className="text-xs font-normal text-[#9A9FA6]">
                          /kWh
                        </span>
                      </dd>
                    </div>
                  </dl>

                  {/* Charger Configuration Breakdown */}
                  <ul className="mt-6 space-y-2.5 text-sm text-[#D0D4DA]">
                    {phase.chargerBreakdown.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Zap className="mt-0.5 h-4 w-4 shrink-0 text-[#A5F500]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-xs text-[#9A9FA6]">
                      {isPhase1 ? 'Expected Launch Target' : 'Planned Development'}
                    </span>
                    <span className="font-mono text-sm font-medium text-white tabular-nums">
                      {phase.targetDate}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#8C929B]">
                    {phase.dateNote} · {phase.tariffNote}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Business Accuracy Notice */}
        <div className="mt-8 flex items-start gap-3 border border-white/10 bg-[#0A0B0D] px-5 py-4 text-xs leading-relaxed text-[#A7ACB4]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A5F500]" />
          <p>{charging.accuracyDisclaimer}</p>
        </div>
      </div>
    </section>
  );
};
