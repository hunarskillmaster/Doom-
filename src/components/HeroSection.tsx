import {LiquidDoomButton} from './LiquidDoomButton';
import {TacticalMark} from './TacticalFrame';

interface HeroSectionProps {
  onOpenTransmission: () => void;
}

export function HeroSection({onOpenTransmission}: HeroSectionProps) {
  return (
    <section
      id="incursion"
      className="relative scroll-mt-16 border-b border-white/[0.08] pt-8 pb-20 sm:pt-10 sm:pb-24 lg:pt-12 lg:pb-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4 font-mono-tech text-[11px] tracking-[0.14em] uppercase">
          <div className="flex flex-wrap items-center gap-2.5 text-slate-300">
            <span className="text-emerald-400 font-medium">01. The Incursion</span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span>Earth 616 · 828 · 10005</span>
          </div>
          <div
            className="flex items-center gap-2 text-red-400 font-medium"
            role="status"
            aria-live="polite"
          >
            <TacticalMark kind="alert" className="h-3.5 w-3.5" />
            <span>Live Alert: Triple Incursion</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-slate-300 mb-4">
                Marvel Studios · Avengers: Doomsday · In Theaters December 18, 2026
              </p>

              <h1
                data-testid="hero-headline"
                className="font-display text-4xl sm:text-6xl lg:text-[4.65rem] font-extrabold leading-[0.98] text-balance doom-liquid-glass"
              >
                ALL HOPE LIES IN DOOM
              </h1>

              <p className="mt-6 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
                Three fractured branches of the multiverse—Earth-616, Earth-828, and
                Earth-10005—converge toward a single Latverian singularity engineered by
                Victor Von Doom.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-xs text-slate-400">
                <span>Directed by Anthony &amp; Joe Russo</span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span>Filmed for IMAX · Dolby Atmos · 3D</span>
              </div>
            </div>

            {/* Primary CTA Row */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <LiquidDoomButton
                onClick={onOpenTransmission}
                className="px-6 py-3.5 text-xs sm:text-sm font-mono-tech tracking-[0.12em] uppercase"
              >
                <TacticalMark kind="play" className="h-4 w-4 shrink-0" />
                <span>Watch Official Transmission</span>
              </LiquidDoomButton>

              <a
                href="#dossier"
                className="inline-flex items-center gap-2 rounded-[3px] border border-emerald-500/30 bg-[#0C1315]/92 px-5 py-3.5 font-mono-tech text-xs sm:text-sm tracking-[0.1em] uppercase text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:border-emerald-400/70 hover:text-emerald-300 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Inspect Threat Dossier</span>
                <TacticalMark kind="chevron" className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Compact Futuristic Doomsday Telemetry Readouts */}
            <div className="mt-8 grid grid-cols-3 gap-3 max-w-xl">
              <div className="doom-glass-cell rounded-[2px] border border-emerald-500/25 px-3 py-2.5">
                <div className="font-mono-tech text-[9px] tracking-[0.14em] text-slate-400 uppercase">
                  Roche Limit
                </div>
                <div className="mt-0.5 font-mono-tech text-xs font-semibold text-emerald-300">
                  0.04 AU
                </div>
              </div>
              <div className="doom-glass-cell rounded-[2px] border border-emerald-500/25 px-3 py-2.5">
                <div className="font-mono-tech text-[9px] tracking-[0.14em] text-slate-400 uppercase">
                  Timeline Merge
                </div>
                <div className="mt-0.5 font-mono-tech text-xs font-semibold text-emerald-300">
                  99.4%
                </div>
              </div>
              <div className="doom-glass-cell rounded-[2px] border border-emerald-500/25 px-3 py-2.5">
                <div className="font-mono-tech text-[9px] tracking-[0.14em] text-slate-400 uppercase">
                  Core Lock
                </div>
                <div className="mt-0.5 font-mono-tech text-xs font-semibold text-emerald-400">
                  LATVERIA-01
                </div>
              </div>
            </div>
          </div>

          {/* Right Open 3D Latveria Sanctuary Window */}
          <div aria-hidden="true" className="hidden lg:block lg:col-span-5 min-h-[380px]" />
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 border-t border-b border-white/[0.08] divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
          <div className="py-4 md:pr-6">
            <div className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-emerald-400">
              Earth-616 · Alpha Coalition
            </div>
            <div className="mt-1 text-sm font-medium text-slate-200">
              Avengers &amp; Wakanda Defense Line
            </div>
          </div>
          <div className="py-4 md:px-6">
            <div className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-teal-400">
              Earth-828 · Latveria Nexus
            </div>
            <div className="mt-1 text-sm font-medium text-slate-200">
              Fantastic Four &amp; Castle Doom
            </div>
          </div>
          <div className="py-4 md:pl-6">
            <div className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-amber-400">
              Earth-10005 · Legacy Anchor
            </div>
            <div className="mt-1 text-sm font-medium text-slate-200">
              X-Men Multiverse Breach Zone
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
