import {X} from 'lucide-react';
import {useEffect} from 'react';

interface TransmissionModalProps {
  open: boolean;
  onClose: () => void;
}

export function TransmissionModal({open, onClose}: TransmissionModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const videoId = 'os2C0TdDphc';
  const originParam =
    typeof window !== 'undefined'
      ? `&origin=${encodeURIComponent(window.location.origin)}`
      : '';
  const src = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&enablejsapi=1&playsinline=1&rel=0&modestbranding=1${originParam}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Official Doomsday Transmission"
      data-testid="transmission-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040708]/92 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl rounded-[3px] border border-emerald-500/40 bg-[#080E10] shadow-[0_24px_70px_rgba(0,0,0,0.85)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-emerald-400">
              OFFICIAL TRANSMISSION · INTRO REVEAL
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close transmission modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-white/[0.12] bg-[#0D1417] text-slate-300 hover:border-emerald-400/60 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="aspect-video w-full bg-black">
          <iframe
            key={videoId}
            src={src}
            title="Avengers: Doomsday Official Transmission"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
