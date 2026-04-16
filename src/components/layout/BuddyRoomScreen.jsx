import { motion } from 'framer-motion'
import { BadgeCheck, Bot, LampDesk, Rocket, Sparkles, Star, Trophy } from 'lucide-react'
import BuddyRobot from '../buddy/BuddyRobot'
import { useAppStorage } from '../../hooks/useAppStorage'

const evolutionMilestones = [
  { level: 0, title: 'Baby Buddy', description: 'Curious eyes and tiny ideas.' },
  { level: 1, title: 'Pattern Pal', description: 'Buddy has started spotting patterns.' },
  { level: 2, title: 'Signal Buddy', description: 'A learning antenna grows after World 2.' },
  { level: 4, title: 'Talking Buddy', description: 'A speech bubble appears after World 4.' },
  { level: 6, title: 'AI Friend', description: 'Full glow and badge after all 6 worlds.' },
]

const stampShelf = [
  { id: 'world1', title: 'Pattern Zoo', color: 'var(--world-1-green)' },
  { id: 'world2', title: 'Training Camp', color: 'var(--world-2-electric)' },
  { id: 'world3', title: 'Superpower Showdown', color: 'var(--world-3-orange)' },
  { id: 'world4', title: 'Question Forge', color: 'var(--world-4-purple)' },
  { id: 'world5', title: 'Mistake Museum', color: 'var(--world-5-red)' },
  { id: 'world6', title: 'India Discovery Map', color: 'var(--world-6-gold)' },
]

