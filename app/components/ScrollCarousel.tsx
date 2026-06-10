'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

export default function ScrollCarousel({
  children,
  id,
  scrollHeight = '250vh',
}: {
  children: ReactNode
  id?: string
  scrollHeight?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })

  // explosion: near-zero → massive overshoot → settle | implosion on exit
  const scale      = useTransform(scrollYProgress, [0, 0.10, 0.20, 0.82, 1], [0.001, 1.55, 1, 1, 0.001])
  const opacity    = useTransform(scrollYProgress, [0, 0.08, 0.82, 1], [0, 1, 1, 0])
  const rotate     = useTransform(scrollYProgress, [0, 0.14, 0.82, 1], [-28, 0, 0, 28])
  const blurPx     = useTransform(scrollYProgress, [0, 0.16, 0.82, 1], [80, 0, 0, 80])
  const brightness = useTransform(scrollYProgress, [0, 0.10, 0.22, 0.82, 1], [6, 2.5, 1, 1, 6])
  const filter     = useTransform(
    [blurPx, brightness] as const,
    ([b, br]: number[]) => `blur(${b}px) brightness(${br})`
  )

  return (
    <div ref={ref} id={id} style={{ height: scrollHeight }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        <motion.div
          style={reduced ? undefined : { opacity, scale, rotate, filter }}
          className="w-full"
        >
          {children}
        </motion.div>
      </div>
    </div>
  )
}
