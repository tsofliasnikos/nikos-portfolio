'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'

function RoleCycle({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2500)
    return () => clearInterval(t)
  }, [roles.length])

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={`${index}-${roles[index]}`}
        initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="inline-block text-violet-300 font-medium"
      >
        {roles[index]}
      </motion.span>
    </AnimatePresence>
  )
}

const NAME = 'Nikos'

export default function Hero() {
  const { t } = useLanguage()
  const reduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -120])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6, 1], [1, 0.4, 0])
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 0.92])

  const mx = useMotionValue(50)
  const my = useMotionValue(50)
  const smoothMx = useSpring(mx, { stiffness: 80, damping: 18, mass: 0.6 })
  const smoothMy = useSpring(my, { stiffness: 80, damping: 18, mass: 0.6 })
  const spotlight = useTransform<number, string>(
    [smoothMx, smoothMy],
    ([x, y]) =>
      `radial-gradient(600px circle at ${x}% ${y}%, rgba(139,92,246,0.18), transparent 60%)`
  )

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - rect.left) / rect.width) * 100)
    my.set(((e.clientY - rect.top) / rect.height) * 100)
  }

  return (
    <section
      ref={sectionRef}
      id="about"
      onMouseMove={handleMove}
      className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden"
    >
      <motion.div
        aria-hidden
        style={{ y: reduced ? 0 : bgY }}
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-gradient-radial from-violet-600/20 via-fuchsia-500/10 to-transparent blur-3xl"
      />
      <motion.div
        aria-hidden
        style={{ background: reduced ? 'transparent' : (spotlight as unknown as string) }}
        className="pointer-events-none absolute inset-0"
      />

      <motion.div
        style={{ y: reduced ? 0 : contentY, opacity: reduced ? 1 : contentOpacity }}
        className="max-w-5xl mx-auto z-10 relative w-full"
      >
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">

          {/* Left: text */}
          <div className="flex-1 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md bg-violet-500/10 border border-violet-500/30 text-violet-300 text-sm"
            >
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              {t.hero.badge}
            </motion.div>

            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4 leading-tight">
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="inline-block mr-3"
              >
                {t.hero.greeting}
              </motion.span>
              <span
                className="inline-block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent"
                style={{
                  backgroundSize: '200% 200%',
                  animation: reduced ? undefined : 'gradient-shift 6s ease-in-out infinite',
                }}
              >
                {NAME.split('').map((char, i) => (
                  <motion.span
                    key={`${char}-${i}`}
                    initial={{ opacity: 0, y: 40, rotateX: -90 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block"
                    style={{ transformOrigin: 'bottom' }}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="text-xl md:text-2xl text-gray-400 mb-8 h-8"
            >
              <RoleCycle roles={t.hero.roles} />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.85 }}
              className="text-gray-400 text-lg max-w-xl mb-12 leading-relaxed"
            >
              {t.hero.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.0 }}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(139,92,246,0.45)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="relative px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-full font-semibold text-sm transition-shadow overflow-hidden group"
              >
                <span className="relative z-10">{t.hero.viewWork}</span>
                <span
                  aria-hidden
                  className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, borderColor: 'rgba(255,255,255,0.5)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 backdrop-blur-md bg-white/5 border border-white/20 text-white rounded-full font-semibold text-sm hover:bg-white/10 transition-colors"
              >
                {t.hero.contact}
              </motion.button>
            </motion.div>
          </div>

          {/* Right: photo */}
          <motion.div
            style={reduced ? undefined : { y: photoY, scale: photoScale }}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex-shrink-0"
          >
            {/* Glow rings */}
            <motion.div
              aria-hidden
              animate={reduced ? {} : { rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-3 rounded-full bg-gradient-to-r from-violet-500/30 via-fuchsia-500/20 to-cyan-500/30 blur-md"
            />
            <motion.div
              aria-hidden
              animate={reduced ? {} : { rotate: -360 }}
              transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-1.5 rounded-full border border-violet-400/30"
              style={{ borderStyle: 'dashed' }}
            />

            {/* Photo frame */}
            <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-violet-500/40 shadow-[0_0_60px_rgba(139,92,246,0.35)]">
              <Image
                src="/nikos.png"
                alt="Nikolaos Tsoflias"
                fill
                className="object-cover object-top"
                priority
              />
              {/* Subtle gradient overlay */}
              <div
                aria-hidden
                className="absolute inset-0 rounded-full"
                style={{ background: 'radial-gradient(circle at 70% 20%, rgba(168,85,247,0.12), transparent 60%)' }}
              />
            </div>

            {/* Floating badge */}
            <motion.div
              animate={reduced ? {} : { y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-3 -right-3 px-3 py-1.5 rounded-full backdrop-blur-md bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-1.5 shadow-lg"
            >
              <span className="relative flex w-1.5 h-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
              </span>
              Open to work
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-16 flex justify-center"
          aria-hidden
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
            <motion.div
              animate={reduced ? {} : { y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
              className="w-1 h-2 bg-violet-400 rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
