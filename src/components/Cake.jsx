export default function Cake({ isBlown }) {
  const candles = [
    { x: 150, body: '#e9d5ff', stripe: '#8b5cf6' },
    { x: 180, body: '#c084fc', stripe: '#f5edff' },
    { x: 210, body: '#d8b4fe', stripe: '#7c3aed' },
  ]

  return (
    <svg
      className={`cake ${isBlown ? 'cake--blown' : ''}`}
      viewBox="0 0 360 350"
      fill="none"
      role="img"
      aria-label={isBlown ? 'Pastel de cumpleaños con las velas apagadas' : 'Pastel de cumpleaños con tres velas encendidas'}
    >
      <defs>
        <radialGradient id="cake-glow" cx="50%" cy="50%" r="50%">
          <stop stopColor="#a855f7" stopOpacity="0.3" />
          <stop offset="0.65" stopColor="#7c3aed" stopOpacity="0.08" />
          <stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cake-bottom" x1="90" y1="218" x2="280" y2="314">
          <stop stopColor="#51277a" />
          <stop offset="0.55" stopColor="#3c1b5b" />
          <stop offset="1" stopColor="#241032" />
        </linearGradient>
        <linearGradient id="cake-top" x1="118" y1="154" x2="242" y2="232">
          <stop stopColor="#713da0" />
          <stop offset="1" stopColor="#3c1b5b" />
        </linearGradient>
        <linearGradient id="cake-frosting" x1="100" y1="200" x2="240" y2="255">
          <stop stopColor="#eadcff" />
          <stop offset="0.6" stopColor="#c8a8f0" />
          <stop offset="1" stopColor="#a97cdb" />
        </linearGradient>
        <linearGradient id="cake-plate" x1="60" y1="310" x2="300" y2="338">
          <stop stopColor="#4c3564" />
          <stop offset="0.5" stopColor="#271739" />
          <stop offset="1" stopColor="#140b1e" />
        </linearGradient>
        <linearGradient id="cake-heart" x1="160" y1="252" x2="200" y2="280">
          <stop stopColor="#f5edff" />
          <stop offset="1" stopColor="#c084fc" />
        </linearGradient>
      </defs>

      <ellipse cx="180" cy="190" rx="165" ry="150" fill="url(#cake-glow)" />
      <ellipse cx="180" cy="319" rx="154" ry="21" fill="url(#cake-plate)" />
      <ellipse cx="180" cy="315" rx="126" ry="12" fill="#0a0510" opacity="0.45" />
      <path d="M71 314c28 9 69 14 109 14s81-5 109-14" stroke="#b794dc" strokeOpacity="0.22" strokeWidth="1.5" />

      <path d="M76 310V225c0-9 7-16 16-16h176c9 0 16 7 16 16v85c0 4-3 7-7 7H83c-4 0-7-3-7-7Z" fill="url(#cake-bottom)" />
      <rect x="84" y="221" width="192" height="28" rx="12" fill="url(#cake-frosting)" />
      <g fill="url(#cake-frosting)">
        <circle cx="97" cy="247" r="10" />
        <circle cx="120" cy="250" r="8" />
        <circle cx="144" cy="244" r="7" />
        <circle cx="207" cy="244" r="7" />
        <circle cx="231" cy="250" r="9" />
        <circle cx="257" cy="246" r="11" />
      </g>
      <path d="M90 277c29 10 58 14 90 14 31 0 61-5 90-14" stroke="#c4a0ff" strokeOpacity="0.15" strokeWidth="2" />
      <path d="M116 220h130" stroke="#f5edff" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx="120" cy="286" rx="3" ry="9" fill="#f0abfc" opacity="0.6" transform="rotate(25 120 286)" />
      <ellipse cx="239" cy="288" rx="3" ry="9" fill="#f0abfc" opacity="0.6" transform="rotate(-20 239 288)" />
      <circle cx="96" cy="277" r="2.5" fill="#f5edff" opacity="0.5" />
      <circle cx="264" cy="282" r="2.5" fill="#f5edff" opacity="0.5" />

      <path d="M145 267c-2-1-14-9-14-18 0-6 4-10 10-10 3 0 5 2 6 4 1-2 3-4 6-4 6 0 10 4 10 10 0 9-12 17-16 18l-1 1-1-1Z" fill="url(#cake-heart)" />
      <text x="198" y="282" textAnchor="middle" fill="#eadcff" fontFamily="'Playfair Display', serif" fontSize="23" fontStyle="italic" letterSpacing="0.04em">
        Decsy
      </text>
      <path d="M196 292h4" stroke="#c4a0ff" strokeWidth="2" strokeLinecap="round" />

      <path d="M114 224V170c0-9 7-16 16-16h100c9 0 16 7 16 16v54c0 4-3 7-7 7H121c-4 0-7-3-7-7Z" fill="url(#cake-top)" />
      <rect x="121" y="160" width="118" height="23" rx="10" fill="url(#cake-frosting)" />
      <g fill="url(#cake-frosting)">
        <circle cx="135" cy="180" r="8" />
        <circle cx="157" cy="184" r="7" />
        <circle cx="203" cy="184" r="7" />
        <circle cx="225" cy="180" r="8" />
      </g>
      <path d="M132 159h96" stroke="#f5edff" strokeOpacity="0.45" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M132 208c32 7 64 7 96 0" stroke="#d8b4fe" strokeOpacity="0.18" strokeWidth="2" />
      <circle cx="143" cy="204" r="2" fill="#f0abfc" opacity="0.65" />
      <circle cx="160" cy="210" r="1.7" fill="#f5edff" opacity="0.55" />
      <circle cx="218" cy="205" r="2" fill="#f0abfc" opacity="0.65" />

      {candles.map((candle, index) => (
        <g key={candle.x}>
          <rect x={candle.x - 6} y="116" width="12" height="45" rx="6" fill={candle.body} />
          <path
            d={`M${candle.x - 4} 127l8-4M${candle.x - 4} 138l8-4M${candle.x - 4} 149l8-4`}
            stroke={candle.stripe}
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path d={`M${candle.x} 116v-7`} stroke="#3b2450" strokeWidth="2" strokeLinecap="round" />
          <g transform={`translate(${candle.x} 105)`}>
            <g className="flame" style={{ '--flame-delay': `${index * -0.18}s` }}>
              <circle r="21" fill="#f59e0b" opacity="0.1" />
              <ellipse cy="0" rx="7.5" ry="14" fill="#f59e0b" />
              <ellipse cy="5" rx="4" ry="7" fill="#fef3c7" />
              <path d="M0 13c-2-3-1-7 1-9 1 3 2 5 1 9Z" fill="#fb923c" opacity="0.6" />
            </g>
            <g className="smoke" style={{ '--smoke-delay': `${index * 0.18}s` }}>
              <path
                className="smoke__wisp"
                d="M0 2c-7-11 6-17 1-28-4-8 3-14 0-22"
                stroke="#d8b4fe"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0"
              />
            </g>
          </g>
        </g>
      ))}

      <g fill="#f5edff">
        <path d="M46 138l2 5.2 5.2 2-5.2 2-2 5.2-2-5.2-5.2-2 5.2-2 2-5.2Z" opacity="0.8" />
        <path d="M312 231l1.6 4.2 4.2 1.6-4.2 1.6-1.6 4.2-1.6-4.2-4.2-1.6 4.2-1.6 1.6-4.2Z" opacity="0.6" />
        <circle cx="320" cy="167" r="2.3" opacity="0.6" />
        <circle cx="36" cy="252" r="2.3" opacity="0.45" />
      </g>
    </svg>
  )
}
