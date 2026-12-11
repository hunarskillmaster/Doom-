import {Music, Radio, Volume2, VolumeX} from 'lucide-react';
import {useEffect, useState} from 'react';
import {audioEngine} from '../utils/audioEngine';

export function AudioHud() {
  const [muted, setMuted] = useState(() => audioEngine.isMuted());
  const [droneActive, setDroneActive] = useState(() => audioEngine.isDroneActive());
  const [themePlaying, setThemePlaying] = useState(() => audioEngine.isThemePlaying());

  useEffect(() => {
    const unsub = audioEngine.subscribe(() => {
      setMuted(audioEngine.isMuted());
      setDroneActive(audioEngine.isDroneActive());
      setThemePlaying(audioEngine.isThemePlaying());
    });

    const onPointerEnter = (e: Event) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const interactive = target.closest('button, a, [data-interactive-card="true"]');
      if (interactive && !interactive.hasAttribute('disabled')) {
        audioEngine.playHover();
      }
    };

    const onPointerDown = (e: Event) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const interactive = target.closest('button, a, [data-interactive-card="true"]');
      if (interactive && !interactive.hasAttribute('disabled')) {
        audioEngine.playClick();
      }
    };

    document.addEventListener('pointerenter', onPointerEnter, true);
    document.addEventListener('pointerdown', onPointerDown, true);

    return () => {
      unsub();
      document.removeEventListener('pointerenter', onPointerEnter, true);
      document.removeEventListener('pointerdown', onPointerDown, true);
    };
  }, []);

  return (
    <aside
      aria-label="Audio controller"
      data-testid="audio-hud"
      className="fixed bottom-3 left-3 sm:bottom-4 sm:left-4 z-40 flex items-center gap-1 rounded-[3px] border border-emerald-500/35 bg-[#080E10]/94 px-1.5 py-1 sm:px-2.5 sm:py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_14px_30px_rgba(0,0,0,0.65)]"
    >
      <button
        type="button"
        data-testid="audio-mute-toggle"
        aria-label={muted ? 'Unmute master audio' : 'Mute master audio'}
        onClick={() => audioEngine.toggleMute()}
        className={`inline-flex items-center gap-1 rounded-[2px] border px-1.5 py-1 sm:px-2 sm:py-1.5 font-mono-tech text-[9px] sm:text-[10px] tracking-[0.06em] sm:tracking-[0.1em] uppercase whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
          muted
            ? 'border-white/[0.12] bg-[#0B1214] text-slate-300 hover:border-emerald-400/50 hover:text-emerald-300'
            : 'border-emerald-400/70 bg-emerald-500/20 text-emerald-300'
        }`}
      >
        {muted ? (
          <VolumeX className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
        ) : (
          <Volume2 className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
        )}
        <span className="sm:hidden">{muted ? 'Mute' : 'Live'}</span>
        <span className="hidden sm:inline">{muted ? 'Audio Muted' : 'Audio Live'}</span>
      </button>

      <button
        type="button"
        data-testid="audio-theme-toggle"
        aria-label={themePlaying ? 'Stop Doom theme song' : 'Play Doom theme song'}
        onClick={() => audioEngine.toggleDoomTheme()}
        className={`inline-flex items-center gap-1 rounded-[2px] border px-1.5 py-1 sm:px-2 sm:py-1.5 font-mono-tech text-[9px] sm:text-[10px] tracking-[0.06em] sm:tracking-[0.1em] uppercase whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
          themePlaying && !muted
            ? 'border-emerald-400/70 bg-emerald-500/20 text-emerald-300'
            : 'border-white/[0.1] bg-[#0B1214] text-slate-300 hover:border-emerald-400/50 hover:text-emerald-300'
        }`}
      >
        <Music className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
        <span>Theme</span>
      </button>

      <button
        type="button"
        data-testid="audio-drone-toggle"
        aria-label={droneActive ? 'Stop station drone' : 'Start station drone'}
        onClick={() => audioEngine.toggleDrone()}
        className={`hidden sm:inline-flex items-center gap-1 rounded-[2px] border px-2 py-1.5 font-mono-tech text-[10px] tracking-[0.1em] uppercase whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
          droneActive && !muted
            ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-300'
            : 'border-white/[0.1] bg-[#0B1214] text-slate-400 hover:border-emerald-400/40 hover:text-slate-200'
        }`}
      >
        <Radio className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
        <span>Drone</span>
      </button>
    </aside>
  );
}
