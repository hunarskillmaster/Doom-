interface TacticalMarkProps {
  kind: 'alert' | 'play' | 'chevron' | 'shield' | 'bolt' | 'clock';
  className?: string;
}

export function HudCorners({className = ''}: {className?: string}) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 z-10 ${className}`}>
      <span className="absolute top-0 left-0 h-3 w-3 border-t border-l border-emerald-400/75" />
      <span className="absolute top-0 right-0 h-3 w-3 border-t border-r border-emerald-400/75" />
      <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-emerald-400/75" />
      <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-emerald-400/75" />
    </div>
  );
}

export function TacticalMark({kind, className = 'h-4 w-4'}: TacticalMarkProps) {
  switch (kind) {
    case 'alert':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className} aria-hidden="true">
          <path d="M12 3L21 19H3L12 3Z" strokeLinejoin="round" />
          <path d="M12 10V14" strokeLinecap="round" />
          <circle cx="12" cy="16.5" r="0.7" fill="currentColor" />
        </svg>
      );
    case 'play':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className} aria-hidden="true">
          <polygon points="7,5 19,12 7,19" strokeLinejoin="round" />
        </svg>
      );
    case 'chevron':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className} aria-hidden="true">
          <path d="M9 6L15 12L9 18" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className} aria-hidden="true">
          <path d="M12 3L19 6V12C19 16.5 16 19.8 12 21C8 19.8 5 16.5 5 12V6L12 3Z" strokeLinejoin="round" />
        </svg>
      );
    case 'bolt':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className} aria-hidden="true">
          <path d="M13 3L5 14H12L11 21L19 10H12L13 3Z" strokeLinejoin="round" />
        </svg>
      );
    case 'clock':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7V12L15.5 14" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
