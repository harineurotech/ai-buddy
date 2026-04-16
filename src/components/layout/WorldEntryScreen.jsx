import { ArrowRight, BookOpenText, Sparkles, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import BuddyRobot from '../buddy/BuddyRobot'

function WorldEntryScreen() {
  return (
    <section className="mt-2 space-y-5">
      <div className="rounded-[32px] bg-white px-5 pb-6 pt-6 shadow-[0_20px_50px_rgba(142,98,54,0.12)]">
        <div className="inline-flex items-center gap-2 rounded-full bg-[rgba(76,175,125,0.14)] px-3 py-1 text-sm font-bold text-[var(--world-1-green)]">
          <Sparkles size={16} />
          World 1 unlocked
        </div>

        <div className="mt-4 flex flex-col items-center text-center">
          <BuddyRobot />
          <h1 className="mt-1 font-display text-4xl leading-tight text-[var(--text-primary)]">
            Pattern Zoo
          </h1>
          <p className="mt-3 text-lg font-bold text-[var(--text-primary)]">
            Buddy wants help spotting patterns.
          </p>
          <p className="mt-2 max-w-sm text-base text-[var(--text-soft)]">
            Sort animals by what matches. Buddy may guess the rule wrong first.
          </p>
        </div>
      </div>

      <div className="rounded-[32px] bg-white p-5 shadow-[0_20px_50px_rgba(142,98,54,0.12)]">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[rgba(76,175,125,0.14)]">
            <BookOpenText className="text-[var(--world-1-green)]" />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--world-1-green)]">
              Buddy Says
            </p>
            <p className="text-base font-bold text-[var(--text-primary)]">
              “Show me what goes together!”
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3">
          <div className="rounded-[24px] bg-[var(--bg-warm)] p-4">
            <div className="flex items-center gap-2 text-[var(--world-3-orange)]">
              <Star size={18} fill="currentColor" />
              <span className="font-bold">Activity 1</span>
            </div>
            <p className="mt-2 text-sm text-[var(--text-soft)]">
              Easy: Group animals by the pattern you notice first.
            </p>
          </div>

          <div className="rounded-[24px] bg-[var(--bg-warm)] p-4">
            <div className="flex items-center gap-2 text-[var(--world-2-electric)]">
              <Star size={18} />
              <span className="font-bold">Activity 2</span>
            </div>
            <p className="mt-2 text-sm text-[var(--text-soft)]">
              Medium: Teach Buddy with more examples and trickier groups.
            </p>
          </div>

          <div className="rounded-[24px] bg-[var(--bg-warm)] p-4">
            <div className="flex items-center gap-2 text-[var(--world-6-gold)]">
              <Star size={18} />
              <span className="font-bold">Activity 3</span>
            </div>
            <p className="mt-2 text-sm text-[var(--text-soft)]">
              Challenge: Catch Buddy when it makes a funny mistake.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/worlds/pattern-zoo/activity-1"
            className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[24px] bg-[var(--world-1-green)] px-5 py-3 text-lg font-bold text-white shadow-[0_12px_24px_rgba(76,175,125,0.24)]"
            aria-label="Start Pattern Zoo"
          >
            Start Pattern Zoo
            <ArrowRight size={20} />
          </Link>
          <Link
            to="/"
            className="flex min-h-12 flex-1 items-center justify-center rounded-[24px] border border-[rgba(44,44,44,0.1)] bg-[var(--bg-warm)] px-5 py-3 text-lg font-bold text-[var(--text-primary)]"
            aria-label="Back to world map"
          >
            Back to map
          </Link>
        </div>
      </div>
    </section>
  )
}

export default WorldEntryScreen
