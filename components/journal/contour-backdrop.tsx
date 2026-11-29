type Centre = { cx: number; cy: number; levels: number; step: number; start: number; phase: number }

function contour(c: Centre, level: number) {
  const points: [number, number][] = []
  const count = 56
  const r0 = c.start + level * c.step
  const p = c.phase + level * 0.09
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2
    const r =
      r0 *
      (1 +
        0.16 * Math.sin(2 * t + p) +
        0.07 * Math.sin(3 * t - p * 1.3) +
        0.035 * Math.sin(5 * t + p * 0.7))
    points.push([c.cx + Math.cos(t) * r * 1.35, c.cy + Math.sin(t) * r])
  }
  let d = ''
  for (let i = 0; i < count; i++) {
    const p0 = points[(i - 1 + count) % count]
    const p1 = points[i]
    const p2 = points[(i + 1) % count]
    const p3 = points[(i + 2) % count]
    if (i === 0) d += `M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`
    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return d + 'Z'
}

const centres: Centre[] = [
  { cx: 1040, cy: 300, levels: 16, step: 34, start: 26, phase: 0.4 },
  { cx: 180, cy: 760, levels: 9, step: 38, start: 40, phase: 2.1 },
]

const paths = centres.flatMap((c) => Array.from({ length: c.levels }, (_, i) => contour(c, i)))

export function ContourBackdrop({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1400 900"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      fill="none"
      stroke="var(--cedar)"
      strokeWidth={1}
    >
      {paths.map((d, i) => (
        <path key={i} d={d} vectorEffect="non-scaling-stroke" opacity={i % 4 === 0 ? 1 : 0.65} />
      ))}
    </svg>
  )
}
