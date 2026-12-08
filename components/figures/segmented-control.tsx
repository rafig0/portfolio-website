'use client'

import { useRef } from 'react'
import { cn } from '@/lib/utils'

type Option<K extends string> = { key: K; label: string }

export function SegmentedControl<K extends string>({
  options,
  value,
  onChange,
  label,
  className,
}: {
  options: readonly Option<K>[]
  value: K
  onChange: (key: K) => void
  label: string
  className?: string
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next = index
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (index + 1) % options.length
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (index - 1 + options.length) % options.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = options.length - 1
    else return
    e.preventDefault()
    onChange(options[next].key)
    refs.current[next]?.focus()
  }

  return (
    <div role="radiogroup" aria-label={label} className={cn('inline-flex flex-wrap self-start border border-forest/60', className)}>
      {options.map((option, i) => {
        const checked = option.key === value
        return (
          <button
            key={option.key}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            onClick={() => onChange(option.key)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              'px-3.5 py-2 font-mono text-[13px] uppercase tracking-[0.12em] transition-colors',
              i > 0 && 'border-l border-forest/60',
              checked ? 'bg-cedar text-paper' : 'text-cedar hover:bg-sage-pale',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export function ToggleSwitch({
  label,
  pressed,
  onChange,
  onText,
  offText,
}: {
  label: string
  pressed: boolean
  onChange: (v: boolean) => void
  onText: string
  offText: string
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={() => onChange(!pressed)}
      className="inline-flex items-center gap-3 self-start border border-forest/60 px-3.5 py-2 font-mono text-[13px] uppercase tracking-[0.12em] text-cedar transition-colors hover:bg-sage-pale"
    >
      <span>{label}</span>
      <span aria-hidden="true" className={cn('relative h-3.5 w-7 border border-cedar transition-colors', pressed ? 'bg-cedar' : 'bg-transparent')}>
        <span
          className={cn(
            'absolute top-1/2 size-2 -translate-y-1/2 transition-[left,background-color] duration-200',
            pressed ? 'left-[calc(100%-0.6rem)] bg-paper' : 'left-0.5 bg-cedar',
          )}
        />
      </span>
      <span className="w-6 text-left">{pressed ? onText : offText}</span>
    </button>
  )
}
