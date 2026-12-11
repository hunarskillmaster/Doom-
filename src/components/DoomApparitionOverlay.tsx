import {useEffect, useRef, useState} from 'react';
import doomPortrait from '../assets/images/doctor_doom_sanctuary_1797011679141.jpg';
import {
  computeDoomApparitionEnvelope,
  DOOM_APPARITION_DURATION_MS,
} from '../utils/doomLogic';

interface DoomApparitionOverlayProps {
  triggerCount: number;
}

export function DoomApparitionOverlay({triggerCount}: DoomApparitionOverlayProps) {
  const [visible, setVisible] = useState(false);
  const maskRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (triggerCount <= 0) return;

    setVisible(true);
    let startMs: number | null = null;
    let rafId = 0;
    let secondSurgeFired = false;

    window.dispatchEvent(new CustomEvent('doom-lightning-surge'));

    const step = (now: number) => {
      if (startMs === null) {
        startMs = now;
      }
      const elapsed = Math.max(0, now - startMs);
      const env = computeDoomApparitionEnvelope(elapsed, DOOM_APPARITION_DURATION_MS);

      if (!secondSurgeFired && elapsed >= DOOM_APPARITION_DURATION_MS * 0.46) {
        secondSurgeFired = true;
        window.dispatchEvent(new CustomEvent('doom-lightning-surge'));
      }

      if (maskRef.current) {
        maskRef.current.style.opacity = String(env.faceOpacity * 0.94);
        const scale = 0.95 + env.faceOpacity * 0.06;
        maskRef.current.style.transform = `scale(${scale.toFixed(4)})`;
      }

      if (flashRef.current) {
        flashRef.current.style.opacity = String(env.lightningFlash * 0.72);
      }

      if (env.active) {
        rafId = requestAnimationFrame(step);
      } else {
        setVisible(false);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [triggerCount]);

  if (!visible) return null;

  return (
    <div
      data-testid="doom-apparition"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center overflow-hidden"
    >
      {/* Emerald lightning flash */}
      <div
        ref={flashRef}
        className="absolute inset-0 opacity-0 transition-opacity duration-75"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(110, 231, 183, 0.34), rgba(16, 185, 129, 0.14) 36%, rgba(4, 9, 10, 0.42) 74%)',
        }}
      >
        <svg
          viewBox="0 0 1200 720"
          fill="none"
          className="h-full w-full opacity-85"
          preserveAspectRatio="none"
        >
          <path
            d="M210 0 L248 115 L196 205 L260 328 L225 460"
            stroke="#A7F3D0"
            strokeWidth="2.5"
            strokeOpacity="0.8"
          />
          <path
            d="M990 0 L942 130 L1005 225 L930 355 L968 485"
            stroke="#6EE7B7"
            strokeWidth="2.5"
            strokeOpacity="0.78"
          />
        </svg>
      </div>

      {/* Cropped strictly to Doctor Doom's metallic iron mask */}
      <div
        ref={maskRef}
        data-testid="doom-mask-crop"
        className="relative h-[240px] w-[240px] sm:h-[300px] sm:w-[300px] overflow-hidden opacity-0"
        style={{
          maskImage:
            'radial-gradient(ellipse 43% 50% at 50% 50%, rgba(0,0,0,1) 36%, rgba(0,0,0,0.68) 58%, transparent 78%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 43% 50% at 50% 50%, rgba(0,0,0,1) 36%, rgba(0,0,0,0.68) 58%, transparent 78%)',
        }}
      >
        <img
          src={doomPortrait}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute inset-x-0 top-0 w-full h-auto comic-portrait brightness-110"
          style={{
            transformOrigin: '50% 35.8%',
            transform: 'scale(3.65)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(52, 211, 153, 0.24), transparent 64%)',
          }}
        />
      </div>
    </div>
  );
}
