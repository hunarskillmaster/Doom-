import {useEffect, useState} from 'react';
import {AudioHud} from './components/AudioHud';
import {DoomApparitionOverlay} from './components/DoomApparitionOverlay';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {JarvisTerminal} from './components/JarvisTerminal';
import {MarvelIntroOverlay} from './components/MarvelIntroOverlay';
import {MultiverseRoster} from './components/MultiverseRoster';
import {Navbar} from './components/Navbar';
import {ReadinessChecklist} from './components/ReadinessChecklist';
import {ThreatDossier} from './components/ThreatDossier';
import {ThreeDoomsdayWorld} from './components/ThreeDoomsdayWorld';
import {TransmissionModal} from './components/TransmissionModal';
import {audioEngine} from './utils/audioEngine';
import {computeNextMaskDelayMs, DOOM_APPARITION_DURATION_MS} from './utils/doomLogic';

function shouldAutostartMainView(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('autostart') === '1';
}

function getOptionalDelayOverride(): number | null {
  if (typeof window === 'undefined') return null;
  const raw = new URLSearchParams(window.location.search).get('maskDelayMs');
  if (!raw) return null;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= 100 ? parsed : null;
}

export default function App() {
  const [introOpen, setIntroOpen] = useState(() => !shouldAutostartMainView());
  const [introReplaySound, setIntroReplaySound] = useState(false);
  const [transmissionOpen, setTransmissionOpen] = useState(false);
  const [zen3DMode, setZen3DMode] = useState(false);
  const [maskPulseCount, setMaskPulseCount] = useState(0);

  // Randomly reveal Doctor Doom's mask for 5 seconds between idle intervals
  useEffect(() => {
    if (introOpen) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let cancelled = false;
    let timerId = 0;

    const scheduleNext = (isFirst: boolean) => {
      const override = isFirst ? getOptionalDelayOverride() : null;
      const waitMs =
        override ?? DOOM_APPARITION_DURATION_MS + computeNextMaskDelayMs(Math.random());

      timerId = window.setTimeout(() => {
        if (cancelled) return;
        setMaskPulseCount((prev) => prev + 1);
        if (!audioEngine.isMuted()) {
          audioEngine.playLightningThunder();
        }
        scheduleNext(false);
      }, waitMs);
    };

    scheduleNext(true);
    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [introOpen]);

  return (
    <div
      data-doom-mode="true"
      data-zen-3d={zen3DMode ? 'true' : 'false'}
      className="relative min-h-screen bg-[#05080A] text-[#E6ECEA]"
    >
      <ThreeDoomsdayWorld zenMode={zen3DMode} />

      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-[1] transition-opacity duration-500 ${
          zen3DMode ? 'opacity-20' : 'opacity-100'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(5, 8, 10, 0.18), rgba(5, 8, 10, 0.72) 78%)',
        }}
      />

      <DoomApparitionOverlay triggerCount={maskPulseCount} />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 film-grain"
      />

      {zen3DMode && (
        <div className="fixed top-5 right-5 z-40">
          <button
            type="button"
            data-testid="exit-zen-3d"
            onClick={() => setZen3DMode(false)}
            className="rounded-[3px] border border-emerald-400/60 bg-[#080E10]/90 px-4 py-2 font-mono-tech text-xs tracking-[0.12em] uppercase text-emerald-300 hover:text-white cursor-pointer shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
          >
            Exit 3D Sanctuary View
          </button>
        </div>
      )}

      <div
        className={`relative z-10 transition-opacity duration-300 ${
          zen3DMode ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <Navbar
          zen3DMode={zen3DMode}
          onToggleZen3D={() => setZen3DMode((prev) => !prev)}
        />

        <main>
          <HeroSection onOpenTransmission={() => setTransmissionOpen(true)} />
          <MultiverseRoster />
          <ThreatDossier />
          <ReadinessChecklist />
        </main>

        <Footer
          onReplayIntro={() => {
            setIntroReplaySound(true);
            setIntroOpen(true);
          }}
        />
      </div>

      <div
        className={`transition-opacity duration-300 ${
          introOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
        aria-hidden={introOpen}
      >
        <AudioHud />
        <JarvisTerminal />
      </div>

      <TransmissionModal
        open={transmissionOpen}
        onClose={() => setTransmissionOpen(false)}
      />

      <MarvelIntroOverlay
        open={introOpen}
        startWithSound={introReplaySound}
        onComplete={() => setIntroOpen(false)}
      />
    </div>
  );
}
