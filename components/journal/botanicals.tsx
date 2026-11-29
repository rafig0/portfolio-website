type Pt = { x: number; y: number }
type Box = { x: number; y: number; width: number; height: number }
type BotanicalProps = { className?: string; seed?: number; title?: string; box?: Box }

function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const n = (v: number) => v.toFixed(1)
const add = (a: Pt, b: Pt, s = 1): Pt => ({ x: a.x + b.x * s, y: a.y + b.y * s })
const dir = (angle: number): Pt => ({ x: Math.cos(angle), y: Math.sin(angle) })

function quad(p0: Pt, c: Pt, p2: Pt) {
  const at = (t: number): Pt => ({
    x: (1 - t) ** 2 * p0.x + 2 * (1 - t) * t * c.x + t * t * p2.x,
    y: (1 - t) ** 2 * p0.y + 2 * (1 - t) * t * c.y + t * t * p2.y,
  })
  const tangent = (t: number) => {
    const dx = 2 * (1 - t) * (c.x - p0.x) + 2 * t * (p2.x - c.x)
    const dy = 2 * (1 - t) * (c.y - p0.y) + 2 * t * (p2.y - c.y)
    return Math.atan2(dy, dx)
  }
  return { at, tangent, d: `M${n(p0.x)} ${n(p0.y)} Q${n(c.x)} ${n(c.y)} ${n(p2.x)} ${n(p2.y)}` }
}

function leaf(base: Pt, angle: number, length: number, widthRatio: number, r: () => number) {
  const u = dir(angle)
  const v = dir(angle + Math.PI / 2)
  const w = length * widthRatio
  const tip = add(base, u, length)
  const c1 = add(add(base, u, length * (0.45 + r() * 0.1)), v, w * (1.5 + r() * 0.3))
  const c2 = add(add(base, u, length * (0.5 + r() * 0.1)), v, -w * (1.4 + r() * 0.3))
  const end = add(base, u, length * 0.06)
  return `M${n(base.x)} ${n(base.y)} Q${n(c1.x)} ${n(c1.y)} ${n(tip.x)} ${n(tip.y)} Q${n(c2.x)} ${n(c2.y)} ${n(end.x)} ${n(end.y)}`
}

