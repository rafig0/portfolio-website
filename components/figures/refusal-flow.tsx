'use client'

import { motion, useReducedMotion } from 'motion/react'
import { useState } from 'react'
import { figureText } from '@/data/content'
import { ToggleSwitch } from './segmented-control'

const t = figureText.refusalFlow
const ease = [0.22, 0.61, 0.36, 1] as const

export function RefusalFlowFigure() {
  const [ablate, setAblate] = useState(false)
  const reduce = useReducedMotion()
  const dur = reduce ? 0 : 0.6

  const toggle = (v: boolean) => {
    setAblate(v)
  }

  const nodes = [
    { x: 8, w: 118, label: t.nodes[0] },
    { x: 172, w: 140, label: t.nodes[1] },
    { x: 358, w: 168, label: t.nodes[2] },
    { x: 552, w: 160, label: t.nodes[3] },
  ]

  return (
    <div className="flex flex-col gap-6">
      <ToggleSwitch label={t.toggle} pressed={ablate} onChange={toggle} onText={t.on} offText={t.off} />
      <svg
        viewBox="0 0 320 500"
        className="block h-auto w-full text-cedar sm:hidden"
        role="img"
        aria-label={`Flow diagram: ${t.nodes.join(', then ')}. Ablation is ${ablate ? 'on' : 'off'}.`}
      >
        <g fill="none" stroke="currentColor" strokeWidth={1.5}>
          {[0, 1, 2].map((i) => {
            const y = 16 + i * 64
            return (
              <g key={i}>
                <path d={`M160 ${y + 44} V${y + 58}`} />
                <path d={`M155 ${y + 52} L160 ${y + 58} L165 ${y + 52}`} />
              </g>
            )
          })}
          {nodes.map((_, i) => {
            const y = 16 + i * 64
            return (
              <rect
                key={i}
                x={16}
                y={y}
                width={288}
                height={44}
                stroke={i === 2 && ablate ? 'var(--earth)' : 'currentColor'}
                strokeDasharray={i === 2 && !ablate ? '4 5' : undefined}
                fill={i === 2 && ablate ? 'rgb(185 130 99 / 0.08)' : 'var(--sheet)'}
              />
            )
          })}
        </g>
        {nodes.map((node, i) => (
          <text key={node.label} x={160} y={45 + i * 64} textAnchor="middle" className="fill-cedar font-mono text-base">
            {node.label}
          </text>
        ))}
        {!reduce && (
          <motion.circle
            r={4}
            fill="var(--earth)"
            initial={{ cx: 160, cy: 18, opacity: 0 }}
            animate={{ cy: [18, 242], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 0.6, ease: 'linear' }}
          />
        )}

        <text x={16} y={294} className="fill-forest font-mono text-sm uppercase tracking-[0.12em]">
          Selected layer
        </text>
        <line x1={42} y1={420} x2={266} y2={420} stroke="var(--sage)" strokeDasharray="3 4" />
        <path d="M258 415 L266 420 L258 425" fill="none" stroke="var(--sage)" strokeWidth={1.5} />
        <text x={272} y={425} className="fill-forest font-mono text-sm">r̂</text>

        <motion.g animate={{ opacity: ablate ? 0.25 : 1 }} transition={{ duration: dur }}>
          <path d="M108 420 L212 342" stroke="var(--forest)" strokeWidth={2} />
          <path d="M202 344 L212 342 L208 352" fill="none" stroke="var(--forest)" strokeWidth={2} />
          <text x={220} y={346} className="fill-forest font-mono text-sm">h</text>
        </motion.g>
        <motion.path
          d="M108 420 H212"
          stroke="var(--earth)"
          strokeWidth={3}
          initial={false}
          animate={{ pathLength: ablate ? 0 : 1, opacity: ablate ? 0.4 : 1 }}
          transition={{ duration: dur, ease }}
        />
        <motion.text
          x={108}
          y={444}
          className="fill-cedar font-mono text-sm"
          animate={{ opacity: ablate ? 0 : 1 }}
          transition={{ duration: dur }}
        >
          (h·r̂) r̂
        </motion.text>
        <motion.g initial={false} animate={{ opacity: ablate ? 1 : 0 }} transition={{ duration: dur }}>
          <path d="M108 420 V342" stroke="var(--cedar)" strokeWidth={2} />
          <path d="M103 352 L108 342 L113 352" fill="none" stroke="var(--cedar)" strokeWidth={2} />
          <text x={116} y={346} className="fill-cedar font-mono text-sm">h′</text>
          <text x={45} y={476} className="fill-cedar font-mono text-sm">
            h′ = h − (h·r̂) r̂
          </text>
        </motion.g>
      </svg>
      <div className="hidden sm:block">
        <svg viewBox="0 0 720 236" className="block h-auto w-full text-cedar" role="img" aria-label={`Flow diagram: ${t.nodes.join(', then ')}. Ablation is ${ablate ? 'on' : 'off'}.`}>
          <g fill="none" stroke="currentColor" strokeWidth={1.25}>
            {nodes.slice(0, -1).map((node, i) => (
              <g key={node.label}>
                <path d={`M${node.x + node.w} 52 H${nodes[i + 1].x - 6}`} />
                <path d={`M${nodes[i + 1].x - 12} 47 L${nodes[i + 1].x - 6} 52 L${nodes[i + 1].x - 12} 57`} />
              </g>
            ))}
            {nodes.map((node, i) => (
              <rect
                key={node.label}
                x={node.x}
                y={28}
                width={node.w}
                height={48}
                stroke={i === 2 && ablate ? 'var(--earth)' : 'currentColor'}
                strokeDasharray={i === 2 && !ablate ? '3 4' : undefined}
                fill={i === 2 && ablate ? 'rgb(185 130 99 / 0.08)' : 'var(--sheet)'}
              />
            ))}
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${184 + i * 6} 36 v32`} stroke="var(--sage)" />
            ))}
          </g>
          {nodes.map((node) => (
            <text key={node.label} x={node.x + node.w / 2 + (node.x === 172 ? 10 : 0)} y={57} textAnchor="middle" className="fill-cedar font-mono text-xs">
              {node.label}
            </text>
          ))}

          {!reduce && (
            <motion.circle
              r={4}
              fill="var(--earth)"
              initial={{ cx: 8, cy: 52, opacity: 0 }}
              animate={{ cx: [8, 712], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 0.6, ease: 'linear' }}
            />
          )}

          <g transform="translate(442 0)">
            <path d="M0 76 V104" stroke="var(--sage)" strokeDasharray="2 3" />
            <line x1={-70} y1={196} x2={110} y2={196} stroke="var(--sage)" strokeDasharray="3 4" />
            <text x={112} y={200} className="fill-forest font-mono text-xs">r̂</text>

            <motion.g animate={{ opacity: ablate ? 0.25 : 1 }} transition={{ duration: dur }}>
              <path d="M-40 196 L40 132" stroke="var(--forest)" strokeWidth={1.5} />
              <path d="M30 134 L40 132 L36 141" fill="none" stroke="var(--forest)" strokeWidth={1.5} />
              <text x={46} y={130} className="fill-forest font-mono text-xs">h</text>
            </motion.g>

            <motion.path
              d="M-40 196 H40"
              stroke="var(--earth)"
              strokeWidth={2.5}
              initial={false}
              animate={{ pathLength: ablate ? 0 : 1, opacity: ablate ? 0.4 : 1 }}
              transition={{ duration: dur, ease }}
            />
            <motion.text
              x={-36}
              y={214}
              className="fill-cedar font-mono text-xs"
              animate={{ opacity: ablate ? 0 : 1 }}
              transition={{ duration: dur }}
            >
              {'(h·r̂) r̂'}
            </motion.text>

            <motion.g initial={false} animate={{ opacity: ablate ? 1 : 0 }} transition={{ duration: dur, delay: ablate && !reduce ? 0.3 : 0 }}>
              <path d="M-40 196 V132" stroke="var(--cedar)" strokeWidth={1.75} />
              <path d="M-45 141 L-40 132 L-35 141" fill="none" stroke="var(--cedar)" strokeWidth={1.75} />
              <text x={-34} y={128} className="fill-cedar font-mono text-xs">{"h′ = h − (h·r̂) r̂"}</text>
            </motion.g>
          </g>
        </svg>
      </div>
      <p className="font-mono text-[13px] text-forest" aria-live="polite">
        {ablate ? t.removed : t.intact}
      </p>
    </div>
  )
}
