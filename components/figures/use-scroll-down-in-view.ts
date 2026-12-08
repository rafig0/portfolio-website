'use client'

import { useInView } from 'motion/react'
import { useEffect, useState, type RefObject } from 'react'

export function useScrollDownInView(ref: RefObject<HTMLElement | null>, amount: number) {
  const inView = useInView(ref, { amount })
  const [isScrollingDown, setIsScrollingDown] = useState(false)
  const [triggered, setTriggered] = useState(false)

  useEffect(() => {
    let previousY = window.scrollY
    const handleScroll = () => {
      const currentY = window.scrollY
      setIsScrollingDown(currentY > previousY)
      previousY = currentY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (inView && isScrollingDown) setTriggered(true)
  }, [inView, isScrollingDown])

  return triggered
}
