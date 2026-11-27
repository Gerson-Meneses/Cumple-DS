import { useMemo } from 'react'

const colors = ['#a855f7', '#d8b4fe', '#7c3aed', '#f0abfc', '#f5edff', '#c084fc']

export default function Confetti({ burst }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: 90 }, (_, index) => ({
        left: `${Math.random() * 100}%`,
        delay: `${(Math.random() * 1.3).toFixed(2)}s`,
        duration: `${(2.8 + Math.random() * 2).toFixed(2)}s`,
        drift: `${(Math.random() * 220 - 110).toFixed(0)}px`,
        spin: `${(Math.random() * 900 - 450).toFixed(0)}deg`,
        width: `${5 + Math.random() * 7}px`,
        height: `${9 + Math.random() * 12}px`,
        color: colors[index % colors.length],
        radius: Math.random() > 0.65 ? '50%' : '2px',
      })),
    [burst],
  )

  if (!burst) return null

  return (
    <div key={burst} className="confetti" aria-hidden="true">
      {pieces.map((piece, index) => (
        <span
          key={index}
          className="confetti__piece"
          style={{
            '--left': piece.left,
            '--delay': piece.delay,
            '--duration': piece.duration,
            '--drift': piece.drift,
            '--spin': piece.spin,
            '--w': piece.width,
            '--h': piece.height,
            '--color': piece.color,
            '--radius': piece.radius,
          }}
        />
      ))}
    </div>
  )
}
