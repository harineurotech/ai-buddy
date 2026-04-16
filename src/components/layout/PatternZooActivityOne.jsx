import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, CircleHelp, RotateCcw, Sparkles, Star, Trophy } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { patternZooAnimals } from '../../data/patternZoo'
import { useAppStorage } from '../../hooks/useAppStorage'

const groups = {
  stripes: {
    id: 'stripes',
    title: 'Stripe Forest',
    prompt: 'Drop animals with stripes here.',
    color: 'var(--world-2-electric)',
    bg: 'linear-gradient(180deg, rgba(91,127,255,0.18), rgba(91,127,255,0.08))',
    ground: '#D9EBFF',
    emoji: '🌿',
  },
  spots: {
    id: 'spots',
    title: 'Spot Garden',
    prompt: 'Drop animals with spots here.',
    color: 'var(--world-6-gold)',
    bg: 'linear-gradient(180deg, rgba(243,156,18,0.18), rgba(255,213,79,0.1))',
    ground: '#FFE7B3',
    emoji: '🌼',
  },
}

const burstColors = ['#4CAF7D', '#5B7FFF', '#FF7043', '#F39C12']

function PatternZooActivityOne() {
  const { storage, setActivityComplete } = useAppStorage()
  const childName = storage.settings.childName || 'friend'
  const [answers, setAnswers] = useState({})
  const [phase, setPhase] = useState('sorting')
  const [showBurst, setShowBurst] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const [draggingId, setDraggingId] = useState(null)
  const playgroundRef = useRef(null)
  const zoneRefs = {
    stripes: useRef(null),
    spots: useRef(null),
  }

  const allSorted = patternZooAnimals.every((animal) => answers[animal.id])
  const stripesCount = useMemo(
    () => Object.values(answers).filter((answer) => answer === 'stripes').length,
    [answers],
  )
  const spotsCount = useMemo(
    () => Object.values(answers).filter((answer) => answer === 'spots').length,
    [answers],
  )
  const isCorrectSort = useMemo(
    () => patternZooAnimals.every((animal) => answers[animal.id] === animal.pattern),
    [answers],
  )
  const unsortedAnimals = patternZooAnimals.filter((animal) => !answers[animal.id])

  useEffect(() => {
    if (phase === 'celebration') {
      setActivityComplete('world1', 0)
      setShowBurst(true)

      const timer = window.setTimeout(() => {
        setShowBurst(false)
      }, 1500)

      return () => window.clearTimeout(timer)
    }

    return undefined
  }, [phase, setActivityComplete])

  const assignAnimal = (animalId, groupId) => {
    if (phase !== 'sorting') {
      return
    }

    setFeedback(null)
    setAnswers((current) => ({
      ...current,
      [animalId]: groupId,
    }))
  }

  const releaseAnimal = (animalId) => {
    if (phase !== 'sorting') {
      return
    }

    setFeedback(null)
    setAnswers((current) => {
      const next = { ...current }
      delete next[animalId]
      return next
    })
  }

  const detectDropZone = (point) => {
    return Object.entries(zoneRefs).find(([, ref]) => {
      const rect = ref.current?.getBoundingClientRect()
      if (!rect) {
        return false
      }
      return (
        point.x >= rect.left &&
        point.x <= rect.right &&
        point.y >= rect.top &&
        point.y <= rect.bottom
      )
    })?.[0]
  }

  const handleBuddyGuess = () => {
    if (!allSorted) {
      return
    }
    if (!isCorrectSort) {
      setFeedback({
        title: 'Hmm! Buddy is confused too.',
        message: 'A few animals are in the wrong home. Drag them back and try again!',
      })
      return
    }
    setFeedback(null)
    setPhase('buddy-guess')
  }

  const handleCorrectBuddy = () => {
    setPhase('celebration')
  }

  const handlePlayAgain = () => {
    setAnswers({})
    setPhase('sorting')
    setShowBurst(false)
    setFeedback(null)
    setDraggingId(null)
  }

  return (
    <section className="mt-2 space-y-5 pb-4">
      <div className="relative overflow-hidden rounded-[32px] bg-white px-5 pb-6 pt-6 shadow-[0_20px_50px_rgba(142,98,54,0.12)]">
        <div className="absolute inset-x-0 top-0 h-24 bg-[radial-gradient(circle_at_top,_rgba(76,175,125,0.25),_transparent_74%)]" />
        <div className="absolute left-6 top-20 h-12 w-12 rounded-full bg-[rgba(255,213,79,0.28)] blur-2xl" />
        <div className="absolute right-5 top-28 h-14 w-14 rounded-full bg-[rgba(91,127,255,0.18)] blur-2xl" />

        <div className="relative flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[rgba(76,175,125,0.12)] px-3 py-1 text-sm font-bold text-[var(--world-1-green)]">
              <Star size={16} fill="currentColor" />
              Activity 1
            </div>
            <h1 className="mt-3 font-display text-4xl leading-tight">Pattern Zoo Playground</h1>
            <p className="mt-2 text-base text-[var(--text-soft)]">
              Drag each animal into the right home.
            </p>
          </div>

          <div className="rounded-[24px] bg-[var(--bg-warm)] px-4 py-3 text-right">
            <p className="font-data text-2xl text-[var(--world-1-green)]">
              {Object.keys(answers).length}/6
            </p>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-soft)]">
              animals home
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-[28px] bg-[linear-gradient(135deg,rgba(76,175,125,0.12),rgba(255,213,79,0.14))] p-4">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--world-1-green)]">
            Buddy Says
          </p>
          <p className="mt-2 font-display text-2xl text-[var(--text-primary)]">
            Hi {childName}! Help me build two pattern homes.
          </p>
          <p className="mt-2 text-sm text-[var(--text-soft)]">
            Drag from Buddy&apos;s basket into Stripe Forest or Spot Garden.
          </p>
        </div>

        {feedback ? (
          <div className="mt-4 rounded-[24px] bg-[rgba(255,112,67,0.12)] p-4">
            <p className="font-bold text-[var(--world-3-orange)]">{feedback.title}</p>
            <p className="mt-1 text-sm text-[var(--text-soft)]">{feedback.message}</p>
          </div>
        ) : null}
      </div>

      <div
        ref={playgroundRef}
        className="relative overflow-hidden rounded-[34px] bg-[linear-gradient(180deg,#FFFDF8_0%,#F7F1E2_100%)] p-4 shadow-[0_20px_50px_rgba(142,98,54,0.12)]"
      >
        <div className="absolute inset-x-0 top-0 h-32 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.85),transparent_24%),radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.72),transparent_18%)]" />
        <div className="absolute left-3 top-8 text-2xl opacity-60">☁️</div>
        <div className="absolute right-6 top-10 text-3xl opacity-60">☁️</div>

        <div className="relative grid gap-4 lg:grid-cols-2">
          {Object.values(groups).map((group) => {
            const groupedAnimals = patternZooAnimals.filter((animal) => answers[animal.id] === group.id)

            return (
              <div
                key={group.id}
                ref={zoneRefs[group.id]}
                className="relative min-h-[250px] overflow-hidden rounded-[30px] border border-white/70 p-4 shadow-[inset_0_-20px_40px_rgba(255,255,255,0.32)]"
                style={{ background: group.bg }}
              >
                <div className="absolute left-3 top-3 text-3xl opacity-60">{group.emoji}</div>
                <div className="absolute bottom-0 left-0 right-0 h-20" style={{ backgroundColor: group.ground }} />
                <div className="relative">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-sm font-bold" style={{ color: group.color }}>
                    <Sparkles size={16} />
                    {group.title}
                  </div>
                  <p className="mt-2 max-w-[16rem] text-sm text-[var(--text-soft)]">{group.prompt}</p>
                  <p className="mt-3 font-data text-3xl" style={{ color: group.color }}>
                    {group.id === 'stripes' ? stripesCount : spotsCount}
                  </p>
                </div>

                <div className="relative mt-5 grid grid-cols-2 gap-3">
                  {groupedAnimals.length ? (
                    groupedAnimals.map((animal) => (
                      <button
                        key={animal.id}
                        type="button"
                        onClick={() => releaseAnimal(animal.id)}
                        className="flex min-h-12 items-center gap-3 rounded-[24px] bg-white/90 px-3 py-3 text-left shadow-[0_10px_24px_rgba(44,44,44,0.12)]"
                        aria-label={`Send ${animal.name} back to Buddy basket`}
                      >
                        <span className="text-3xl">{animal.emoji}</span>
                        <span>
                          <span className="block font-bold text-[var(--text-primary)]">{animal.name}</span>
                          <span className="block text-xs text-[var(--text-soft)]">Tap to send back</span>
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="col-span-2 rounded-[24px] border-2 border-dashed border-white/80 bg-white/40 px-4 py-8 text-center text-sm font-bold text-[var(--text-soft)]">
                      Drop animals here
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="rounded-[32px] bg-white p-5 shadow-[0_20px_50px_rgba(142,98,54,0.12)]">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--world-4-purple)]">
              Buddy&apos;s Basket
            </p>
            <p className="mt-1 text-sm text-[var(--text-soft)]">
              Drag animals from here into a pattern home.
            </p>
          </div>
          <div className="rounded-full bg-[rgba(155,89,182,0.12)] px-3 py-2 text-sm font-bold text-[var(--world-4-purple)]">
            {unsortedAnimals.length} left
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {unsortedAnimals.map((animal, index) => (
            <motion.button
              key={animal.id}
              type="button"
              drag
              dragSnapToOrigin
              dragConstraints={playgroundRef}
              onDragStart={() => setDraggingId(animal.id)}
              onDragEnd={(_, info) => {
                setDraggingId(null)
                const zoneId = detectDropZone(info.point)
                if (zoneId) {
                  assignAnimal(animal.id, zoneId)
                }
              }}
              whileHover={{ y: -4, rotate: index % 2 === 0 ? -2 : 2 }}
              whileTap={{ scale: 0.96 }}
              className={`relative flex min-h-28 flex-col items-center justify-center rounded-[28px] border border-white bg-[var(--bg-warm)] px-4 py-4 text-center shadow-[0_16px_30px_rgba(142,98,54,0.14)] ${
                draggingId === animal.id ? 'z-20 cursor-grabbing' : 'cursor-grab'
              }`}
              aria-label={`Drag ${animal.name}`}
            >
              <div
                className="absolute inset-x-5 top-3 h-10 rounded-full blur-xl"
                style={{ backgroundColor: `${animal.accent}44` }}
              />
              <span className="relative text-5xl">{animal.emoji}</span>
              <span className="relative mt-3 font-display text-2xl leading-none text-[var(--text-primary)]">
                {animal.name}
              </span>
              <span className="relative mt-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-soft)]">
                Drag me
              </span>
            </motion.button>
          ))}

          {!unsortedAnimals.length ? (
            <div className="col-span-full rounded-[28px] bg-[linear-gradient(135deg,rgba(76,175,125,0.12),rgba(255,213,79,0.12))] px-5 py-8 text-center">
              <p className="font-display text-3xl text-[var(--text-primary)]">Buddy&apos;s basket is empty!</p>
              <p className="mt-2 text-sm text-[var(--text-soft)]">All the animals found a home.</p>
            </div>
          ) : null}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {phase === 'sorting' ? (
          <motion.div
            key="sorting"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="rounded-[32px] bg-white p-5 shadow-[0_20px_50px_rgba(142,98,54,0.12)]"
          >
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--world-3-orange)]">
              Next Step
            </p>
            <p className="mt-2 font-display text-2xl text-[var(--text-primary)]">
              Let Buddy guess after the basket is empty.
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleBuddyGuess}
                disabled={!allSorted}
                className={`flex min-h-12 flex-1 items-center justify-center rounded-[24px] px-5 py-3 text-lg font-bold ${
                  allSorted
                    ? 'bg-[var(--world-3-orange)] text-white shadow-[0_12px_24px_rgba(255,112,67,0.24)]'
                    : 'bg-[rgba(44,44,44,0.08)] text-[var(--text-soft)]'
                }`}
              >
                Buddy, make your guess
              </button>
              <button
                type="button"
                onClick={handlePlayAgain}
                className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[24px] border border-[rgba(44,44,44,0.08)] bg-[var(--bg-warm)] px-5 py-3 text-lg font-bold text-[var(--text-primary)]"
              >
                <RotateCcw size={18} />
                Reset playground
              </button>
            </div>
          </motion.div>
        ) : null}

        {phase === 'buddy-guess' ? (
          <motion.div
            key="guess"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="rounded-[32px] bg-white p-5 shadow-[0_20px_50px_rgba(142,98,54,0.12)]"
          >
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--world-5-red)]">
              Buddy Guess
            </p>
            <p className="mt-2 font-display text-2xl text-[var(--text-primary)]">
              “I think long-neck animals go together!”
            </p>
            <p className="mt-3 text-sm text-[var(--text-soft)]">
              Buddy is being silly. You sorted by pattern, not neck length.
            </p>
            <button
              type="button"
              onClick={handleCorrectBuddy}
              className="mt-4 flex min-h-12 w-full items-center justify-center rounded-[24px] bg-[var(--world-1-green)] px-5 py-3 text-lg font-bold text-white shadow-[0_12px_24px_rgba(76,175,125,0.24)]"
            >
              No, Buddy. Stripes and spots!
            </button>
          </motion.div>
        ) : null}

        {phase === 'celebration' ? (
          <motion.div
            key="celebration"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="relative overflow-hidden rounded-[32px] bg-white p-5 shadow-[0_20px_50px_rgba(142,98,54,0.12)]"
          >
            <AnimatePresence>
              {showBurst ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="pointer-events-none absolute inset-0"
                >
                  {Array.from({ length: 14 }).map((_, index) => (
                    <motion.div
                      key={index}
                      className="absolute h-3 w-3 rounded-full"
                      style={{
                        left: `${10 + index * 6}%`,
                        top: `${18 + (index % 4) * 16}%`,
                        backgroundColor: burstColors[index % burstColors.length],
                      }}
                      initial={{ scale: 0, y: 0, opacity: 1 }}
                      animate={{
                        scale: [0, 1.2, 0.8],
                        y: [0, -20 - index * 2, 14],
                        opacity: [1, 1, 0],
                      }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                    />
                  ))}
                </motion.div>
              ) : null}
            </AnimatePresence>

            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full bg-[rgba(76,175,125,0.12)] px-3 py-1 text-sm font-bold text-[var(--world-1-green)]">
                <Trophy size={16} />
                Celebration
              </div>
              <p className="mt-3 font-display text-3xl text-[var(--text-primary)]">
                You taught Buddy the right rule!
              </p>
              <p className="mt-2 text-sm text-[var(--text-soft)]">
                Activity 1 is saved. Buddy learned to look for patterns.
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handlePlayAgain}
                  className="flex min-h-12 flex-1 items-center justify-center rounded-[24px] bg-[var(--world-2-electric)] px-5 py-3 text-lg font-bold text-white"
                >
                  Play again
                </button>
                <Link
                  to="/worlds/pattern-zoo"
                  className="flex min-h-12 flex-1 items-center justify-center rounded-[24px] border border-[rgba(44,44,44,0.08)] bg-[var(--bg-warm)] px-5 py-3 text-lg font-bold text-[var(--text-primary)]"
                >
                  Back to world
                </Link>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}

export default PatternZooActivityOne
