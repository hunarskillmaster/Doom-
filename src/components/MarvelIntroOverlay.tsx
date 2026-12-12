import {Volume2, VolumeX, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {audioEngine} from '../utils/audioEngine';
import {LiquidDoomButton} from './LiquidDoomButton';

const MARVEL_INTRO_VIDEO_ID = 'os2C0TdDphc';

interface MarvelIntroOverlayProps {
  open: boolean;
  startWithSound?: boolean;
  onComplete: () => void;
}

export function MarvelIntroOverlay({
  open,
  startWithSound = false,
  onComplete,
}: MarvelIntroOverlayProps) {
  const [secondsLeft, setSecondsLeft] = useState(10);
  const [soundEnabled, setSoundEnabled] = useState(startWithSound);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!open) return;
    let remaining = 10;
    setSecondsLeft(remaining);
    setSoundEnabled(startWithSound);

    const interval = window.setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        window.clearInterval(interval);
        setSecondsLeft(0);
        onCompleteRef.current();
        return;
      }
      setSecondsLeft(remaining);
    }, 1000);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCompleteRef.current();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, startWithSound]);

  if (!open) return null;

  const originParam =
    typeof window !== 'undefined'
      ? `&origin=${encodeURIComponent(window.location.origin)}`
      : '';
  const embedSrc = `https://www.youtube.com/embed/${MARVEL_INTRO_VIDEO_ID}?autoplay=1&mute=${
    soundEnabled ? 0 : 1
  }&controls=0&enablejsapi=1&playsinline=1&rel=0&modestbranding=1${originParam}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Marvel Studios opening sequence"
      data-testid="marvel-intro-overlay"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#040708]/98 p-4 sm:p-8"
    >
      <div className="w-full max-w-4xl border border-emerald-500/35 bg-[#070B0D] shadow-[0_24px_70px_rgba(0,0,0,0.85)] rounded-[3px] overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3">
          <div className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-emerald-400">
            AVENGERS: DOOMSDAY · OPENING TRANSMISSION
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              data-testid="intro-sound-toggle"
              onClick={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                if (next && audioEngine.isMuted()) {
                  audioEngine.setMuted(false);
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-[2px] border border-white/[0.14] bg-[#0D1417] px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-slate-200 hover:border-emerald-400/60 hover:text-emerald-300 cursor-pointer whitespace-nowrap"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              )}
              <span>{soundEnabled ? 'Intro Audio On' : 'Enable Intro Audio'}</span>
            </button>

            <button
              type="button"
              data-testid="skip-intro-btn"
              onClick={onComplete}
              aria-label="Skip intro"
              className="inline-flex items-center gap-1 rounded-[2px] border border-white/[0.14] bg-[#0D1417] px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-slate-300 hover:border-emerald-400/60 hover:text-white cursor-pointer whitespace-nowrap"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Skip</span>
            </button>
          </div>
        </div>

        <div className="relative aspect-video w-full bg-black">
          <iframe
            key={soundEnabled ? 'sound-on' : 'sound-muted'}
            src={embedSrc}
            title="Marvel Studios Opening Intro"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] px-4 py-3.5">
          <div className="font-mono-tech text-xs text-slate-300">
            Entering sanctuary in <span className="text-emerald-400 font-semibold">{secondsLeft}s</span>
          </div>

          <LiquidDoomButton
            data-testid="enter-hub-btn"
            onClick={() => {
              if (soundEnabled && audioEngine.isMuted()) {
                audioEngine.setMuted(false);
              }
              onComplete();
            }}
            className="px-5 py-2.5 font-mono-tech text-xs tracking-[0.12em] uppercase"
          >
            <span>Enter The Incursion Hub</span>
          </LiquidDoomButton>
        </div>
      </div>
    </div>
  );
}
