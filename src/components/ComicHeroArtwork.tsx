interface ComicHeroArtworkProps {
  heroId: string;
  compact?: boolean;
}

const HERO_THEMES: Record<
  string,
  {bg: string; mid: string; rim: string; glow: string; angle: string}
> = {
  shuri: {bg: '#0c0818', mid: '#2d1452', rim: '#f59e0b', glow: '#c084fc', angle: '132deg'},
  'sue-storm': {bg: '#061522', mid: '#0c3b5e', rim: '#67e8f9', glow: '#22d3ee', angle: '118deg'},
  thor: {bg: '#091124', mid: '#1d325c', rim: '#93c5fd', glow: '#e0f2fe', angle: '140deg'},
  'johnny-storm': {bg: '#1c0805', mid: '#631b08', rim: '#facc15', glow: '#fb923c', angle: '125deg'},
  'ben-grimm': {bg: '#170d06', mid: '#4d270a', rim: '#fbbf24', glow: '#f59e0b', angle: '135deg'},
  'steve-rogers': {bg: '#081221', mid: '#142d4c', rim: '#93c5fd', glow: '#ef4444', angle: '128deg'},
  'bucky-barnes': {bg: '#090c11', mid: '#1f2630', rim: '#cbd5e1', glow: '#ef4444', angle: '142deg'},
  'yelena-belova': {bg: '#130b14', mid: '#2b182c', rim: '#7dd3fc', glow: '#ef4444', angle: '122deg'},
  'scott-lang': {bg: '#17070b', mid: '#471019', rim: '#38bdf8', glow: '#f87171', angle: '130deg'},
  'charles-xavier': {bg: '#110f06', mid: '#382f0c', rim: '#fde047', glow: '#facc15', angle: '136deg'},
  'hank-mccoy': {bg: '#071224', mid: '#123163', rim: '#60a5fa', glow: '#facc15', angle: '124deg'},
  'kurt-wagner': {bg: '#14071a', mid: '#3b114d', rim: '#e879f9', glow: '#facc15', angle: '138deg'},
  'remy-lebeau': {bg: '#170815', mid: '#451238', rim: '#f472b6', glow: '#fb7185', angle: '126deg'},
};

