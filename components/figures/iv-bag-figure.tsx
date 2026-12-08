'use client'

import { animate, motion, useReducedMotion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { figureText } from '@/data/content'
import { useScrollDownInView } from './use-scroll-down-in-view'

const t = figureText.ivBag
const TOP = 54
const BOTTOM = 214
const levelY = (level: number) => BOTTOM - (level / 100) * (BOTTOM - TOP)
const bagPath = 'M72 40 H188 Q198 40 198 52 L194 196 Q130 234 66 196 L62 52 Q62 40 72 40 Z'

export function IvBagFigure() {
  const ref = useRef<HTMLDivElement>(null)
  const shouldAnimate = useScrollDownInView(ref, 0.5)
  const reduce = useReducedMotion()
  const [level, setLevel] = useState(100)
  const [alertCount, setAlertCount] = useState(0)
  const touched = useRef(false)
  const wasAlert = useRef(false)
  const sliderId = useId()
  const clipId = useId()

  const alert = level < t.thresholdValue

  useEffect(() => {
    if (!shouldAnimate || touched.current) return
    if (reduce) {
      setLevel(15)
      return
    }
    const controls = animate(100, 15, { duration: 4.8, ease: 'easeInOut', onUpdate: (v) => setLevel(Math.round(v)) })
    return () => controls.stop()
  }, [shouldAnimate, reduce])

  useEffect(() => {
    if (alert && !wasAlert.current) setAlertCount((c) => c + 1)
    wasAlert.current = alert
  }, [alert])

  const pulse = !reduce && alertCount > 0 ? { scale: [1, 1.35, 1], opacity: [1, 0.6, 1] } : {}

  return (
    <div ref={ref} className="grid gap-8 md:grid-cols-[minmax(0,18rem)_1fr] md:items-center">
      <svg viewBox="0 0 260 290" className="w-full max-w-[18rem]" role="img" aria-label={`IV bag at ${level}% fluid level. Status: ${alert ? t.alert : t.ok}.`}>
        <defs>
          <clipPath id={clipId}>
            <path d={bagPath} />
          </clipPath>
        </defs>
        <path d="M130 4 V40" stroke="var(--cedar)" strokeWidth={1.25} />
        <path d="M118 4 H142" stroke="var(--cedar)" strokeWidth={1.25} />
        <g clipPath={`url(#${clipId})`}>
          <rect x={56} y={levelY(level)} width={150} height={240} fill="var(--rain)" fillOpacity={0.55} />
          <path d={`M56 ${levelY(level)} H206`} stroke="var(--forest)" strokeWidth={1.25} />
        </g>
        <path d={bagPath} fill="none" stroke="var(--cedar)" strokeWidth={1.5} />
        <path d={`M58 ${levelY(t.thresholdValue)} H204`} stroke="var(--earth)" strokeWidth={1.25} strokeDasharray="4 4" />
        <text x={200} y={levelY(t.thresholdValue) - 10} className="fill-cedar font-mono text-[10px]">
          {t.threshold}
        </text>
        {[80, 60, 40].map((v) => (
          <g key={v}>
            <path d={`M190 ${levelY(v)} h-8`} stroke="var(--sage)" />
            <text x={176} y={levelY(v) + 3} textAnchor="end" className="fill-forest font-mono text-xs">
              {v}
            </text>
          </g>
        ))}
        <path d="M130 216 V244 Q130 262 150 264 H236" fill="none" stroke="var(--cedar)" strokeWidth={1.25} />
        <rect x={122} y={226} width={16} height={18} fill="none" stroke="var(--cedar)" strokeWidth={1.25} />
      </svg>

      <div className="flex flex-col gap-6">
        <div className="max-w-xs border border-cedar bg-sage-pale px-4 py-3 font-mono text-sm leading-relaxed text-cedar" aria-live="polite">
          <p>
            {t.level} <span className="tabular-nums">{String(level).padStart(3, '0')}%</span>
          </p>
          <p>
            {t.status} <span className={cn(alert && 'font-medium')}>{alert ? t.alert.toUpperCase() : t.ok}</span>
          </p>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2.5">
            <motion.span
              key={`led-${alertCount}`}
              animate={alert ? pulse : {}}
              transition={{ duration: 0.6 }}
              className={cn('block size-3.5 rounded-full border border-cedar', alert ? 'bg-earth' : 'bg-paper')}
              aria-hidden="true"
            />
            <span className="label-mono">{t.led}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <motion.svg
              key={`buzz-${alertCount}`}
              animate={alert ? pulse : {}}
              transition={{ duration: 0.6 }}
              viewBox="0 0 24 24"
              className={cn('size-5', alert ? 'text-earth' : 'text-sage')}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="12" r="5" />
              <circle cx="9" cy="12" r="1.5" />
              {alert && <path d="M17 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12" />}
            </motion.svg>
            <span className="label-mono">{t.buzzer}</span>
          </div>
          {alert && <span className="border border-earth px-2 py-1 font-mono text-xs uppercase tracking-[0.14em] text-cedar">{t.alert}</span>}
        </div>

        <div className="flex max-w-xs flex-col gap-3">
          <label htmlFor={sliderId} className="label-mono">
            {t.slider}
          </label>
          <input
            id={sliderId}
            type="range"
            min={0}
            max={100}
            value={level}
            onChange={(e) => {
              touched.current = true
              setLevel(Number(e.target.value))
            }}
            className="w-full accent-[var(--forest)]"
            aria-valuetext={`${level}%`}
          />
        </div>
      </div>
    </div>
  )
}
