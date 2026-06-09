'use client'

import { motion, useReducedMotion } from 'framer-motion'
import {
  SiFigma, SiUnity, SiAutodesk, SiMiro, SiCanva, SiPrezi, SiPadlet,
  SiOpenai, SiAnthropic, SiGithubcopilot, SiGooglegemini, SiElevenlabs,
} from 'react-icons/si'
import { useLanguage } from '../contexts/LanguageContext'

// Brand icon + color config for creative tools
const CREATIVE_ICONS: Record<string, { icon?: React.ReactNode; color: string; fallback?: string }> = {
  Figma:    { icon: <SiFigma />,    color: '#F24E1E' },
  Unity:    { icon: <SiUnity />,    color: '#CCCCCC' },
  Maya:     { icon: <SiAutodesk />, color: '#0696D7' },
  Arcweave: { fallback: 'AW',       color: '#F58533' },
  Miro:     { icon: <SiMiro />,     color: '#FFD02F' },
  Padlet:   { icon: <SiPadlet />,   color: '#FF4C4C' },
  Canva:    { icon: <SiCanva />,    color: '#00C4CC' },
  Prezi:    { icon: <SiPrezi />,    color: '#3181FF' },
  Gamma:    { fallback: 'Γ',        color: '#FF5C4D' },
}

const AI_ICONS: Record<string, { icon?: React.ReactNode; color: string; fallback?: string }> = {
  'ChatGPT':   { icon: <SiOpenai />,        color: '#10A37F' },
  'Claude':    { icon: <SiAnthropic />,     color: '#CC785C' },
  'Midjourney':{ fallback: 'MJ',            color: '#8E44AD' },
  'Copilot':   { icon: <SiGithubcopilot />, color: '#8957E5' },
  'Gemini':    { icon: <SiGooglegemini />,  color: '#4285F4' },
  'DALL·E':    { icon: <SiOpenai />,        color: '#10A37F' },
  'Runway':    { fallback: 'RW',            color: '#E8E8E8' },
  'ElevenLabs':{ icon: <SiElevenlabs />,    color: '#DDDDDD' },
  'Firefly':   { fallback: 'Ff',            color: '#FF3333' },
}

type Tool = { name: string; icon: string }

function ToolBadge({ tool, lookup }: { tool: Tool; lookup: Record<string, { icon?: React.ReactNode; color: string; fallback?: string }> }) {
  const cfg = lookup[tool.name] ?? { fallback: tool.name.slice(0, 2).toUpperCase(), color: '#9B6FD4' }
  return (
    <motion.div
      whileHover={{ scale: 1.08, y: -4 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className="flex items-center gap-3 px-5 py-3 rounded-2xl backdrop-blur-md bg-white/5 border border-white/10 hover:border-white/25 hover:bg-white/8 transition-colors cursor-default select-none shrink-0 w-40 group"
    >
      <span
        className="text-xl flex-shrink-0 transition-all duration-300 group-hover:drop-shadow-lg"
        style={{ color: cfg.color, filter: `drop-shadow(0 0 6px ${cfg.color}40)` }}
      >
        {cfg.icon ?? (
          <span className="text-sm font-bold" style={{ color: cfg.color }}>
            {cfg.fallback}
          </span>
        )}
      </span>
      <span className="text-sm font-medium text-gray-300 whitespace-nowrap truncate">{tool.name}</span>
    </motion.div>
  )
}

function Marquee({
  items,
  lookup,
  direction = 1,
  speed = 30,
}: {
  items: Tool[]
  lookup: Record<string, { icon?: React.ReactNode; color: string; fallback?: string }>
  direction?: 1 | -1
  speed?: number
}) {
  const reduced = useReducedMotion()
  const doubled = [...items, ...items, ...items]
  const totalWidth = items.length * 176

  return (
    <div className="overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, rgba(3,1,10,1), transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, rgba(3,1,10,1), transparent)' }} />
      <motion.div
        className="flex gap-4 w-max py-1"
        animate={reduced ? {} : { x: direction === 1 ? [-totalWidth, 0] : [0, -totalWidth] }}
        transition={{ duration: speed, repeat: Infinity, ease: 'linear', repeatType: 'loop' }}
      >
        {doubled.map((tool, i) => (
          <ToolBadge key={`${tool.name}-${i}`} tool={tool} lookup={lookup} />
        ))}
      </motion.div>
    </div>
  )
}

export default function Tools() {
  const { t } = useLanguage()
  const reduced = useReducedMotion()

  return (
    <section className="relative py-12 px-6 z-10 w-full overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute top-1/3 -left-32 w-[500px] h-[500px] rounded-full bg-fuchsia-600/10 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute bottom-1/4 -right-32 w-[400px] h-[400px] rounded-full bg-cyan-500/10 blur-[100px]" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <motion.span initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="text-violet-400 text-sm font-semibold uppercase tracking-widest">
            {t.tools.eyebrow}
          </motion.span>
          <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="text-4xl md:text-5xl font-bold text-white mt-2">
            {t.tools.heading}
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="text-gray-400 mt-4 max-w-xl mx-auto">
            {t.tools.subtitle}
          </motion.p>
        </motion.div>

        {/* Creative row */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.1 }} className="mb-10">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-fuchsia-400">{t.tools.creativeLabel}</span>
            <div className="flex-1 h-px bg-gradient-to-r from-fuchsia-500/40 to-transparent" />
          </div>
          <Marquee items={t.tools.creative} lookup={CREATIVE_ICONS} direction={1} speed={38} />
        </motion.div>

        {/* AI row */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.2 }}>
          <div className="flex items-center gap-3 mb-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">{t.tools.aiLabel}</span>
            <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/40 to-transparent" />
          </div>
          <Marquee items={t.tools.ai} lookup={AI_ICONS} direction={-1} speed={30} />
        </motion.div>
      </div>
    </section>
  )
}
