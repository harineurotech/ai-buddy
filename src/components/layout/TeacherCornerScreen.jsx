import { useState } from 'react'
import { KeyRound, ShieldCheck } from 'lucide-react'

function TeacherCornerScreen() {
  const [pin, setPin] = useState('')
  const [unlocked, setUnlocked] = useState(false)

  const handleUnlock = (event) => {
    event.preventDefault()
    if (pin === '1234') {
      setUnlocked(true)
    }
  }

  return (
    <section className="mt-2 rounded-[32px] bg-white p-6 shadow-[0_20px_50px_rgba(142,98,54,0.12)]">
      <div className="inline-flex items-center gap-2 rounded-full bg-[rgba(231,76,60,0.12)] px-3 py-1 text-sm font-bold text-[var(--world-5-red)]">
        <ShieldCheck size={16} />
        Teacher Corner
      </div>
      <h1 className="mt-4 font-display text-4xl leading-tight">A calm place for grown-ups.</h1>
      <p className="mt-3 text-base text-[var(--text-soft)]">
        Use the simple PIN to view progress and book-bridge tools.
      </p>

      {!unlocked ? (
        <form className="mt-6 space-y-4" onSubmit={handleUnlock}>
          <label className="block">
            <span className="mb-2 inline-flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
              <KeyRound size={16} />
              Enter 4-digit PIN
            </span>
            <input
              aria-label="Teacher Corner PIN"
              className="min-h-12 w-full rounded-[24px] border border-[rgba(44,44,44,0.12)] bg-[var(--bg-warm)] px-4 py-3 text-lg tracking-[0.35em] text-[var(--text-primary)] outline-none transition focus:border-[var(--world-2-electric)] focus:ring-4 focus:ring-[rgba(91,127,255,0.16)]"
              inputMode="numeric"
              maxLength={4}
              placeholder="1234"
              value={pin}
              onChange={(event) => setPin(event.target.value.replace(/\D/g, ''))}
            />
          </label>
          <button
            type="submit"
            className="min-h-12 w-full rounded-[24px] bg-[var(--world-5-red)] px-5 py-3 text-lg font-bold text-white shadow-[0_12px_24px_rgba(231,76,60,0.22)]"
          >
            Unlock Corner
          </button>
          <p className="text-sm text-[var(--text-soft)]">Default PIN: 1234</p>
        </form>
      ) : (
        <div className="mt-6 rounded-[28px] bg-[var(--bg-warm)] p-5">
          <p className="text-lg font-bold text-[var(--text-primary)]">Teacher Corner unlocked</p>
          <p className="mt-2 text-sm text-[var(--text-soft)]">
            Progress cards, chapter links, and printable activity helpers will live here next.
          </p>
        </div>
      )}
    </section>
  )
}

export default TeacherCornerScreen
