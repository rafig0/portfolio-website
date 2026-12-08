import { cn } from '@/lib/utils'

export function SpecimenLabel({ children, className, title }: { children: React.ReactNode; className?: string; title?: string }) {
  return (
    <span
      title={title}
      className={cn(
        'label-mono inline-flex items-center border border-forest/45 px-2 py-1.5 text-xs',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function HandArrow({ direction = 'left', className }: { direction?: 'left' | 'down' | 'right'; className?: string }) {
  const rotate = direction === 'down' ? 'rotate(90 30 16)' : direction === 'right' ? 'scale(-1 1) translate(-60 0)' : undefined
  return (
    <svg
      viewBox="0 0 60 32"
      aria-hidden="true"
      className={cn('h-6 w-12 text-forest', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform={rotate}>
        <path d="M56 6 C 44 3, 30 6, 22 14 S 10 26, 5 25" />
        <path d="M12 21.5 L4.5 25.5 L 11 30" />
      </g>
    </svg>
  )
}

export function Marginalia({
  children,
  arrow = 'left',
  className,
}: {
  children: React.ReactNode
  arrow?: 'left' | 'down' | 'right' | 'none'
  className?: string
}) {
  return (
    <aside className={cn('flex flex-col gap-2 text-forest', className)}>
      {arrow !== 'none' && <HandArrow direction={arrow} />}
      <p className="font-serif text-[1.05rem] italic leading-snug text-cedar/90 text-pretty">{children}</p>
    </aside>
  )
}

export function SectionLabel({ index, label, className }: { index?: string; label: string; className?: string }) {
  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <span aria-hidden="true" className="block h-px w-16 bg-forest/60" />
      <p className="label-mono">
        {index ? `${index} / ` : ''}
        {label}
      </p>
    </div>
  )
}

export function GhostNumeral({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute select-none font-serif leading-none text-cedar opacity-[0.08] transition-[opacity,translate] duration-500 ease-out',
        className,
      )}
    >
      {children}
    </span>
  )
}
