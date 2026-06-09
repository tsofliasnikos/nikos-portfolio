'use client'

import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  animate,
  type Variants,
} from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'

const skillGroupBase = [
  {
    icon: '🎨',
    color: 'violet',
    skills: [
      { name: 'React / Next.js', level: 92 },
      { name: 'TypeScript', level: 88 },
      { name: 'TailwindCSS', level: 95 },
      { name: 'Framer Motion', level: 80 },
    ],
  },
  {
    icon: '⚙️',
    color: 'cyan',
    skills: [
      { name: 'Node.js / Express', level: 85 },
      { name: 'PostgreSQL', level: 78 },
      { name: 'Prisma ORM', level: 82 },
      { name: 'REST / GraphQL', level: 80 },
    ],
  },
  {
    icon: '🛠️',
    color: 'emerald',
    skills: [
      { name: 'Git / GitHub', level: 90 },
      { name: 'Docker', level: 70 },
      { name: 'CI/CD (GitHub Actions)', level: 75 },
      { name: 'AI APIs (Claude, OpenAI)', level: 85 },
    ],
  },
]

const colorMap: Record<string, string> = {
  violet:  'from-violet-500 to-fuchsia-500',
  cyan:    'from-cyan-500 to-blue-500',
  emerald: 'from-emerald-500 to-teal-500',
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
}

function AnimatedPercent({ value, inView, delay }: { value: number; inView: boolean; delay: number }) {
  const mv = useMotionValue(0)
  const [display, setDisplay] = useState(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!inView) return
    if (reduced) { setDisplay(value); return }
    const controls = animate(mv, value, {
      duration: 1.1,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    })
    return () => controls.stop()
  }, [inView, value, delay, mv, reduced])

  return <span className="tabular-nums">{display}%</span>
}

function SkillBar({ skill, color, delay, inView }: { skill: { name: string; level: number }; color: string; delay: number; inView: boolean }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1.5">
        <span className="text-gray-300">{skill.name}</span>
        <span className="text-gray-500"><AnimatedPercent value={skill.level} inView={inView} delay={delay} /></span>
      </div>
      <div className="relative h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
          className={`relative h-full rounded-full bg-gradient-to-r ${colorMap[color]}`}
        >
          {inView && <span aria-hidden className="shimmer-overlay rounded-full" />}
        </motion.div>
      </div>
    </div>
  )
}

export default function Skills() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-15% 0px' })
  const reduced = useReducedMotion()

  const skillGroups = skillGroupBase.map((g, i) => ({ ...g, category: t.skills.categories[i] }))

  const tilt = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(900px) rotateX(${-py * 4}deg) rotateY(${px * 4}deg)`
  }
  const reset = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)'
  }

  return (
    <section ref={sectionRef} className="relative py-12 px-6 z-10 w-full overflow-hidden">
      {/* Decorative blobs */}
      <div aria-hidden className="pointer-events-none absolute top-1/4 -right-40 w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute bottom-1/4 -left-40 w-[400px] h-[400px] rounded-full bg-cyan-500/8 blur-[100px]" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <span className="text-violet-400 text-sm font-semibold uppercase tracking-widest">{t.skills.eyebrow}</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">{t.skills.heading}</h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">{t.skills.subtitle}</p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              custom={gi}
              variants={cardVariants}
              onMouseMove={tilt}
              onMouseLeave={reset}
              style={{ transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)', willChange: 'transform' }}
              className="rounded-2xl backdrop-blur-md bg-white/5 border border-white/10 p-6 hover:border-white/20"
            >
              <div className="flex items-center gap-3 mb-5">
                <motion.span
                  className="text-2xl inline-block"
                  whileHover={reduced ? undefined : { rotate: [0, -12, 12, 0], scale: 1.15 }}
                  transition={{ duration: 0.5 }}
                >
                  {group.icon}
                </motion.span>
                <h3 className="text-white font-semibold text-lg">{group.category}</h3>
              </div>
              <div className="space-y-4">
                {group.skills.map((skill, si) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    color={group.color}
                    delay={gi * 0.15 + si * 0.1 + 0.2}
                    inView={inView}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
