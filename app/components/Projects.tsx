'use client'

import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'
import { useLanguage } from '../contexts/LanguageContext'

const projectBase = [
  { tags: ['Canva', 'Layout Design', 'Typography', 'Visual Design'],          gradient: 'from-cyan-400 to-blue-500',       icon: '🎨', live: '#', github: '#' },
  { tags: ['Unity', 'XR Toolkit', 'VR', 'Medieval Village'],                  gradient: 'from-violet-500 to-purple-700',   icon: '🥽', live: '#', github: '#' },
  { tags: ['3D Modeling', 'PBR Materials', 'Rendering', 'Lighting'],           gradient: 'from-amber-500 to-orange-600',    icon: '♟️', live: '#', github: '#' },
  { tags: ['3D Visualization', 'Depth of Field', 'Composition', 'Rendering'], gradient: 'from-emerald-500 to-teal-600',    icon: '🎬', live: '#', github: '#' },
  { tags: ['Prezi', 'Non-linear Nav', 'Dynamic Zoom', 'Storytelling'],         gradient: 'from-rose-500 to-pink-600',       icon: '🌀', live: '#', github: '#' },
  { tags: ['Arcweave', 'Narrative Design', 'Google Gemini', 'AI Images'],      gradient: 'from-fuchsia-500 to-violet-600',  icon: '📖', live: '#', github: '#' },
  { tags: ['Figma', 'Wireframing', 'Moodboard', 'Prototyping'],                gradient: 'from-sky-500 to-indigo-600',      icon: '🖥️', live: '#', github: '#' },
  { tags: ['WordPress', 'blogs.sch.gr', 'CMS', 'ICS Calendar', 'Documentor'], gradient: 'from-blue-500 to-cyan-600',        icon: '📝', live: '#', github: '#' },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}

export default function Projects() {
  const { t } = useLanguage()

  const projects = projectBase.map((base, i) => ({
    ...base,
    title: t.projects.items[i].title,
    description: t.projects.items[i].description,
  }))

  return (
    <section className="relative py-12 px-6 z-10 w-full">
      {/* Decorative blobs */}
      <div aria-hidden className="pointer-events-none absolute top-0 -left-32 w-[400px] h-[400px] rounded-full bg-violet-600/10 blur-[100px]" />
      <div aria-hidden className="pointer-events-none absolute bottom-0 -right-32 w-[350px] h-[350px] rounded-full bg-fuchsia-500/10 blur-[100px]" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-violet-400 text-sm font-semibold uppercase tracking-widest"
          >
            {t.projects.eyebrow}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mt-2"
          >
            {t.projects.heading}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 mt-3 max-w-xl mx-auto"
          >
            {t.projects.subtitle}
          </motion.p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
