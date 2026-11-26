// Small line drawings for the "How we work" stages, one per stage name.
// Drawn with code (SVG), no image files. Each drawing sits in a box 320 wide and 200 tall.
// Colours: light blue lines on the dark tile, with white and green for the highlights.

const BLUE = '#8fb0ff'
const SKY = '#7dd3fc'
const FAINT = 'rgba(255, 255, 255, 0.2)'

const art = {
  // A map of connected points with a magnifying glass over it: finding out how things really work.
  Discover: (
    <>
      <path stroke={FAINT} strokeWidth="2" d="M36 152L96 104l70 28 62-62 58 40M96 104l44-52 88 18M166 132l42 34" />
      <g fill={BLUE}>
        <circle cx="36" cy="152" r="5" /><circle cx="96" cy="104" r="5" /><circle cx="140" cy="52" r="5" />
        <circle cx="228" cy="70" r="5" /><circle cx="286" cy="110" r="5" /><circle cx="208" cy="166" r="5" />
      </g>
      <circle cx="152" cy="98" r="50" stroke={SKY} strokeWidth="5" fill="rgba(125, 211, 252, 0.12)" />
      <path stroke={SKY} strokeWidth="10" strokeLinecap="round" d="M190 134l34 36" />
      <circle cx="166" cy="132" r="7" fill="#fff" />
    </>
  ),
  // A page layout drawn as a blueprint, with a measuring line underneath: the plan.
  Design: (
    <>
      <rect x="50" y="26" width="220" height="136" rx="10" stroke={BLUE} strokeWidth="2" />
      <path stroke={BLUE} strokeWidth="2" d="M50 50h220" />
      <g fill={BLUE}><circle cx="64" cy="38" r="3" /><circle cx="76" cy="38" r="3" /><circle cx="88" cy="38" r="3" /></g>
      <rect x="62" y="62" width="52" height="88" rx="5" fill="rgba(143, 176, 255, 0.2)" />
      <rect x="124" y="62" width="134" height="36" rx="5" fill="rgba(125, 211, 252, 0.3)" />
      <rect x="124" y="106" width="62" height="44" rx="5" stroke={SKY} strokeWidth="2" strokeDasharray="5 5" />
      <rect x="196" y="106" width="62" height="44" rx="5" stroke={SKY} strokeWidth="2" strokeDasharray="5 5" />
      <path stroke="#fff" strokeWidth="2" d="M50 180h220M50 174v12M270 174v12" />
    </>
  ),
  // A code window with a green "Build passing" badge: working software.
  Build: (
    <>
      <rect x="44" y="26" width="232" height="148" rx="10" fill="rgba(255, 255, 255, 0.05)" stroke={FAINT} strokeWidth="2" />
      <g fill={FAINT}><circle cx="60" cy="42" r="4" /><circle cx="74" cy="42" r="4" /><circle cx="88" cy="42" r="4" /></g>
      <g strokeWidth="7" strokeLinecap="round">
        <path stroke={SKY} d="M64 70h62" /><path stroke={BLUE} d="M140 70h56" />
        <path stroke="rgba(255, 255, 255, 0.4)" d="M80 92h88" /><path stroke="#9be3b4" d="M182 92h52" />
        <path stroke="rgba(255, 255, 255, 0.4)" d="M80 114h64" /><path stroke={BLUE} d="M158 114h40" />
        <path stroke={SKY} d="M64 136h44" />
      </g>
      <rect x="150" y="140" width="112" height="24" rx="12" fill="rgba(74, 222, 128, 0.18)" />
      <path stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M162 152l4 4 8-8" />
      <text x="182" y="156" fill="#4ade80" fontSize="11" fontWeight="600" fontFamily="inherit">Build passing</text>
    </>
  ),
  // A rocket at the end of a rising dotted path, with a "Live" badge: going live.
  'Go live': (
    <>
      <path stroke={BLUE} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 10" d="M40 172C116 166 192 132 246 62" />
      <g fill="#fff"><circle cx="70" cy="60" r="2" /><circle cx="120" cy="34" r="2.5" /><circle cx="286" cy="150" r="2" /><circle cx="186" cy="60" r="1.5" /></g>
      <g transform="translate(250 56) rotate(38)">
        <path fill={SKY} d="M-9 10l-9 14 9-4zM9 10l9 14-9-4z" />
        <path fill="#fbbf24" d="M-5 20l5 16 5-16z" />
        <path fill="#fff" d="M0-28C13-14 13 8 9 20H-9C-13 8-13-14 0-28z" />
        <circle cx="0" cy="-6" r="5" fill="#2f5bff" />
      </g>
      <rect x="44" y="34" width="62" height="24" rx="12" fill="rgba(74, 222, 128, 0.18)" />
      <circle cx="58" cy="46" r="4" fill="#4ade80" />
      <text x="68" y="50" fill="#4ade80" fontSize="11" fontWeight="600" fontFamily="inherit">Live</text>
    </>
  ),
  // A test checklist with every item ticked and an "Accepted" badge: user acceptance testing.
  UAT: (
    <>
      <rect x="60" y="22" width="200" height="156" rx="12" fill="rgba(255, 255, 255, 0.05)" stroke={FAINT} strokeWidth="2" />
      <g strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="88" cy="58" r="12" fill="rgba(74, 222, 128, 0.18)" stroke="#4ade80" />
        <path stroke="#4ade80" d="M82 58l4 4 8-8" />
        <circle cx="88" cy="94" r="12" fill="rgba(74, 222, 128, 0.18)" stroke="#4ade80" />
        <path stroke="#4ade80" d="M82 94l4 4 8-8" />
        <circle cx="88" cy="130" r="12" fill="rgba(74, 222, 128, 0.18)" stroke="#4ade80" />
        <path stroke="#4ade80" d="M82 130l4 4 8-8" />
      </g>
      <g strokeWidth="7" strokeLinecap="round">
        <path stroke={BLUE} d="M112 58h96" /><path stroke="rgba(255, 255, 255, 0.35)" d="M112 94h74" /><path stroke={SKY} d="M112 130h84" />
      </g>
      <rect x="176" y="146" width="92" height="26" rx="13" fill="#0b1838" stroke="#4ade80" strokeWidth="2" />
      <text x="222" y="163" textAnchor="middle" fill="#4ade80" fontSize="11" fontWeight="600" fontFamily="inherit">Accepted</text>
    </>
  ),
  // A contract with two signatures and a green seal: both parties sign the agreement.
  Agreement: (
    <>
      <rect x="82" y="16" width="156" height="168" rx="10" fill="rgba(255, 255, 255, 0.06)" stroke={BLUE} strokeWidth="2" />
      <g strokeWidth="6" strokeLinecap="round">
        <path stroke={SKY} d="M102 40h70" /><path stroke="rgba(255, 255, 255, 0.35)" d="M102 60h116M102 78h116M102 96h84" />
      </g>
      <path stroke={FAINT} strokeWidth="2" d="M102 150h50M170 150h50" />
      <path stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M104 140c8-14 10 4 16-4s4 10 14-2c4-5 8 2 16-2" />
      <path stroke={SKY} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M174 138c6-10 12 6 18-2s6 8 14-2c5-6 10 0 14-4" />
      <text x="127" y="166" textAnchor="middle" fill="rgba(255, 255, 255, 0.55)" fontSize="9" fontFamily="inherit">Party A</text>
      <text x="195" y="166" textAnchor="middle" fill="rgba(255, 255, 255, 0.55)" fontSize="9" fontFamily="inherit">Party B</text>
      <circle cx="226" cy="40" r="20" fill="#16a34a" />
      <path stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" d="M217 40l6 6 11-12" />
    </>
  ),
  // A calendar of ticked-off visits next to a shield: maintenance on a regular schedule.
  Maintenance: (
    <>
      <rect x="52" y="28" width="160" height="144" rx="12" fill="rgba(255, 255, 255, 0.05)" stroke={BLUE} strokeWidth="2" />
      <path fill="rgba(143, 176, 255, 0.25)" d="M52 40a12 12 0 0 1 12-12h136a12 12 0 0 1 12 12v18H52z" />
      <g stroke="#fff" strokeWidth="3" strokeLinecap="round"><path d="M86 20v16M178 20v16" /></g>
      <g fill="rgba(255, 255, 255, 0.3)">
        <circle cx="82" cy="86" r="5" /><circle cx="110" cy="86" r="5" /><circle cx="138" cy="86" r="5" /><circle cx="166" cy="86" r="5" /><circle cx="190" cy="86" r="5" />
        <circle cx="82" cy="116" r="5" /><circle cx="110" cy="116" r="5" /><circle cx="166" cy="116" r="5" /><circle cx="190" cy="116" r="5" />
        <circle cx="82" cy="146" r="5" /><circle cx="110" cy="146" r="5" /><circle cx="138" cy="146" r="5" />
      </g>
      <circle cx="138" cy="116" r="12" fill="#4ade80" />
      <path stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" d="M132 116l5 5 9-10" />
      <path fill="rgba(125, 211, 252, 0.2)" stroke={SKY} strokeWidth="3" strokeLinejoin="round" d="M262 52l36 12v32c0 24-15 40-36 50-21-10-36-26-36-50V64z" />
      <path stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" d="M246 98l11 11 20-22" />
    </>
  ),
}

export default function StageArt({ name }) {
  return (
    <svg viewBox="0 0 320 200" fill="none" aria-hidden="true">
      {art[name]}
    </svg>
  )
}