export function ComicHeroArtwork({heroId, compact = false}: ComicHeroArtworkProps) {
  const uid = `${heroId}-${compact ? 'sm' : 'lg'}`;
  const theme = HERO_THEMES[heroId] ?? {
    bg: '#071110',
    mid: '#113028',
    rim: '#34d399',
    glow: '#10b981',
    angle: '130deg',
  };

  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label={`${heroId} graphic novel artwork`}
      className="h-full w-full select-none"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={theme.bg} />
          <stop offset="55%" stopColor={theme.mid} />
          <stop offset="100%" stopColor="#040709" />
        </linearGradient>

        <radialGradient id={`aura-${uid}`} cx="52%" cy="42%" r="54%">
          <stop offset="0%" stopColor={theme.glow} stopOpacity="0.48" />
          <stop offset="52%" stopColor={theme.rim} stopOpacity="0.14" />
          <stop offset="100%" stopColor="#020406" stopOpacity="0" />
        </radialGradient>

        <pattern id={`dots-${uid}`} width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1.15" fill="rgba(0,0,0,0.42)" />
        </pattern>

        <pattern
          id={`hatch-${uid}`}
          width="9"
          height="9"
          patternTransform="rotate(38)"
          patternUnits="userSpaceOnUse"
        >
          <line x1="0" y1="0" x2="0" y2="9" stroke="rgba(0,0,0,0.48)" strokeWidth="1.6" />
        </pattern>
      </defs>

      {/* Atmospheric graphic-novel sky + chiaroscuro aura + speed streaks */}
      <rect width="400" height="300" fill={`url(#sky-${uid})`} />
      <rect width="400" height="300" fill={`url(#aura-${uid})`} />
      <g opacity="0.22" stroke={theme.rim} strokeLinecap="round">
        <line x1="18" y1="32" x2="145" y2="108" strokeWidth="1.5" />
        <line x1="382" y1="26" x2="256" y2="104" strokeWidth="1.5" />
        <line x1="42" y1="262" x2="164" y2="196" strokeWidth="1.2" />
        <line x1="358" y1="268" x2="240" y2="194" strokeWidth="1.2" />
      </g>

      {heroId === 'shuri' && (
        <g>
          {/* Vibranium sonic wave geometry */}
          <polygon points="200,18 335,148 200,284 65,148" fill="none" stroke={theme.glow} strokeWidth="2.2" opacity="0.45" />
          <circle cx="200" cy="146" r="98" fill="none" stroke={theme.rim} strokeWidth="1.8" strokeDasharray="18 7" opacity="0.7" />
          {/* Chiaroscuro Panther Silhouette Bust */}
          <path d="M96 300 L122 198 L168 176 L232 176 L278 198 L304 300 Z" fill="#090a10" stroke="#000" strokeWidth="4" />
          <path d="M200 176 L232 176 L278 198 L294 300 L200 300 Z" fill="#1e1530" opacity="0.85" />
          <path d="M142 196 L200 230 L258 196" fill="none" stroke={theme.rim} strokeWidth="3.5" />
          {/* Razor Wakandan panther cowl & ears */}
          <polygon points="154,104 142,38 178,78" fill="#07080d" stroke={theme.rim} strokeWidth="2" />
          <polygon points="246,104 258,38 222,78" fill="#1f1833" stroke={theme.rim} strokeWidth="2" />
          <path d="M150 108 L158 72 L200 62 L242 72 L250 108 L242 158 L200 190 L158 158 Z" fill="#08090f" stroke="#000" strokeWidth="4" />
          {/* Lit right-cheek & brow angular plane */}
          <path d="M200 62 L242 72 L250 108 L242 158 L200 190 Z" fill="#23193b" />
          <path d="M168 88 L200 106 L232 88" fill="none" stroke={theme.rim} strokeWidth="2.8" />
          <polygon points="163,118 191,126 172,136" fill="#f3e8ff" stroke="#000" strokeWidth="2" />
          <polygon points="237,118 209,126 228,136" fill="#f3e8ff" stroke="#000" strokeWidth="2" />
          {/* Sonic Panther Gauntlet claws foreground */}
          <path d="M72 288 L110 218 L138 232 L114 294 Z" fill="#a855f7" stroke="#000" strokeWidth="3.5" opacity="0.88" />
          <path d="M328 288 L290 218 L262 232 L286 294 Z" fill="#a855f7" stroke="#000" strokeWidth="3.5" opacity="0.88" />
        </g>
      )}

      {heroId === 'sue-storm' && (
        <g>
          {/* Refracting psionic prism hex shields */}
          <polygon points="200,18 332,94 332,228 200,288 68,228 68,94" fill="rgba(56,189,248,0.12)" stroke="#7dd3fc" strokeWidth="3" />
          <polygon points="200,46 300,104 300,210 200,262 100,210 100,104" fill="rgba(34,211,238,0.08)" stroke="#e0f2fe" strokeWidth="1.8" strokeDasharray="12 6" />
          {/* Chiaroscuro heroic silhouette in Fantastic Four armor */}
          <path d="M104 300 L128 192 L176 174 L224 174 L272 192 L296 300 Z" fill="#071a2b" stroke="#000" strokeWidth="4" />
          <path d="M200 174 L224 174 L272 192 L288 300 L200 300 Z" fill="#0369a1" opacity="0.9" />
          {/* Glowing '4' force crest */}
          <circle cx="200" cy="238" r="24" fill="#082f49" stroke="#7dd3fc" strokeWidth="3" />
          <path d="M204 223 L188 243 L210 243 M204 223 L204 254" fill="none" stroke="#e0f2fe" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Dramatic half-lit sculpted hair & psionic eyes */}
          <path d="M148 112 Q152 50 200 50 Q248 50 252 112 L262 178 L230 162 L170 162 L138 178 Z" fill="#ca8a04" stroke="#000" strokeWidth="4" />
          <path d="M200 50 Q248 50 252 112 L262 178 L230 162 L200 162 Z" fill="#fef08a" opacity="0.88" />
          <path d="M170 96 L200 78 L230 96 L224 148 L200 168 L176 148 Z" fill="#0b1521" stroke="#000" strokeWidth="3.5" />
          <path d="M200 78 L230 96 L224 148 L200 168 Z" fill="#fed7aa" />
          <polygon points="178,114 195,118 182,122" fill="#7dd3fc" />
          <polygon points="222,114 205,118 218,122" fill="#38bdf8" />
        </g>
      )}

      {heroId === 'thor' && (
        <g>
          {/* Jagged Bifrost storm lightning */}
          <polyline points="48,10 92,76 68,90 124,168" fill="none" stroke="#bae6fd" strokeWidth="5.5" strokeLinejoin="round" />
          <polyline points="352,10 304,80 330,94 276,174" fill="none" stroke="#7dd3fc" strokeWidth="5.5" strokeLinejoin="round" />
          {/* Sweeping crimson Asgardian cloak & armor silhouette */}
          <path d="M74 300 L114 166 L286 166 L326 300 Z" fill="#7f1d1d" stroke="#000" strokeWidth="4" />
          <path d="M124 300 L142 176 L258 176 L276 300 Z" fill="#0b1220" stroke="#000" strokeWidth="4" />
          <path d="M200 176 L258 176 L272 300 L200 300 Z" fill="#1e293b" />
          {[
            [166, 214],
            [234, 214],
            [172, 260],
            [228, 260],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="14" fill={idx % 2 ? '#e2e8f0' : '#64748b'} stroke="#000" strokeWidth="3.5" />
          ))}
          {/* Winged helm in stark shadow split */}
          <polygon points="154,96 92,42 114,104 156,112" fill="#94a3b8" stroke="#000" strokeWidth="3.5" />
          <polygon points="246,96 308,42 286,104 244,112" fill="#f1f5f9" stroke="#000" strokeWidth="3.5" />
          <path d="M156 106 L168 62 L200 58 L232 62 L244 106 L236 156 L200 178 L164 156 Z" fill="#0b111c" stroke="#000" strokeWidth="4" />
          <path d="M200 58 L232 62 L244 106 L236 156 L200 178 Z" fill="#64748b" />
          <polygon points="174,120 194,125 178,131" fill="#e0f2fe" />
          <polygon points="226,120 206,125 222,131" fill="#e0f2fe" />
          {/* Mjolnir silhouette foreground */}
          <rect x="274" y="178" width="68" height="44" rx="3" transform="rotate(-14 308 200)" fill="#cbd5e1" stroke="#000" strokeWidth="4.5" />
          <rect x="303" y="218" width="13" height="58" transform="rotate(-14 309 247)" fill="#78350f" stroke="#000" strokeWidth="3.5" />
        </g>
      )}

      {heroId === 'johnny-storm' && (
        <g>
          {/* Swirling layered comic fire silhouette */}
          <path d="M62 300 Q84 156 132 104 Q112 182 148 158 Q170 62 202 18 Q234 72 252 152 Q292 172 272 102 Q324 164 344 300 Z" fill="#c2410c" stroke="#000" strokeWidth="4" />
          <path d="M104 300 Q122 188 164 126 Q188 186 202 64 Q226 176 244 128 Q282 194 298 300 Z" fill="#f59e0b" stroke="#000" strokeWidth="3" />
          <path d="M168 118 L178 76 L200 68 L222 76 L232 118 L222 164 L200 180 L178 164 Z" fill="#7c2d12" stroke="#000" strokeWidth="3.5" />
          <path d="M200 68 L222 76 L232 118 L222 164 L200 180 Z" fill="#fef08a" />
          <polygon points="178,118 195,124 180,130" fill="#fff" />
          <polygon points="222,118 205,124 220,130" fill="#fff" />
          <circle cx="200" cy="236" r="28" fill="#fef9c3" stroke="#000" strokeWidth="4" />
          <path d="M204 220 L186 242 L212 242 M204 220 L204 252" fill="none" stroke="#ea580c" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {heroId === 'ben-grimm' && (
        <g>
          {/* Sculpted rocky silhouette with jagged stone brow shadows */}
          <path d="M64 300 L96 170 L162 150 L238 150 L304 170 L336 300 Z" fill="#92400e" stroke="#000" strokeWidth="4.5" />
          <path d="M200 150 L238 150 L304 170 L328 300 L200 300 Z" fill="#d97706" />
          <path d="M138 98 L158 54 L200 48 L242 54 L262 98 L254 166 L200 186 L146 166 Z" fill="#78350f" stroke="#000" strokeWidth="4.5" />
          <path d="M200 48 L242 54 L262 98 L254 166 L200 186 Z" fill="#f59e0b" />
          {/* Heavy furrowed stone brow ridge shadow */}
          <polygon points="140,104 200,92 260,104 252,124 200,114 148,124" fill="#090604" />
          <polygon points="164,120 186,124 168,130" fill="#7dd3fc" />
          <polygon points="236,120 214,124 232,130" fill="#7dd3fc" />
          {/* Cracked rock plates */}
          <path d="M114 214 L182 232 M286 214 L218 232 M162 184 L144 268 M238 184 L256 268 M172 154 L228 154" stroke="#000" strokeWidth="4" />
        </g>
      )}

      {heroId === 'steve-rogers' && (
        <g>
          {/* Noir Nomad tactical silhouette + battered vibranium shield */}
          <path d="M98 300 L124 182 L276 182 L302 300 Z" fill="#0b172a" stroke="#000" strokeWidth="4.5" />
          <path d="M200 182 L276 182 L296 300 L200 300 Z" fill="#1e3a5f" />
          <path d="M186 196 L200 226 L214 196" fill="none" stroke="#93c5fd" strokeWidth="3" />
          {/* Chiaroscuro three-quarter shadow face silhouette */}
          <path d="M162 94 L172 56 L200 48 L228 56 L238 94 L232 152 L200 176 L168 152 Z" fill="#090d14" stroke="#000" strokeWidth="4" />
          <path d="M200 48 L228 56 L238 94 L232 152 L200 176 Z" fill="#fed7aa" />
          <path d="M166 130 L200 156 L234 130 L228 164 L200 182 L172 164 Z" fill="#78350f" stroke="#000" strokeWidth="3" />
          <polygon points="175,110 194,114 178,118" fill="#60a5fa" />
          <polygon points="225,110 206,114 222,118" fill="#38bdf8" />
          {/* Shield foreground */}
          <circle cx="298" cy="236" r="76" fill="#b91c1c" stroke="#000" strokeWidth="4.5" />
          <circle cx="298" cy="236" r="56" fill="#e2e8f0" stroke="#000" strokeWidth="3.5" />
          <circle cx="298" cy="236" r="38" fill="#dc2626" stroke="#000" strokeWidth="3.5" />
          <circle cx="298" cy="236" r="22" fill="#1d4ed8" stroke="#000" strokeWidth="3.5" />
          <polygon points="298,217 303,230 316,230 306,238 309,250 298,242 287,250 290,238 280,230 293,230" fill="#fff" />
        </g>
      )}

      {heroId === 'bucky-barnes' && (
        <g>
          <path d="M44 300 L94 176 L168 194 L128 300 Z" fill="#64748b" stroke="#000" strokeWidth="4.5" />
          <polygon points="110,214 115,228 129,228 118,237 122,251 110,242 98,251 102,237 91,228 105,228" fill="#dc2626" stroke="#000" strokeWidth="2" />
          <path d="M138 300 L152 184 L276 184 L298 300 Z" fill="#11161d" stroke="#000" strokeWidth="4.5" />
          <path d="M150 96 Q152 46 204 46 Q256 46 256 104 L254 176 L236 164 L164 164 L148 176 Z" fill="#141418" stroke="#000" strokeWidth="4" />
          <path d="M168 88 L200 76 L232 88 L226 146 L200 164 L174 146 Z" fill="#09090b" />
          <path d="M200 76 L232 88 L228 124 L200 124 Z" fill="#fdba74" />
          <path d="M168 106 L234 106 L234 128 L168 128 Z" fill="#040507" />
          <polygon points="175,114 192,117 178,121" fill="#f8fafc" />
          <polygon points="225,114 208,117 222,121" fill="#f8fafc" />
          <path d="M170 132 L232 132 L226 166 L200 180 L174 166 Z" fill="#1f2937" stroke="#000" strokeWidth="3.5" />
        </g>
      )}

      {heroId === 'yelena-belova' && (
        <g>
          <polygon points="130,26 270,26 200,148" fill="rgba(220,38,38,0.24)" stroke="#ef4444" strokeWidth="2.5" />
          <polygon points="130,274 270,274 200,148" fill="rgba(220,38,38,0.24)" stroke="#ef4444" strokeWidth="2.5" />
          <path d="M116 300 L140 186 L260 186 L284 300 Z" fill="#1b2623" stroke="#000" strokeWidth="4.5" />
          <path d="M148 106 Q152 50 200 50 Q248 50 252 106 L256 164 L144 164 Z" fill="#ca8a04" stroke="#000" strokeWidth="4" />
          <path d="M200 50 Q248 50 252 106 L256 164 L200 164 Z" fill="#fde047" />
          <path d="M168 90 L200 76 L232 90 L226 148 L200 168 L174 148 Z" fill="#0d1115" stroke="#000" strokeWidth="3.5" />
          <path d="M200 76 L232 90 L226 148 L200 168 Z" fill="#fed7aa" />
          <polygon points="176,112 194,116 178,120" fill="#34d399" />
          <polygon points="224,112 206,116 222,120" fill="#34d399" />
          <line x1="68" y1="286" x2="112" y2="178" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" />
          <line x1="332" y1="286" x2="288" y2="178" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" />
        </g>
      )}

      {heroId === 'scott-lang' && (
        <g>
          <circle cx="200" cy="145" r="124" fill="none" stroke="#f87171" strokeWidth="2" strokeDasharray="10 8" opacity="0.7" />
          <circle cx="200" cy="145" r="94" fill="none" stroke="#38bdf8" strokeWidth="2.5" opacity="0.8" />
          <path d="M114 300 L138 186 L262 186 L286 300 Z" fill="#7f1d1d" stroke="#000" strokeWidth="4.5" />
          <path d="M200 186 L262 186 L282 300 L200 300 Z" fill="#991b1b" />
          <path d="M148 112 Q148 56 200 56 Q252 56 252 112 L244 172 L200 192 L156 172 Z" fill="#475569" stroke="#000" strokeWidth="4.5" />
          <path d="M200 56 Q252 56 252 112 L244 172 L200 192 Z" fill="#cbd5e1" />
          <path d="M188 56 L212 56 L208 124 L192 124 Z" fill="#dc2626" stroke="#000" strokeWidth="3" />
          <rect x="158" y="102" width="36" height="22" rx="4" fill="#ef4444" stroke="#000" strokeWidth="3" />
          <rect x="206" y="102" width="36" height="22" rx="4" fill="#ef4444" stroke="#000" strokeWidth="3" />
          <path d="M148 110 L114 78 M252 110 L286 78" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
          <rect x="176" y="144" width="48" height="30" rx="5" fill="#1e293b" stroke="#000" strokeWidth="3" />
        </g>
      )}

      {heroId === 'charles-xavier' && (
        <g>
          {[136, 108, 82].map((r) => (
            <circle key={r} cx="200" cy="118" r={r} fill="none" stroke="#facc15" strokeWidth="2.4" strokeDasharray="14 8" opacity="0.65" />
          ))}
          <path d="M116 300 L140 190 L260 190 L284 300 Z" fill="#0f172a" stroke="#000" strokeWidth="4.5" />
          <polygon points="184,190 216,190 206,272 194,272" fill="#eab308" stroke="#000" strokeWidth="3" />
          <path d="M148 114 Q148 52 200 52 Q252 52 252 114 L244 128 L156 128 Z" fill="#475569" stroke="#000" strokeWidth="4.5" />
          <path d="M200 52 Q252 52 252 114 L244 128 L200 128 Z" fill="#94a3b8" />
          <path d="M162 124 L238 124 L232 170 L200 188 L168 170 Z" fill="#0f172a" stroke="#000" strokeWidth="3.5" />
          <path d="M200 124 L238 124 L232 170 L200 188 Z" fill="#fed7aa" />
          <line x1="154" y1="100" x2="88" y2="74" stroke="#eab308" strokeWidth="4" />
          <line x1="246" y1="100" x2="312" y2="74" stroke="#eab308" strokeWidth="4" />
          <circle cx="88" cy="74" r="8" fill="#fef08a" stroke="#000" strokeWidth="2.5" />
          <circle cx="312" cy="74" r="8" fill="#fef08a" stroke="#000" strokeWidth="2.5" />
          <circle cx="200" cy="88" r="13" fill="#090d14" stroke="#eab308" strokeWidth="2.5" />
          <path d="M192 80 L208 96 M208 80 L192 96" stroke="#facc15" strokeWidth="3" />
        </g>
      )}

      {heroId === 'hank-mccoy' && (
        <g>
          <path d="M98 300 L124 176 L276 176 L302 300 Z" fill="#1e3a8a" stroke="#000" strokeWidth="4.5" />
          <path d="M200 176 L276 176 L300 300 L200 300 Z" fill="#2563eb" />
          <polygon points="158,176 242,176 226,222 174,222" fill="#facc15" stroke="#000" strokeWidth="3.5" />
          <path d="M138 118 L118 68 L160 76 L176 42 L200 66 L224 42 L240 76 L282 68 L262 118 L244 172 L200 190 L156 172 Z" fill="#0f2557" stroke="#000" strokeWidth="4.5" />
          <path d="M200 66 L224 42 L240 76 L282 68 L262 118 L244 172 L200 190 Z" fill="#2563eb" />
          <polygon points="168,118 190,124 172,130" fill="#fef08a" stroke="#000" strokeWidth="2" />
          <polygon points="232,118 210,124 228,130" fill="#fef08a" stroke="#000" strokeWidth="2" />
          <path d="M174 152 Q200 144 226 152" fill="none" stroke="#000" strokeWidth="3.5" />
          <polygon points="180,152 186,164 192,152" fill="#fff" />
          <polygon points="208,152 214,164 220,152" fill="#fff" />
        </g>
      )}

      {heroId === 'kurt-wagner' && (
        <g>
          <circle cx="94" cy="184" r="46" fill="rgba(217,70,239,0.24)" stroke="#e879f9" strokeWidth="3" />
          <circle cx="308" cy="166" r="40" fill="rgba(217,70,239,0.24)" stroke="#e879f9" strokeWidth="3" />
          <path d="M126 300 L146 184 L254 184 L274 300 Z" fill="#09090b" stroke="#000" strokeWidth="4.5" />
          <polygon points="146,184 200,256 254,184 226,184 200,222 174,184" fill="#dc2626" stroke="#000" strokeWidth="3" />
          <polygon points="154,116 112,92 152,136" fill="#1e1b4b" stroke="#000" strokeWidth="3.5" />
          <polygon points="246,116 288,92 248,136" fill="#4338ca" stroke="#000" strokeWidth="3.5" />
          <path d="M156 106 L172 60 L200 54 L228 60 L244 106 L236 164 L200 184 L164 164 Z" fill="#1e1b4b" stroke="#000" strokeWidth="4.5" />
          <path d="M200 54 L228 60 L244 106 L236 164 L200 184 Z" fill="#3730a3" />
          <polygon points="170,116 192,124 174,132" fill="#facc15" />
          <polygon points="230,116 208,124 226,132" fill="#facc15" />
          <line x1="60" y1="280" x2="128" y2="128" stroke="#e2e8f0" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="340" y1="280" x2="272" y2="128" stroke="#e2e8f0" strokeWidth="5.5" strokeLinecap="round" />
        </g>
      )}

      {heroId === 'remy-lebeau' && (
        <g>
          <rect x="46" y="74" width="52" height="74" rx="4" transform="rotate(-18 72 111)" fill="#fdf4ff" stroke="#ec4899" strokeWidth="3.5" />
          <rect x="298" y="64" width="52" height="74" rx="4" transform="rotate(16 324 101)" fill="#fdf4ff" stroke="#ec4899" strokeWidth="3.5" />
          <polygon points="324,82 335,104 313,104" fill="#db2777" />
          <path d="M108 300 L132 174 L268 174 L292 300 Z" fill="#451a03" stroke="#000" strokeWidth="4.5" />
          <path d="M168 174 L232 174 L222 300 L178 300 Z" fill="#db2777" stroke="#000" strokeWidth="3.5" />
          <path d="M154 102 L166 56 L200 50 L234 56 L246 102 L240 166 L200 184 L160 166 Z" fill="#09090b" stroke="#000" strokeWidth="4.5" />
          <path d="M164 104 L236 104 L228 158 L200 176 L172 158 Z" fill="#0b0d12" />
          <path d="M200 104 L236 104 L232 128 L200 128 Z" fill="#fed7aa" />
          <path d="M164 128 L236 128 L228 158 L200 176 L172 158 Z" fill="#18181b" />
          <circle cx="182" cy="116" r="4.5" fill="#f43f5e" />
          <circle cx="218" cy="116" r="4.5" fill="#f43f5e" />
          <line x1="252" y1="296" x2="346" y2="146" stroke="#cbd5e1" strokeWidth="6.5" strokeLinecap="round" />
        </g>
      )}

      {/* Printed comic crosshatch & halftone overlay + dark ink panel border */}
      <rect width="400" height="300" fill={`url(#hatch-${uid})`} opacity="0.45" pointerEvents="none" />
      <rect width="400" height="300" fill={`url(#dots-${uid})`} pointerEvents="none" />
      <rect x="2" y="2" width="396" height="296" fill="none" stroke="rgba(0,0,0,0.88)" strokeWidth="4" pointerEvents="none" />
    </svg>
  );
}
