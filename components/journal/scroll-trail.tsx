'use client'

import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const TOP = 140
const BOTTOM = 900
const waveX = (y: number) => 20 + 6 * Math.sin(y * 0.011) + 3 * Math.sin(y * 0.031)

const trailPath = (() => {
  let d = `M${waveX(TOP).toFixed(1)} ${TOP}`
  for (let y = TOP + 10; y <= BOTTOM; y += 10) d += ` L${waveX(y).toFixed(1)} ${y}`
  return d
})()

type Waypoint = { label: string; at: number }

export function ScrollTrail() {
  const reduce = useReducedMotion()
  const pathname = usePathname()
  const { scrollYProgress } = useScroll()
  const [waypoints, setWaypoints] = useState<Waypoint[]>([])
  const [progress, setProgress] = useState(0)

  useMotionValueEvent(scrollYProgress, 'change', setProgress)

  useEffect(() => {
    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (max <= 0) return setWaypoints([])
      const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-waypoint]'))
      setWaypoints(
        nodes.map((node) => ({
          label: node.dataset.waypoint ?? '',
          at: Math.min(1, Math.max(0, (node.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.4) / max)),
        })),
      )
    }
    const timer = setTimeout(measure, 450)
    window.addEventListener('resize', measure)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', measure)
    }
  }, [pathname])

  if (reduce) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-y-0 left-3 z-30 hidden w-10 2xl:left-8 xl:block">
      <svg viewBox="0 0 40 1000" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <path d={trailPath} fill="none" stroke="var(--rain)" strokeWidth={1} strokeDasharray="2 5" vectorEffect="non-scaling-stroke" />
        <motion.path
          d={trailPath}
          fill="none"
          stroke="var(--forest)"
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: scrollYProgress }}
        />
      </svg>
      {waypoints.map((wp) => {
        const y = TOP + wp.at * (BOTTOM - TOP)
        const reached = progress >= wp.at - 0.002
        return (
          <span
            key={`${wp.label}-${wp.at}`}
            className="absolute flex items-center gap-1.5"
            style={{ top: `${y / 10}%`, left: waveX(y) - 3.5, transform: 'translateY(-50%)' }}
          >
            <span
              className={`block size-[7px] rounded-full border transition-colors duration-300 ${
                reached ? 'border-forest bg-forest' : 'border-sage bg-paper'
              }`}
            />
            <span className={`font-mono text-[9px] tracking-[0.1em] ${reached ? 'text-forest' : 'text-sage'}`}>{wp.label}</span>
          </span>
        )
      })}
    </div>
  )
}
