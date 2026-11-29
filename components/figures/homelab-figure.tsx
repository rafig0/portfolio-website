'use client'

import { useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { figureText } from '@/data/content'

const t = figureText.homelab
type Key = (typeof t.services)[number]['key']
const order: Key[] = ['ubuntu', 'samba', 'jellyfin', 'pihole']
const service = (key: Key) => t.services.find((s) => s.key === key)!

export function HomelabFigure() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduce = useReducedMotion()
  const [online, setOnline] = useState(0)
  const [active, setActive] = useState<Key | null>(null)

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setOnline(order.length)
      return
    }
    const timers = order.map((_, i) => setTimeout(() => setOnline(i + 1), 350 + i * 450))
    return () => timers.forEach(clearTimeout)
  }, [inView, reduce])

  const Block = ({ k, className }: { k: Key; className?: string }) => {
    const on = order.indexOf(k) < online
    return (
      <button
        type="button"
        onMouseEnter={() => setActive(k)}
        onFocus={() => setActive(k)}
        onClick={() => setActive(k)}
        aria-pressed={active === k}
        className={cn(
          'flex items-center justify-between gap-3 border px-4 py-4 text-left transition-colors',
          active === k ? 'border-cedar bg-sage-pale' : 'border-forest/50 bg-sheet hover:bg-sage-pale/60',
          className,
        )}
      >
        <span className="text-base text-cedar">{service(k).label}</span>
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-forest">
          <span
            className={cn('block size-2 rounded-full border transition-colors duration-300', on ? 'border-forest bg-forest' : 'border-sage bg-transparent')}
            aria-hidden="true"
          />
          {on ? 'up' : 'off'}
        </span>
      </button>
    )
  }

  return (
    <div ref={ref} className="flex flex-col gap-6">
      <div className="grid gap-6 md:grid-cols-[1fr_13rem] md:items-end">
        <div className="flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2">
            <Block k="samba" />
            <Block k="jellyfin" />
          </div>
          <Block k="ubuntu" />
          <div className="placeholder-hatch border border-dashed border-forest/50 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-forest">
            {t.hardware}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Block k="pihole" />
          <div className="placeholder-hatch border border-dashed border-forest/50 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-forest">
            {t.pi}
          </div>
        </div>
      </div>
      <p className="min-h-[3rem] border-t border-paper-border pt-3 text-pretty text-base text-ink" aria-live="polite">
        {active ? (
          <>
            <span className="label-mono mr-3">{service(active).label}</span>
            {service(active).role}
          </>
        ) : (
          <span className="font-mono text-xs text-forest">{t.hint}</span>
        )}
      </p>
    </div>
  )
}
