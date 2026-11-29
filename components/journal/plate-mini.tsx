import { cn } from '@/lib/utils'

const drawings: Record<string, React.ReactNode> = {
  'refusal-autopsy': (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={10 + i * 17} y={22} width={11} height={46} />
      ))}
      <path d="M8 78 C 40 70, 70 60, 112 30" />
      <path d="M104 29 L112 30 L108 37" />
      <path d="M44 20 v-8 M44 12 h10" strokeDasharray="2 3" />
    </>
  ),
  'accops-cms': (
    <>
      <rect x={52} y={6} width={16} height={12} />
      <path d="M60 18 L28 52 M60 18 L92 52" />
      <circle cx={28} cy={56} r={4} />
      <circle cx={92} cy={56} r={4} />
      {[12, 28, 44].map((x) => (
        <g key={x}>
          <path d={`M28 60 L${x} 78`} strokeDasharray="2 3" />
          <circle cx={x} cy={81} r={2.5} />
        </g>
      ))}
      {[76, 92, 108].map((x) => (
        <g key={x}>
          <path d={`M92 60 L${x} 78`} strokeDasharray="2 3" />
          <circle cx={x} cy={81} r={2.5} />
        </g>
      ))}
    </>
  ),
  'fall-detection': (
    <>
      <circle cx={52} cy={14} r={6} />
      <path d="M54 20 L62 46 M56 27 L40 36 L30 30 M56 27 L74 34 L86 30 M62 46 L48 64 L40 82 M62 46 L76 62 L90 78" />
      {[
        [56, 27],
        [40, 36],
        [74, 34],
        [62, 46],
        [48, 64],
        [76, 62],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={2} fill="currentColor" />
      ))}
      <path d="M10 84 H110" strokeDasharray="2 4" />
    </>
  ),
  'iv-bag-monitor': (
    <>
      <path d="M60 2 V8" />
      <path d="M42 10 H78 L80 54 Q60 64 40 54 Z" />
      <path d="M41 36 Q60 40 79 36" />
      <path d="M60 60 V70 Q60 78 70 80 H104" />
      <rect x={14} y={70} width={30} height={14} />
      <path d="M19 77 h20" strokeDasharray="2 2" />
    </>
  ),
  'homelab-nas': (
    <>
      <rect x={14} y={58} width={64} height={22} />
      <rect x={14} y={34} width={64} height={18} />
      <rect x={14} y={10} width={30} height={18} />
      <rect x={48} y={10} width={30} height={18} />
      <rect x={90} y={50} width={22} height={30} />
      <circle cx={70} cy={69} r={2} fill="currentColor" />
      <circle cx={101} cy={60} r={2} fill="currentColor" />
      <path d="M78 69 H90" strokeDasharray="2 3" />
    </>
  ),
}

export function PlateMini({ slug, className }: { slug: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 120 90"
      aria-hidden="true"
      className={cn('text-forest', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {drawings[slug]}
    </svg>
  )
}
