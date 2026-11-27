const sparkles = Array.from({ length: 38 }, (_, index) => ({
  left: `${(index * 37 + 11) % 100}%`,
  top: `${(index * 53 + 7) % 96}%`,
  size: index % 6 === 0 ? 5 : index % 3 === 0 ? 3 : 2,
  delay: `${((index * 0.47) % 5).toFixed(2)}s`,
  duration: `${(3.4 + (index % 5) * 0.8).toFixed(2)}s`,
  star: index % 7 === 0,
}))

export default function Sparkles() {
  return (
    <div className="sparkles" aria-hidden="true">
      {sparkles.map((sparkle, index) => (
        <span
          key={index}
          className={`sparkle ${sparkle.star ? 'sparkle--star' : ''}`}
          style={{
            left: sparkle.left,
            top: sparkle.top,
            '--size': `${sparkle.size}px`,
            '--delay': sparkle.delay,
            '--duration': sparkle.duration,
          }}
        />
      ))}
    </div>
  )
}