function BuddyRoomScreen() {
  const { storage } = useAppStorage()
  const childName = storage.settings.childName || 'friend'
  const totalStars = Object.values(storage.progress).reduce(
    (sum, world) => sum + world.activities.filter(Boolean).length,
    0,
  )
  const completedWorlds = Object.values(storage.progress).filter((world) => world.completed).length
  const buddyLevel = Math.min(6, completedWorlds)
  const nextWorld = stampShelf.find((stamp) => !storage.progress[stamp.id]?.completed)
  const firstVisitText = storage.buddy.firstVisit
    ? new Date(storage.buddy.firstVisit).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
      })
    : 'today'

  return (
    <section className="mt-2 space-y-5">
      <div className="relative overflow-hidden rounded-[32px] bg-white px-6 pb-6 pt-6 shadow-[0_20px_50px_rgba(142,98,54,0.12)]">
        <div className="absolute left-[-10%] top-[-4%] h-28 w-28 rounded-full bg-[rgba(255,213,79,0.22)] blur-3xl" />
        <div className="absolute right-[-8%] top-[20%] h-24 w-24 rounded-full bg-[rgba(41,182,246,0.18)] blur-3xl" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full bg-[rgba(41,182,246,0.12)] px-3 py-1 text-sm font-bold text-[var(--buddy-accent)]">
            <Bot size={16} />
            Buddy&apos;s Room
          </div>

          <div className="mt-4 flex flex-col items-center text-center">
            <motion.div
              className="relative"
              animate={{ rotate: [0, -1.5, 1.5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="absolute inset-x-8 bottom-1 h-6 rounded-full bg-[rgba(44,44,44,0.08)] blur-md" />
              <BuddyRobot level={buddyLevel} />
            </motion.div>
            <h1 className="mt-2 font-display text-4xl leading-tight">Welcome back, {childName}!</h1>
            <p className="mt-3 text-base text-[var(--text-soft)]">
              Buddy remembers learning with you since {firstVisitText}.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-[26px] bg-[linear-gradient(135deg,rgba(76,175,125,0.12),rgba(255,213,79,0.16))] p-4">
            <div className="inline-flex items-center gap-2 text-[var(--world-1-green)]">
              <Star size={18} fill="currentColor" />
              <span className="text-sm font-bold uppercase tracking-[0.16em]">Stars</span>
            </div>
            <p className="mt-3 font-data text-4xl text-[var(--text-primary)]">{totalStars}</p>
            <p className="text-sm text-[var(--text-soft)]">little wins with Buddy</p>
          </div>

          <div className="rounded-[26px] bg-[linear-gradient(135deg,rgba(91,127,255,0.12),rgba(155,89,182,0.14))] p-4">
            <div className="inline-flex items-center gap-2 text-[var(--world-2-electric)]">
              <Rocket size={18} />
              <span className="text-sm font-bold uppercase tracking-[0.16em]">Level</span>
            </div>
            <p className="mt-3 font-data text-4xl text-[var(--text-primary)]">{buddyLevel}</p>
            <p className="text-sm text-[var(--text-soft)]">worlds fully completed</p>
          </div>
        </div>
      </div>

      <div className="rounded-[32px] bg-white p-5 shadow-[0_20px_50px_rgba(142,98,54,0.12)]">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[rgba(76,175,125,0.12)]">
            <LampDesk className="text-[var(--world-1-green)]" />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--world-1-green)]">
              Buddy&apos;s Cozy Corner
            </p>
            <h2 className="mt-1 font-display text-3xl leading-tight">Buddy is growing here.</h2>
            <p className="mt-2 text-sm text-[var(--text-soft)]">
              Each finished world changes Buddy and fills this room with trophies.
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {evolutionMilestones.map((milestone) => {
            const reached = buddyLevel >= milestone.level

            return (
              <div
                key={milestone.level}
                className={`rounded-[24px] border px-4 py-4 transition ${
                  reached
                    ? 'border-transparent bg-[linear-gradient(135deg,rgba(76,175,125,0.12),rgba(255,213,79,0.14))]'
                    : 'border-[rgba(44,44,44,0.08)] bg-[var(--bg-warm)]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-full ${
                      reached ? 'bg-white text-[var(--world-1-green)]' : 'bg-white text-[var(--text-soft)]'
                    }`}
                  >
                    {reached ? <BadgeCheck size={20} /> : <Sparkles size={20} />}
                  </div>
                  <div>
                    <p className="font-bold text-[var(--text-primary)]">{milestone.title}</p>
                    <p className="text-sm text-[var(--text-soft)]">{milestone.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="rounded-[32px] bg-white p-5 shadow-[0_20px_50px_rgba(142,98,54,0.12)]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--world-6-gold)]">
              Stamp Shelf
            </p>
            <h2 className="mt-1 font-display text-3xl leading-tight">Treasures Buddy keeps</h2>
          </div>
          <div className="rounded-full bg-[rgba(243,156,18,0.12)] px-3 py-2 text-sm font-bold text-[var(--world-6-gold)]">
            {completedWorlds}/6
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {stampShelf.map((stamp, index) => {
            const earned = storage.progress[stamp.id]?.completed

            return (
              <div
                key={stamp.id}
                className={`rounded-[26px] border p-4 ${
                  earned
                    ? 'border-transparent bg-white shadow-[0_14px_30px_rgba(44,44,44,0.1)]'
                    : 'border-[rgba(44,44,44,0.08)] bg-[var(--bg-warm)]'
                }`}
              >
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-[20px]"
                  style={{
                    backgroundColor: earned ? stamp.color : 'rgba(44,44,44,0.08)',
                    color: earned ? '#fff' : 'var(--text-soft)',
                  }}
                >
                  <Trophy size={24} />
                </div>
                <p className="mt-3 font-bold text-[var(--text-primary)]">{stamp.title}</p>
                <p className="mt-1 text-sm text-[var(--text-soft)]">
                  {earned ? 'Earned and shining!' : `Stamp ${index + 1} is waiting.`}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-5 rounded-[26px] bg-[var(--bg-warm)] p-4">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--world-3-orange)]">
            Next unlock
          </p>
          <p className="mt-2 font-bold text-[var(--text-primary)]">
            {nextWorld
              ? `Finish ${nextWorld.title} to brighten Buddy's room.`
              : 'All worlds complete. Buddy is glowing proudly!'}
          </p>
        </div>
      </div>
    </section>
  )
}

export default BuddyRoomScreen
