import {Check} from 'lucide-react';
import {useEffect, useState} from 'react';
import type {MouseEvent} from 'react';

interface BriefingItem {
  id: string;
  title: string;
  universe: string;
  relevance: string;
}

const BRIEFING_ITEMS: BriefingItem[] = [
  {
    id: 'loki-s2',
    title: 'Loki: Temporal Loom & Yggdrasil',
    universe: 'TVA · Core Timeline',
    relevance: 'Explains how multiversal branches converge under cosmic strain.',
  },
  {
    id: 'fantastic-four',
    title: 'The Fantastic Four: First Steps',
    universe: 'Earth-828 · Retro-Future',
    relevance: 'Establishes Reed Richards, Baxter science, and the 828 spatial anchor.',
  },
  {
    id: 'captain-america-bnw',
    title: 'Captain America: Brave New World',
    universe: 'Earth-616 · Avengers Coalition',
    relevance: 'Tracks Sam Wilson assembling the post-Sokovia defense leadership.',
  },
  {
    id: 'thunderbolts',
    title: 'Thunderbolts*',
    universe: 'Earth-616 · Black Ops Unit',
    relevance: 'Covers Yelena Belova, Bucky Barnes, and Sentinel containment.',
  },
  {
    id: 'xmen-legacy',
    title: 'X-Men Legacy & The Marvels Rift',
    universe: 'Earth-10005 · Mutant Anchor',
    relevance: 'Documents Monica Rambeau crossing into Earth-10005 before collision.',
  },
];

const STORAGE_KEY = 'doom-briefing-checklist-v1';

export function ReadinessChecklist() {
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return ['loki-s2'];
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return ['loki-s2'];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore storage errors
    }
  }, [checkedIds]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handlePanelMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    el.style.transform = `perspective(1400px) rotateX(${(-ny * 2.4).toFixed(2)}deg) rotateY(${(nx * 2.4).toFixed(2)}deg)`;
  };

  const handlePanelLeave = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'perspective(1400px) rotateX(0deg) rotateY(0deg)';
  };

  const completedCount = checkedIds.length;

  return (
    <section
      id="watchlist"
      className="relative scroll-mt-16 border-b border-white/[0.08] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div>
            <div className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-emerald-400">
              04. Viewing Guide
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-white">
              Pre-Incursion Viewing Protocol
            </h2>
          </div>

          <div className="font-mono-tech text-xs tracking-[0.1em] uppercase text-slate-300">
            Logged: <span className="text-emerald-400 font-semibold">{completedCount} / {BRIEFING_ITEMS.length}</span>
          </div>
        </div>

        <div
          onMouseMove={handlePanelMove}
          onMouseLeave={handlePanelLeave}
          className="spatial-3d-panel studio-panel rounded-[3px] divide-y divide-white/[0.08]"
        >
          {BRIEFING_ITEMS.map((item) => {
            const isChecked = checkedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleItem(item.id)}
                className="w-full flex items-start sm:items-center justify-between gap-4 px-5 py-4 text-left hover:bg-emerald-500/[0.06] transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] border transition-colors ${
                      isChecked
                        ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                        : 'border-white/20 bg-[#0A1012] text-transparent'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                  <div>
                    <div className="text-sm sm:text-base font-semibold text-white">
                      {item.title}
                    </div>
                    <p className="mt-0.5 text-xs sm:text-sm text-slate-400">
                      {item.relevance}
                    </p>
                  </div>
                </div>

                <span className="hidden md:inline font-mono-tech text-[11px] tracking-[0.1em] uppercase text-slate-400 whitespace-nowrap shrink-0">
                  {item.universe}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
