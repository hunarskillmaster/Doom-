import {RotateCw} from 'lucide-react';
import {useState} from 'react';
import samComicPortrait from '../assets/images/comic_captain_america_sam_1797014994545.jpg';
import cyclopsPortrait from '../assets/images/comic_cyclops_1797012993283.jpg';
import magnetoComicPortrait from '../assets/images/comic_magneto_erik_1797014996038.jpg';
import doomPortrait from '../assets/images/doctor_doom_sanctuary_1797011679141.jpg';
import reedPortrait from '../assets/images/retro_cosmic_scientist_1797011681291.jpg';
import {ComicHeroArtwork} from './ComicHeroArtwork';
import {HudCorners} from './TacticalFrame';

type UniverseFilter = 'ALL' | '616' | '828' | '10005';

interface Operative {
  id: string;
  name: string;
  codename: string;
  universe: '616' | '828' | '10005';
  affiliation: string;
  portrait?: string;
  focalClass: string;
  comicTint: string;
  summary: string;
  skills: {label: string; value: number}[];
}

const OPERATIVES: Operative[] = [
  {
    id: 'doom',
    name: 'Victor Von Doom',
    codename: 'Doctor Doom',
    universe: '828',
    affiliation: 'Latveria Citadel · Sovereign Nexus',
    portrait: doomPortrait,
    focalClass: 'object-[50%_26%]',
    comicTint: 'from-emerald-950/35 via-transparent to-emerald-500/20',
    summary:
      'Architect of the Latverian convergence array, uniting elder arcane runes with forged titanium armor.',
    skills: [
      {label: 'Arcane Sorcery', value: 98},
      {label: 'Armor Tech', value: 99},
      {label: 'Strategic Command', value: 97},
    ],
  },
  {
    id: 'sam-wilson',
    name: 'Sam Wilson',
    codename: 'Captain America',
    universe: '616',
    affiliation: 'Avengers Coalition',
    portrait: samComicPortrait,
    focalClass: 'object-[50%_20%]',
    comicTint: 'from-sky-950/30 via-transparent to-red-500/18',
    summary:
      'Aerial field commander leading Earth-616 orbital strikes with Wakandan vibranium flight wings and shield.',
    skills: [
      {label: 'Aerial Combat', value: 94},
      {label: 'Shield Mastery', value: 91},
      {label: 'Coalition Tactics', value: 95},
    ],
  },
  {
    id: 'reed-richards',
    name: 'Reed Richards',
    codename: 'Mister Fantastic',
    universe: '828',
    affiliation: 'Fantastic Four · Baxter Foundation',
    portrait: reedPortrait,
    focalClass: 'object-[50%_18%]',
    comicTint: 'from-cyan-950/30 via-transparent to-sky-400/20',
    summary:
      'Lead multiversal astrophysicist mapping the Earth-828 bridge destabilization and Roche incursion curve.',
    skills: [
      {label: 'Quantum Modeling', value: 99},
      {label: 'Spatial Elasticity', value: 90},
      {label: 'Rift Containment', value: 93},
    ],
  },
  {
    id: 'scott-summers',
    name: 'Scott Summers',
    codename: 'Cyclops',
    universe: '10005',
    affiliation: 'X-Men Legacy Detachment',
    portrait: cyclopsPortrait,
    focalClass: 'object-[50%_18%]',
    comicTint: 'from-red-950/30 via-transparent to-amber-400/15',
    summary:
      'Primary mutant tactician defending the Earth-10005 anchor rift with ruby-quartz precision optic blasts.',
    skills: [
      {label: 'Optic Precision', value: 96},
      {label: 'Field Strategy', value: 94},
      {label: 'Mutant Synergy', value: 92},
    ],
  },
  {
    id: 'erik-lehnsherr',
    name: 'Erik Lehnsherr',
    codename: 'Magneto',
    universe: '10005',
    affiliation: 'X-Men Omega Containment',
    portrait: magnetoComicPortrait,
    focalClass: 'object-[50%_20%]',
    comicTint: 'from-emerald-950/30 via-transparent to-rose-500/20',
    summary:
      'Omega-level master of electromagnetism bending orbital iron debris to deflect Latverian incursion dreadnoughts.',
    skills: [
      {label: 'Magnetokinesis', value: 99},
      {label: 'Orbital Shielding', value: 96},
      {label: 'Omega Authority', value: 95},
    ],
  },
  {
    id: 'shuri',
    name: 'Shuri',
    codename: 'Black Panther',
    universe: '616',
    affiliation: 'Wakanda Royal Science Division',
    focalClass: 'object-center',
    comicTint: 'from-purple-950/35 via-transparent to-amber-400/20',
    summary:
      'Kinetic energy specialist shielding Wakandan incursion beacons with nanotech vibranium panther gauntlets.',
    skills: [
      {label: 'Vibranium Engineering', value: 97},
      {label: 'Kinetic Defense', value: 92},
      {label: 'Close-Quarters Strike', value: 90},
    ],
  },
  {
    id: 'sue-storm',
    name: 'Sue Storm',
    codename: 'Invisible Woman',
    universe: '828',
    affiliation: 'Fantastic Four · Defense Grid',
    focalClass: 'object-center',
    comicTint: 'from-cyan-950/35 via-transparent to-sky-300/20',
    summary:
      'Projects hyperspace psionic barriers capable of sealing localized multiversal breach fractures.',
    skills: [
      {label: 'Psionic Forcefields', value: 97},
      {label: 'Stealth Refraction', value: 95},
      {label: 'Breach Stabilization', value: 94},
    ],
  },
  {
    id: 'thor',
    name: 'Thor Odinson',
    codename: 'Thor',
    universe: '616',
    affiliation: 'New Asgard · Cosmic Vanguard',
    focalClass: 'object-center',
    comicTint: 'from-sky-950/35 via-transparent to-red-500/20',
    summary:
      'Channels Bifrost storm lightning against collapsing space-time rifts across the outer Earth-616 perimeter.',
    skills: [
      {label: 'Stormbreaker Arc', value: 98},
      {label: 'Asgardian Resilience', value: 97},
      {label: 'Bifrost Traversal', value: 93},
    ],
  },
  {
    id: 'johnny-storm',
    name: 'Johnny Storm',
    codename: 'Human Torch',
    universe: '828',
    affiliation: 'Fantastic Four · Aerial Wing',
    focalClass: 'object-center',
    comicTint: 'from-orange-950/35 via-transparent to-amber-400/25',
    summary:
      'Ignites supernova plasma trails to intercept incoming temporal drones around the Baxter launch tower.',
    skills: [
      {label: 'Supernova Output', value: 96},
      {label: 'Supersonic Flight', value: 94},
      {label: 'Thermal Absorption', value: 91},
    ],
  },
  {
    id: 'ben-grimm',
    name: 'Ben Grimm',
    codename: 'The Thing',
    universe: '828',
    affiliation: 'Fantastic Four · Heavy Anchor',
    focalClass: 'object-center',
    comicTint: 'from-amber-950/35 via-transparent to-orange-500/20',
    summary:
      'Immovable cosmic-stone juggernaut holding frontline breach chokepoints against Latverian shock troops.',
    skills: [
      {label: 'Titan Strength', value: 98},
      {label: 'Thermal Armor', value: 96},
      {label: 'Siege Piloting', value: 92},
    ],
  },
  {
    id: 'steve-rogers',
    name: 'Steve Rogers',
    codename: 'Nomad',
    universe: '616',
    affiliation: 'Temporal Anchor · First Avenger',
    focalClass: 'object-center',
    comicTint: 'from-blue-950/35 via-transparent to-red-500/18',
    summary:
      'Emerges from covert timeline watch with battered vibranium steel and unmatched battlefield resolve.',
    skills: [
      {label: 'Combat Instinct', value: 97},
      {label: 'Shield Ricochet', value: 96},
      {label: 'Unbroken Morale', value: 99},
    ],
  },
  {
    id: 'bucky-barnes',
    name: 'Bucky Barnes',
    codename: 'Winter Soldier',
    universe: '616',
    affiliation: 'Thunderbolts · Vanguard',
    focalClass: 'object-center',
    comicTint: 'from-slate-950/35 via-transparent to-red-500/20',
    summary:
      'Deploys Wakandan vibranium cybernetics and covert strike tactics to disrupt Doomstadt vanguard squads.',
    skills: [
      {label: 'Vibranium Arm', value: 93},
      {label: 'Marksman Precision', value: 94},
      {label: 'Covert Recon', value: 92},
    ],
  },
  {
    id: 'yelena-belova',
    name: 'Yelena Belova',
    codename: 'White Widow',
    universe: '616',
    affiliation: 'Thunderbolts · Strike Team',
    focalClass: 'object-center',
    comicTint: 'from-rose-950/35 via-transparent to-sky-400/18',
    summary:
      'Acrobatic close-quarters operative wielding electrified Widow Bite gauntlets inside breached command hubs.',
    skills: [
      {label: 'Widow Bite Arc', value: 91},
      {label: 'Tactical Infiltration', value: 95},
      {label: 'Hand-to-Hand', value: 94},
    ],
  },
  {
    id: 'scott-lang',
    name: 'Scott Lang',
    codename: 'Ant-Man',
    universe: '616',
    affiliation: 'Avengers · Quantum Division',
    focalClass: 'object-center',
    comicTint: 'from-red-950/35 via-transparent to-cyan-400/20',
    summary:
      'Navigates sub-atomic Quantum Realm fault lines to sabotage micro-scale incursion anchors from within.',
    skills: [
      {label: 'Pym Scaling', value: 95},
      {label: 'Quantum Transit', value: 92},
      {label: 'Improvised Heist', value: 90},
    ],
  },
  {
    id: 'charles-xavier',
    name: 'Charles Xavier',
    codename: 'Professor X',
    universe: '10005',
    affiliation: 'X-Men · Cerebro Nexus',
    focalClass: 'object-center',
    comicTint: 'from-amber-950/35 via-transparent to-yellow-400/20',
    summary:
      'Links telepathic consciousness across three colliding Earths through Cerebro to coordinate coalition defense.',
    skills: [
      {label: 'Omega Telepathy', value: 99},
      {label: 'Cerebro Sync', value: 98},
      {label: 'Psychic Shielding', value: 95},
    ],
  },
  {
    id: 'hank-mccoy',
    name: 'Hank McCoy',
    codename: 'Beast',
    universe: '10005',
    affiliation: 'X-Men · Krakoan Lab',
    focalClass: 'object-center',
    comicTint: 'from-blue-950/35 via-transparent to-amber-300/20',
    summary:
      'Cross-references genetic signatures and spacetime anomalies alongside Reed Richards on the incursion bridge.',
    skills: [
      {label: 'Biophysics IQ', value: 98},
      {label: 'Bestial Agility', value: 91},
      {label: 'Portal Calibration', value: 94},
    ],
  },
  {
    id: 'kurt-wagner',
    name: 'Kurt Wagner',
    codename: 'Nightcrawler',
    universe: '10005',
    affiliation: 'X-Men · Recon Wing',
    focalClass: 'object-center',
    comicTint: 'from-fuchsia-950/35 via-transparent to-indigo-400/22',
    summary:
      'Brimstone-teleports allied strike units directly across severed dimensional gaps with twin steel sabers.',
    skills: [
      {label: 'Brimstone Blink', value: 96},
      {label: 'Sword Acrobatics', value: 93},
      {label: 'Evac Extraction', value: 95},
    ],
  },
  {
    id: 'remy-lebeau',
    name: 'Remy LeBeau',
    codename: 'Gambit',
    universe: '10005',
    affiliation: 'X-Men · Kinetic Strike',
    focalClass: 'object-center',
    comicTint: 'from-pink-950/35 via-transparent to-rose-400/22',
    summary:
      'Charges metallic projectiles and playing cards with volatile kinetic energy to shatter armored Latverian drones.',
    skills: [
      {label: 'Kinetic Charge', value: 94},
      {label: 'Bo Staff Mastery', value: 91},
      {label: 'Sleight Agility', value: 95},
    ],
  },
];

