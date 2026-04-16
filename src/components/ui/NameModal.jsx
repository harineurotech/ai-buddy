import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function NameModal({ open, onSave }) {
  const [name, setName] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedName = name.trim()
    if (!trimmedName) {
      return
    }
    onSave(trimmedName)
    setName('')
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(44,44,44,0.28)] px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="w-full max-w-sm rounded-[28px] bg-white p-6 shadow-[0_20px_50px_rgba(142,98,54,0.18)]"
            initial={{ y: 16, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.96 }}
          >
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-[var(--world-3-orange)]">
              Buddy wants to meet you
            </p>
            <h2 className="mt-3 font-display text-3xl text-[var(--text-primary)]">
              What is your name?
            </h2>
            <p className="mt-2 text-base text-[var(--text-soft)]">
              Buddy will remember you the next time you visit.
            </p>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <label className="block">
                <span className="sr-only">Your name</span>
                <input
                  aria-label="What is your name?"
                  className="min-h-12 w-full rounded-[24px] border border-[rgba(44,44,44,0.12)] bg-[var(--bg-warm)] px-4 py-3 text-lg text-[var(--text-primary)] outline-none transition focus:border-[var(--world-2-electric)] focus:ring-4 focus:ring-[rgba(91,127,255,0.16)]"
                  maxLength={24}
                  placeholder="Type your name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </label>

              <button
                type="submit"
                className="min-h-12 w-full rounded-[24px] bg-[var(--world-1-green)] px-5 py-3 font-body text-lg font-bold text-white shadow-[0_10px_24px_rgba(76,175,125,0.28)] transition hover:scale-[1.01] active:scale-[0.99]"
              >
                Start with Buddy
              </button>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export default NameModal
