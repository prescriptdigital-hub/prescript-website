// Original seasonal illustrations, drawn with brand and seasonal tokens. Animations live in globals.css (pd-xmas-*).

export function Santa({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 320" className={className} role="img" aria-label="Father Christmas waving, with a sack of gifts">
      {/* Sack and gifts, behind him */}
      <rect x="194" y="192" width="30" height="30" className="fill-pd-cream" transform="rotate(-10 209 207)" />
      <rect x="206" y="192" width="6" height="30" className="fill-pd-brick" transform="rotate(-10 209 207)" />
      <rect x="222" y="198" width="26" height="24" className="fill-pd-brick" transform="rotate(8 235 210)" />
      <rect x="232" y="198" width="5" height="24" className="fill-pd-cream" transform="rotate(8 235 210)" />
      <path d="M180 300 Q164 236 214 206 Q266 236 256 300 Z" className="fill-pd-xmas-sack" />
      <path d="M196 214 Q214 224 234 212" className="fill-none stroke-pd-xmas-wood" strokeWidth="5" strokeLinecap="round" />

      {/* Boots and legs */}
      <rect x="96" y="276" width="34" height="26" rx="6" className="fill-pd-ink" />
      <rect x="140" y="276" width="34" height="26" rx="6" className="fill-pd-ink" />
      <rect x="100" y="246" width="28" height="36" className="fill-pd-brick-700" />
      <rect x="142" y="246" width="28" height="36" className="fill-pd-brick-700" />

      {/* Coat */}
      <path d="M72 252 Q66 172 135 150 Q204 172 198 252 Z" className="fill-pd-brick" />
      <rect x="127" y="158" width="16" height="88" className="fill-pd-paper" />
      <rect x="66" y="238" width="138" height="20" rx="10" className="fill-pd-paper" />
      <rect x="74" y="206" width="122" height="14" className="fill-pd-ink" />
      <rect x="123" y="203" width="24" height="20" className="fill-none stroke-pd-cream" strokeWidth="4" />

      {/* Arm holding the sack */}
      <rect x="182" y="168" width="22" height="58" rx="11" className="fill-pd-brick" transform="rotate(-24 193 172)" />
      <circle cx="214" cy="220" r="11" className="fill-pd-oxblood" />

      {/* Waving arm */}
      <g className="pd-xmas-wave" style={{ transformOrigin: '84px 176px' }}>
        <rect x="62" y="110" width="22" height="70" rx="11" className="fill-pd-brick" transform="rotate(-14 84 176)" />
        <rect x="54" y="112" width="26" height="11" rx="5" className="fill-pd-paper" transform="rotate(-14 84 176)" />
        <circle cx="57" cy="110" r="13" className="fill-pd-oxblood" />
      </g>

      {/* Head */}
      <g className="pd-xmas-nod" style={{ transformOrigin: '135px 150px' }}>
        <circle cx="135" cy="116" r="34" className="fill-pd-xmas-skin" />
        <path d="M97 116 Q94 172 135 184 Q176 172 173 116 Q156 140 135 136 Q114 140 97 116 Z" className="fill-pd-paper" />
        <path d="M112 132 Q124 122 135 131 Q146 122 158 132 Q147 142 135 136 Q123 142 112 132 Z" className="fill-pd-surface-2" />
        <circle cx="135" cy="124" r="6" className="fill-pd-brick" />
        <g className="pd-xmas-blink" style={{ transformOrigin: '135px 110px' }}>
          <ellipse cx="122" cy="110" rx="3.5" ry="4.5" className="fill-pd-ink" />
          <ellipse cx="148" cy="110" rx="3.5" ry="4.5" className="fill-pd-ink" />
        </g>
        <circle cx="113" cy="122" r="6" className="fill-pd-brick" opacity="0.45" />
        <circle cx="157" cy="122" r="6" className="fill-pd-brick" opacity="0.45" />
        <path d="M100 98 Q106 50 154 52 Q192 56 206 92 L192 98 Q174 78 160 80 Q170 90 170 98 Z" className="fill-pd-brick" />
        <rect x="94" y="88" width="82" height="18" rx="9" className="fill-pd-paper" />
        <circle cx="203" cy="98" r="11" className="fill-pd-paper" />
      </g>
    </svg>
  )
}

const LIGHTS = [
  [100, 92], [78, 118], [122, 112], [62, 160], [100, 150], [138, 166], [50, 212], [86, 202], [118, 222], [152, 208], [100, 240],
]

export function ChristmasTree({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 300" className={className} role="img" aria-label="Christmas tree with twinkling lights">
      <rect x="88" y="250" width="24" height="38" className="fill-pd-xmas-wood" />
      <polygon points="100,150 14,258 186,258" className="fill-pd-xmas-green-dark" />
      <polygon points="100,150 14,258 100,258" className="fill-pd-xmas-green" />
      <polygon points="100,96 26,198 174,198" className="fill-pd-xmas-green-dark" />
      <polygon points="100,96 26,198 100,198" className="fill-pd-xmas-green" />
      <polygon points="100,48 40,138 160,138" className="fill-pd-xmas-green-dark" />
      <polygon points="100,48 40,138 100,138" className="fill-pd-xmas-green" />
      {LIGHTS.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="5"
          className={`pd-xmas-twinkle ${i % 3 === 0 ? 'fill-pd-brick' : i % 3 === 1 ? 'fill-pd-cream' : 'fill-pd-paper'}`}
          style={{ animationDelay: `${(i * 0.37) % 2}s` }}
        />
      ))}
      <polygon
        points="100,14 107,34 128,34 111,46 117,66 100,54 83,66 89,46 72,34 93,34"
        className="pd-xmas-star fill-pd-cream"
        style={{ transformOrigin: '100px 42px' }}
      />
    </svg>
  )
}

// Small Santa hat that sits on top of the logo mark (an overlay; the logo file itself is untouched).
export function XmasHat({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 52" aria-hidden="true" className={className}>
      <g className="pd-xmas-hat" style={{ transformOrigin: '30px 44px' }}>
        <path d="M8 42 Q14 10 38 6 Q54 6 58 26 L50 28 Q46 18 40 20 Q48 30 52 42 Z" className="fill-pd-brick" />
        <path d="M8 42 Q14 10 38 6 Q30 14 26 42 Z" className="fill-pd-brick-700" opacity="0.35" />
        <rect x="4" y="38" width="52" height="12" rx="6" className="fill-pd-paper stroke-pd-line" strokeWidth="1" />
        <g className="pd-xmas-pom" style={{ transformOrigin: '54px 22px' }}>
          <circle cx="56" cy="30" r="7" className="fill-pd-paper stroke-pd-line" strokeWidth="1" />
        </g>
      </g>
    </svg>
  )
}

export function SnowHill({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true" className={className}>
      <path d="M0 52 Q180 8 420 40 T840 34 T1200 30 V90 H0 Z" className="fill-pd-surface-2" />
      <path d="M0 66 Q260 28 560 58 T1200 50 V90 H0 Z" className="fill-pd-paper" />
    </svg>
  )
}