function RosterCard({operative}: {operative: Operative}) {
  const [flipped, setFlipped] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const showGeneratedImage = Boolean(operative.portrait) && !imgFailed;

  return (
    <div className="perspective-1200 h-[410px] sm:h-[395px] lg:h-[390px]">
      <button
        type="button"
        data-testid={`roster-card-${operative.id}`}
        data-interactive-card="true"
        aria-pressed={flipped}
        aria-label={`${operative.codename} (${operative.name}) dossier card. Click to ${
          flipped ? 'return to portrait' : 'inspect combat specs'
        }`}
        onClick={() => setFlipped((prev) => !prev)}
        className={`relative h-full w-full text-left preserve-3d transition-transform duration-500 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 ${
          flipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front Face: Comic-Book Portrait Card */}
        <div className="backface-hidden absolute inset-0 flex flex-col justify-between chamfer-card rounded-[3px] border border-emerald-500/35 bg-[#080E10]/94 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_40px_rgba(0,0,0,0.55)] overflow-hidden">
          <HudCorners />

          <div className="spatial-z-pop relative h-56 w-full shrink-0 overflow-hidden rounded-[2px] border-2 border-black ring-1 ring-emerald-400/30 bg-[#060A0C]">
            {showGeneratedImage ? (
              <img
                src={operative.portrait}
                alt={`${operative.codename} comic book reference artwork`}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className={`h-full w-full object-cover ${operative.focalClass} comic-portrait`}
              />
            ) : (
              <ComicHeroArtwork heroId={operative.id} />
            )}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 comic-halftone opacity-55" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 comic-ink-vignette" />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-gradient-to-tr ${operative.comicTint}`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080E10] via-transparent to-transparent opacity-75"
            />
          </div>

          <div className="mt-3 flex flex-1 flex-col justify-between min-h-0">
            <div>
              <div className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-emerald-400 truncate">
                Earth-{operative.universe} · {operative.affiliation}
              </div>
              <h3 className="mt-1 font-display text-xl font-extrabold text-white truncate">
                {operative.codename}
              </h3>
              <p className="text-xs text-slate-300 truncate">{operative.name}</p>
            </div>

            <div className="mt-2 flex items-center justify-between border-t border-white/[0.08] pt-2.5 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-emerald-300">
              <span>Inspect Combat Specs</span>
              <RotateCw className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Back Face: Combat Profile */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between chamfer-card rounded-[3px] border border-emerald-400/50 bg-[#070D0F]/96 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_40px_rgba(0,0,0,0.65)] overflow-hidden">
          <HudCorners />

          <div className="flex items-center gap-3 border-b border-white/[0.08] pb-3 shrink-0">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[2px] border border-emerald-400/45 bg-[#060A0C]">
              {showGeneratedImage ? (
                <img
                  src={operative.portrait}
                  alt=""
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${operative.focalClass} comic-portrait`}
                />
              ) : (
                <ComicHeroArtwork heroId={operative.id} compact />
              )}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 comic-halftone opacity-35" />
            </div>
            <div className="min-w-0">
              <div className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-emerald-400 truncate">
                Earth-{operative.universe} · Comic Archive
              </div>
              <div className="font-display text-lg font-extrabold text-white truncate">
                {operative.codename}
              </div>
            </div>
          </div>

          <div className="my-3 flex-1 overflow-y-auto pr-1 space-y-3 min-h-0">
            <p className="text-xs leading-relaxed text-slate-300">{operative.summary}</p>

            <div className="space-y-2.5">
              {operative.skills.map((skill) => (
                <div key={skill.label}>
                  <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.1em] uppercase text-slate-300">
                    <span>{skill.label}</span>
                    <span className="text-emerald-300 font-semibold">{skill.value}</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-[1px] bg-white/[0.08]">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400"
                      style={{width: `${skill.value}%`}}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.08] pt-2.5 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-slate-300 shrink-0">
            <span>Return to Portrait</span>
            <RotateCw className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          </div>
        </div>
      </button>
    </div>
  );
}

export function MultiverseRoster() {
  const [filter, setFilter] = useState<UniverseFilter>('ALL');

  const filtered =
    filter === 'ALL'
      ? OPERATIVES
      : OPERATIVES.filter((item) => item.universe === filter);

  const count616 = OPERATIVES.filter((o) => o.universe === '616').length;
  const count828 = OPERATIVES.filter((o) => o.universe === '828').length;
  const count10005 = OPERATIVES.filter((o) => o.universe === '10005').length;

  const filterTabs: {id: UniverseFilter; label: string}[] = [
    {id: 'ALL', label: `All Realities (${OPERATIVES.length})`},
    {id: '616', label: `Earth-616 (${count616})`},
    {id: '828', label: `Earth-828 (${count828})`},
    {id: '10005', label: `Earth-10005 (${count10005})`},
  ];

  return (
    <section
      id="roster"
      className="relative scroll-mt-16 border-b border-white/[0.08] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-white/[0.08] pb-5">
          <div className="max-w-xl">
            <div className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-emerald-400">
              02. Multiverse Roster · {OPERATIVES.length} Comic References
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-white">
              Multiverse Coalition &amp; Threat Assets
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter roster by universe"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 rounded-[3px] border border-white/[0.1] bg-[#091012] p-1 shrink-0"
          >
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-[2px] px-3 py-1.5 font-mono-tech text-[11px] tracking-[0.1em] uppercase whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  filter === tab.id
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/50'
                    : 'text-slate-400 hover:text-white border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div
          data-testid="roster-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtered.map((operative) => (
            <RosterCard key={operative.id} operative={operative} />
          ))}
        </div>
      </div>
    </section>
  );
}
