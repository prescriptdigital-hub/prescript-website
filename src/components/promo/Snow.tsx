// Falling snow for the holiday sale. Decorative only; stops for visitors who prefer reduced motion.
// Positions come from the index, not Math.random, so server and browser render the same flakes.
export default function Snow({ count = 40, fall = 420 }: { count?: number; fall?: number }) {
  const flakes = Array.from({ length: count }, (_, i) => {
    const r = (n: number) => ((i * 9301 + n * 49297) % 233280) / 233280
    return {
      left: `${(r(1) * 100).toFixed(2)}%`,
      size: 2 + Math.round(r(2) * 4),
      duration: `${(6 + r(3) * 8).toFixed(1)}s`,
      delay: `-${(r(4) * 14).toFixed(1)}s`,
      drift: `${Math.round(r(5) * 40 - 20)}px`,
      opacity: (0.5 + r(6) * 0.5).toFixed(2),
    }
  })

  return (
    <div aria-hidden="true" className="pd-snow pointer-events-none absolute inset-0 overflow-hidden" style={{ ['--pd-fall' as string]: `${fall}px` }}>
      {flakes.map((f, i) => (
        <span
          key={i}
          className="absolute top-0 rounded-full bg-pd-paper"
          style={{
            left: f.left,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: f.duration,
            animationDelay: f.delay,
            ['--pd-drift' as string]: f.drift,
          }}
        />
      ))}
    </div>
  )
}
