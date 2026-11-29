import Image from 'next/image'
import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import type { MountItem } from '@/data/content'

export function PhotoMount({ item, className, sizes = '(min-width: 1024px) 760px, 100vw' }: { item: MountItem; className?: string; sizes?: string }) {
  const tilt = Math.max(-1.2, Math.min(1.2, item.tilt ?? 0))
  return (
    <figure
      className={cn(
        'mount mount-hover rotate-[calc(var(--tilt)*0.5)] p-3 hover:-translate-y-[3px] hover:rotate-[calc(var(--tilt)*1.4)] motion-reduce:hover:translate-y-0 md:rotate-(--tilt) md:p-4',
        className,
      )}
      style={{ '--tilt': `${tilt}deg` } as CSSProperties}
    >
      <div className="relative w-full overflow-hidden border border-paper-border bg-paper" style={{ aspectRatio: item.aspect }}>
        {item.src ? (
          <Image src={item.src} alt={item.alt} fill sizes={sizes} className="object-contain mix-blend-multiply" />
        ) : (
          <div role="img" aria-label={`${item.alt} (placeholder)`} className="placeholder-hatch absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
            <span className="label-mono">{item.label}</span>
            <span className="font-mono text-[10px] text-forest/80">Replace in data/content.ts</span>
          </div>
        )}
      </div>
      <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        {item.src && <span className="label-mono">{item.label}</span>}
        {item.caption && <span className="font-mono text-xs leading-relaxed text-cedar">{item.caption}</span>}
      </figcaption>
    </figure>
  )
}
