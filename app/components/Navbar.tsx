'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'

const SECTION_IDS = ['about', 'projects', 'skills', 'tools', 'chatbot', 'contact']

export default function Navbar() {
  const { t, lang, toggle } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState<string>('about')
  const reduced = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (sections.length === 0) return

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(visible.target.id)
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
    )
    sections.forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  const scrollTo = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <motion.nav
      initial={reduced ? false : { y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'backdrop-blur-xl bg-white/5 border-b border-white/10 shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.span
          className="text-xl font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent cursor-pointer relative"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Nikos.dev
          <motion.span
            aria-hidden
            className="absolute -inset-2 rounded-full bg-violet-500/20 blur-xl -z-10"
            animate={reduced ? {} : { opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.span>

        <ul className="hidden md:flex gap-1 relative">
          {t.nav.links.map((label, i) => {
            const id = SECTION_IDS[i]
            const isActive = active === id
            return (
              <li key={id} className="relative">
                <motion.a
                  href={`#${id}`}
                  onClick={(e) => { e.preventDefault(); scrollTo(id) }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.94 }}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors cursor-pointer block ${
                    isActive ? 'text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      aria-hidden
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-500/25 to-fuchsia-500/25 border border-violet-400/30"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </motion.a>
              </li>
            )
          })}
        </ul>

        <div className="hidden md:flex items-center gap-2">
          <motion.button
            onClick={toggle}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-3 py-1.5 rounded-full text-xs font-semibold border border-white/20 text-gray-300 hover:bg-white/10 transition-colors"
            aria-label="Toggle language"
          >
            {lang === 'en' ? 'ΕΛ' : 'EN'}
          </motion.button>
          <motion.a
            href="/cv.pdf"
            download
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border border-violet-500/50 text-violet-300 hover:bg-violet-500/20 transition-all duration-200"
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(139,92,246,0.35)' }}
            whileTap={{ scale: 0.95 }}
          >
            {t.nav.downloadCV}
          </motion.a>
        </div>

        <button
          type="button"
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen ? 'true' : 'false'}
        >
          <div className="space-y-1.5">
            <span className={`block h-0.5 w-6 bg-white transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-0.5 w-6 bg-white transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-6 bg-white transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden backdrop-blur-xl bg-black/60 border-t border-white/10 px-6 pb-4 overflow-hidden"
          >
            {t.nav.links.map((label, i) => {
              const id = SECTION_IDS[i]
              const isActive = active === id
              return (
                <motion.a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => { e.preventDefault(); scrollTo(id) }}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.25 }}
                  className={`py-3 block border-b border-white/5 ${
                    isActive ? 'text-white' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {isActive && <span className="text-violet-400 mr-2">›</span>}
                  {label}
                </motion.a>
              )
            })}
            <div className="flex items-center gap-3 mt-4">
              <button
                type="button"
                onClick={toggle}
                className="px-3 py-1.5 rounded-full text-xs font-semibold border border-white/20 text-gray-300"
              >
                {lang === 'en' ? 'ΕΛ' : 'EN'}
              </button>
              <motion.a
                href="/cv.pdf"
                download
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 + t.nav.links.length * 0.05, duration: 0.25 }}
                className="text-violet-300 text-sm"
              >
                {t.nav.downloadCV}
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
