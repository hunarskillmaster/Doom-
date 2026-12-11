import {useState} from 'react';
import type {MouseEvent} from 'react';
import doomPortrait from '../assets/images/doctor_doom_sanctuary_1797011679141.jpg';
import citadelArt from '../assets/images/latveria_incursion_citadel_1797011681828.jpg';
import {HudCorners, TacticalMark} from './TacticalFrame';

type DossierTab = 'armor' | 'incursion' | 'citadel';

const DOSSIER_TABS: Record<
  DossierTab,
  {
    label: string;
    heading: string;
    copy: string;
    metrics: {label: string; value: string}[];
  }
> = {
  armor: {
    label: 'Latverian Armor',
    heading: 'Titanium Exoshell & Mystical Runes',
    copy: 'Forged in volcanic foundry chambers beneath Doomstadt, Victor Von Doom’s faceplate and armor weave channel eldritch energy directly through micro-engraved vibranium-titanium circuits.',
    metrics: [
      {label: 'Alloy Grade', value: 'Ti-6Al-4V + Uru'},
      {label: 'Arcane Output', value: '4.8 GW Sustained'},
      {label: 'Shielding', value: 'Kinetic & Temporal'},
    ],
  },
  incursion: {
    label: 'Triple Incursion',
    heading: 'Forced Convergence of Three Branches',
    copy: 'Rather than halting multiversal decay, Doom’s singularity locks Earth-616, Earth-828, and Earth-10005 into a synchronized collapse trajectory centered on the Latveria Nexus.',
    metrics: [
      {label: 'Vector 616', value: 'Avengers Defense'},
      {label: 'Vector 828', value: 'Primary Nexus'},
      {label: 'Vector 10005', value: 'Mutant Anchor'},
    ],
  },
  citadel: {
    label: 'Citadel Nexus',
    heading: 'Sanctuary Cathedrals & Chrono-Spire',
    copy: 'Behind stained emerald lancet arches in Castle Doom, an armillary gyroscope tracks every orbital convergence phase across Earth-616, Earth-828, and Earth-10005 toward December 18, 2026.',
    metrics: [
      {label: 'Elevation', value: '2,410m Carpathian'},
      {label: 'Orbit Sync', value: 'Triple Vector'},
      {label: 'Status', value: 'Sovereign Lock'},
    ],
  },
};

export function ThreatDossier() {
  const [activeTab, setActiveTab] = useState<DossierTab>('armor');
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [citadelFailed, setCitadelFailed] = useState(false);

  const current = DOSSIER_TABS[activeTab];

  const handleTiltMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    el.style.transform = `perspective(1400px) rotateX(${(-ny * 2.5).toFixed(2)}deg) rotateY(${(nx * 2.5).toFixed(2)}deg)`;
  };

  const handleTiltLeave = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'perspective(1400px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <section
      id="dossier"
      className="relative scroll-mt-16 border-b border-white/[0.08] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div>
            <div className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-emerald-400">
              03. Victor Von Doom
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-white">
              Latveria Archive: Victor Von Doom
            </h2>
          </div>

          <div className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-slate-400">
            Latveria Sovereign Archive
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div
            onMouseMove={handleTiltMove}
            onMouseLeave={handleTiltLeave}
            className="spatial-3d-panel lg:col-span-5 relative flex flex-col chamfer-card rounded-[3px] border border-emerald-500/40 bg-[#080E10]/94 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_50px_rgba(0,0,0,0.6)]"
          >
            <HudCorners />
            <div className="spatial-z-pop relative flex-1 min-h-[340px] overflow-hidden rounded-[2px] border border-white/[0.1] bg-[#05090B]">
              {!portraitFailed ? (
                <img
                  src={doomPortrait}
                  alt="Victor Von Doom inside the Latverian emerald stained-glass cathedral"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-[#071012] font-mono-tech text-xs text-emerald-300">
                  Victor Von Doom · Sanctuary Portrait
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080E10] via-transparent to-transparent opacity-85"
              />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-emerald-400">
                  Primary Adversary · Earth-828
                </div>
                <div className="mt-1 font-display text-2xl font-extrabold text-white">
                  Doctor Doom
                </div>
                <div className="mt-0.5 text-xs text-slate-300">
                  Portrayed by Robert Downey Jr.
                </div>
              </div>
            </div>
          </div>

          <div
            data-testid="doom-dossier-panel"
            onMouseMove={handleTiltMove}
            onMouseLeave={handleTiltLeave}
            className="spatial-3d-panel lg:col-span-7 flex flex-col justify-between studio-panel rounded-[3px] p-6 sm:p-7"
          >
            <div>
              <div
                role="tablist"
                aria-label="Threat dossier intelligence modules"
                className="flex flex-wrap items-center gap-1.5 border-b border-white/[0.08] pb-4"
              >
                {(['armor', 'incursion', 'citadel'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab}
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-[2px] px-3.5 py-2 font-mono-tech text-[11px] tracking-[0.1em] uppercase whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      activeTab === tab
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/55'
                        : 'border border-white/[0.08] bg-[#0A1113] text-slate-400 hover:text-white'
                    }`}
                  >
                    {DOSSIER_TABS[tab].label}
                  </button>
                ))}
              </div>

              <div className="mt-6">
                <div className="flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.12em] uppercase text-emerald-400">
                  <TacticalMark kind="shield" className="h-4 w-4" />
                  <span>Threat Assessment</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                  {current.heading}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                  {current.copy}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {current.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="doom-glass-cell rounded-[2px] border border-emerald-500/25 px-3.5 py-3"
                  >
                    <div className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-slate-400">
                      {m.label}
                    </div>
                    <div className="mt-1 font-mono-tech text-xs sm:text-sm font-semibold text-emerald-300">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 relative h-44 overflow-hidden rounded-[2px] border border-white/[0.1] bg-[#05090B]">
              {!citadelFailed ? (
                <img
                  src={citadelArt}
                  alt="Castle Doom citadel overlooking converging planetary Earths"
                  referrerPolicy="no-referrer"
                  onError={() => setCitadelFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center font-mono-tech text-xs text-emerald-300">
                  CASTLE DOOM // CARPATHIAN CITADEL
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080E10]/90 via-transparent to-transparent"
              />
              <div className="absolute bottom-3 left-3 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-slate-200">
                LATVERIA CITADEL · INCURSION HORIZON
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
