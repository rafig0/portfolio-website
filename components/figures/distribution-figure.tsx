'use client'

import { motion, useReducedMotion } from 'motion/react'
import { useState } from 'react'
import { figureText } from '@/data/content'
import { SegmentedControl } from './segmented-control'

const t = figureText.distribution
type Mode = (typeof t.modes)[number]['key']
type Pt = { x: number; y: number }

const server: Pt = { x: 320, y: 46 }
const subnets = [
  { x: 28, label: 'A', master: { x: 170, y: 206 }, followers: [{ x: 84, y: 292 }, { x: 170, y: 292 }, { x: 256, y: 292 }] },
  { x: 332, label: 'B', master: { x: 470, y: 206 }, followers: [{ x: 384, y: 292 }, { x: 470, y: 292 }, { x: 556, y: 292 }] },
]

export function DistributionFigure() {
  const [mode, setMode] = useState<Mode>('pull')
  const reduce = useReducedMotion()
  const peer = mode === 'peer'

  const wan: [Pt, Pt][] = peer
    ? subnets.map((s) => [server, s.master])
    : subnets.flatMap((s) => [s.master, ...s.followers].map((p) => [server, p] as [Pt, Pt]))
  const local: [Pt, Pt][] = peer ? subnets.flatMap((s) => s.followers.map((f) => [s.master, f] as [Pt, Pt])) : []
  const packets = [...wan.map((l, i) => ({ l, delay: i * 0.08 })), ...local.map((l, i) => ({ l, delay: 0.9 + i * 0.06 }))]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SegmentedControl label="Distribution model" options={t.modes} value={mode} onChange={setMode} />
        <p className="font-mono text-[13px] text-cedar" aria-live="polite">
          {t.wanLabel}: <span className="text-base">{wan.length}</span>
        </p>
      </div>
      <div className="w-full min-w-0">
        <svg viewBox="0 0 640 340" className="block h-auto w-full" role="img" aria-label={`${peer ? 'Master / Follower' : 'Server-pull'} diagram with ${wan.length} WAN transfers.`}>
          {subnets.map((s) => (
            <g key={s.label}>
              <rect x={s.x} y={170} width={280} height={156} fill="none" stroke="var(--rain)" strokeDasharray="4 5" />
              <text x={s.x + 10} y={188} className="fill-forest font-mono text-[18px] uppercase tracking-[0.12em] sm:text-[10px]">
                {t.subnet} {s.label}
              </text>
            </g>
          ))}

          {wan.map(([a, b]) => (
            <motion.line
              key={`w-${mode}-${b.x}-${b.y}`}
              x1={a.x}
              y1={a.y + 14}
              x2={b.x}
              y2={b.y - 8}
              stroke="var(--forest)"
              strokeWidth={1.25}
              initial={{ pathLength: reduce ? 1 : 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: reduce ? 0 : 0.5 }}
            />
          ))}
          {local.map(([a, b]) => (
            <motion.line
              key={`l-${b.x}-${b.y}`}
              x1={a.x}
              y1={a.y + 8}
              x2={b.x}
              y2={b.y - 8}
              stroke="var(--sage)"
              strokeWidth={1.25}
              strokeDasharray="3 4"
              initial={{ opacity: reduce ? 1 : 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : 0.7 }}
            />
          ))}

          {!reduce &&
            packets.map(({ l: [a, b], delay }) => (
              <motion.rect
                key={`p-${mode}-${a.x}-${b.x}-${b.y}`}
                width={7}
                height={7}
                fill="var(--earth)"
                initial={{ x: a.x - 3.5, y: a.y + 10, opacity: 0 }}
                animate={{ x: b.x - 3.5, y: b.y - 12, opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1.4, delay, repeat: Infinity, repeatDelay: 0.35, ease: 'linear' }}
              />
            ))}

          <rect x={server.x - 70} y={server.y - 22} width={140} height={36} fill="var(--sheet)" stroke="var(--cedar)" strokeWidth={1.25} />
          <text x={server.x} y={server.y} textAnchor="middle" className="fill-cedar font-mono text-[20px] sm:text-[11px]">
            {t.server}
          </text>

          {subnets.map((s) => (
            <g key={`n-${s.label}`}>
              <circle cx={s.master.x} cy={s.master.y} r={8} fill={peer ? 'var(--cedar)' : 'var(--sheet)'} stroke="var(--cedar)" strokeWidth={1.25} />
              <text x={s.master.x + 14} y={s.master.y + 4} className="fill-cedar font-mono text-[18px] sm:text-[10px]">
                {peer ? t.master : t.endpoint}
              </text>
              {s.followers.map((f, index) => (
                <g key={`${f.x}-${f.y}`}>
                  <circle cx={f.x} cy={f.y} r={7} fill="var(--sheet)" stroke="var(--cedar)" strokeWidth={1.25} />
                  <text x={f.x} y={f.y + (index % 2 === 0 ? -17 : 28)} textAnchor="middle" className="fill-forest font-mono text-[17px] sm:text-[9.5px]">
                    {peer ? t.follower : t.endpoint}
                  </text>
                </g>
              ))}
            </g>
          ))}
        </svg>
      </div>
    </div>
  )
}
