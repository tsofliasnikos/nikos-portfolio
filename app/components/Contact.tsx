'use client'

import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, type Variants } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'

const socials = [
  { key: 'Facebook',  href: 'https://www.facebook.com/tsofliasnikos/', icon: '📘' },
  { key: 'LinkedIn',  href: 'https://www.linkedin.com/feed/',           icon: '🔗' },
  { key: 'Instagram', href: 'https://www.instagram.com/tsofliasnikos/', icon: '📸' },
]

const infoContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}
const infoItem: Variants = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
}

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-gray-400 text-xs uppercase tracking-wide block mb-1.5">{label}</label>
      {children}
    </div>
  )
}

export default function Contact() {
  const { t } = useLanguage()
  const reduced = useReducedMotion()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  const fieldGlow = (name: string) =>
    !reduced && focusedField === name
      ? { boxShadow: '0 0 0 2px rgba(168,85,247,0.45)' }
      : { boxShadow: '0 0 0 0 rgba(168,85,247,0)' }

  const infoItems = [
    { icon: '✉️', label: t.contact.labels.email,       value: 'tsofliasnikos@gmail.com' },
    { icon: '🏫', label: t.contact.labels.emailSchool, value: 'ntsoflias@sch.gr' },
    { icon: '📞', label: t.contact.labels.phone,       value: '6972 696 458 · 6946 810 877' },
    { icon: '📍', label: t.contact.labels.location,    value: t.contact.values.location },
    { icon: '💼', label: t.contact.labels.status,      value: t.contact.values.status },
  ]

  return (
    <section className="relative py-12 px-6 z-10 w-full overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute top-1/3 -left-40 w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-[130px]" />
      <div aria-hidden className="pointer-events-none absolute bottom-1/3 -right-40 w-[420px] h-[420px] rounded-full bg-fuchsia-500/10 blur-[110px]" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <span className="text-violet-400 text-sm font-semibold uppercase tracking-widest">{t.contact.eyebrow}</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">{t.contact.heading}</h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">{t.contact.subtitle}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.div
            variants={infoContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {infoItems.map((item) => (
              <motion.div key={item.label} variants={infoItem} className="flex gap-4 items-start">
                <motion.div
                  whileHover={reduced ? undefined : { scale: 1.15, rotate: [0, -8, 8, 0] }}
                  transition={{ duration: 0.5 }}
                  className="w-10 h-10 rounded-xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center text-lg flex-shrink-0"
                >
                  {item.icon}
                </motion.div>
                <div>
                  <p className="text-gray-500 text-xs uppercase tracking-wide">{item.label}</p>
                  <p className="text-white font-medium mt-0.5">{item.value}</p>
                </div>
              </motion.div>
            ))}

            <motion.a
              variants={infoItem}
              href="/cv.pdf"
              download
              whileHover={reduced ? undefined : { scale: 1.03, boxShadow: '0 0 30px rgba(139,92,246,0.4)' }}
              whileTap={reduced ? undefined : { scale: 0.97 }}
              className="relative overflow-hidden flex items-center justify-center gap-3 w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold text-sm mt-2 group"
            >
              <motion.span
                animate={reduced ? {} : { y: [0, 3, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                ⬇️
              </motion.span>
              {t.contact.downloadCV}
              <span
                aria-hidden
                className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
            </motion.a>

            <motion.div variants={infoItem} className="flex gap-3 pt-1">
              {socials.map((s) => (
                <motion.a
                  key={s.key}
                  href={s.href}
                  whileHover={reduced ? undefined : { y: -4, backgroundColor: 'rgba(139,92,246,0.18)', borderColor: 'rgba(168,85,247,0.5)' }}
                  whileTap={reduced ? undefined : { scale: 0.95 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white text-sm"
                >
                  {s.icon} {s.key}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="space-y-3 rounded-2xl backdrop-blur-md bg-white/5 border border-white/10 p-5"
          >
            <AnimatePresence>
              {sent && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-sm"
                >
                  <motion.svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <motion.path d="M5 13l4 4L19 7" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, ease: 'easeOut' }} />
                  </motion.svg>
                  {t.contact.form.success}
                </motion.div>
              )}
            </AnimatePresence>

            <FormField label={t.contact.form.name}>
              <motion.input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} onFocus={() => setFocusedField('name')} onBlur={() => setFocusedField(null)} animate={fieldGlow('name')} transition={{ duration: 0.25 }} className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-violet-500/60" placeholder={t.contact.form.namePlaceholder} />
            </FormField>
            <FormField label={t.contact.form.email}>
              <motion.input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} onFocus={() => setFocusedField('email')} onBlur={() => setFocusedField(null)} animate={fieldGlow('email')} transition={{ duration: 0.25 }} className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-violet-500/60" placeholder={t.contact.form.emailPlaceholder} />
            </FormField>
            <FormField label={t.contact.form.message}>
              <motion.textarea required rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} onFocus={() => setFocusedField('message')} onBlur={() => setFocusedField(null)} animate={fieldGlow('message')} transition={{ duration: 0.25 }} className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-violet-500/60 resize-none" placeholder={t.contact.form.messagePlaceholder} />
            </FormField>

            <motion.button
              whileHover={reduced ? undefined : { scale: 1.02, boxShadow: '0 0 30px rgba(168,85,247,0.45)' }}
              whileTap={reduced ? undefined : { scale: 0.98 }}
              type="submit"
              className="relative overflow-hidden w-full py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-xl font-semibold text-sm group"
            >
              <span className="relative z-10 inline-flex items-center justify-center gap-2">
                {t.contact.form.send}
                <motion.span animate={reduced ? {} : { x: [0, 4, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}>→</motion.span>
              </span>
              <span aria-hidden className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </motion.button>
          </motion.form>
        </div>

        <div className="text-center mt-8 text-gray-600 text-sm">
          <p>{t.contact.footer.replace('{year}', String(new Date().getFullYear()))}</p>
        </div>
      </div>
    </section>
  )
}
