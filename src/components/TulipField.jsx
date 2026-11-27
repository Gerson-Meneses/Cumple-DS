const tulips = [
  { left: '-4%', size: 260, bottom: '-7%', delay: '-2.4s', duration: '11s', opacity: 0.22, blur: 1.6, petal: '#5b21b6', layer: 'back' },
  { left: '13%', size: 220, bottom: '-8%', delay: '-5.1s', duration: '12.5s', opacity: 0.18, blur: 2, petal: '#6d28d9', layer: 'back' },
  { left: '31%', size: 190, bottom: '-7%', delay: '-1.2s', duration: '10.5s', opacity: 0.17, blur: 2.2, petal: '#7c3aed', layer: 'back' },
  { left: '50%', size: 240, bottom: '-9%', delay: '-6s', duration: '13s', opacity: 0.15, blur: 2.4, petal: '#5b21b6', layer: 'back' },
  { left: '68%', size: 210, bottom: '-8%', delay: '-3.3s', duration: '11.8s', opacity: 0.18, blur: 1.8, petal: '#6d28d9', layer: 'back' },
  { left: '86%', size: 270, bottom: '-7%', delay: '-4.5s', duration: '12.8s', opacity: 0.2, blur: 2, petal: '#7c3aed', layer: 'back' },
  { left: '1%', size: 178, bottom: '-5%', delay: '-2.7s', duration: '8.4s', opacity: 0.62, blur: 0.3, petal: '#7c3aed', layer: 'front' },
  { left: '11%', size: 145, bottom: '-4%', delay: '-4.8s', duration: '9.6s', opacity: 0.5, blur: 0.2, petal: '#a855f7', layer: 'front' },
  { left: '20%', size: 205, bottom: '-6%', delay: '-1.3s', duration: '8.9s', opacity: 0.68, blur: 0.5, petal: '#6d28d9', layer: 'front' },
  { left: '34%', size: 138, bottom: '-3%', delay: '-5.4s', duration: '10.2s', opacity: 0.48, blur: 0.2, petal: '#a855f7', layer: 'front' },
  { left: '48%', size: 174, bottom: '-5%', delay: '-3.5s', duration: '9.1s', opacity: 0.58, blur: 0.4, petal: '#8b5cf6', layer: 'front' },
  { left: '64%', size: 212, bottom: '-6%', delay: '-0.8s', duration: '8.6s', opacity: 0.66, blur: 0.3, petal: '#7c3aed', layer: 'front' },
  { left: '78%', size: 148, bottom: '-3%', delay: '-4.1s', duration: '9.9s', opacity: 0.46, blur: 0.2, petal: '#c084fc', layer: 'front' },
  { left: '88%', size: 198, bottom: '-6%', delay: '-2.1s', duration: '8.8s', opacity: 0.62, blur: 0.4, petal: '#8b5cf6', layer: 'front' },
]

function Tulip() {
  return (
    <svg className="tulip__svg" viewBox="0 0 120 220" fill="none" aria-hidden="true">
      <path
        className="tulip__stem"
        d="M60 94c1.5 40-2 82 0 122"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        className="tulip__leaf tulip__leaf--left"
        d="M59 170c-16-17-36-19-45-6 11 14 29 19 45 14Z"
        fill="currentColor"
      />
      <path
        className="tulip__leaf tulip__leaf--right"
        d="M61 154c14-16 32-19 42-8-9 14-27 20-42 16Z"
        fill="currentColor"
      />
      <g className="tulip__bloom">
        <path
          className="tulip__petal tulip__petal--left"
          d="M60 101C39 93 27 66 36 34c6 12 14 21 24 28v39Z"
          fill="currentColor"
        />
        <path
          className="tulip__petal tulip__petal--right"
          d="M60 101c21-8 33-35 24-67-6 12-14 21-24 28v39Z"
          fill="currentColor"
        />
        <path
          className="tulip__petal tulip__petal--center"
          d="M60 101c-13-13-17-40-11-63 4 15 8 22 11 26 3-4 7-11 11-26 6 23 2 50-11 63Z"
          fill="currentColor"
        />
        <path
          className="tulip__shine"
          d="M55 51c-3 13-2 26 1 36"
          stroke="white"
          strokeOpacity="0.32"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  )
}

export default function TulipField() {
  return (
    <div className="tulip-field" aria-hidden="true">
      <div className="tulip-field__haze" />
      {tulips.map((tulip, index) => (
        <div
          key={index}
          className={`tulip tulip--${tulip.layer}`}
          style={{
            '--left': tulip.left,
            '--size': `${tulip.size}px`,
            '--bottom': tulip.bottom,
            '--delay': tulip.delay,
            '--duration': tulip.duration,
            '--opacity': tulip.opacity,
            '--blur': `${tulip.blur}px`,
            '--petal': tulip.petal,
          }}
        >
          <Tulip />
        </div>
      ))}
    </div>
  )
}
