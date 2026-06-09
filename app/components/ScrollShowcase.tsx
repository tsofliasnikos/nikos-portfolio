'use client'

import { useRef } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'

function FrameLayer({
  progress,
  start,
  end,
  children,
}: {
  progress: MotionValue<number>
  start: number
  end: number
  children: React.ReactNode
}) {
  const mid = (start + end) / 2
  const fadeIn = mid - (mid - start) * 0.6
  const fadeOut = mid + (end - mid) * 0.6
  const opacity = useTransform(progress, [start, fadeIn, fadeOut, end], [0, 1, 1, 0])
  const y = useTransform(progress, [start, end], [40, -40])

  return (
    <motion.div style={{ opacity, y }} className="absolute inset-0 flex items-center justify-center p-6">
      {children}
    </motion.div>
  )
}

const FRAME_GLYPHS = ['🎓', '📜', '📚', '🌐', '🤖']
const FRAME_ACCENTS = [
  'from-violet-500 to-fuchsia-500',
  'from-cyan-500 to-blue-500',
  'from-emerald-500 to-teal-500',
  'from-amber-500 to-orange-500',
  'from-rose-500 to-pink-500',
]

export default function ScrollShowcase() {
  const { t } = useLanguage()
  const reduced = useReducedMotion()
  const ref = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%'])
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.25, 1.1])
  const gridY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const gridRotate = useTransform(scrollYProgress, [0, 1], [-2, 2])
  const phoneScale = useTransform(scrollYProgress, [0.05, 0.35, 0.75, 1], [0.7, 1, 1, 0.85])
  const phoneRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-10, 0, 8])
  const phoneY = useTransform(scrollYProgress, [0, 0.5, 1], ['8%', '0%', '-12%'])
  const phoneOpacity = useTransform(scrollYProgress, [0, 0.08, 0.85, 1], [0, 1, 1, 0])
  const headingX = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], ['-10%', '0%', '0%', '-15%'])
  const headingOpacity = useTransform(scrollYProgress, [0, 0.15, 0.7, 0.9], [0, 1, 1, 0])
  const progressBarScale = useTransform(scrollYProgress, [0.1, 0.9], [0, 1])

  return (
    <section ref={ref} aria-label="Showcase" className="relative h-[250vh] z-10">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center">
        <motion.div
          aria-hidden
          style={reduced ? undefined : { y: bgY, scale: bgScale }}
          className="absolute inset-0 pointer-events-none"
        >
          <div className="absolute top-1/4 left-1/4 w-[480px] h-[480px] rounded-full bg-violet-600/20 blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[420px] h-[420px] rounded-full bg-cyan-500/15 blur-[120px]" />
          <div className="absolute top-1/2 right-1/3 w-[320px] h-[320px] rounded-full bg-fuchsia-500/15 blur-[100px]" />
        </motion.div>

        <motion.div
          aria-hidden
          style={reduced ? undefined : { y: gridY, rotate: gridRotate }}
          className="absolute inset-0 pointer-events-none opacity-30"
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(rgba(168,85,247,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.18) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
              maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
            }}
          />
        </motion.div>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <motion.div style={reduced ? undefined : { x: headingX, opacity: headingOpacity }}>
            <span className="text-violet-400 text-sm font-semibold uppercase tracking-widest">
              {t.showcase.eyebrow}
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-white mt-2 leading-tight">
              {t.showcase.heading}{' '}
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                {t.showcase.headingAccent}
              </span>
            </h2>
            <p className="text-gray-400 mt-5 text-lg max-w-md leading-relaxed">
              {t.showcase.subtitle}
            </p>

            <div className="mt-8 w-48 h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                style={{ scaleX: reduced ? 1 : progressBarScale, transformOrigin: '0% 50%' }}
                className="h-full w-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400"
              />
            </div>
          </motion.div>

          <div className="flex justify-center md:justify-end">
            <motion.div
              style={
                reduced
                  ? undefined
                  : { scale: phoneScale, rotate: phoneRotate, y: phoneY, opacity: phoneOpacity }
              }
              className="relative w-[280px] h-[560px] rounded-[44px] border-[10px] border-white/10 bg-gradient-to-br from-[#15101f] to-[#1a0a2e] overflow-hidden shadow-[0_30px_80px_-20px_rgba(168,85,247,0.5)]"
            >
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-full z-20" />
              <div
                aria-hidden
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(circle at 50% 30%, rgba(168,85,247,0.25), transparent 60%)' }}
              />

              {t.showcase.frames.map((frame, i) => {
                const ranges: [number, number][] = [[0.05, 0.25], [0.22, 0.42], [0.39, 0.59], [0.56, 0.76], [0.73, 0.95]]
                return (
                  <FrameLayer key={i} progress={scrollYProgress} start={ranges[i][0]} end={ranges[i][1]}>
                    <div className="text-center">
                      <div className="text-5xl mb-6">{FRAME_GLYPHS[i]}</div>
                      <div
                        className={`inline-block px-3 py-1 mb-4 text-[10px] font-semibold uppercase tracking-widest rounded-full bg-gradient-to-r ${FRAME_ACCENTS[i]} bg-clip-text text-transparent border border-white/15`}
                      >
                        {frame.eyebrow}
                      </div>
                      <h3 className="text-white text-2xl font-bold mb-3">{frame.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed max-w-[200px] mx-auto">{frame.body}</p>
                    </div>
                  </FrameLayer>
                )
              })}

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-24 h-1 bg-white/30 rounded-full" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
