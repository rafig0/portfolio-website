'use client'

import { animate, useReducedMotion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import { figureText } from '@/data/content'
import { SegmentedControl } from './segmented-control'
import { useScrollDownInView } from './use-scroll-down-in-view'

const t = figureText.skeleton
type View = (typeof t.views)[number]['key']
type Joint =
  | 'head' | 'neck' | 'lSh' | 'rSh' | 'lEl' | 'rEl' | 'lWr' | 'rWr'
  | 'lHip' | 'rHip' | 'lKn' | 'rKn' | 'lAn' | 'rAn'
type Pose = Record<Joint, [number, number]>

const standing: Pose = {
  head: [150, 42], neck: [150, 64], lSh: [132, 72], rSh: [168, 72], lEl: [125, 106], rEl: [175, 106],
  lWr: [121, 138], rWr: [179, 138], lHip: [140, 140], rHip: [160, 140], lKn: [138, 188], rKn: [162, 188],
  lAn: [137, 234], rAn: [163, 234],
}
const stumbling: Pose = {
  head: [190, 74], neck: [177, 92], lSh: [162, 94], rSh: [190, 104], lEl: [150, 66], rEl: [214, 120],
  lWr: [140, 44], rWr: [236, 130], lHip: [146, 152], rHip: [162, 158], lKn: [128, 194], rKn: [170, 198],
  lAn: [120, 234], rAn: [150, 236],
}
const lying: Pose = {
  head: [252, 222], neck: [230, 224], lSh: [224, 214], rSh: [224, 233], lEl: [202, 204], rEl: [198, 236],
  lWr: [178, 210], rWr: [174, 238], lHip: [160, 220], rHip: [160, 232], lKn: [116, 214], rKn: [114, 232],
  lAn: [72, 220], rAn: [70, 234],
}

const bones: [Joint, Joint][] = [
  ['neck', 'lSh'], ['neck', 'rSh'], ['lSh', 'lEl'], ['lEl', 'lWr'], ['rSh', 'rEl'], ['rEl', 'rWr'],
  ['lSh', 'lHip'], ['rSh', 'rHip'], ['lHip', 'rHip'], ['lHip', 'lKn'], ['lKn', 'lAn'], ['rHip', 'rKn'], ['rKn', 'rAn'],
]

function poseAt(p: number): Pose {
  const [a, b, k] = p <= 0.5 ? [standing, stumbling, p / 0.5] : [stumbling, lying, (p - 0.5) / 0.5]
  const e = k * k * (3 - 2 * k)
  const out = {} as Pose
  for (const j of Object.keys(a) as Joint[]) {
    out[j] = [a[j][0] + (b[j][0] - a[j][0]) * e, a[j][1] + (b[j][1] - a[j][1]) * e]
  }
  return out
}

export function SkeletonFigure() {
  const ref = useRef<HTMLDivElement>(null)
  const shouldAnimate = useScrollDownInView(ref, 0.4)
  const reduce = useReducedMotion()
  const [view, setView] = useState<View>('camera')
  const [fall, setFall] = useState(0)
  const touched = useRef(false)
  const stopAuto = useRef<() => void>(() => {})
  const sliderId = useId()
  const pose = poseAt(fall / 100)

  useEffect(() => {
    if (!shouldAnimate || touched.current) return
    if (reduce) {
      setFall(100)
      return
    }

    const controls = animate(0, 100, {
      duration: 3.2,
      ease: 'easeInOut',
      onUpdate: (value) => setFall(Math.round(value)),
    })
    stopAuto.current = () => controls.stop()

    return () => {
      controls.stop()
      stopAuto.current = () => {}
    }
  }, [shouldAnimate, reduce])

  const hip = [(pose.lHip[0] + pose.rHip[0]) / 2, (pose.lHip[1] + pose.rHip[1]) / 2]
  const torsoAngle = Math.round(Math.abs((Math.atan2(pose.neck[0] - hip[0], hip[1] - pose.neck[1]) * 180) / Math.PI))
  const camera = view === 'camera'

  return (
    <div ref={ref} className="flex flex-col gap-6">
      <SegmentedControl label="View" options={t.views} value={view} onChange={setView} />
      <div className="grid gap-6 md:grid-cols-[1fr_14rem] md:items-end">
        <svg
          viewBox="0 0 300 260"
          className="w-full max-w-md border border-paper-border bg-sheet"
          role="img"
          aria-label={`${camera ? 'Camera view with a blurred silhouette' : 'Skeleton-only view showing keypoints'}, ${fall}% from standing to falling.`}
        >
          {camera && (
            <g>
              <rect x={0} y={0} width={300} height={260} className="fill-sage-pale/60" />
              <g stroke="var(--sage)" strokeOpacity={0.4} strokeWidth={22} strokeLinecap="round">
                {bones.map(([a, b]) => (
                  <line key={`${a}-${b}`} x1={pose[a][0]} y1={pose[a][1]} x2={pose[b][0]} y2={pose[b][1]} />
                ))}
              </g>
              <circle cx={pose.head[0]} cy={pose.head[1]} r={19} fill="var(--sage)" fillOpacity={0.4} />
              <circle cx={pose.head[0]} cy={pose.head[1]} r={13} fill="var(--sheet)" stroke="var(--forest)" strokeDasharray="2 2" />
              <text x={pose.head[0]} y={pose.head[1] + 3} textAnchor="middle" className="fill-forest font-mono text-xs">
                {t.face}
              </text>
            </g>
          )}
          <line x1={20} y1={242} x2={280} y2={242} stroke="var(--sage)" strokeDasharray="3 4" />
          <g stroke="var(--cedar)" strokeWidth={1.5} strokeLinecap="round">
            {bones.map(([a, b]) => (
              <line key={`${a}-${b}`} x1={pose[a][0]} y1={pose[a][1]} x2={pose[b][0]} y2={pose[b][1]} />
            ))}
            <line x1={pose.neck[0]} y1={pose.neck[1]} x2={pose.head[0]} y2={pose.head[1]} />
          </g>
          {(Object.keys(pose) as Joint[]).map((j) => (
            <circle key={j} cx={pose[j][0]} cy={pose[j][1]} r={j === 'head' ? 4 : 3} fill="var(--forest)" stroke="var(--sheet)" strokeWidth={1} />
          ))}
          {!camera && (
            <text x={12} y={20} className="fill-forest font-mono text-xs uppercase tracking-[0.12em]">
              {t.stored}
            </text>
          )}
        </svg>

        <div className="flex flex-col gap-4">
          <label htmlFor={sliderId} className="label-mono">
            {t.slider}
          </label>
          <input
            id={sliderId}
            type="range"
            min={0}
            max={100}
            value={fall}
            onPointerDown={() => {
              touched.current = true
              stopAuto.current()
            }}
            onChange={(e) => {
              touched.current = true
              stopAuto.current()
              setFall(Number(e.target.value))
            }}
            className="w-full accent-[var(--forest)]"
            aria-valuetext={`${fall}% toward falling`}
          />
          <div className="flex justify-between font-mono text-xs text-forest">
            <span>{t.standing}</span>
            <span>{t.falling}</span>
          </div>
          <p className="border-t border-paper-border pt-3 font-mono text-[13px] text-cedar">
            Torso from vertical: <span className="tabular-nums">{torsoAngle}°</span>
          </p>
        </div>
      </div>
    </div>
  )
}
