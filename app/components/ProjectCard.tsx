'use client'

import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  type Variants,
} from 'framer-motion'

interface Project {
  title: string
  description: string
  tags: string[]
  gradient: string
  icon: string
  live: string
  github: string
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
}

const tagVariants: Variants = {
  hidden: { opacity: 0, y: 6, scale: 0.9 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.04, duration: 0.3 },
  }),
}

export default function ProjectCard({ project, className }: { project: Project; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const px = useMotionValue(50)
  const py = useMotionValue(50)

  const sRx = useSpring(rx, { stiffness: 180, damping: 18, mass: 0.4 })
  const sRy = useSpring(ry, { stiffness: 180, damping: 18, mass: 0.4 })
  const sPx = useSpring(px, { stiffness: 120, damping: 20 })
  const sPy = useSpring(py, { stiffness: 120, damping: 20 })

  const glow = useTransform<number, string>(
    [sPx, sPy],
    ([x, y]) =>
      `radial-gradient(260px circle at ${x}% ${y}%, rgba(168,85,247,0.22), transparent 65%)`
  )

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    ry.set(((x - cx) / cx) * 8)
    rx.set(-((y - cy) / cy) * 8)
    px.set((x / rect.width) * 100)
    py.set((y / rect.height) * 100)
  }

  const handleLeave = () => {
    rx.set(0)
    ry.set(0)
    px.set(50)
    py.set(50)
  }

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        reduced
          ? undefined
          : {
              rotateX: sRx,
              rotateY: sRy,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
      }
      whileHover={reduced ? undefined : { y: -6 }}
      className={`group relative rounded-2xl overflow-hidden backdrop-blur-md bg-white/5 border border-white/10 hover:border-white/20 transition-colors${className ? ' ' + className : ''}`}
    >
      <motion.div
        aria-hidden
        style={{ background: reduced ? 'transparent' : (glow as unknown as string) }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      <div className={`relative h-1.5 w-full bg-gradient-to-r ${project.gradient}`} />

      <div className="relative p-6">
        <motion.div
          className="text-3xl mb-4 inline-block"
          whileHover={reduced ? undefined : { rotate: [0, -8, 8, -4, 0], scale: 1.15 }}
          transition={{ duration: 0.6 }}
        >
          {project.icon}
        </motion.div>

        <h3 className="text-white font-semibold text-lg mb-2">{project.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4">{project.description}</p>

        <motion.div
          className="flex flex-wrap gap-2 mb-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-20px' }}
        >
          {project.tags.map((tag, i) => (
            <motion.span
              key={tag}
              custom={i}
              variants={tagVariants}
              whileHover={reduced ? undefined : { scale: 1.08, borderColor: 'rgba(168,85,247,0.6)' }}
              className="px-2.5 py-0.5 rounded-full text-xs bg-white/10 text-gray-300 border border-white/10"
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>

        <div className="flex gap-3">
          <motion.a
            href={project.live}
            whileHover={reduced ? undefined : { scale: 1.03 }}
            whileTap={reduced ? undefined : { scale: 0.97 }}
            className={`flex-1 text-center py-2 rounded-lg text-xs font-semibold bg-gradient-to-r ${project.gradient} text-white opacity-90 hover:opacity-100 transition-opacity`}
          >
            Live Demo
          </motion.a>
          <motion.a
            href={project.github}
            whileHover={reduced ? undefined : { scale: 1.03 }}
            whileTap={reduced ? undefined : { scale: 0.97 }}
            className="flex-1 text-center py-2 rounded-lg text-xs font-semibold border border-white/20 text-gray-300 hover:bg-white/10 transition-colors"
          >
            GitHub
          </motion.a>
        </div>
      </div>
    </motion.div>
  )
}
