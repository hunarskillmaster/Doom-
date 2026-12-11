export interface JarvisEntry {
  keywords: string[];
  answer: string;
}

const ARCHIVE_ENTRIES: JarvisEntry[] = [
  {
    keywords: ['doom', 'victor', 'downey', 'latveria', 'citadel', 'armor', 'mask'],
    answer:
      'DOSSIER // VICTOR VON DOOM: Operating out of Castle Doom in Latveria (Earth-828 nexus), Victor Von Doom fuses sovereign arcane sorcery with hyper-dense titanium cybernetics to force an anchor convergence across Earth-616, Earth-828, and Earth-10005.',
  },
  {
    keywords: ['616', '828', '10005', 'universe', 'earth', 'incursion', 'collide', 'multiverse'],
    answer:
      'TELEMETRY // TRIPLE INCURSION: Orbital vectors confirm three active branches locked on a single Roche collision curve—Earth-616 (Avengers & Wakanda), Earth-828 (Fantastic Four & Latveria), and Earth-10005 (X-Men Mutant Anchor). Convergence reaches 100% on December 18, 2026.',
  },
  {
    keywords: ['clock', 'countdown', 'tick', 'time', 'release', 'showtime', 'theater', 'imax', 'when', 'date'],
    answer:
      'SCHEDULE // PREMIERE WINDOW: Marvel Studios "Avengers: Doomsday", directed by Anthony & Joe Russo, opens worldwide in theaters on December 18, 2026, mastered for IMAX, Dolby Atmos, and 3D.',
  },
  {
    keywords: [
      'avenger',
      'sam',
      'wilson',
      'steve',
      'rogers',
      'shuri',
      'thor',
      'bucky',
      'yelena',
      'ant-man',
      'scott',
      'lang',
      'fantastic',
      'reed',
      'sue',
      'johnny',
      'torch',
      'thing',
      'ben',
      'grimm',
      'x-men',
      'cyclops',
      'magneto',
      'erik',
      'xavier',
      'professor',
      'beast',
      'nightcrawler',
      'gambit',
      'roster',
      'hero',
    ],
    answer:
      'ROSTER // COALITION DEPLOYMENT: Sector-616 fields Sam Wilson, Shuri, Thor, Steve Rogers, Bucky Barnes, Yelena Belova, and Scott Lang; Sector-828 deploys Doctor Doom alongside Mister Fantastic, Invisible Woman, Human Torch, and The Thing; Sector-10005 dispatches Cyclops, Magneto, Professor X, Beast, Nightcrawler, and Gambit.',
  },
];

export function resolveLocalArchiveAnswer(query: string): string {
  const normalized = query.toLowerCase().trim();
  if (!normalized) {
    return 'JARVIS-9 ARCHIVE READY: Query Victor Von Doom, colliding Earth vectors (616 / 828 / 10005), coalition rosters, or the December 18, 2026 release window.';
  }

  let bestScore = 0;
  let bestAnswer = ARCHIVE_ENTRIES[0].answer;

  for (const entry of ARCHIVE_ENTRIES) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (normalized.includes(kw)) {
        score += kw.length;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestAnswer = entry.answer;
    }
  }

  if (bestScore === 0) {
    return 'ARCHIVE BRIEFING: Signal interference detected across Sector 616-828-10005. Confirmed intelligence covers Doctor Doom (Earth-828), the triple-Earth incursion trajectory, coalition strike teams, and the December 18, 2026 IMAX theatrical release.';
  }

  return bestAnswer;
}