function Svg({
  viewBox,
  className,
  title,
  box,
  children,
}: {
  viewBox: string
  className?: string
  title?: string
  box?: Box
  children: React.ReactNode
}) {
  return (
    <svg
      viewBox={viewBox}
      {...box}
      className={`[&_path]:[vector-effect:non-scaling-stroke] ${className ?? ''}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {children}
    </svg>
  )
}

export function Fern({ className, seed = 1, title, box, fronds = 15 }: BotanicalProps & { fronds?: number }) {
  const r = rng(seed)
  const stem = quad({ x: 52, y: 198 }, { x: 26 + r() * 6, y: 112 }, { x: 60, y: 10 })
  const paths: string[] = []

  for (let i = 0; i < fronds; i++) {
    for (const side of [-1, 1]) {
      const t = 0.1 + i * (0.82 / fronds) + (side === 1 ? 0.018 : 0)
      const p = stem.at(t)
      const a = stem.tangent(t)
      const length = (5 + 38 * Math.pow(1 - t, 0.85)) * (0.9 + r() * 0.2)
      const angle = a + side * (1.0 + r() * 0.18)
      paths.push(leaf(p, angle, length, 0.13, r))
      if (length > 16) {
        const u = dir(angle)
        const mid = add(p, u, length * 0.78)
        paths.push(`M${n(p.x)} ${n(p.y)} L${n(mid.x)} ${n(mid.y)}`)
      }
    }
  }

  return (
    <Svg viewBox="0 0 110 200" className={className} title={title} box={box}>
      <path d={stem.d} />
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
      <path d="M60 10 q4 -6 -1 -8 q-5 0 -3 5" />
    </Svg>
  )
}

export function CedarSprig({ className, seed = 2, title, box }: BotanicalProps) {
  const r = rng(seed)
  const stem = quad({ x: 8, y: 150 }, { x: 96, y: 128 }, { x: 196, y: 22 })
  const paths: string[] = [stem.d]

  const scales = (curve: ReturnType<typeof quad>, from: number, size: number) => {
    for (let t = from; t < 0.98; t += 0.07 + r() * 0.02) {
      const p = curve.at(t)
      const a = curve.tangent(t)
      const back = dir(a + Math.PI)
      const s = size * (1 - t * 0.45)
      for (const side of [-1, 1]) {
        const tip = add(add(p, back, s * 1.1), dir(a + Math.PI / 2), side * s * 0.75)
        const ctrl = add(p, dir(a + Math.PI / 2), side * s * 0.9)
        paths.push(`M${n(p.x)} ${n(p.y)} Q${n(ctrl.x)} ${n(ctrl.y)} ${n(tip.x)} ${n(tip.y)}`)
      }
    }
  }

  let side = 1
  for (let t = 0.14; t < 0.9; t += 0.11 + r() * 0.03) {
    const p = stem.at(t)
    const a = stem.tangent(t) + side * (0.62 + r() * 0.2)
    const length = (52 - t * 30) * (0.85 + r() * 0.3)
    const end = add(p, dir(a), length)
    const ctrl = add(add(p, dir(a), length * 0.5), dir(a + Math.PI / 2), side * -6)
    const branch = quad(p, ctrl, end)
    paths.push(branch.d)
    scales(branch, 0.12, 4.2)
    if (length > 34) {
      const bp = branch.at(0.45)
      const ba = branch.tangent(0.45) - side * 0.7
      const be = add(bp, dir(ba), length * 0.38)
      const sub = quad(bp, add(add(bp, dir(ba), length * 0.2), dir(ba + Math.PI / 2), 3), be)
      paths.push(sub.d)
      scales(sub, 0.15, 3.4)
    }
    side *= -1
  }
  scales(stem, 0.6, 4.6)

  return (
    <Svg viewBox="0 0 210 160" className={className} title={title} box={box}>
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </Svg>
  )
}

export function Moss({ className, seed = 3, title, box, width = 240 }: BotanicalProps & { width?: number }) {
  const r = rng(seed)
  const paths: string[] = []
  const ground = 82

  let g = `M6 ${ground}`
  for (let x = 6; x < width - 6; x += 14) {
    g += ` q7 ${n(-2 - r() * 2)} 14 ${n(r() * 1.5 - 0.75)}`
  }
  paths.push(g)

  for (let x = 10; x < width - 10; x += 4 + r() * 4) {
    const h = 5 + r() * 11
    const lean = (r() - 0.5) * 6
    const base = { x, y: ground - 1 - r() * 2 }
    const top = { x: x + lean, y: base.y - h }
    paths.push(`M${n(base.x)} ${n(base.y)} Q${n(x + lean * 0.2)} ${n(base.y - h * 0.6)} ${n(top.x)} ${n(top.y)}`)
    const mid = { x: x + lean * 0.5, y: base.y - h * 0.55 }
    const s = r() > 0.5 ? 1 : -1
    paths.push(`M${n(mid.x)} ${n(mid.y)} q${n(s * 2.5)} -1 ${n(s * 3.5)} -3.5`)
  }

  const stalks = Math.max(4, Math.round(width / 34))
  for (let i = 0; i < stalks; i++) {
    const x = 20 + (i + r() * 0.6) * ((width - 40) / stalks)
    const height = 34 + r() * 30
    const bend = (r() - 0.5) * 22
    const top = { x: x + bend, y: ground - height }
    const ctrl = { x: x - bend * 0.3, y: ground - height * 0.55 }
    paths.push(`M${n(x)} ${n(ground - 10)} Q${n(ctrl.x)} ${n(ctrl.y)} ${n(top.x)} ${n(top.y)}`)
    const angle = Math.atan2(top.y - ctrl.y, top.x - ctrl.x)
    const cap = add(top, dir(angle), 4.5)
    const v = dir(angle + Math.PI / 2)
    const a1 = add(top, v, 2.2)
    const a2 = add(top, v, -2.2)
    const tip = add(cap, dir(angle), 3.5)
    paths.push(
      `M${n(a1.x)} ${n(a1.y)} Q${n(add(cap, v, 3).x)} ${n(add(cap, v, 3).y)} ${n(tip.x)} ${n(tip.y)} Q${n(add(cap, v, -3).x)} ${n(add(cap, v, -3).y)} ${n(a2.x)} ${n(a2.y)}`,
    )
  }

  return (
    <Svg viewBox={`0 0 ${width} 90`} className={className} title={title} box={box}>
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </Svg>
  )
}

export function PlateZero({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 420"
      className={`text-forest ${className ?? ''}`}
      role="img"
      aria-label="Line drawing of a fern frond rising above a bed of moss"
    >
      <Fern seed={9} fronds={17} box={{ x: 56, y: 4, width: 210, height: 382 }} />
      <Fern seed={21} fronds={10} box={{ x: 10, y: 190, width: 92, height: 168 }} />
      <Moss seed={5} width={272} box={{ x: 24, y: 318, width: 272, height: 90 }} />
    </svg>
  )
}
