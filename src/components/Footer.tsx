interface FooterProps {
  onReplayIntro: () => void;
}

export function Footer({onReplayIntro}: FooterProps) {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#06090B]/92 py-10">
      <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-start sm:items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <div>
          <div className="font-display text-lg font-extrabold tracking-[-0.03em] text-emerald-400">
            DOOM
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Avengers: Doomsday · In Theaters December 18, 2026 · IMAX &amp; Dolby Atmos
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
          <a href="#incursion" className="hover:text-emerald-300 transition-colors">
            Incursion
          </a>
          <a href="#roster" className="hover:text-emerald-300 transition-colors">
            Roster
          </a>
          <a href="#dossier" className="hover:text-emerald-300 transition-colors">
            Dossier
          </a>
          <button
            type="button"
            onClick={onReplayIntro}
            className="rounded-[2px] border border-emerald-500/35 bg-[#0B1214] px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-emerald-300 hover:border-emerald-400 hover:text-white cursor-pointer whitespace-nowrap transition-colors"
          >
            Replay Opening Intro
          </button>
        </div>
      </div>
    </footer>
  );
}
