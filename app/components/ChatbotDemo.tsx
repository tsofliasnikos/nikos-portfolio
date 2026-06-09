'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion, type Variants } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

function getResponse(input: string, responses: Record<string, string>): string {
  const lower = input.toLowerCase()
  if (lower.match(/skill|stack|tech|language|framework|δεξιότητ|τεχνολογ/)) return responses.skills
  if (lower.match(/project|built|portfolio|work|έργ/)) return responses.projects
  if (lower.match(/experience|years|job|career|εμπειρ|χρόν|καριέρ/)) return responses.experience
  if (lower.match(/contact|email|reach|message|επικοινων|μήνυμ/)) return responses.contact
  if (lower.match(/hire|available|freelance|opportunity|διαθέσιμ|ευκαιρ/)) return responses.hire
  if (lower.match(/cv|resume|download|βιογραφ|κατέβ/)) return responses.cv
  return responses.default
}

const userBubble: Variants = {
  hidden: { opacity: 0, x: 24, scale: 0.9 },
  show: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.32, ease: [0.16, 1, 0.3, 1] } },
}
const assistantBubble: Variants = {
  hidden: { opacity: 0, x: -24, scale: 0.9 },
  show: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.32, ease: [0.16, 1, 0.3, 1] } },
}

export default function ChatbotDemo() {
  const { t, lang } = useLanguage()
  const reduced = useReducedMotion()
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: t.chatbot.responses.default },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [focused, setFocused] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMessages([{ role: 'assistant', content: t.chatbot.responses.default }])
  }, [lang]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (messages.length > 1 || typing) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, typing])

  const send = (text: string) => {
    if (!text.trim() || typing) return
    const userMsg: Message = { role: 'user', content: text.trim() }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'assistant', content: getResponse(text, t.chatbot.responses) }])
      setTyping(false)
    }, 900 + Math.random() * 400)
  }

  return (
    <section className="relative py-10 px-6 z-10 w-full overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute top-1/4 -left-32 w-[420px] h-[420px] rounded-full bg-violet-600/10 blur-[110px]" />
      <div aria-hidden className="pointer-events-none absolute bottom-1/4 -right-32 w-[380px] h-[380px] rounded-full bg-fuchsia-500/10 blur-[100px]" />

      <div className="max-w-3xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <span className="text-violet-400 text-sm font-semibold uppercase tracking-widest">{t.chatbot.eyebrow}</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">{t.chatbot.heading}</h2>
          <p className="text-gray-400 mt-3">{t.chatbot.subtitle}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 overflow-hidden shadow-2xl shadow-violet-900/20"
        >
          <motion.div
            aria-hidden
            animate={
              reduced ? {} : focused
                ? { boxShadow: '0 0 0 1px rgba(168,85,247,0.5), 0 0 40px rgba(168,85,247,0.25)' }
                : { boxShadow: '0 0 0 0 rgba(168,85,247,0)' }
            }
            transition={{ duration: 0.35 }}
            className="pointer-events-none absolute inset-0 rounded-2xl"
          />

          <div className="relative flex items-center gap-3 px-5 py-3 border-b border-white/10 bg-white/5">
            <motion.div
              animate={reduced ? {} : { rotate: [0, 0, -8, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-sm"
            >
              🤖
            </motion.div>
            <div>
              <p className="text-white text-sm font-semibold">{t.chatbot.assistantName}</p>
              <p className="text-emerald-400 text-xs flex items-center gap-1">
                <span className="relative flex w-1.5 h-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                </span>
                {t.chatbot.online}
              </p>
            </div>
          </div>

          <div className="relative h-56 overflow-y-auto p-4 space-y-3 scrollbar-thin">
            <AnimatePresence initial={false}>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  variants={msg.role === 'user' ? userBubble : assistantBubble}
                  initial="hidden"
                  animate="show"
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-br-sm shadow-lg shadow-violet-900/30'
                        : 'bg-white/10 text-gray-200 rounded-bl-sm border border-white/10'
                    }`}
                    dangerouslySetInnerHTML={{
                      __html: msg.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'),
                    }}
                  />
                </motion.div>
              ))}
            </AnimatePresence>

            <AnimatePresence>
              {typing && (
                <motion.div
                  key="typing"
                  initial={{ opacity: 0, x: -20, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex justify-start"
                >
                  <div className="bg-white/10 border border-white/10 px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="w-1.5 h-1.5 bg-violet-300 rounded-full"
                        animate={reduced ? {} : { y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
                        transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15, ease: 'easeInOut' }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={bottomRef} />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="px-4 pb-2 flex gap-2 flex-wrap"
          >
            {t.chatbot.suggestions.map((s, i) => (
              <motion.button
                key={s}
                type="button"
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.08, duration: 0.35 }}
                whileHover={reduced ? undefined : { scale: 1.05, backgroundColor: 'rgba(139,92,246,0.25)' }}
                whileTap={reduced ? undefined : { scale: 0.95 }}
                onClick={() => send(s)}
                className="text-xs px-3 py-1.5 rounded-full border border-violet-500/40 text-violet-300 transition-colors"
              >
                {s}
              </motion.button>
            ))}
          </motion.div>

          <div className="p-4 border-t border-white/10 flex gap-3">
            <motion.input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send(input)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder={t.chatbot.placeholder}
              animate={
                reduced ? {} : focused
                  ? { boxShadow: '0 0 0 2px rgba(168,85,247,0.45)' }
                  : { boxShadow: '0 0 0 0px rgba(168,85,247,0)' }
              }
              transition={{ duration: 0.25 }}
              className="flex-1 bg-white/10 border border-white/10 rounded-full px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-violet-500/50"
            />
            <motion.button
              type="button"
              whileHover={reduced ? undefined : { scale: 1.1, rotate: -8 }}
              whileTap={reduced ? undefined : { scale: 0.9, rotate: 0 }}
              animate={
                input.trim() && !typing && !reduced
                  ? { boxShadow: '0 0 20px rgba(168,85,247,0.5)' }
                  : { boxShadow: '0 0 0px rgba(168,85,247,0)' }
              }
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              onClick={() => send(input)}
              disabled={!input.trim() || typing}
              aria-label="Send message"
              className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center text-white disabled:opacity-40"
            >
              ↑
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
