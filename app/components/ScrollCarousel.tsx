'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

export default function ScrollCarousel({
  children,
  id,
  scrollHeight = '150vh',
}: {
  children: ReactNode
  id?: string
  scrollHeight?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })

  const opacity = useTransform(scrollYProgress, [0, 0.12, 0.88, 1], [0, 1, 1, 0])
  const scale   = useTransform(scrollYProgress, [0, 0.12, 0.88, 1], [0.94, 1, 1, 0.94])
  const y       = useTransform(scrollYProgress, [0, 0.12, 0.88, 1], ['3%', '0%', '0%', '-3%'])

  return (
    <div ref={ref} id={id} style={{ height: scrollHeight }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        <motion.div
          style={reduced ? undefined : { opacity, scale, y }}
          className="w-full"
        >
          {children}
        </motion.div>
      </div>
    </div>
  )
}
