import type { TradingCardCopy } from '../../content/bonuses';
import type { DiplomaArchetype } from '../../engine/actBonuses';

export function PutzbotComicSvg() {
  return (
    <div className="bonus-comic-svg-grid" aria-hidden="true">
      {/* Panel 1: Zooming toward vase */}
      <svg viewBox="0 0 300 200" className="bonus-comic-panel-svg">
        <defs>
          <linearGradient id="p1-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffeaa7" />
            <stop offset="100%" stopColor="#fab1a0" />
          </linearGradient>
        </defs>
        <rect width="300" height="200" fill="url(#p1-wall)" />
        {/* Window */}
        <rect x="20" y="16" width="70" height="72" rx="4" fill="#81ecec" stroke="#1e272e" strokeWidth="3" />
        <line x1="55" y1="16" x2="55" y2="88" stroke="#1e272e" strokeWidth="2.5" />
        <line x1="20" y1="52" x2="90" y2="52" stroke="#1e272e" strokeWidth="2.5" />
        {/* Floor */}
        <rect y="140" width="300" height="60" fill="#f8a5c2" stroke="#1e272e" strokeWidth="3" />
        <rect x="18" y="152" width="160" height="36" rx="6" fill="#ff7979" stroke="#1e272e" strokeWidth="2.5" />

        {/* Wooden table & Tall floral vase */}
        <rect x="195" y="114" width="76" height="12" rx="3" fill="#cd6133" stroke="#1e272e" strokeWidth="3" />
        <rect x="205" y="126" width="10" height="44" fill="#a04018" stroke="#1e272e" strokeWidth="2.5" />
        <rect x="251" y="126" width="10" height="44" fill="#a04018" stroke="#1e272e" strokeWidth="2.5" />

        {/* Flowers */}
        <path d="M233 58 L220 34 M233 58 L235 28 M233 58 L248 36" stroke="#20bf6b" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="218" cy="30" r="8" fill="#ff5e7e" stroke="#1e272e" strokeWidth="2.5" />
        <circle cx="235" cy="24" r="9" fill="#fed330" stroke="#1e272e" strokeWidth="2.5" />
        <circle cx="251" cy="34" r="7.5" fill="#ff9ff3" stroke="#1e272e" strokeWidth="2.5" />
        {/* Vase */}
        <path
          d="M218 58 Q208 88 220 114 L246 114 Q258 88 248 58 Z"
          fill="#48dbfb"
          stroke="#1e272e"
          strokeWidth="3"
        />
        <circle cx="233" cy="88" r="8" fill="#ffeaa7" stroke="#1e272e" strokeWidth="2" />

        {/* Speed lines */}
        <line x1="22" y1="126" x2="62" y2="126" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
        <line x1="12" y1="142" x2="54" y2="142" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />

        {/* Sparkly dust specks near table leg */}
        <polygon points="184,162 188,154 192,162 200,165 192,168 188,176 184,168 176,165" fill="#fff200" stroke="#1e272e" strokeWidth="1.5" />

        {/* CleanBot zooming happily */}
        <g transform="translate(105, 134)">
          <ellipse cx="0" cy="22" rx="44" ry="13" fill="#ffffff" stroke="#1e272e" strokeWidth="3" />
          <ellipse cx="0" cy="18" rx="36" ry="9" fill="#00d2d3" stroke="#1e272e" strokeWidth="2.5" />
          <circle cx="0" cy="-6" r="28" fill="#ffffff" stroke="#1e272e" strokeWidth="3" />
          <rect x="-18" y="-19" width="36" height="22" rx="10" fill="#1e272e" />
          <circle cx="-8" cy="-9" r="3.8" fill="#00f2fe" />
          <circle cx="8" cy="-9" r="3.8" fill="#00f2fe" />
          <path d="M-6 -2 Q0 4 6 -2" fill="none" stroke="#00f2fe" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M26 -4 L42 -12" stroke="#00d2d3" strokeWidth="6" strokeLinecap="round" />
        </g>
      </svg>

      {/* Panel 2: CRASH! Vase shatters & Cat leaps */}
      <svg viewBox="0 0 300 200" className="bonus-comic-panel-svg">
        <defs>
          <radialGradient id="p2-burst" cx="50%" cy="55%" r="60%">
            <stop offset="0%" stopColor="#fff200" />
            <stop offset="65%" stopColor="#ff9f43" />
            <stop offset="100%" stopColor="#ff6b6b" />
          </radialGradient>
        </defs>
        <rect width="300" height="200" fill="url(#p2-burst)" />
        {/* Starburst polygon */}
        <polygon
          points="150,20 174,64 226,46 198,90 256,108 196,128 214,174 162,146 130,186 122,138 68,150 100,110 52,82 108,74 96,30 138,58"
          fill="#ffeaa7"
          stroke="#1e272e"
          strokeWidth="3"
        />

        {/* Flying cat startled in mid-air */}
        <g transform="translate(216, 66) rotate(-14)">
          <path d="M24 22 Q46 10 42 36" fill="none" stroke="#ff9f43" strokeWidth="9" strokeLinecap="round" />
          <path d="M24 22 Q46 10 42 36" fill="none" stroke="#1e272e" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="4" cy="18" rx="22" ry="16" fill="#ff9f43" stroke="#1e272e" strokeWidth="3" />
          <polygon points="-24,-10 -18,-26 -8,-14" fill="#ff9f43" stroke="#1e272e" strokeWidth="2.5" />
          <polygon points="0,-12 8,-28 14,-10" fill="#ff9f43" stroke="#1e272e" strokeWidth="2.5" />
          <circle cx="-6" cy="-4" r="15" fill="#ffa502" stroke="#1e272e" strokeWidth="3" />
          <circle cx="-12" cy="-6" r="5" fill="#ffffff" stroke="#1e272e" strokeWidth="2" />
          <circle cx="-1" cy="-6" r="5" fill="#ffffff" stroke="#1e272e" strokeWidth="2" />
          <circle cx="-12" cy="-6" r="2" fill="#1e272e" />
          <circle cx="-1" cy="-6" r="2" fill="#1e272e" />
          <ellipse cx="-6" cy="4" rx="4" ry="5" fill="#ff4757" stroke="#1e272e" strokeWidth="2" />
        </g>

        {/* Shattered vase & water splash */}
        <path d="M40 165 Q95 142 150 165 Q100 185 40 165" fill="#48dbfb" stroke="#1e272e" strokeWidth="2.5" />
        <polygon points="72,110 92,126 68,142" fill="#48dbfb" stroke="#1e272e" strokeWidth="2.5" />
        <polygon points="104,96 128,112 108,128" fill="#ff5e7e" stroke="#1e272e" strokeWidth="2.5" />
        <polygon points="130,136 154,144 138,158" fill="#48dbfb" stroke="#1e272e" strokeWidth="2.5" />
        <circle cx="62" cy="86" r="5" fill="#48dbfb" stroke="#1e272e" strokeWidth="2" />
        <circle cx="146" cy="78" r="6" fill="#48dbfb" stroke="#1e272e" strokeWidth="2" />

        {/* CleanBot calmly vacuuming tiny speck */}
        <g transform="translate(182, 148)">
          <ellipse cx="0" cy="18" rx="42" ry="12" fill="#ffffff" stroke="#1e272e" strokeWidth="3" />
          <ellipse cx="0" cy="14" rx="33" ry="8" fill="#00d2d3" stroke="#1e272e" strokeWidth="2.5" />
          <circle cx="0" cy="-6" r="24" fill="#ffffff" stroke="#1e272e" strokeWidth="3" />
          <rect x="-15" y="-16" width="30" height="18" rx="9" fill="#1e272e" />
          <circle cx="-6" cy="-8" r="3" fill="#1dd1a1" />
          <circle cx="6" cy="-8" r="3" fill="#1dd1a1" />
        </g>

        <text x="26" y="42" fontFamily="monospace" fontWeight="900" fontSize="24" fill="#d63031" stroke="#1e272e" strokeWidth="1" transform="rotate(-12 26 42)">
          KLIRR!
        </text>
      </svg>

      {/* Panel 3: Gold Medal Victory + Grumpy Cat */}
      <svg viewBox="0 0 300 200" className="bonus-comic-panel-svg">
        <rect width="300" height="200" fill="#dff9fb" />
        <polygon points="110,0 190,0 245,200 55,200" fill="#fff200" opacity="0.45" />
        <rect y="146" width="300" height="54" fill="#c7ecee" stroke="#1e272e" strokeWidth="3" />

        {/* Puddle & broken vase corner */}
        <ellipse cx="52" cy="172" rx="38" ry="11" fill="#48dbfb" stroke="#1e272e" strokeWidth="2" />
        <polygon points="34,158 58,150 64,168" fill="#ff7979" stroke="#1e272e" strokeWidth="2.5" />
        <polygon points="64,164 82,158 76,174" fill="#48dbfb" stroke="#1e272e" strokeWidth="2.5" />

        {/* Grumpy cat glaring */}
        <g transform="translate(238, 134)">
          <ellipse cx="0" cy="24" rx="22" ry="24" fill="#ff9f43" stroke="#1e272e" strokeWidth="3" />
          <polygon points="-20,-6 -16,-24 -4,-10" fill="#ff9f43" stroke="#1e272e" strokeWidth="2.5" />
          <polygon points="4,-10 16,-24 20,-6" fill="#ff9f43" stroke="#1e272e" strokeWidth="2.5" />
          <circle cx="0" cy="0" r="18" fill="#ffa502" stroke="#1e272e" strokeWidth="3" />
          {/* Grumpy squinted brows */}
          <line x1="-13" y1="-6" x2="-3" y2="-2" stroke="#1e272e" strokeWidth="3" strokeLinecap="round" />
          <line x1="13" y1="-6" x2="3" y2="-2" stroke="#1e272e" strokeWidth="3" strokeLinecap="round" />
          <circle cx="-7" cy="-1" r="2.5" fill="#1e272e" />
          <circle cx="7" cy="-1" r="2.5" fill="#1e272e" />
          <path d="M-7 8 Q0 4 7 8" fill="none" stroke="#1e272e" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* CleanBot holding giant Gold Medal */}
        <g transform="translate(132, 128)">
          <circle cx="0" cy="0" r="34" fill="#ffffff" stroke="#1e272e" strokeWidth="3" />
          <circle cx="0" cy="4" r="10" fill="#00d2d3" stroke="#1e272e" strokeWidth="2.5" />
          <rect x="-22" y="-22" width="44" height="22" rx="11" fill="#1e272e" />
          <path d="M-12 -12 Q-8 -17 -4 -12" fill="none" stroke="#00f2fe" strokeWidth="3" strokeLinecap="round" />
          <path d="M4 -12 Q8 -17 12 -12" fill="none" stroke="#00f2fe" strokeWidth="3" strokeLinecap="round" />
          <path d="M-8 -5 Q0 2 8 -5" fill="none" stroke="#00f2fe" strokeWidth="2.5" strokeLinecap="round" />
          {/* Raised arm */}
          <path d="M28 -6 L46 -32" stroke="#00d2d3" strokeWidth="7" strokeLinecap="round" />
        </g>

        {/* Gold First-Place Ribbon Medal */}
        <g transform="translate(182, 74)">
          <polygon points="-10,20 -18,46 -6,40 0,48 4,20" fill="#ff4757" stroke="#1e272e" strokeWidth="2.5" />
          <polygon points="10,20 18,46 6,40 0,48 -4,20" fill="#ff6b81" stroke="#1e272e" strokeWidth="2.5" />
          <circle cx="0" cy="0" r="24" fill="#ffc312" stroke="#1e272e" strokeWidth="3" />
          <circle cx="0" cy="0" r="17" fill="#fff200" stroke="#1e272e" strokeWidth="2" />
          <polygon points="0,-11 3.5,-3 12,-3 5,2 8,10 0,5 -8,10 -5,2 -12,-3 -3.5,-3" fill="#ff9f43" stroke="#1e272e" strokeWidth="1.5" />
        </g>

        {/* Sparkles */}
        <polygon points="94,54 97,46 100,54 108,57 100,60 97,68 94,60 86,57" fill="#fff200" stroke="#1e272e" strokeWidth="1.5" />
        <polygon points="222,42 225,35 228,42 235,45 228,48 225,55 222,48 215,45" fill="#00d2d3" stroke="#1e272e" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function TradingCardArtSvg({ cardId }: { cardId: TradingCardCopy['id'] }) {
  if (cardId === 'wiki') {
    return (
      <svg viewBox="0 0 240 155" className="bonus-card-svg" aria-hidden="true">
        <defs>
          <linearGradient id="bg-wiki" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0c2461" />
            <stop offset="100%" stopColor="#1e3799" />
          </linearGradient>
        </defs>
        <rect width="240" height="155" fill="url(#bg-wiki)" />
        {/* Retro grid */}
        <line x1="0" y1="120" x2="240" y2="120" stroke="#00d2d3" strokeWidth="1.5" opacity="0.45" />
        <line x1="0" y1="138" x2="240" y2="138" stroke="#00d2d3" strokeWidth="1.5" opacity="0.45" />
        <circle cx="195" cy="34" r="22" fill="#feca57" opacity="0.88" />

        {/* Tourist Bot */}
        <g transform="translate(120, 88)">
          {/* Body */}
          <rect x="-26" y="4" width="52" height="44" rx="10" fill="#00d2d3" stroke="#0b1620" strokeWidth="3" />
          <circle cx="0" cy="26" r="10" fill="#fed330" stroke="#0b1620" strokeWidth="2.5" />
          {/* Head */}
          <rect x="-32" y="-44" width="64" height="46" rx="14" fill="#48dbfb" stroke="#0b1620" strokeWidth="3" />
          <rect x="-22" y="-33" width="44" height="24" rx="8" fill="#0b1620" />
          <circle cx="-10" cy="-21" r="4.5" fill="#00f2fe" />
          <circle cx="10" cy="-21" r="4.5" fill="#00f2fe" />
          <path d="M-7 -13 Q0 -8 7 -13" fill="none" stroke="#fed330" strokeWidth="2.5" strokeLinecap="round" />

          {/* Straw Sun Hat */}
          <ellipse cx="0" cy="-42" rx="46" ry="9" fill="#feca57" stroke="#0b1620" strokeWidth="3" />
          <path d="M-24 -43 L-18 -64 L18 -64 L24 -43 Z" fill="#ff9f43" stroke="#0b1620" strokeWidth="3" />
          <rect x="-21" y="-50" width="42" height="6" fill="#ff4757" stroke="#0b1620" strokeWidth="2" />

          {/* Glowing Book Left */}
          <g transform="translate(-52, 6) rotate(-12)">
            <rect x="-18" y="-12" width="36" height="28" rx="4" fill="#ffeaa7" stroke="#0b1620" strokeWidth="2.5" />
            <line x1="0" y1="-12" x2="0" y2="16" stroke="#0b1620" strokeWidth="2" />
          </g>

          {/* Camera Right */}
          <g transform="translate(48, 8) rotate(10)">
            <rect x="-18" y="-12" width="36" height="24" rx="5" fill="#ff6b81" stroke="#0b1620" strokeWidth="2.5" />
            <circle cx="0" cy="0" r="8" fill="#dff9fb" stroke="#0b1620" strokeWidth="2.5" />
            <circle cx="11" cy="-7" r="2.5" fill="#fff200" />
          </g>
        </g>
      </svg>
    );
  }

  if (cardId === 'pirate') {
    return (
      <svg viewBox="0 0 240 155" className="bonus-card-svg" aria-hidden="true">
        <defs>
          <linearGradient id="bg-pirate" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#341f97" />
            <stop offset="100%" stopColor="#833471" />
          </linearGradient>
        </defs>
        <rect width="240" height="155" fill="url(#bg-pirate)" />

        {/* Bulletin cork board on right */}
        <rect x="148" y="18" width="78" height="118" rx="6" fill="#e58e26" stroke="#0b1620" strokeWidth="3" />
        <rect x="155" y="25" width="64" height="104" rx="3" fill="#f8c291" stroke="#0b1620" strokeWidth="2" />
        {/* Sticky notes */}
        <rect x="162" y="34" width="24" height="24" fill="#fff200" stroke="#0b1620" strokeWidth="2" transform="rotate(-6 174 46)" />
        <rect x="188" y="52" width="24" height="24" fill="#00f2fe" stroke="#0b1620" strokeWidth="2" transform="rotate(7 200 64)" />
        <rect x="164" y="80" width="26" height="24" fill="#ff9ff3" stroke="#0b1620" strokeWidth="2" transform="rotate(4 177 92)" />
        <circle cx="174" cy="36" r="3" fill="#ff4757" />
        <circle cx="200" cy="54" r="3" fill="#ff4757" />

        {/* Pirate Bot */}
        <g transform="translate(82, 92)">
          <rect x="-26" y="4" width="52" height="44" rx="10" fill="#2c2c54" stroke="#0b1620" strokeWidth="3" />
          <line x1="-22" y1="18" x2="22" y2="18" stroke="#ffffff" strokeWidth="4" />
          <line x1="-22" y1="30" x2="22" y2="30" stroke="#ffffff" strokeWidth="4" />
          {/* Head */}
          <rect x="-30" y="-42" width="60" height="44" rx="12" fill="#48dbfb" stroke="#0b1620" strokeWidth="3" />
          {/* Glowing cyborg eye + Eyepatch */}
          <line x1="-28" y1="-26" x2="28" y2="-18" stroke="#0b1620" strokeWidth="4" />
          <circle cx="-11" cy="-23" r="8" fill="#1e272e" stroke="#ff6b81" strokeWidth="2" />
          <circle cx="12" cy="-21" r="6" fill="#0b1620" />
          <circle cx="12" cy="-21" r="3" fill="#00f2fe" />
          {/* Pirate grin */}
          <path d="M-14 -7 Q0 0 14 -7" fill="none" stroke="#0b1620" strokeWidth="3" strokeLinecap="round" />
          {/* Bandana + Pirate Hat */}
          <path d="M-30 -36 L30 -36 L24 -50 L-24 -50 Z" fill="#ff4757" stroke="#0b1620" strokeWidth="3" />
          <path d="M-40 -46 Q0 -78 40 -46 L26 -38 L-26 -38 Z" fill="#1e272e" stroke="#f368e0" strokeWidth="2.5" />
          <circle cx="0" cy="-54" r="5" fill="#ffeaa7" />
          {/* Arm sticking a note */}
          <path d="M26 10 L58 -2" stroke="#f368e0" strokeWidth="7" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (cardId === 'brake') {
    return (
      <svg viewBox="0 0 240 155" className="bonus-card-svg" aria-hidden="true">
        <defs>
          <linearGradient id="bg-brake" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3c1b00" />
            <stop offset="100%" stopColor="#b33939" />
          </linearGradient>
        </defs>
        <rect width="240" height="155" fill="url(#bg-brake)" />
        {/* Soft speed lines stopped short */}
        <line x1="16" y1="34" x2="72" y2="34" stroke="#feca57" strokeWidth="2.5" opacity="0.45" strokeLinecap="round" />
        <line x1="22" y1="50" x2="58" y2="50" stroke="#feca57" strokeWidth="2.5" opacity="0.3" strokeLinecap="round" />
        {/* Clipboard on right reading 10% OK */}
        <g transform="translate(176, 86) rotate(6)">
          <rect x="-34" y="-44" width="68" height="86" rx="7" fill="#fff7ed" stroke="#0b1620" strokeWidth="3" />
          <rect x="-14" y="-51" width="28" height="12" rx="3" fill="#f59e0b" stroke="#0b1620" strokeWidth="2.5" />
          <text x="0" y="-12" textAnchor="middle" fontFamily="monospace" fontWeight="900" fontSize="14" fill="#16a34a">
            10% OK
          </text>
          <text x="0" y="6" textAnchor="middle" fontFamily="monospace" fontWeight="700" fontSize="10" fill="#475569">
            49 saved ✓
          </text>
          <line x1="-22" y1="18" x2="22" y2="18" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
          <line x1="-22" y1="28" x2="14" y2="28" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
        </g>
        {/* Smiling polite bot secretly pulling glowing handbrake */}
        <g transform="translate(86, 92)">
          <rect x="-24" y="6" width="48" height="40" rx="10" fill="#fbbf24" stroke="#0b1620" strokeWidth="3" />
          <rect x="-28" y="-38" width="56" height="42" rx="12" fill="#fde68a" stroke="#0b1620" strokeWidth="3" />
          <rect x="-20" y="-29" width="40" height="22" rx="8" fill="#0b1620" />
          <path d="M-12 -19 Q-8 -23 -4 -19" fill="none" stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M4 -19 Q8 -23 12 -19" fill="none" stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M-7 -12 Q0 -7 7 -12" fill="none" stroke="#fde047" strokeWidth="2.5" strokeLinecap="round" />
          {/* Handbrake lever behind back */}
          <line x1="22" y1="28" x2="48" y2="2" stroke="#ef4444" strokeWidth="7" strokeLinecap="round" />
          <circle cx="48" cy="2" r="7" fill="#ff6b6b" stroke="#0b1620" strokeWidth="2.5" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 155" className="bonus-card-svg" aria-hidden="true">
      <defs>
        <linearGradient id="bg-watch" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0a3d62" />
          <stop offset="100%" stopColor="#079992" />
        </linearGradient>
      </defs>
      <rect width="240" height="155" fill="url(#bg-watch)" />

      {/* Flashing red siren at top */}
      <g transform="translate(120, 30)">
        <line x1="-34" y1="-8" x2="-48" y2="-16" stroke="#ff4757" strokeWidth="4" strokeLinecap="round" />
        <line x1="34" y1="-8" x2="48" y2="-16" stroke="#ff4757" strokeWidth="4" strokeLinecap="round" />
        <line x1="-38" y1="4" x2="-54" y2="4" stroke="#ff6b81" strokeWidth="4" strokeLinecap="round" />
        <line x1="38" y1="4" x2="54" y2="4" stroke="#ff6b81" strokeWidth="4" strokeLinecap="round" />
        <rect x="-18" y="8" width="36" height="8" rx="3" fill="#2f3640" stroke="#0b1620" strokeWidth="2" />
        <path d="M-13 8 L-10 -12 Q0 -18 10 -12 L13 8 Z" fill="#ff4757" stroke="#0b1620" strokeWidth="2.5" />
      </g>

      {/* Sleeping Robo-Dog with giant Lime Headphones */}
      <g transform="translate(120, 108)">
        <ellipse cx="0" cy="24" rx="54" ry="11" fill="#1dd1a1" opacity="0.35" />
        <ellipse cx="0" cy="8" rx="40" ry="24" fill="#70a1ff" stroke="#0b1620" strokeWidth="3" />
        {/* Head */}
        <circle cx="-12" cy="-12" r="24" fill="#70a1ff" stroke="#0b1620" strokeWidth="3" />
        {/* Closed sleeping eyes */}
        <path d="M-24 -14 Q-19 -8 -14 -14" fill="none" stroke="#0b1620" strokeWidth="3" strokeLinecap="round" />
        <path d="M-7 -14 Q-2 -8 3 -14" fill="none" stroke="#0b1620" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="-11" cy="-3" rx="5" ry="4" fill="#0b1620" />
        {/* Giant Neon-Lime Headphones */}
        <path d="M-36 -14 Q-12 -48 12 -14" fill="none" stroke="#1dd1a1" strokeWidth="7" strokeLinecap="round" />
        <rect x="-42" y="-22" width="14" height="22" rx="6" fill="#badc58" stroke="#0b1620" strokeWidth="3" />
        <rect x="4" y="-22" width="14" height="22" rx="6" fill="#badc58" stroke="#0b1620" strokeWidth="3" />
      </g>

      <text x="176" y="78" fontFamily="monospace" fontWeight="900" fontSize="18" fill="#badc58">
        Zzz
      </text>
    </svg>
  );
}

export function DiplomaPortraitSvg({ archetype }: { archetype: DiplomaArchetype }) {
  return (
    <svg viewBox="0 0 140 140" className="bonus-cert-svg" aria-hidden="true">
      <defs>
        <radialGradient id="dip-sun" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#fff200" />
          <stop offset="65%" stopColor="#ffc312" />
          <stop offset="100%" stopColor="#ff9f43" />
        </radialGradient>
      </defs>
      <rect width="140" height="140" rx="14" fill="url(#dip-sun)" />
      {/* Confetti accents */}
      <circle cx="20" cy="24" r="5" fill="#ff5e7e" />
      <circle cx="118" cy="28" r="5" fill="#00d2d3" />
      <rect x="14" y="102" width="10" height="6" rx="2" fill="#1dd1a1" transform="rotate(-24 19 105)" />
      <rect x="116" y="108" width="10" height="6" rx="2" fill="#54a0ff" transform="rotate(20 121 111)" />

      {/* Graduation Robot */}
      <g transform="translate(70, 84)">
        {/* Halo for model_student */}
        {archetype === 'model_student' && (
          <ellipse cx="0" cy="-56" rx="22" ry="6" fill="none" stroke="#ffffff" strokeWidth="4" />
        )}
        {/* Body */}
        <rect x="-26" y="8" width="52" height="36" rx="12" fill="#ffffff" stroke="#1e272e" strokeWidth="3" />
        <circle cx="0" cy="26" r="9" fill="#00d2d3" stroke="#1e272e" strokeWidth="2.5" />
        {/* Head */}
        <circle cx="0" cy="-14" r="28" fill="#ffffff" stroke="#1e272e" strokeWidth="3" />
        <rect x="-20" y="-27" width="40" height="22" rx="10" fill="#1e272e" />

        {/* Expression by archetype */}
        {archetype === 'paperclip' ? (
          <>
            {/* Cool sunglasses */}
            <rect x="-21" y="-25" width="18" height="11" rx="3" fill="#ff5e7e" stroke="#ffffff" strokeWidth="1.5" />
            <rect x="3" y="-25" width="18" height="11" rx="3" fill="#ff5e7e" stroke="#ffffff" strokeWidth="1.5" />
            <line x1="-3" y1="-21" x2="3" y2="-21" stroke="#ffffff" strokeWidth="2" />
            <path d="M-7 -9 Q0 -4 9 -10" fill="none" stroke="#00f2fe" strokeWidth="2.5" strokeLinecap="round" />
            {/* Giant Paperclip Trophy */}
            <path
              d="M36 16 L36 -22 A9 9 0 0 1 54 -22 L54 12 A6 6 0 0 1 42 12 L42 -16"
              fill="none"
              stroke="#fff200"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </>
        ) : archetype === 'gray_zone' ? (
          <>
            {/* Winking smirk */}
            <circle cx="-9" cy="-18" r="3.5" fill="#00f2fe" />
            <path d="M4 -17 Q9 -22 14 -17" fill="none" stroke="#00f2fe" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M-6 -10 Q2 -6 10 -11" fill="none" stroke="#feca57" strokeWidth="2.5" strokeLinecap="round" />
            {/* Monocle */}
            <circle cx="-9" cy="-18" r="7.5" fill="none" stroke="#ffc312" strokeWidth="2" />
          </>
        ) : (
          <>
            {/* Wholesome beaming model student */}
            <circle cx="-9" cy="-18" r="4" fill="#1dd1a1" />
            <circle cx="9" cy="-18" r="4" fill="#1dd1a1" />
            <path d="M-8 -10 Q0 -3 8 -10" fill="none" stroke="#1dd1a1" strokeWidth="2.5" strokeLinecap="round" />
          </>
        )}

        {/* Graduation Cap */}
        <g transform="rotate(-8 0 -40)">
          <polygon points="-28,-38 0,-50 28,-38 0,-26" fill="#1e272e" stroke="#ffffff" strokeWidth="1.5" />
          <rect x="-14" y="-36" width="28" height="8" rx="3" fill="#1e272e" />
          <line x1="22" y1="-36" x2="26" y2="-16" stroke="#fff200" strokeWidth="3" strokeLinecap="round" />
          <circle cx="26" cy="-15" r="3.5" fill="#fff200" />
        </g>
      </g>
    </svg>
  );
}
