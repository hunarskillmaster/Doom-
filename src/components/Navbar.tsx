import {Box, Menu, X} from 'lucide-react';
import {useState} from 'react';

const NAV_LINKS = [
  {href: '#incursion', label: 'Incursion'},
  {href: '#roster', label: 'Roster'},
  {href: '#dossier', label: 'Dossier'},
  {href: '#watchlist', label: 'Briefing'},
];

interface NavbarProps {
  zen3DMode?: boolean;
  onToggleZen3D?: () => void;
}

export function Navbar({zen3DMode = false, onToggleZen3D}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-500/25 bg-[#070B0D]/92 shadow-[inset_0_-1px_0_rgba(16,185,129,0.12)]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single clean DOOM wordmark */}
        <a
          href="#incursion"
          className="font-display text-lg sm:text-xl font-extrabold tracking-[-0.03em] text-emerald-400 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
        >
          DOOM
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-400"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent transition-colors duration-150 hover:text-emerald-300 hover:border-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary 3D Sanctuary view action on desktop + Mobile drawer trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          {onToggleZen3D && (
            <button
              type="button"
              data-testid="nav-zen-3d-toggle"
              onClick={onToggleZen3D}
              className="hidden lg:inline-flex items-center gap-1.5 rounded-[3px] border border-emerald-500/40 bg-[#0D1517] px-3.5 py-1.5 font-mono-tech text-[11px] tracking-[0.12em] uppercase text-emerald-300 hover:border-emerald-400 hover:text-white whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <Box className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>{zen3DMode ? 'Terminal View' : '3D Sanctuary'}</span>
            </button>
          )}

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-emerald-500/35 bg-[#0E1216] text-emerald-300 hover:text-white cursor-pointer shrink-0"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-white/[0.08] bg-[#080A0C] px-4 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-[3px] px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-[#151B21] hover:text-emerald-300 transition-colors"
            >
              {link.label}
            </a>
          ))}
          {onToggleZen3D && (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onToggleZen3D();
              }}
              className="w-full text-left rounded-[3px] px-3 py-2.5 font-mono-tech text-xs tracking-wider uppercase text-emerald-400 hover:bg-[#151B21] transition-colors cursor-pointer"
            >
              3D Sanctuary View
            </button>
          )}
        </nav>
      )}
    </header>
  );
}
