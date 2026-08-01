import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Check, X } from 'lucide-react'

interface InfoDrawerProps {
  onClose: () => void
}

type View = 'menu' | 'contact'

const MENU_ITEMS = ['PROJECTS', 'BLOG', 'ABOUT', 'RESUME']

const inputClasses =
  'w-full border-b border-white/40 bg-transparent py-3 font-mono text-sm text-white placeholder:text-white/25 focus:border-[#CCFF00] focus:outline-none transition-colors'

export default function InfoDrawer({ onClose }: InfoDrawerProps) {
  const [view, setView] = useState<View>('menu')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const goBack = () => {
    if (view === 'contact') {
      setView('menu')
    } else {
      onClose()
    }
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <motion.aside
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 30, stiffness: 260 }}
      className="fixed inset-y-0 right-0 z-50 flex w-full flex-col border-l border-white/5 bg-[#333333] sm:max-w-xl md:max-w-2xl"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between bg-[#333333]/90 px-6 py-5 backdrop-blur-md">
        <button
          type="button"
          onClick={goBack}
          className="flex items-center gap-2 font-mono text-xs tracking-widest text-white/60 transition-colors hover:text-white"
          aria-label={view === 'contact' ? 'Back to menu' : 'Close menu'}
        >
          <ArrowLeft className="h-4 w-4" />
          {view === 'contact' ? 'BACK' : 'MENU'}
        </button>
        <span className="font-display text-sm uppercase tracking-[0.3em] text-white/40">
          Manuel Pernia
        </span>
        <button
          type="button"
          onClick={onClose}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-[#CCFF00] hover:text-[#CCFF00]"
          aria-label="Close menu"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-10 pt-4 sm:px-10">
        {view === 'menu' && (
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col"
          >
            {MENU_ITEMS.map((item, index) => (
              <li key={item}>
                <a
                  href="#top"
                  onClick={onClose}
                  className="group flex items-baseline justify-between border-b border-white/10 py-5 transition-colors"
                >
                  <span className="font-display text-3xl uppercase tracking-tight text-white transition-colors group-hover:text-[#CCFF00] sm:text-5xl">
                    {item}
                  </span>
                  <span className="font-mono text-xs text-white/40">
                    0{index + 1}
                  </span>
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => setView('contact')}
                className="group flex w-full items-baseline justify-between border-b border-white/10 py-5 text-left"
              >
                <span className="font-display text-3xl uppercase tracking-tight text-[#CCFF00] transition-transform group-hover:translate-x-2 sm:text-5xl">
                  Let&apos;s Work
                </span>
                <span className="font-mono text-xs text-white/40">05</span>
              </button>
            </li>
          </motion.ul>
        )}

        {view === 'contact' && (
          <motion.div
            key="contact"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="mb-2 font-display text-4xl uppercase tracking-tight sm:text-6xl">
              Let&apos;s <span className="text-[#CCFF00]">Work</span>
            </h2>
            <p className="mb-10 max-w-md font-sans text-sm leading-relaxed text-white/60">
              Tell me about your project. I&apos;ll get back to you within 48 hours.
            </p>

            {submitted ? (
              <div className="flex flex-col items-center gap-4 border border-[#CCFF00]/30 px-8 py-16 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#CCFF00] text-black">
                  <Check className="h-6 w-6" />
                </span>
                <p className="font-display text-2xl uppercase tracking-tight">
                  Request sent
                </p>
                <p className="font-sans text-sm text-white/60">
                  Thanks for reaching out — I&apos;ll be in touch soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-9">
                <div>
                  <label
                    htmlFor="drawer-name"
                    className="mb-2 block font-mono text-xs tracking-widest text-white/50"
                  >
                    NAME
                  </label>
                  <input
                    id="drawer-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label
                    htmlFor="drawer-email"
                    className="mb-2 block font-mono text-xs tracking-widest text-white/50"
                  >
                    EMAIL
                  </label>
                  <input
                    id="drawer-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@email.com"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label
                    htmlFor="drawer-budget"
                    className="mb-2 block font-mono text-xs tracking-widest text-white/50"
                  >
                    PROJECT TYPE
                  </label>
                  <select
                    id="drawer-budget"
                    name="budget"
                    defaultValue="Brand Identity"
                    className={`${inputClasses} cursor-pointer appearance-none bg-transparent`}
                  >
                    {['Brand Identity', 'Website Design', 'UI/UX Design', 'Art Direction', 'Something Else'].map(
                      (option) => (
                        <option key={option} className="bg-[#333333]">
                          {option}
                        </option>
                      ),
                    )}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="drawer-message"
                    className="mb-2 block font-mono text-xs tracking-widest text-white/50"
                  >
                    PROJECT DETAILS
                  </label>
                  <textarea
                    id="drawer-message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell me about your project, timeline and goals..."
                    className={`${inputClasses} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#CCFF00] py-4 font-display text-lg uppercase tracking-widest text-black transition-transform duration-300 hover:scale-[1.02]"
                >
                  Send Request
                </button>
              </form>
            )}
          </motion.div>
        )}
      </div>
    </motion.aside>
  )
}
