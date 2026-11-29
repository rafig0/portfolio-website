'use client'

import { animate, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { figureText } from '@/data/content'
import { SegmentedControl } from './segmented-control'

const t = figureText.refusalBars
type Mode = keyof typeof t.values
type Metric = keyof (typeof t.values)['baseline']

const format = (v: number) => (Math.round(v * 10) % 10 === 0 ? Math.round(v).toString() : v.toFixed(1))

function CountUp({ value }: { value: number }) {
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(value)
  const from = useRef(value)

  useEffect(() => {
    if (reduce) {
      setDisplay(value)
      from.current = value
      return
    }
    const controls = animate(from.current, value, {
      duration: 0.7,
      ease: [0.22, 0.61, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    })
    from.current = value
    return () => controls.stop()
  }, [value, reduce])

  return <>{format(display)}%</>
}

export function RefusalBarsFigure() {
  const [mode, setMode] = useState<Mode>('baseline')
  const reduce = useReducedMotion()
  const values = t.values[mode] as Record<Metric, number>
  const baseline = t.values.baseline as Record<Metric, number>

  return (
    <div className="flex flex-col gap-8">
      <SegmentedControl label="Condition" options={t.modes} value={mode} onChange={(k) => setMode(k as Mode)} />
      <dl className="flex flex-col gap-6">
        {t.metrics.map((metric) => {
          const key = metric.key as Metric
          const v = values[key]
          return (
            <div key={metric.key} className="grid gap-2 sm:grid-cols-[11rem_1fr_4.5rem] sm:items-center sm:gap-5">
              <dt className="flex flex-col gap-1">
                <span className="text-base text-ink">{metric.label}</span>
                <span className="font-mono text-[10.5px] text-forest">{metric.hint}</span>
              </dt>
              <div className="relative h-5 border-b border-paper-border" aria-hidden="true">
                <motion.div
                  className="absolute inset-y-1 left-0 bg-forest"
                  initial={false}
                  animate={{ width: `${v}%` }}
                  transition={{ duration: reduce ? 0 : 0.7, ease: [0.22, 0.61, 0.36, 1] }}
                />
                {mode !== 'baseline' && (
                  <span
                    className="absolute -inset-y-1 w-px bg-earth"
                    style={{ left: `${baseline[key]}%` }}
                    title={t.baselineTick}
                  />
                )}
              </div>
              <dd className="font-mono text-lg tabular-nums text-cedar sm:text-right">
                <CountUp value={v} />
              </dd>
            </div>
          )
        })}
      </dl>
      <p className="flex items-center gap-2 font-mono text-[10.5px] text-forest">
        <span aria-hidden="true" className="inline-block h-3 w-px bg-earth" />
        {t.baselineTick}
      </p>
    </div>
  )
}
