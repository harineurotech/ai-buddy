import { Lock, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import BuddyRobot from '../buddy/BuddyRobot'
import NameModal from '../ui/NameModal'
import { worlds } from '../../data/worlds'
import { useAppStorage } from '../../hooks/useAppStorage'

function HomeScreen() {
  const { storage, setChildName } = useAppStorage()
  const childName = storage.settings.childName
  const navigate = useNavigate()
  const completedWorlds = Object.values(storage.progress).filter((world) => world.completed).length
  const nextWorldNumber = Math.min(completedWorlds + 1, worlds.length)

  return (
    <>
      <NameModal open={!childName} onSave={setChildName} />

      <section className="relative overflow-hidden rounded-[32px] bg-white px-5 pb-6 pt-6 shadow-[0_20px_50px_rgba(142,98,54,0.12)]">
        <div className="absolute inset-x-0 top-0 h-24 bg-[radial-gradient(circle_at_top,_rgba(255,213,79,0.28),_transparent_72%)]" />
        <div className="relative flex flex-col gap-3">
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[rgba(243,156,18,0.14)] px-3 py-1 text-sm font-bold text-[var(--world-6-gold)]">
            <Sparkles size={16} />
            Buddy is ready to learn
          </div>

          <div className="flex flex-col items-center gap-2 text-center">
            <BuddyRobot />
          <div>
              <p className="font-display text-4xl leading-none text-[var(--text-primary)]">
                Hi{childName ? `, ${childName}` : ''}!
              </p>
              <p className="mt-3 text-lg font-bold text-[var(--text-primary)]">
                Buddy is wiggling with ideas today.
              </p>
              <p className="mt-2 text-base text-[var(--text-soft)]">
                Tap the glowing world to start teaching Buddy.
              </p>
            </div>
          </div>
        </div>

        <div className="relative mt-5 grid grid-cols-3 gap-3 rounded-[28px] bg-[var(--bg-warm)] p-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-soft)]">
              Worlds
            </p>
            <p className="mt-2 font-data text-3xl text-[var(--world-1-green)]">{completedWorlds}/6</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-soft)]">
              Buddy Level
            </p>
            <p className="mt-2 font-data text-3xl text-[var(--world-2-electric)]">
              {storage.buddy.buddyLevel}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-soft)]">
              Next World
            </p>
            <p className="mt-2 font-data text-3xl text-[var(--world-3-orange)]">
              W{nextWorldNumber}
            </p>
          </div>
        </div>
      </section>

      <section className="mt-5 rounded-[32px] bg-white p-4 shadow-[0_20px_50px_rgba(142,98,54,0.12)]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--world-1-green)]">
              World Map
            </p>
            <h1 className="mt-2 font-display text-3xl leading-tight">
              Pick your next discovery
            </h1>
          </div>
          <div className="rounded-full bg-[rgba(76,175,125,0.12)] px-3 py-2 text-sm font-bold text-[var(--world-1-green)]">
            1 of 6 open
          </div>
        </div>

        <div className="relative mt-4 min-h-[420px] overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#FFF7E8_0%,#FFFDF8_34%,#F7E7C6_100%)] p-4">
          <div className="absolute left-[10%] top-[12%] h-24 w-24 rounded-full bg-[rgba(255,255,255,0.6)] blur-2xl" />
          <div className="absolute right-[5%] top-[30%] h-20 w-20 rounded-full bg-[rgba(255,255,255,0.6)] blur-2xl" />

          <svg
            viewBox="0 0 320 420"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <path
              d="M43 78C82 36 145 36 194 72C236 102 291 100 292 156C292 214 231 217 204 247C171 284 195 338 151 356C105 374 84 311 54 289C29 271 1 264 3 227C5 182 27 177 30 145C33 117 20 99 43 78Z"
              fill="#F2D89B"
              opacity="0.72"
            />
            <path
              d="M89 70C127 59 165 71 190 96"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              d="M74 179C127 146 184 147 246 186"
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <path
              d="M84 296C126 269 185 278 226 314"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <path
              d="M115 330C157 324 181 303 194 279"
              stroke="rgba(255,255,255,0.42)"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path
              d="M140 106L204 164L117 226L204 290"
              stroke="rgba(142,98,54,0.18)"
              strokeWidth="4"
              strokeDasharray="8 10"
              strokeLinecap="round"
            />
            <path
              d="M204 290L244 332"
              stroke="rgba(142,98,54,0.18)"
              strokeWidth="4"
              strokeDasharray="8 10"
              strokeLinecap="round"
            />
          </svg>

          {worlds.map((world) => {
            const isUnlocked = world.number <= nextWorldNumber
            const isCompleted = storage.progress[world.id]?.completed

            return (
              <motion.button
                key={world.id}
                type="button"
                className={`absolute flex min-h-12 min-w-12 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-4 px-3 text-center shadow-[0_14px_30px_rgba(44,44,44,0.14)] ${
                  isCompleted
                    ? 'cursor-pointer border-white text-white'
                    : isUnlocked
                    ? 'cursor-pointer border-white text-white'
                    : 'cursor-not-allowed border-[rgba(255,255,255,0.82)] text-[var(--text-primary)]'
                }`}
                style={{
                  top: world.position.top,
                  left: world.position.left,
                  backgroundColor: isUnlocked ? world.colorVar : 'rgba(255,255,255,0.9)',
                  width: world.id === 'world3' || world.id === 'world6' ? '112px' : '96px',
                  height: world.id === 'world3' || world.id === 'world6' ? '112px' : '96px',
                }}
                animate={isUnlocked && !isCompleted ? { scale: [1, 1.08, 1] } : undefined}
                transition={
                  isUnlocked && !isCompleted
                    ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                    : undefined
                }
                whileTap={isUnlocked ? { scale: 0.96 } : undefined}
                disabled={!isUnlocked}
                aria-label={`${world.title} ${
                  isCompleted ? 'completed' : isUnlocked ? 'unlocked' : 'locked'
                }`}
                onClick={() => {
                  if (isUnlocked && world.route) {
                    navigate(world.route)
                  }
                }}
              >
                <span className="text-xs font-black uppercase tracking-[0.18em]">
                  W{world.number}
                </span>
                {!isUnlocked ? (
                  <Lock className="my-1" size={18} strokeWidth={2.5} />
                ) : null}
                {isCompleted ? (
                  <span className="mt-1 rounded-full bg-white/25 px-2 py-0.5 text-[10px] font-black uppercase tracking-[0.12em]">
                    Done
                  </span>
                ) : null}
                <span className="mt-1 max-w-[78px] text-[11px] font-bold leading-tight">
                  {world.shortTitle}
                </span>
              </motion.button>
            )
          })}
        </div>
      </section>
    </>
  )
}

export default HomeScreen
